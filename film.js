(()=>{var ii=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}},Vm=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};function km(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function qm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function is(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Hm(){let e=is("canvas");return e.style.display="block",e}function fc(...e){let t="THREE."+e.shift();Jr?Jr("log",t,...e):console.log(t,...e)}function mc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ft(...e){e=mc(e);let t="THREE."+e.shift();if(Jr)Jr("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function mt(...e){e=mc(e);let t="THREE."+e.shift();if(Jr)Jr("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function zi(...e){let t=e.join(" ");t in Fl||(Fl[t]=!0,ft(...e))}function Gm(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function va(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(si[e&255]+si[e>>8&255]+si[e>>16&255]+si[e>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[i&63|128]+si[i>>8&255]+"-"+si[i>>16&255]+si[i>>24&255]+si[r&255]+si[r>>8&255]+si[r>>16&255]+si[r>>24&255]).toLowerCase()}function Tt(e,t,i){return Math.max(t,Math.min(i,e))}function Wm(e,t){return(e%t+t)%t}function Qo(e,t,i){return(1-i)*e+i*t}function el(e){return Math.pow(2,Math.floor(Math.log2(e)))}function tl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=tl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function jm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=tl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function Ym(){let e={enabled:!0,workingColorSpace:Aa,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Dt&&(a.r=vr(a.r),a.g=vr(a.g),a.b=vr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Dt&&(a.r=_a(a.r),a.g=_a(a.g),a.b=_a(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ir?gn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Aa]:{primaries:t,whitePoint:r,transfer:gn,toXYZ:zl,fromXYZ:Vl,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:t,whitePoint:r,transfer:Dt,toXYZ:zl,fromXYZ:Vl,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),e}function vr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function _a(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function il(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?pu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}function rl(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function al(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Ur.fromArray(e,n);let o=a.x*Math.abs(Ur.x)+a.y*Math.abs(Ur.y)+a.z*Math.abs(Ur.z),l=t.dot(Ur),h=i.dot(Ur),c=r.dot(Ur);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function Jm(e,t,i,r,a,n,s,o){let l;if(t.side===ui?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===wr,o),l===null)return null;On.copy(o),On.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(On);return h<i.near||h>i.far?null:{distance:h,point:On.clone(),object:e}}function rs(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,Cn),e.getVertexAttribute("position",l,Pn),e.getVertexAttribute("position",h,Ln);let c=Jm(e,t,i,r,Cn,Pn,Ln,lh);if(c){let d=new V;Ql.getBarycoord(lh,Cn,Pn,Ln,d),a&&(e.getVertexAttribute("uv",o,In),e.getVertexAttribute("uv",l,Nn),e.getVertexAttribute("uv",h,Dn),c.uv=new Ee().addScaledVector(In,d.x).addScaledVector(Nn,d.y).addScaledVector(Dn,d.z)),n&&(e.getVertexAttribute("uv1",o,In),e.getVertexAttribute("uv1",l,Nn),e.getVertexAttribute("uv1",h,Dn),c.uv1=new Ee().addScaledVector(In,d.x).addScaledVector(Nn,d.y).addScaledVector(Dn,d.z)),s&&(e.getVertexAttribute("normal",o,nh),e.getVertexAttribute("normal",l,sh),e.getVertexAttribute("normal",h,oh),c.normal=new V().addScaledVector(nh,d.x).addScaledVector(sh,d.y).addScaledVector(oh,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new V,materialIndex:0};Ql.getNormal(Cn,Pn,Ln,f.normal),c.face=f,c.barycoord=d}return c}function gc(e,t,i,r,a,n,s){let o=wo.distanceSqToPoint(e);if(o<i){let l=new V;wo.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function nl(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,d){let f=(s-n)/h-(o-n)/(h+c)+(o-s)/c,m=(o-s)/c-(l-s)/(c+d)+(l-o)/d;f*=c,m*=c,a(s,o,f,m)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}function vc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function Km(e,t){let i=1-e;return i*i*t}function Zm(e,t){return 2*(1-e)*e*t}function $m(e,t){return e*e*t}function en(e,t,i,r){return Km(e,t)+Zm(e,i)+$m(e,r)}function Qm(e,t){let i=1-e;return i*i*i*t}function eg(e,t){let i=1-e;return 3*i*i*e*t}function tg(e,t){return 3*(1-e)*e*e*t}function ig(e,t){return e*e*e*t}function tn(e,t,i,r,a){return Qm(e,t)+eg(e,i)+tg(e,r)+ig(e,a)}function rg(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=_c(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=lg(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let f=i;f<a;f+=i){let m=e[f],u=e[f+1];m<o&&(o=m),u<l&&(l=u),m>c&&(c=m),u>d&&(d=u)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return rn(n,s,i,o,l,h,0),s}function _c(e,t,i,r,a){let n;if(a===xg(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=Sc(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=Sc(s/r|0,e[s],e[s+1],n);return n&&xa(n,n.next)&&(sn(n),n=n.next),n}function Wr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(xa(i,i.next)||qt(i.prev,i,i.next)===0)){if(sn(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function rn(e,t,i,r,a,n,s){if(!e)return;!s&&n&&pg(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?ng(e,r,a,n):ag(e)){t.push(l.i,e.i,h.i),sn(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=sg(Wr(e),t),rn(e,t,i,r,a,n,2)):s===2&&og(e,t,i,r,a,n):rn(Wr(e),t,i,r,a,n,1);break}}}function ag(e){let t=e.prev,i=e,r=e.next;if(qt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,n,s),d=Math.min(o,l,h),f=Math.max(a,n,s),m=Math.max(o,l,h),u=r.next;for(;u!==t;){if(u.x>=c&&u.x<=f&&u.y>=d&&u.y<=m&&an(a,o,n,l,s,h,u.x,u.y)&&qt(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function ng(e,t,i,r){let a=e.prev,n=e,s=e.next;if(qt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,d=n.y,f=s.y,m=Math.min(o,l,h),u=Math.min(c,d,f),x=Math.max(o,l,h),v=Math.max(c,d,f),g=sl(m,u,t,i,r),S=sl(x,v,t,i,r),b=e.prevZ,M=e.nextZ;for(;b&&b.z>=g&&M&&M.z<=S;){if(b.x>=m&&b.x<=x&&b.y>=u&&b.y<=v&&b!==a&&b!==s&&an(o,c,l,d,h,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=m&&M.x<=x&&M.y>=u&&M.y<=v&&M!==a&&M!==s&&an(o,c,l,d,h,f,M.x,M.y)&&qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=x&&b.y>=u&&b.y<=v&&b!==a&&b!==s&&an(o,c,l,d,h,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=S;){if(M.x>=m&&M.x<=x&&M.y>=u&&M.y<=v&&M!==a&&M!==s&&an(o,c,l,d,h,f,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function sg(e,t){let i=e;do{let r=i.prev,a=i.next.next;!xa(r,a)&&Mc(r,i,i.next,a)&&nn(r,a)&&nn(a,r)&&(t.push(r.i,i.i,a.i),sn(i),sn(i.next),i=e=a),i=i.next}while(i!==e);return Wr(i)}function og(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&gg(s,o)){let l=yc(s,o);s=Wr(s,s.next),l=Wr(l,l.next),rn(s,t,i,r,a,n,0),rn(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function lg(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=_c(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(mg(h))}a.sort(hg);for(let n=0;n<a.length;n++)i=cg(a[n],i);return i}function hg(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function cg(e,t){let i=ug(e,t);if(!i)return t;let r=yc(i,e);return Wr(r,r.next),Wr(i,i.next)}function ug(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(xa(e,i))return i;do{if(xa(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&xc(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);nn(i,e)&&(d<c||d===c&&(i.x>s.x||i.x===s.x&&dg(s,i)))&&(s=i,c=d)}i=i.next}while(i!==o);return s}function dg(e,t){return qt(e.prev,e,t.prev)<0&&qt(t.next,e,e.next)<0}function pg(e,t,i,r){let a=e;do a.z===0&&(a.z=sl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,fg(a)}function fg(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function sl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function mg(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function xc(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function an(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&xc(e,t,i,r,a,n,s,o)}function gg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!vg(e,t)&&(nn(e,t)&&nn(t,e)&&_g(e,t)&&(qt(e.prev,e,t.prev)||qt(e,t.prev,t))||xa(e,t)&&qt(e.prev,e,e.next)>0&&qt(t.prev,t,t.next)>0)}function qt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function xa(e,t){return e.x===t.x&&e.y===t.y}function Mc(e,t,i,r){let a=ns(qt(e,t,i)),n=ns(qt(e,t,r)),s=ns(qt(i,r,e)),o=ns(qt(i,r,t));return!!(a!==n&&s!==o||a===0&&as(e,i,t)||n===0&&as(e,r,t)||s===0&&as(i,e,r)||o===0&&as(i,t,r))}function as(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function ns(e){return e>0?1:e<0?-1:0}function vg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Mc(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function nn(e,t){return qt(e.prev,e,e.next)<0?qt(e,t,e.next)>=0&&qt(e,e.prev,t)>=0:qt(e,t,e.prev)<0||qt(e,e.next,t)<0}function _g(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function yc(e,t){let i=ol(e.i,e.x,e.y),r=ol(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function Sc(e,t,i,r){let a=ol(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function sn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ol(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xg(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function bc(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Tc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function Mg(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function Ma(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Ec(a))a.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Ec(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function fi(e){let t={};for(let i=0;i<e.length;i++){let r=Ma(e[i]);for(let a in r)t[a]=r[a]}return t}function Ec(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yg(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function wc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:At.workingColorSpace}function ya(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function ss(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Ac(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function Sg(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function bg(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Ac(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=Sg(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function Rc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Cc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function Tg(){this._document.hidden===!1&&this.reset()}function Pc(e,t,i,r){let a=Eg(r);switch(i){case Al:return e*t;case Ms:return e*t/a.components*a.byteLength;case ys:return e*t/a.components*a.byteLength;case Cr:return e*t*2/a.components*a.byteLength;case Ss:return e*t*2/a.components*a.byteLength;case Rl:return e*t*3/a.components*a.byteLength;case qi:return e*t*4/a.components*a.byteLength;case bs:return e*t*4/a.components*a.byteLength;case hn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case un:case dn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Es:case As:return Math.max(e,16)*Math.max(t,8)/4;case Ts:case ws:return Math.max(e,8)*Math.max(t,8)/2;case Rs:case Cs:case Ls:case Is:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ps:case pn:case Ns:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ds:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Us:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Os:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Fs:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Bs:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case zs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Vs:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ks:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case qs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Hs:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Gs:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ws:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Xs:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case js:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ys:case Js:case Ks:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Zs:case $s:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fn:case Qs:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Eg(e){switch(e){case vi:case bl:return{byteLength:1,components:1};case wa:case Tl:case ni:return{byteLength:2,components:1};case _s:case xs:return{byteLength:2,components:4};case ki:case vs:case Ei:return{byteLength:4,components:1};case El:case wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var Lc,ll,Ic,Sa,Nc,ba,wr,ui,Kt,Ar,Ta,$i,hl,cl,Dc,Xr,Uc,Oc,Fc,Bc,zc,Vc,kc,qc,ul,dl,Hc,Gc,Wc,Xc,jc,Yc,Jc,Kc,Zc,os,ls,hs,Ea,cs,us,ds,ps,pl,$c,Qc,Vi,fl,ml,gl,vl,_l,xl,Ml,yl,_r,Rr,on,ln,fs,Qi,ms,Ht,gs,Sl,mi,eu,jr,vi,bl,Tl,wa,vs,ki,Ei,ni,_s,xs,Yr,El,wl,Al,Rl,qi,er,tr,Ms,ys,Cr,Ss,bs,hn,cn,un,dn,Ts,Es,ws,As,Rs,Cs,Ps,Ls,Is,pn,Ns,Ds,Us,Os,Fs,Bs,zs,Vs,ks,qs,Hs,Gs,Ws,Xs,js,Ys,Js,Ks,Zs,$s,fn,Qs,mn,eo,to,Cl,Pl,Ll,Il,tu,io,iu,ir,jt,Aa,gn,Dt,ro,ru,au,nu,su,Nl,ou,lu,Dl,Ul,hu,cu,Ol,Li,Ra,uu,Fl,Jr,du,Pr,si,ao,vn,Ee,Lr,V,no,Bl,_t,so,zl,Vl,At,Ca,pu,fu,oo,mu,lo,wi,Ot,gu,oi,kl,vu,Ut,Kr,Ii,_u,xu,xr,_n,_i,ql,Hl,Zr,Gl,Mu,Wl,$r,rr,xn,Pa,yu,Su,Xl,jl,Yl,Jl,bu,Qr,ho,co,uo,Zt,Ct,Tu,po,Kl,Ni,Ir,$e,li,Eu,Zl,Di,ar,fo,nr,ea,ta,$l,mo,go,vo,_o,xo,Mo,Ql,Nr,sr,Ui,Mn,ia,ra,aa,Mr,yr,Dr,La,yn,Sn,Ur,wu,Yt,bn,Au,xi,eh,th,Mt,Ru,Ia,yo,na,Cu,Ai,So,sa,Mi,Na,Hi,Tn,En,Gt,bo,Pu,Lu,or,Iu,oa,lr,To,wn,An,ih,yi,rh,Or,Rn,ah,Cn,Pn,Ln,nh,sh,oh,In,Nn,Dn,Eo,Un,lh,On,zt,hh,Fr,la,ch,Fn,uh,Nu,Da,Ua,ha,Br,Du,Bn,Oa,dh,Uu,Ou,ph,wo,zn,Vn,Ao,fh,hr,ca,mh,gh,Jt,Fu,vh,ut,Bu,Gi,Ro,zu,_h,xh,Co,Po,Lo,Sr,Mh,Vu,yh,ku,Sh,bh,Th,kn,qu,qn,Eh,Hu,Fa,Gu,Wu,Hn,wh,hi,$t,Gn,zr,Ba,Xu,ju,Vt,Yu,Ju,Wi,Ku,Zu,za,$u,Qu,ed,td,Xi,Va,id,rd,ad,Ah,ka,nd,sd,od,ld,Io,No,Rh,Ch,Do,Wn,Xn,ji,Ph,br,Lh,Ih,Si,hd,cd,ud,Vr,Uo,dd,Nh,Oo,ua,da,Fo,pd,fd,Bo,md,zo,gd,vd,_d,xd,Md,yd,Sd,jn,bd,Wt,wg,Ag,Dh,Td,Ed,wd=ii(()=>{Lc=0,ll=1,Ic=2,Sa=1,Nc=2,ba=3,wr=0,ui=1,Kt=2,Ar=0,Ta=1,$i=2,hl=3,cl=4,Dc=5,Xr=100,Uc=101,Oc=102,Fc=103,Bc=104,zc=200,Vc=201,kc=202,qc=203,ul=204,dl=205,Hc=206,Gc=207,Wc=208,Xc=209,jc=210,Yc=211,Jc=212,Kc=213,Zc=214,os=0,ls=1,hs=2,Ea=3,cs=4,us=5,ds=6,ps=7,pl=0,$c=1,Qc=2,Vi=0,fl=1,ml=2,gl=3,vl=4,_l=5,xl=6,Ml=7,yl=300,_r=301,Rr=302,on=303,ln=304,fs=1e3,Qi=1001,ms=1002,Ht=1003,gs=1004,Sl=1005,mi=1006,eu=1007,jr=1008,vi=1009,bl=1010,Tl=1011,wa=1012,vs=1013,ki=1014,Ei=1015,ni=1016,_s=1017,xs=1018,Yr=1020,El=35902,wl=35899,Al=1021,Rl=1022,qi=1023,er=1026,tr=1027,Ms=1028,ys=1029,Cr=1030,Ss=1031,bs=1033,hn=33776,cn=33777,un=33778,dn=33779,Ts=35840,Es=35841,ws=35842,As=35843,Rs=36196,Cs=37492,Ps=37496,Ls=37488,Is=37489,pn=37490,Ns=37491,Ds=37808,Us=37809,Os=37810,Fs=37811,Bs=37812,zs=37813,Vs=37814,ks=37815,qs=37816,Hs=37817,Gs=37818,Ws=37819,Xs=37820,js=37821,Ys=36492,Js=36494,Ks=36495,Zs=36283,$s=36284,fn=36285,Qs=36286,mn=2300,eo=2301,to=2302,Cl=2303,Pl=2400,Ll=2401,Il=2402,tu=3200,io=0,iu=1,ir="",jt="srgb",Aa="srgb-linear",gn="linear",Dt="srgb",ro=7680,ru=519,au=512,nu=513,su=514,Nl=515,ou=516,lu=517,Dl=518,Ul=519,hu=35044,cu=35048,Ol="300 es",Li=2e3,Ra=2001,uu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array},typeof Float16Array<"u"&&(uu.Float16Array=Float16Array),Fl={},Jr=null,du={[os]:os,[hs]:ds,[cs]:cs,[Ea]:us,[ls]:ls,[ds]:hs,[ps]:ps,[us]:Ea},Pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ao=Math.PI/180,vn=180/Math.PI,Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],f=a[n+1],m=a[n+2],u=a[n+3];if(c!==u||o!==d||l!==f||h!==m){let x=o*d+l*f+h*m+c*u;x<0&&(d=-d,f=-f,m=-m,u=-u,x=-x);let v=1-s;if(x<.9995){let g=Math.acos(x),S=Math.sin(g);v=Math.sin(v*g)/S,s=Math.sin(s*g)/S,o=o*v+d*s,l=l*v+f*s,h=h*v+m*s,c=c*v+u*s}else{o=o*v+d*s,l=l*v+f*s,h=h*v+m*s,c=c*v+u*s;let g=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=g,l*=g,h*=g,c*=g}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],f=a[n+2],m=a[n+3];return e[t]=s*m+h*c+o*f-l*d,e[t+1]=o*m+h*d+l*c-s*f,e[t+2]=l*m+h*f+s*d-o*c,e[t+3]=h*m-s*c-o*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),d=o(i/2),f=o(r/2),m=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c-d*f*m;break;case"YXZ":this._x=d*h*c+l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c+d*f*m;break;case"ZXY":this._x=d*h*c-l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c-d*f*m;break;case"ZYX":this._x=d*h*c-l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c+d*f*m;break;case"YZX":this._x=d*h*c+l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c-d*f*m;break;case"XZY":this._x=d*h*c-l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c+d*f*m;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(a-l)*f,this._z=(n-r)*f}else if(i>s&&i>c){let f=2*Math.sqrt(1+i-s-c);this._w=(h-o)/f,this._x=.25*f,this._y=(r+n)/f,this._z=(a+l)/f}else if(s>c){let f=2*Math.sqrt(1+s-i-c);this._w=(a-l)/f,this._x=(r+n)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+c-i-s);this._w=(n-r)/f,this._x=(a+l)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),h=2*(s*t-a*r),c=2*(a*i-n*t);return this.x=t+o*l+n*c-s*h,this.y=i+o*h+s*l-a*c,this.z=r+o*c+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return no.copy(this).projectOnVector(e),this.sub(no)}reflect(e){return this.sub(no.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},no=new V,Bl=new Lr,_t=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],h=i[4],c=i[7],d=i[2],f=i[5],m=i[8],u=r[0],x=r[3],v=r[6],g=r[1],S=r[4],b=r[7],M=r[2],E=r[5],R=r[8];return a[0]=n*u+s*g+o*M,a[3]=n*x+s*S+o*E,a[6]=n*v+s*b+o*R,a[1]=l*u+h*g+c*M,a[4]=l*x+h*S+c*E,a[7]=l*v+h*b+c*R,a[2]=d*u+f*g+m*M,a[5]=d*x+f*S+m*E,a[8]=d*v+f*b+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-i*a*h+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],c=h*n-s*l,d=s*o-h*a,f=l*a-n*o,m=t*c+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/m;return e[0]=c*u,e[1]=(r*l-h*i)*u,e[2]=(s*i-r*n)*u,e[3]=d*u,e[4]=(h*t-r*o)*u,e[5]=(r*a-s*t)*u,e[6]=f*u,e[7]=(i*o-l*t)*u,e[8]=(n*t-i*a)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(so.makeScale(e,t)),this}rotate(e){return zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(so.makeRotation(-e)),this}translate(e,t){return zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},so=new _t,zl=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),At=Ym(),pu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ca===void 0&&(Ca=is("canvas")),Ca.width=e.width,Ca.height=e.height;let r=Ca.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ca}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=is("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=vr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fu=0,oo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=va(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(il(r[n].image)):a.push(il(r[n]))}else a=il(r);i.url=a}return t||(e.images[this.uuid]=i),i}},mu=0,lo=new V,wi=class $o extends Pr{constructor(t=$o.DEFAULT_IMAGE,i=$o.DEFAULT_MAPPING,r=Qi,a=Qi,n=mi,s=jr,o=qi,l=vi,h=$o.DEFAULT_ANISOTROPY,c=ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=va(),this.name="",this.source=new oo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lo).x}get height(){return this.source.getSize(lo).y}get depth(){return this.source.getSize(lo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ft(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ft(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Qi:t.x=t.x<0?0:1;break;case ms:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Qi:t.y=t.y<0?0:1;break;case ms:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}},wi.DEFAULT_IMAGE=null,wi.DEFAULT_MAPPING=yl,wi.DEFAULT_ANISOTROPY=1,Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],c=n[5],d=n[9],f=n[2],m=n[6],u=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-f)<.01&&Math.abs(d-m)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+f)<.1&&Math.abs(d+m)<.1&&Math.abs(s+c+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(s+1)/2,g=(c+1)/2,S=(u+1)/2,b=(o+h)/4,M=(l+f)/4,E=(d+m)/4;return v>g&&v>S?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=b/i,a=M/i):g>S?g<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(g),i=b/r,a=E/r):S<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(S),i=M/a,r=E/a),this.set(i,r,a,t),this}let x=Math.sqrt((m-d)*(m-d)+(l-f)*(l-f)+(h-o)*(h-o));return Math.abs(x)<.001&&(x=1),this.x=(m-d)/x,this.y=(l-f)/x,this.z=(h-o)/x,this.w=Math.acos((s+c+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gu=class extends Pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new wi({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:mi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new oo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends gu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},kl=class extends wi{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},vu=class extends wi{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Ut=class _m{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,c,d,f,m,u,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,d,f,m,u,x,v)}set(t,i,r,a,n,s,o,l,h,c,d,f,m,u,x,v){let g=this.elements;return g[0]=t,g[4]=i,g[8]=r,g[12]=a,g[1]=n,g[5]=s,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=f,g[3]=m,g[7]=u,g[11]=x,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _m().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Kr.setFromMatrixColumn(t,0).length(),n=1/Kr.setFromMatrixColumn(t,1).length(),s=1/Kr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let f=s*c,m=s*d,u=o*c,x=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=m+u*h,i[5]=f-x*h,i[9]=-o*l,i[2]=x-f*h,i[6]=u+m*h,i[10]=s*l}else if(t.order==="YXZ"){let f=l*c,m=l*d,u=h*c,x=h*d;i[0]=f+x*o,i[4]=u*o-m,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=m*o-u,i[6]=x+f*o,i[10]=s*l}else if(t.order==="ZXY"){let f=l*c,m=l*d,u=h*c,x=h*d;i[0]=f-x*o,i[4]=-s*d,i[8]=u+m*o,i[1]=m+u*o,i[5]=s*c,i[9]=x-f*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let f=s*c,m=s*d,u=o*c,x=o*d;i[0]=l*c,i[4]=u*h-m,i[8]=f*h+x,i[1]=l*d,i[5]=x*h+f,i[9]=m*h-u,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let f=s*l,m=s*h,u=o*l,x=o*h;i[0]=l*c,i[4]=x-f*d,i[8]=u*d+m,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=m*d+u,i[10]=f-x*d}else if(t.order==="XZY"){let f=s*l,m=s*h,u=o*l,x=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=f*d+x,i[5]=s*c,i[9]=m*d-u,i[2]=u*d-m,i[6]=o*c,i[10]=x*d+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,xu)}lookAt(t,i,r){let a=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),xr.crossVectors(r,_i),xr.lengthSq()===0&&(Math.abs(r.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),xr.crossVectors(r,_i)),xr.normalize(),_n.crossVectors(_i,xr),a[0]=xr.x,a[4]=_n.x,a[8]=_i.x,a[1]=xr.y,a[5]=_n.y,a[9]=_i.y,a[2]=xr.z,a[6]=_n.z,a[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],f=r[9],m=r[13],u=r[2],x=r[6],v=r[10],g=r[14],S=r[3],b=r[7],M=r[11],E=r[15],R=a[0],p=a[4],y=a[8],P=a[12],C=a[1],L=a[5],B=a[9],z=a[13],O=a[2],q=a[6],J=a[10],k=a[14],he=a[3],ee=a[7],Y=a[11],ye=a[15];return n[0]=s*R+o*C+l*O+h*he,n[4]=s*p+o*L+l*q+h*ee,n[8]=s*y+o*B+l*J+h*Y,n[12]=s*P+o*z+l*k+h*ye,n[1]=c*R+d*C+f*O+m*he,n[5]=c*p+d*L+f*q+m*ee,n[9]=c*y+d*B+f*J+m*Y,n[13]=c*P+d*z+f*k+m*ye,n[2]=u*R+x*C+v*O+g*he,n[6]=u*p+x*L+v*q+g*ee,n[10]=u*y+x*B+v*J+g*Y,n[14]=u*P+x*z+v*k+g*ye,n[3]=S*R+b*C+M*O+E*he,n[7]=S*p+b*L+M*q+E*ee,n[11]=S*y+b*B+M*J+E*Y,n[15]=S*P+b*z+M*k+E*ye,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],f=t[10],m=t[14],u=t[3],x=t[7],v=t[11],g=t[15],S=l*m-h*f,b=o*m-h*d,M=o*f-l*d,E=s*m-h*c,R=s*f-l*c,p=s*d-o*c;return i*(x*S-v*b+g*M)-r*(u*S-v*E+g*R)+a*(u*b-x*E+g*p)-n*(u*M-x*R+v*p)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],f=t[10],m=t[11],u=t[12],x=t[13],v=t[14],g=t[15],S=i*o-r*s,b=i*l-a*s,M=i*h-n*s,E=r*l-a*o,R=r*h-n*o,p=a*h-n*l,y=c*x-d*u,P=c*v-f*u,C=c*g-m*u,L=d*v-f*x,B=d*g-m*x,z=f*g-m*v,O=S*z-b*B+M*L+E*C-R*P+p*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/O;return t[0]=(o*z-l*B+h*L)*q,t[1]=(a*B-r*z-n*L)*q,t[2]=(x*p-v*R+g*E)*q,t[3]=(f*R-d*p-m*E)*q,t[4]=(l*C-s*z-h*P)*q,t[5]=(i*z-a*C+n*P)*q,t[6]=(v*M-u*p-g*b)*q,t[7]=(c*p-f*M+m*b)*q,t[8]=(s*B-o*C+h*y)*q,t[9]=(r*C-i*B-n*y)*q,t[10]=(u*R-x*M+g*S)*q,t[11]=(d*M-c*R-m*S)*q,t[12]=(o*P-s*L-l*y)*q,t[13]=(i*L-r*P+a*y)*q,t[14]=(x*b-u*E-v*S)*q,t[15]=(c*E-d*b+f*S)*q,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,d=o+o,f=n*h,m=n*c,u=n*d,x=s*c,v=s*d,g=o*d,S=l*h,b=l*c,M=l*d,E=r.x,R=r.y,p=r.z;return a[0]=(1-(x+g))*E,a[1]=(m+M)*E,a[2]=(u-b)*E,a[3]=0,a[4]=(m-M)*R,a[5]=(1-(f+g))*R,a[6]=(v+S)*R,a[7]=0,a[8]=(u+b)*p,a[9]=(v-S)*p,a[10]=(1-(f+x))*p,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Kr.set(a[0],a[1],a[2]).length(),o=Kr.set(a[4],a[5],a[6]).length(),l=Kr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Ii.copy(this);let h=1/s,c=1/o,d=1/l;return Ii.elements[0]*=h,Ii.elements[1]*=h,Ii.elements[2]*=h,Ii.elements[4]*=c,Ii.elements[5]*=c,Ii.elements[6]*=c,Ii.elements[8]*=d,Ii.elements[9]*=d,Ii.elements[10]*=d,i.setFromRotationMatrix(Ii),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Li,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),f=(i+t)/(i-t),m=(r+a)/(r-a),u,x;if(l)u=n/(s-n),x=s*n/(s-n);else if(o===Li)u=-(s+n)/(s-n),x=-2*s*n/(s-n);else if(o===Ra)u=-s/(s-n),x=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Li,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),f=-(i+t)/(i-t),m=-(r+a)/(r-a),u,x;if(l)u=1/(s-n),x=s/(s-n);else if(o===Li)u=-2/(s-n),x=-(s+n)/(s-n);else if(o===Ra)u=-1/(s-n),x=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=u,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Kr=new V,Ii=new Ut,_u=new V(0,0,0),xu=new V(1,1,1),xr=new V,_n=new V,_i=new V,ql=new Ut,Hl=new Lr,Zr=class xm{constructor(t=0,i=0,r=0,a=xm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],f=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ql,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},Zr.DEFAULT_ORDER="XYZ",Gl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mu=0,Wl=new V,$r=new Lr,rr=new Ut,xn=new V,Pa=new V,yu=new V,Su=new Lr,Xl=new V(1,0,0),jl=new V(0,1,0),Yl=new V(0,0,1),Jl={type:"added"},bu={type:"removed"},Qr={type:"childadded",child:null},ho={type:"childremoved",child:null},co=!0,uo=!0,Zt=class Mm extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=va(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mm.DEFAULT_UP.clone();let t=new V,i=new Zr,r=new Lr,a=new V(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ut},normalMatrix:{value:new _t}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=co,this.matrixWorldAutoUpdate=uo,this.matrixWorldNeedsUpdate=!1,this.layers=new Gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return $r.setFromAxisAngle(t,i),this.quaternion.multiply($r),this}rotateOnWorldAxis(t,i){return $r.setFromAxisAngle(t,i),this.quaternion.premultiply($r),this}rotateX(t){return this.rotateOnAxis(Xl,t)}rotateY(t){return this.rotateOnAxis(jl,t)}rotateZ(t){return this.rotateOnAxis(Yl,t)}translateOnAxis(t,i){return Wl.copy(t).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Xl,t)}translateY(t){return this.translateOnAxis(jl,t)}translateZ(t){return this.translateOnAxis(Yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?xn.copy(t):xn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rr.lookAt(Pa,xn,this.up):rr.lookAt(xn,Pa,this.up),this.quaternion.setFromRotationMatrix(rr),a&&(rr.extractRotation(a.matrixWorld),$r.setFromRotationMatrix(rr),this.quaternion.premultiply($r.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(mt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(bu),ho.child=t,this.dispatchEvent(ho),ho.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rr.multiply(t.parent.matrixWorld)),t.applyMatrix4(rr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,t,yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,Su,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),f=s(t.skeletons),m=s(t.animations),u=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),f.length>0&&(r.skeletons=f),m.length>0&&(r.animations=m),u.length>0&&(r.nodes=u)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),co}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),co=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uo=t}},Zt.DEFAULT_UP=new V(0,1,0),Ct=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tu={type:"move"},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let u of e.hand.values()){let x=t.getJointPose(u,i),v=this._getHandJoint(l,u);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Tu)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Kl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Ir={h:0,s:0,l:0},$e=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=Wm(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=rl(n,a,e+1/3),this.g=rl(n,a,e),this.b=rl(n,a,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(a){a!==void 0&&parseFloat(a)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=Kl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return At.workingToColorSpace(li.copy(this),e),Math.round(Tt(li.r*255,0,255))*65536+Math.round(Tt(li.g*255,0,255))*256+Math.round(Tt(li.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(li.copy(this),t);let i=li.r,r=li.g,a=li.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=jt){At.workingToColorSpace(li.copy(this),e);let t=li.r,i=li.g,r=li.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(Ir),Ni.s===0&&(Ni.h=Ir.h),Ir.s===0&&(Ir.h=Ni.h);let i=Qo(Ni.h,Ir.h,t),r=Qo(Ni.s,Ir.s,t),a=Qo(Ni.l,Ir.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},li=new $e,$e.NAMES=Kl,Eu=class ym{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new $e(t),this.density=i}clone(){return new ym(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},Zl=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zr,this.environmentIntensity=1,this.environmentRotation=new Zr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new V,ar=new V,fo=new V,nr=new V,ea=new V,ta=new V,$l=new V,mo=new V,go=new V,vo=new V,_o=new Ot,xo=new Ot,Mo=new Ot,Ql=class $a{constructor(t=new V,i=new V,r=new V){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Di.subVectors(t,i),a.cross(Di);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Di.subVectors(a,i),ar.subVectors(r,i),fo.subVectors(t,i);let s=Di.dot(Di),o=Di.dot(ar),l=Di.dot(fo),h=ar.dot(ar),c=ar.dot(fo),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let f=1/d,m=(h*l-o*c)*f,u=(s*c-o*l)*f;return n.set(1-m-u,u,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,nr)===null?!1:nr.x>=0&&nr.y>=0&&nr.x+nr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,nr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,nr.x),l.addScaledVector(s,nr.y),l.addScaledVector(o,nr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return _o.setScalar(0),xo.setScalar(0),Mo.setScalar(0),_o.fromBufferAttribute(t,i),xo.fromBufferAttribute(t,r),Mo.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(_o,n.x),s.addScaledVector(xo,n.y),s.addScaledVector(Mo,n.z),s}static isFrontFacing(t,i,r,a){return Di.subVectors(r,i),ar.subVectors(t,i),Di.cross(ar).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Di.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Di.cross(ar).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $a.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return $a.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return $a.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return $a.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $a.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;ea.subVectors(a,r),ta.subVectors(n,r),mo.subVectors(t,r);let l=ea.dot(mo),h=ta.dot(mo);if(l<=0&&h<=0)return i.copy(r);go.subVectors(t,a);let c=ea.dot(go),d=ta.dot(go);if(c>=0&&d<=c)return i.copy(a);let f=l*d-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(ea,s);vo.subVectors(t,n);let m=ea.dot(vo),u=ta.dot(vo);if(u>=0&&m<=u)return i.copy(n);let x=m*h-l*u;if(x<=0&&h>=0&&u<=0)return o=h/(h-u),i.copy(r).addScaledVector(ta,o);let v=c*u-m*d;if(v<=0&&d-c>=0&&m-u>=0)return $l.subVectors(n,a),o=(d-c)/(d-c+(m-u)),i.copy(a).addScaledVector($l,o);let g=1/(v+x+f);return s=x*g,o=f*g,i.copy(r).addScaledVector(ea,s).addScaledVector(ta,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nr=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Ui):Ui.fromBufferAttribute(a,n),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mn.copy(i.boundingBox)),Mn.applyMatrix4(e.matrixWorld),this.union(Mn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(La),yn.subVectors(this.max,La),ia.subVectors(e.a,La),ra.subVectors(e.b,La),aa.subVectors(e.c,La),!al(wu,ia,ra,aa,yn)))return!1;Mr.subVectors(ra,ia),yr.subVectors(aa,ra),Dr.subVectors(ia,aa);let t=[0,-Mr.z,Mr.y,0,-yr.z,yr.y,0,-Dr.z,Dr.y,Mr.z,0,-Mr.x,yr.z,0,-yr.x,Dr.z,0,-Dr.x,-Mr.y,Mr.x,0,-yr.y,yr.x,0,-Dr.y,Dr.x,0];return al(t,ia,ra,aa,yn)?(Sn.crossVectors(Mr,yr),t=[Sn.x,Sn.y,Sn.z],al(t,ia,ra,aa,yn)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},sr=[new V,new V,new V,new V,new V,new V,new V,new V],Ui=new V,Mn=new Nr,ia=new V,ra=new V,aa=new V,Mr=new V,yr=new V,Dr=new V,La=new V,yn=new V,Sn=new V,Ur=new V,wu=[1,0,0,0,1,0,0,0,1],Yt=new V,bn=new Ee,Au=0,xi=class extends Pr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Au++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hu,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?tl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix3(e),this.setXY(t,bn.x,bn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jm(e,this.array)}},eh=class extends xi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},th=class extends xi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Mt=class extends xi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Ru=new Nr,Ia=new V,yo=new V,na=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Ru.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(yo)),this.expandByPoint(Ia.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cu=0,Ai=new Ut,So=new Zt,sa=new V,Mi=new Nr,Na=new Nr,Hi=new V,Tn=new V,En=new V,Gt=class Sm extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=va(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(km(t)?th:eh)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new _t().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,i,r){return Ai.makeTranslation(t,i,r),this.applyMatrix4(Ai),this}scale(t,i,r){return Ai.makeScale(t,i,r),this.applyMatrix4(Ai),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(sa).negate(),this.translate(sa.x,sa.y,sa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Mt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nr);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Mi.setFromBufferAttribute(n),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,Mi.min),En.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Tn),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let r=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Na.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(Mi.min,Na.min),En.addVectors(Mi.max,Na.max),Mi.expandByPoint(Tn),Mi.expandByPoint(En)):(Mi.expandByPoint(Na.min),Mi.expandByPoint(Na.max))}Mi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Hi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Hi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Hi.fromBufferAttribute(o,h),l&&(sa.fromBufferAttribute(t,h),Hi.add(sa)),a=Math.max(a,r.distanceToSquared(Hi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new xi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let P=0;P<r.count;P++)o[P]=new V,l[P]=new V;let c=new V,d=new V,f=new V,m=new Ee,u=new Ee,x=new Ee,v=new V,g=new V;function S(P,C,L){h[P]=h[C]=h[L]=1,c.fromBufferAttribute(r,P),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,L),m.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),x.fromBufferAttribute(n,L),d.sub(c),f.sub(c),u.sub(m),x.sub(m);let B=1/(u.x*x.y-x.x*u.y);isFinite(B)&&(v.copy(d).multiplyScalar(x.y).addScaledVector(f,-u.y).multiplyScalar(B),g.copy(f).multiplyScalar(u.x).addScaledVector(d,-x.x).multiplyScalar(B),o[P].add(v),o[C].add(v),o[L].add(v),l[P].add(g),l[C].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,C=b.length;P<C;++P){let L=b[P],B=L.start,z=L.count;for(let O=B,q=Math.min(t.count,B+z);O<q;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new V,E=new V,R=new V,p=new V;function y(P){R.fromBufferAttribute(a,P),p.copy(R);let C=o[P];M.copy(C),M.sub(R.multiplyScalar(R.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),E.crossVectors(p,C);let L=E.dot(l[P])<0?-1:1;s.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,C=r.count;P<C;++P)h[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new xi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let f=0,m=r.count;f<m;f++)r.setXYZ(f,0,0,0);let a=new V,n=new V,s=new V,o=new V,l=new V,h=new V,c=new V,d=new V;if(t)for(let f=0,m=t.count;f<m;f+=3){let u=t.getX(f+0),x=t.getX(f+1),v=t.getX(f+2);a.fromBufferAttribute(i,u),n.fromBufferAttribute(i,x),s.fromBufferAttribute(i,v),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,u),l.fromBufferAttribute(r,x),h.fromBufferAttribute(r,v),o.add(c),l.add(c),h.add(c),r.setXYZ(u,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=i.count;f<m;f+=3)a.fromBufferAttribute(i,f+0),n.fromBufferAttribute(i,f+1),s.fromBufferAttribute(i,f+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(f+0,c.x,c.y,c.z),r.setXYZ(f+1,c.x,c.y,c.z),r.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Hi.fromBufferAttribute(t,i),Hi.normalize(),t.setXYZ(i,Hi.x,Hi.y,Hi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,f=new h.constructor(l.length*c),m=0,u=0;for(let x=0,v=l.length;x<v;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*c;for(let g=0;g<c;g++)f[u++]=h[m++]}return new xi(f,c,d)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Sm,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let f=h[c],m=t(f,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let f=0,m=d.length;f<m;f++)c.push(d[f].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=new V,Pu=new V,Lu=new _t,or=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=bo.subVectors(i,t).cross(Pu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(bo),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Lu.getNormalMatrix(e),r=this.coplanarPoint(bo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Iu=0,oa=class extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=va(),this.name="",this.type="Material",this.blending=Ta,this.side=wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=dl,this.blendEquation=Xr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ro,this.stencilZFail=ro,this.stencilZPass=ro,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new $e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new or().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},lr=new V,To=new V,wn=new V,An=new V,ih=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lr.copy(this.origin).addScaledVector(this.direction,t),lr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){To.copy(e).add(t).multiplyScalar(.5),wn.copy(t).sub(e).normalize(),An.copy(this.origin).sub(To);let a=e.distanceTo(t)*.5,n=-this.direction.dot(wn),s=An.dot(this.direction),o=-An.dot(wn),l=An.lengthSq(),h=Math.abs(1-n*n),c,d,f,m;if(h>0)if(c=n*o-s,d=n*s-o,m=a*h,c>=0)if(d>=-m)if(d<=m){let u=1/h;c*=u,d*=u,f=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;else d<=-m?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),f=-c*c+d*(d+2*o)+l):d<=m?(c=0,d=Math.min(Math.max(-a,-o),a),f=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),f=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(To).addScaledVector(wn,d),f}intersectSphere(e,t){if(e.radius<0)return null;lr.subVectors(e.center,this.origin);let i=lr.dot(this.direction),r=lr.dot(lr)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,lr)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,f=e.z-n.z,m=t.x-n.x,u=t.y-n.y,x=t.z-n.z,v=i.x-n.x,g=i.y-n.y,S=i.z-n.z,b=Math.abs(o),M=Math.abs(l),E=Math.abs(h),R,p,y,P,C,L,B,z,O,q,J,k;if(b>=M&&b>=E?(y=o,L=c,O=m,k=v,o>=0?(R=l,p=h,P=d,C=f,B=u,z=x,q=g,J=S):(R=h,p=l,P=f,C=d,B=x,z=u,q=S,J=g)):M>=E?(y=l,L=d,O=u,k=g,l>=0?(R=h,p=o,P=f,C=c,B=x,z=m,q=S,J=v):(R=o,p=h,P=c,C=f,B=m,z=x,q=v,J=S)):(y=h,L=f,O=x,k=S,h>=0?(R=o,p=l,P=c,C=d,B=m,z=u,q=v,J=g):(R=l,p=o,P=d,C=c,B=u,z=m,q=g,J=v)),y===0)return null;let he=R/y,ee=p/y,Y=1/y,ye=P-he*L,ve=C-ee*L,ae=B-he*O,ue=z-ee*O,Be=q-he*k,Ke=J-ee*k,Qe=Be*ue-Ke*ae,Le=ye*Ke-ve*Be,pt=ae*ve-ue*ye;if(r){if(Qe<0||Le<0||pt<0)return null}else if((Qe<0||Le<0||pt<0)&&(Qe>0||Le>0||pt>0))return null;let lt=Qe+Le+pt;if(lt===0)return null;let Ie=Y*(Qe*L+Le*O+pt*k);return(lt>0?Ie<0:Ie>0)?null:this.at(Ie/lt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yi=class extends oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zr,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rh=new Ut,Or=new ih,Rn=new na,ah=new V,Cn=new V,Pn=new V,Ln=new V,nh=new V,sh=new V,oh=new V,In=new Ee,Nn=new Ee,Dn=new Ee,Eo=new Ot,Un=new Ot,lh=new V,On=new V,zt=class extends Zt{constructor(e=new Gt,t=new yi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){Un.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=o[l];c!==0&&(Eo.fromBufferAttribute(n[l],t),s?Un.addScaledVector(Eo,c):Un.addScaledVector(Eo.sub(i),c))}i.add(Un)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rn.copy(i.boundingSphere),Rn.applyMatrix4(a),Or.copy(e.ray).recast(e.near),!(Rn.containsPoint(Or.origin)===!1&&(Or.intersectSphere(Rn,ah)===null||Or.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(rh.copy(a).invert(),Or.copy(e.ray).applyMatrix4(rh),!(i.boundingBox!==null&&Or.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Or)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,u=d.length;m<u;m++){let x=d[m],v=n[x.materialIndex],g=Math.max(x.start,f.start),S=Math.min(s.count,Math.min(x.start+x.count,f.start+f.count));for(let b=g,M=S;b<M;b+=3){let E=s.getX(b),R=s.getX(b+1),p=s.getX(b+2);r=rs(this,v,e,i,l,h,c,E,R,p),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),u=Math.min(s.count,f.start+f.count);for(let x=m,v=u;x<v;x+=3){let g=s.getX(x),S=s.getX(x+1),b=s.getX(x+2);r=rs(this,n,e,i,l,h,c,g,S,b),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,u=d.length;m<u;m++){let x=d[m],v=n[x.materialIndex],g=Math.max(x.start,f.start),S=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let b=g,M=S;b<M;b+=3){let E=b,R=b+1,p=b+2;r=rs(this,v,e,i,l,h,c,E,R,p),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),u=Math.min(o.count,f.start+f.count);for(let x=m,v=u;x<v;x+=3){let g=x,S=x+1,b=x+2;r=rs(this,n,e,i,l,h,c,g,S,b),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}},hh=class extends wi{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Ht,h=Ht,c,d){super(null,n,s,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fr=class extends xi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},la=new Ut,ch=new Ut,Fn=[],uh=new Nr,Nu=new Ut,Da=new zt,Ua=new na,ha=class extends zt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Nu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Nr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),uh.copy(e.boundingBox).applyMatrix4(la),this.boundingBox.union(uh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,la),Ua.copy(e.boundingSphere).applyMatrix4(la),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,la),ch.multiplyMatrices(i,la),Da.matrixWorld=ch,Da.raycast(e,Fn);for(let n=0,s=Fn.length;n<s;n++){let o=Fn[n];o.instanceId=a,o.object=this,t.push(o)}Fn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(r*this.count),r,this.count,Ms,Ei));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Br=new na,Du=new Ee(.5,.5),Bn=new V,Oa=class{constructor(e=new or,t=new or,i=new or,r=new or,a=new or,n=new or){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],f=a[7],m=a[8],u=a[9],x=a[10],v=a[11],g=a[12],S=a[13],b=a[14],M=a[15];if(r[0].setComponents(l-n,f-h,v-m,M-g).normalize(),r[1].setComponents(l+n,f+h,v+m,M+g).normalize(),r[2].setComponents(l+s,f+c,v+u,M+S).normalize(),r[3].setComponents(l-s,f-c,v-u,M-S).normalize(),i)r[4].setComponents(o,d,x,b).normalize(),r[5].setComponents(l-o,f-d,v-x,M-b).normalize();else if(r[4].setComponents(l-o,f-d,v-x,M-b).normalize(),t===Li)r[5].setComponents(l+o,f+d,v+x,M+b).normalize();else if(t===Ra)r[5].setComponents(o,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Br)}intersectsSprite(e){Br.center.set(0,0,0);let t=Du.distanceTo(e.center);return Br.radius=.7071067811865476+t,Br.applyMatrix4(e.matrixWorld),this.intersectsSphere(Br)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Bn.x=r.normal.x>0?e.max.x:e.min.x,Bn.y=r.normal.y>0?e.max.y:e.min.y,Bn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dh=new Ut,Uu=class bm{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];dh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Oa),r[a].setFromProjectionMatrix(dh,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Oa),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new bm().copy(this)}},Ou=class extends oa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ph=new Ut,wo=new ih,zn=new na,Vn=new V,Ao=class extends Zt{constructor(e=new Gt,t=new Ou){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zn.copy(i.boundingSphere),zn.applyMatrix4(r),zn.radius+=a,e.ray.intersectsSphere(zn)===!1)return;ph.copy(r).invert(),wo.copy(e.ray).applyMatrix4(ph);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let f=c,m=d;f<m;f++){let u=l.getX(f);Vn.fromBufferAttribute(h,u),gc(Vn,u,o,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let f=c,m=d;f<m;f++)Vn.fromBufferAttribute(h,f),gc(Vn,f,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}},fh=class extends wi{constructor(e=[],t=_r,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hr=class extends wi{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ca=class extends wi{constructor(e,t,i=ki,r,a,n,s=Ht,o=Ht,l,h=er,c=1){if(h!==er&&h!==tr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new oo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mh=class extends ca{constructor(e,t=ki,i=_r,r,a,n=Ht,s=Ht,o,l=er){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},gh=class extends wi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jt=class Tm extends Gt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],f=0,m=0;u("z","y","x",-1,-1,r,i,t,s,n,0),u("z","y","x",1,-1,r,i,-t,s,n,1),u("x","z","y",1,1,t,r,i,a,s,2),u("x","z","y",1,-1,t,r,-i,a,s,3),u("x","y","z",1,-1,t,i,r,a,n,4),u("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(d,2));function u(x,v,g,S,b,M,E,R,p,y,P){let C=M/p,L=E/y,B=M/2,z=E/2,O=R/2,q=p+1,J=y+1,k=0,he=0,ee=new V;for(let Y=0;Y<J;Y++){let ye=Y*L-z;for(let ve=0;ve<q;ve++){let ae=ve*C-B;ee[x]=ae*S,ee[v]=ye*b,ee[g]=O,h.push(ee.x,ee.y,ee.z),ee[x]=0,ee[v]=0,ee[g]=R>0?1:-1,c.push(ee.x,ee.y,ee.z),d.push(ve/p),d.push(1-Y/y),k+=1}}for(let Y=0;Y<y;Y++)for(let ye=0;ye<p;ye++){let ve=f+ye+q*Y,ae=f+ye+q*(Y+1),ue=f+(ye+1)+q*(Y+1),Be=f+(ye+1)+q*Y;l.push(ve,ae,Be),l.push(ae,ue,Be),he+=6}o.addGroup(m,he,P),m+=he,f+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Fu=class Em extends Gt{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=i/2,d=Math.PI/2*t,f=i,m=2*d+f,u=r*2+n,x=a+1,v=new V,g=new V;for(let S=0;S<=u;S++){let b=0,M=0,E=0,R=0;if(S<=r){let P=S/r,C=P*Math.PI/2;M=-c-t*Math.cos(C),E=t*Math.sin(C),R=-t*Math.cos(C),b=P*d}else if(S<=r+n){let P=(S-r)/n;M=-c+P*i,E=t,R=0,b=d+P*f}else{let P=(S-r-n)/r,C=P*Math.PI/2;M=c+t*Math.sin(C),E=t*Math.cos(C),R=t*Math.sin(C),b=d+f+P*d}let p=Math.max(0,Math.min(1,b/m)),y=0;S===0?y=-.5/a:S===u&&(y=.5/a);for(let P=0;P<=a;P++){let C=P/a,L=C*Math.PI*2,B=Math.sin(L),z=Math.cos(L);g.x=-E*z,g.y=M,g.z=E*B,o.push(g.x,g.y,g.z),v.set(-E*z,R,E*B),v.normalize(),l.push(v.x,v.y,v.z),h.push(C+y,p)}if(S>0){let P=(S-1)*x;for(let C=0;C<a;C++){let L=P+C,B=P+C+1,z=S*x+C,O=S*x+C+1;s.push(L,B,z),s.push(B,O,z)}}}this.setIndex(s),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Em(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},vh=class wm extends Gt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new V,c=new Ee;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=i;d++,f+=3){let m=r+d/i*a;h.x=t*Math.cos(m),h.y=t*Math.sin(m),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[f]/t+1)/2,c.y=(s[f+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wm(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ut=class Am extends Gt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],f=[],m=[],u=0,x=[],v=r/2,g=0;S(),s===!1&&(t>0&&b(!0),i>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function S(){let M=new V,E=new V,R=0,p=(i-t)/r;for(let y=0;y<=n;y++){let P=[],C=y/n,L=C*(i-t)+t;for(let B=0;B<=a;B++){let z=B/a,O=z*l+o,q=Math.sin(O),J=Math.cos(O);E.x=L*q,E.y=-C*r+v,E.z=L*J,d.push(E.x,E.y,E.z),M.set(q,p,J).normalize(),f.push(M.x,M.y,M.z),m.push(z,1-C),P.push(u++)}x.push(P)}for(let y=0;y<a;y++)for(let P=0;P<n;P++){let C=x[P][y],L=x[P+1][y],B=x[P+1][y+1],z=x[P][y+1];(t>0||P!==0)&&(c.push(C,L,z),R+=3),(i>0||P!==n-1)&&(c.push(L,B,z),R+=3)}h.addGroup(g,R,0),g+=R}function b(M){let E=u,R=new Ee,p=new V,y=0,P=M===!0?t:i,C=M===!0?1:-1;for(let B=1;B<=a;B++)d.push(0,v*C,0),f.push(0,C,0),m.push(.5,.5),u++;let L=u;for(let B=0;B<=a;B++){let z=B/a*l+o,O=Math.cos(z),q=Math.sin(z);p.x=P*q,p.y=v*C,p.z=P*O,d.push(p.x,p.y,p.z),f.push(0,C,0),R.x=O*.5+.5,R.y=q*.5*C+.5,m.push(R.x,R.y),u++}for(let B=0;B<a;B++){let z=E+B,O=L+B;M===!0?c.push(O,O+1,z):c.push(O+1,O,z),y+=3}h.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Am(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bu=class Rm extends Gt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Mt(n,3)),this.setAttribute("normal",new Mt(n.slice(),3)),this.setAttribute("uv",new Mt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let b=new V,M=new V,E=new V;for(let R=0;R<i.length;R+=3)m(i[R+0],b),m(i[R+1],M),m(i[R+2],E),l(b,M,E,S)}function l(S,b,M,E){let R=E+1,p=[];for(let y=0;y<=R;y++){p[y]=[];let P=S.clone().lerp(M,y/R),C=b.clone().lerp(M,y/R),L=R-y;for(let B=0;B<=L;B++)B===0&&y===R?p[y][B]=P:p[y][B]=P.clone().lerp(C,B/L)}for(let y=0;y<R;y++)for(let P=0;P<2*(R-y)-1;P++){let C=Math.floor(P/2);P%2===0?(f(p[y][C+1]),f(p[y+1][C]),f(p[y][C])):(f(p[y][C+1]),f(p[y+1][C+1]),f(p[y+1][C]))}}function h(S){let b=new V;for(let M=0;M<n.length;M+=3)b.x=n[M+0],b.y=n[M+1],b.z=n[M+2],b.normalize().multiplyScalar(S),n[M+0]=b.x,n[M+1]=b.y,n[M+2]=b.z}function c(){let S=new V;for(let b=0;b<n.length;b+=3){S.x=n[b+0],S.y=n[b+1],S.z=n[b+2];let M=v(S)/2/Math.PI+.5,E=g(S)/Math.PI+.5;s.push(M,1-E)}u(),d()}function d(){for(let S=0;S<s.length;S+=6){let b=s[S+0],M=s[S+2],E=s[S+4],R=Math.max(b,M,E),p=Math.min(b,M,E);R>.9&&p<.1&&(b<.2&&(s[S+0]+=1),M<.2&&(s[S+2]+=1),E<.2&&(s[S+4]+=1))}}function f(S){n.push(S.x,S.y,S.z)}function m(S,b){let M=S*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function u(){let S=new V,b=new V,M=new V,E=new V,R=new Ee,p=new Ee,y=new Ee;for(let P=0,C=0;P<n.length;P+=9,C+=6){S.set(n[P+0],n[P+1],n[P+2]),b.set(n[P+3],n[P+4],n[P+5]),M.set(n[P+6],n[P+7],n[P+8]),R.set(s[C+0],s[C+1]),p.set(s[C+2],s[C+3]),y.set(s[C+4],s[C+5]),E.copy(S).add(b).add(M).divideScalar(3);let L=v(E);x(R,C+0,S,L),x(p,C+2,b,L),x(y,C+4,M,L)}}function x(S,b,M,E){E<0&&S.x===1&&(s[b]=S.x-1),M.x===0&&M.z===0&&(s[b]=E/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rm(t.vertices,t.indices,t.radius,t.detail)}},Gi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(n-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Ee:new V);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],a=[],n=[],s=new V,o=new Ut;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new V)}a[0]=new V,n[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),n[f]=n[f-1].clone(),s.crossVectors(r[f-1],r[f]),s.length()>Number.EPSILON){s.normalize();let m=Math.acos(Tt(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(o.makeRotationAxis(s,m))}n[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(Tt(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(o.makeRotationAxis(r[m],f*m)),n[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ro=class extends Gi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Ee){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,f=l-this.aY;o=d*h-f*c+this.aX,l=d*c+f*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},zu=class extends Ro{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}},_h=new V,xh=new V,Co=new nl,Po=new nl,Lo=new nl,Sr=class extends Gi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(xh.subVectors(r[0],r[1]).add(r[0]),l=xh);let c=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(_h.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=_h),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(c),f),u=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);u<1e-4&&(u=1),m<1e-4&&(m=u),x<1e-4&&(x=u),Co.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,m,u,x),Po.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,m,u,x),Lo.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,m,u,x)}else this.curveType==="catmullrom"&&(Co.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),Po.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),Lo.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(Co.calc(o),Po.calc(o),Lo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Mh=class extends Gi{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(tn(e,r.x,a.x,n.x,s.x),tn(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vu=class extends Gi{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(tn(e,r.x,a.x,n.x,s.x),tn(e,r.y,a.y,n.y,s.y),tn(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yh=class extends Gi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ku=class extends Gi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sh=class extends Gi{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(en(e,r.x,a.x,n.x),en(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bh=class extends Gi{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(en(e,r.x,a.x,n.x),en(e,r.y,a.y,n.y),en(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Th=class extends Gi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(vc(s,o.x,l.x,h.x,c.x),vc(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},kn=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:Sr,CubicBezierCurve:Mh,CubicBezierCurve3:Vu,EllipseCurve:Ro,LineCurve:yh,LineCurve3:ku,QuadraticBezierCurve:Sh,QuadraticBezierCurve3:bh,SplineCurve:Th}),qu=class extends Gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new kn[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},qn=class extends qu{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new yh(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new Sh(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Mh(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Th(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Ro(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Eh=class extends qn{constructor(e){super(e),this.uuid=va(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new qn().fromJSON(r))}return this}},Hu=class{static triangulate(e,t,i=2){return rg(e,t,i)}},Fa=class Cm{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Cm.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];bc(t),Tc(r,t);let s=t.length;i.forEach(bc);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Tc(r,i[l]);let o=Hu.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}},Gu=class Pm extends Gt{constructor(t=new Eh([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,f=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:.2,u=i.bevelSize!==void 0?i.bevelSize:m-.1,x=i.bevelOffset!==void 0?i.bevelOffset:0,v=i.bevelSegments!==void 0?i.bevelSegments:3,g=i.extrudePath,S=i.UVGenerator!==void 0?i.UVGenerator:Wu,b,M=!1,E,R,p,y;if(g){b=g.getSpacedPoints(c),M=!0,f=!1;let _e=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(c,_e),R=new V,p=new V,y=new V}f||(v=0,m=0,u=0,x=0);let P=o.extractPoints(h),C=P.shape,L=P.holes;!Fa.isClockWise(C)&&(C=C.reverse());for(let _e=0,Ae=L.length;_e<Ae;_e++){let Te=L[_e];Fa.isClockWise(Te)&&(L[_e]=Te.reverse())}function B(_e){let Ae=10000000000000001e-36,Te=_e[0];for(let Ue=1;Ue<=_e.length;Ue++){let Ze=Ue%_e.length,it=_e[Ze],rt=it.x-Te.x,we=it.y-Te.y,xt=rt*rt+we*we,yt=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Te.x),Math.abs(Te.y)),G=Ae*yt*yt;if(xt<=G){_e.splice(Ze,1),Ue--;continue}Te=it}}B(C),L.forEach(B);let z=L.length,O=C;for(let _e=0;_e<z;_e++){let Ae=L[_e];C=C.concat(Ae)}function q(_e,Ae,Te){return Ae||mt("ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Ae,Te)}let J=C.length;function k(_e,Ae,Te){let Ue,Ze,it,rt=_e.x-Ae.x,we=_e.y-Ae.y,xt=Te.x-_e.x,yt=Te.y-_e.y,G=rt*rt+we*we,K=rt*yt-we*xt;if(Math.abs(K)>Number.EPSILON){let le=Math.sqrt(G),Pe=Math.sqrt(xt*xt+yt*yt),re=Ae.x-we/le,xe=Ae.y+rt/le,fe=Te.x-yt/Pe,me=Te.y+xt/Pe,ct=((fe-re)*yt-(me-xe)*xt)/(rt*yt-we*xt);Ue=re+rt*ct-_e.x,Ze=xe+we*ct-_e.y;let I=Ue*Ue+Ze*Ze;if(I<=2)return new Ee(Ue,Ze);it=Math.sqrt(I/2)}else{let le=!1;rt>Number.EPSILON?xt>Number.EPSILON&&(le=!0):rt<-Number.EPSILON?xt<-Number.EPSILON&&(le=!0):Math.sign(we)===Math.sign(yt)&&(le=!0),le?(Ue=-we,Ze=rt,it=Math.sqrt(G)):(Ue=rt,Ze=we,it=Math.sqrt(G/2))}return new Ee(Ue/it,Ze/it)}let he=[];for(let _e=0,Ae=O.length,Te=Ae-1,Ue=_e+1;_e<Ae;_e++,Te++,Ue++)Te===Ae&&(Te=0),Ue===Ae&&(Ue=0),he[_e]=k(O[_e],O[Te],O[Ue]);let ee=[],Y,ye=he.concat();for(let _e=0,Ae=z;_e<Ae;_e++){let Te=L[_e];Y=[];for(let Ue=0,Ze=Te.length,it=Ze-1,rt=Ue+1;Ue<Ze;Ue++,it++,rt++)it===Ze&&(it=0),rt===Ze&&(rt=0),Y[Ue]=k(Te[Ue],Te[it],Te[rt]);ee.push(Y),ye=ye.concat(Y)}let ve;if(v===0)ve=Fa.triangulateShape(O,L);else{let _e=[],Ae=[];for(let Te=0;Te<v;Te++){let Ue=Te/v,Ze=m*Math.cos(Ue*Math.PI/2),it=u*Math.sin(Ue*Math.PI/2)+x;for(let rt=0,we=O.length;rt<we;rt++){let xt=q(O[rt],he[rt],it);Le(xt.x,xt.y,-Ze),Ue===0&&_e.push(xt)}for(let rt=0,we=z;rt<we;rt++){let xt=L[rt];Y=ee[rt];let yt=[];for(let G=0,K=xt.length;G<K;G++){let le=q(xt[G],Y[G],it);Le(le.x,le.y,-Ze),Ue===0&&yt.push(le)}Ue===0&&Ae.push(yt)}}ve=Fa.triangulateShape(_e,Ae)}let ae=ve.length,ue=u+x;for(let _e=0;_e<J;_e++){let Ae=f?q(C[_e],ye[_e],ue):C[_e];M?(p.copy(E.normals[0]).multiplyScalar(Ae.x),R.copy(E.binormals[0]).multiplyScalar(Ae.y),y.copy(b[0]).add(p).add(R),Le(y.x,y.y,y.z)):Le(Ae.x,Ae.y,0)}for(let _e=1;_e<=c;_e++)for(let Ae=0;Ae<J;Ae++){let Te=f?q(C[Ae],ye[Ae],ue):C[Ae];M?(p.copy(E.normals[_e]).multiplyScalar(Te.x),R.copy(E.binormals[_e]).multiplyScalar(Te.y),y.copy(b[_e]).add(p).add(R),Le(y.x,y.y,y.z)):Le(Te.x,Te.y,d/c*_e)}for(let _e=v-1;_e>=0;_e--){let Ae=_e/v,Te=m*Math.cos(Ae*Math.PI/2),Ue=u*Math.sin(Ae*Math.PI/2)+x;for(let Ze=0,it=O.length;Ze<it;Ze++){let rt=q(O[Ze],he[Ze],Ue);Le(rt.x,rt.y,d+Te)}for(let Ze=0,it=L.length;Ze<it;Ze++){let rt=L[Ze];Y=ee[Ze];for(let we=0,xt=rt.length;we<xt;we++){let yt=q(rt[we],Y[we],Ue);M?Le(yt.x,yt.y+b[c-1].y,b[c-1].x+Te):Le(yt.x,yt.y,d+Te)}}}Be(),Ke();function Be(){let _e=a.length/3;if(f){let Ae=0,Te=J*Ae;for(let Ue=0;Ue<ae;Ue++){let Ze=ve[Ue];pt(Ze[2]+Te,Ze[1]+Te,Ze[0]+Te)}Ae=c+v*2,Te=J*Ae;for(let Ue=0;Ue<ae;Ue++){let Ze=ve[Ue];pt(Ze[0]+Te,Ze[1]+Te,Ze[2]+Te)}}else{for(let Ae=0;Ae<ae;Ae++){let Te=ve[Ae];pt(Te[2],Te[1],Te[0])}for(let Ae=0;Ae<ae;Ae++){let Te=ve[Ae];pt(Te[0]+J*c,Te[1]+J*c,Te[2]+J*c)}}r.addGroup(_e,a.length/3-_e,0)}function Ke(){let _e=a.length/3,Ae=0;Qe(O,Ae),Ae+=O.length;for(let Te=0,Ue=L.length;Te<Ue;Te++){let Ze=L[Te];Qe(Ze,Ae),Ae+=Ze.length}r.addGroup(_e,a.length/3-_e,1)}function Qe(_e,Ae){let Te=_e.length;for(;--Te>=0;){let Ue=Te,Ze=Te-1;Ze<0&&(Ze=_e.length-1);for(let it=0,rt=c+v*2;it<rt;it++){let we=J*it,xt=J*(it+1),yt=Ae+Ue+we,G=Ae+Ze+we,K=Ae+Ze+xt,le=Ae+Ue+xt;lt(yt,G,K,le)}}}function Le(_e,Ae,Te){l.push(_e),l.push(Ae),l.push(Te)}function pt(_e,Ae,Te){Ie(_e),Ie(Ae),Ie(Te);let Ue=a.length/3,Ze=S.generateTopUV(r,a,Ue-3,Ue-2,Ue-1);qe(Ze[0]),qe(Ze[1]),qe(Ze[2])}function lt(_e,Ae,Te,Ue){Ie(_e),Ie(Ae),Ie(Ue),Ie(Ae),Ie(Te),Ie(Ue);let Ze=a.length/3,it=S.generateSideWallUV(r,a,Ze-6,Ze-3,Ze-2,Ze-1);qe(it[0]),qe(it[1]),qe(it[3]),qe(it[1]),qe(it[2]),qe(it[3])}function Ie(_e){a.push(l[_e*3+0]),a.push(l[_e*3+1]),a.push(l[_e*3+2])}function qe(_e){n.push(_e.x),n.push(_e.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Mg(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new kn[a.type]().fromJSON(a)),new Pm(r,t.options)}},Wu={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Ee(n,s),new Ee(o,l),new Ee(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],f=t[a*3],m=t[a*3+1],u=t[a*3+2],x=t[n*3],v=t[n*3+1],g=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Ee(s,1-l),new Ee(h,1-d),new Ee(f,1-u),new Ee(x,1-g)]:[new Ee(o,1-l),new Ee(c,1-d),new Ee(m,1-u),new Ee(v,1-g)]}},Hn=class Lm extends Bu{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Lm(t.radius,t.detail)}},wh=class Im extends Gt{constructor(t=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Tt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,d=new V,f=new Ee,m=new V,u=new V,x=new V,v=0,g=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:v=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,m.x=g*1,m.y=-v,m.z=g*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,m.x=g*1,m.y=-v,m.z=g*0,u.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(u)}for(let S=0;S<=i;S++){let b=r+S*c*a,M=Math.sin(b),E=Math.cos(b);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*M,d.y=t[R].y,d.z=t[R].x*E,s.push(d.x,d.y,d.z),f.x=S/i,f.y=R/(t.length-1),o.push(f.x,f.y);let p=l[3*R+0]*M,y=l[3*R+1],P=l[3*R+0]*E;h.push(p,y,P)}}for(let S=0;S<i;S++)for(let b=0;b<t.length-1;b++){let M=b+S*t.length,E=M,R=M+t.length,p=M+t.length+1,y=M+1;n.push(E,R,y),n.push(p,y,R)}this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Im(t.points,t.segments,t.phiStart,t.phiLength)}},hi=class Nm extends Gt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,f=i/l,m=[],u=[],x=[],v=[];for(let g=0;g<c;g++){let S=g*f-s;for(let b=0;b<h;b++){let M=b*d-n;u.push(M,-S,0),x.push(0,0,1),v.push(b/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let b=S+h*g,M=S+h*(g+1),E=S+1+h*(g+1),R=S+1+h*g;m.push(b,M,R),m.push(M,E,R)}this.setIndex(m),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nm(t.width,t.height,t.widthSegments,t.heightSegments)}},$t=class Dm extends Gt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new V,f=new V,m=[],u=[],x=[],v=[];for(let g=0;g<=r;g++){let S=[],b=g/r,M=s+b*o,E=t*Math.cos(M),R=Math.sqrt(t*t-E*E),p=0;g===0&&s===0?p=.5/i:g===r&&l===Math.PI&&(p=-.5/i);for(let y=0;y<=i;y++){let P=y/i,C=a+P*n;d.x=-R*Math.cos(C),d.y=E,d.z=R*Math.sin(C),u.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),v.push(P+p,1-b),S.push(h++)}c.push(S)}for(let g=0;g<r;g++)for(let S=0;S<i;S++){let b=c[g][S+1],M=c[g][S],E=c[g+1][S],R=c[g+1][S+1];(g!==0||s>0)&&m.push(b,M,R),(g!==r-1||l<Math.PI)&&m.push(M,E,R)}this.setIndex(m),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Gn=class Um extends Gt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],f=new V,m=new V,u=new V;for(let x=0;x<=r;x++){let v=s+x/r*o;for(let g=0;g<=a;g++){let S=g/a*n;m.x=(t+i*Math.cos(v))*Math.cos(S),m.y=(t+i*Math.cos(v))*Math.sin(S),m.z=i*Math.sin(v),h.push(m.x,m.y,m.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),u.subVectors(m,f).normalize(),c.push(u.x,u.y,u.z),d.push(g/a),d.push(x/r)}}for(let x=1;x<=r;x++)for(let v=1;v<=a;v++){let g=(a+1)*x+v-1,S=(a+1)*(x-1)+v-1,b=(a+1)*(x-1)+v,M=(a+1)*x+v;l.push(g,S,M),l.push(S,b,M)}this.setIndex(l),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Um(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},zr=class Om extends Gt{constructor(t=new bh(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new V,l=new V,h=new Ee,c=new V,d=[],f=[],m=[],u=[];x(),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function x(){for(let b=0;b<i;b++)v(b);v(n===!1?i:0),S(),g()}function v(b){c=t.getPointAt(b/i,c);let M=s.normals[b],E=s.binormals[b];for(let R=0;R<=a;R++){let p=R/a*Math.PI*2,y=Math.sin(p),P=-Math.cos(p);l.x=P*M.x+y*E.x,l.y=P*M.y+y*E.y,l.z=P*M.z+y*E.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=i;b++)for(let M=1;M<=a;M++){let E=(a+1)*(b-1)+(M-1),R=(a+1)*b+(M-1),p=(a+1)*b+M,y=(a+1)*(b-1)+M;u.push(E,R,y),u.push(R,p,y)}}function S(){for(let b=0;b<=i;b++)for(let M=0;M<=a;M++)h.x=b/i,h.y=M/a,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Om(new kn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Ba={clone:Ma,merge:fi},Xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends oa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ma(e.uniforms),this.uniformsGroups=yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new $e().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new V().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(r.value);break;case"m3":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ut().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Yu=class extends Vt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ju=class extends oa{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=io,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Wi=class extends Ju{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Ku=class extends oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zu=class extends oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},za=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$u=class extends za{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pl,endingEnd:Pl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Ll:a=e,s=2*t-i;break;case Il:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ll:n=e,o=2*i-t;break;case Il:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),u=m*m,x=u*m,v=-d*x+2*d*u-d*m,g=(1+d)*x+(-1.5-2*d)*u+(-.5+d)*m+1,S=(-1-f)*x+(1.5+f)*u+.5*m,b=f*x-f*u;for(let M=0;M!==s;++M)a[M]=v*n[h+M]+g*n[l+M]+S*n[o+M]+b*n[c+M];return a}},Qu=class extends za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*h;return a}},ed=class extends za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},td=class extends za{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let m=(i-t)/(r-t),u=1-m;for(let x=0;x!==s;++x)a[x]=n[l+x]*u+n[o+x]*m;return a}let d=s*2,f=e-1;for(let m=0;m!==s;++m){let u=n[l+m],x=n[o+m],v=f*d+m*2,g=c[v],S=c[v+1],b=e*d+m*2,M=h[b],E=h[b+1],R=bg(i,t,g,M,r);a[m]=Ac(R,u,S,E,x)}return a}},Xi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ya(t,this.TimeBufferType),this.values=ya(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ya(e.times,Array),values:ya(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),ss(e.settings)&&(i.settings={inTangents:ya(e.settings.inTangents,Array),outTangents:ya(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ed(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new td(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mn:t=this.InterpolantFactoryMethodDiscrete;break;case eo:t=this.InterpolantFactoryMethodLinear;break;case to:t=this.InterpolantFactoryMethodSmooth;break;case Cl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mn;case this.InterpolantFactoryMethodLinear:return eo;case this.InterpolantFactoryMethodSmooth:return to;case this.InterpolantFactoryMethodBezier:return Cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;ss(this.settings)&&(Rc(this.settings.inTangents,e),Rc(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;ss(this.settings)&&(Cc(this.settings.inTangents,e),Cc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){mt("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){mt("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&qm(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){mt("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===to,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,d=c-i,f=c+i;for(let m=0;m!==i;++m){let u=t[c+m];if(u!==t[d+m]||u!==t[f+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let f=0;f!==i;++f)t[d+f]=t[c+f]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,ss(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}},Xi.prototype.ValueTypeName="",Xi.prototype.TimeBufferType=Float32Array,Xi.prototype.ValueBufferType=Float32Array,Xi.prototype.DefaultInterpolation=eo,Va=class extends Xi{constructor(e,t,i){super(e,t,i)}},Va.prototype.ValueTypeName="bool",Va.prototype.ValueBufferType=Array,Va.prototype.DefaultInterpolation=mn,Va.prototype.InterpolantFactoryMethodLinear=void 0,Va.prototype.InterpolantFactoryMethodSmooth=void 0,id=class extends Xi{constructor(e,t,i,r){super(e,t,i,r)}},id.prototype.ValueTypeName="color",rd=class extends Xi{constructor(e,t,i,r){super(e,t,i,r)}},rd.prototype.ValueTypeName="number",ad=class extends za{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Lr.slerpFlat(a,0,n,l-s,n,l,o);return a}},Ah=class extends Xi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ad(this.times,this.values,this.getValueSize(),e)}},Ah.prototype.ValueTypeName="quaternion",Ah.prototype.InterpolantFactoryMethodSmooth=void 0,ka=class extends Xi{constructor(e,t,i){super(e,t,i)}},ka.prototype.ValueTypeName="string",ka.prototype.ValueBufferType=Array,ka.prototype.DefaultInterpolation=mn,ka.prototype.InterpolantFactoryMethodLinear=void 0,ka.prototype.InterpolantFactoryMethodSmooth=void 0,nd=class extends Xi{constructor(e,t,i,r){super(e,t,i,r)}},nd.prototype.ValueTypeName="vector",sd=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let f=l[c],m=l[c+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new sd,ld=class{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},ld.DEFAULT_MATERIAL_NAME="__DEFAULT",Io=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},No=new Ut,Rh=new V,Ch=new V,Do=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oa,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rh),Ch.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ch),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){No.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(No,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Ra||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(No)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wn=new V,Xn=new Lr,ji=new V,Ph=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wn,Xn,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wn,Xn,ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Wn,Xn,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wn,Xn,ji.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},br=new V,Lh=new Ee,Ih=new Ee,Si=class extends Ph{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ao*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vn*2*Math.atan(Math.tan(ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Lh,Ih),t.subVectors(Ih,Lh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ao*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hd=class extends Do{constructor(){super(new Si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=vn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},cd=class extends Io{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new hd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ud=class extends Do{constructor(){super(new Si(90,1,.5,500)),this.isPointLightShadow=!0}},Vr=class extends Io{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ud}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Uo=class extends Ph{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dd=class extends Do{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Nh=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new dd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Oo=class extends Gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ua=-90,da=1,Fo=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Si(ua,da,e,t);r.layers=this.layers,this.add(r);let a=new Si(ua,da,e,t);a.layers=this.layers,this.add(a);let n=new Si(ua,da,e,t);n.layers=this.layers,this.add(n);let s=new Si(ua,da,e,t);s.layers=this.layers,this.add(s);let o=new Si(ua,da,e,t);o.layers=this.layers,this.add(o);let l=new Si(ua,da,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let u=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=u,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},pd=class extends Si{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},fd=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}},Bo="\\[\\]\\.:\\/",md=new RegExp("["+Bo+"]","g"),zo="[^"+Bo+"]",gd="[^"+Bo.replace("\\.","")+"]",vd=/((?:WC+[\/:])*)/.source.replace("WC",zo),_d=/(WCOD+)?/.source.replace("WCOD",gd),xd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zo),Md=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zo),yd=new RegExp("^"+vd+_d+xd+Md+"$"),Sd=["material","materials","bones","map"],jn=["__proto__","constructor","prototype"],bd=class{constructor(e,t,i){let r=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class Qa{constructor(t,i,r){this.path=i,this.parsedPath=r||Qa.parseTrackName(i),this.node=Qa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Qa.Composite(t,i,r):new Qa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(md,"")}static parseTrackName(t){let i=yd.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);Sd.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=Qa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(jn.includes(r)||jn.includes(i.objectIndex)||jn.includes(a)||jn.includes(n)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;mt("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Wt.Composite=bd,Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray],Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],wg=new Float32Array(1),Ag=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},Dh=new Ee,Td=class{constructor(e=new Ee(1/0,1/0),t=new Ee(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Dh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Dh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ed=class{constructor(){this.type="ShapePath",this.color=new $e,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new qn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,l){let h=!1,c=l.length;for(let d=0,f=c-1;d<c;f=d++){let m=l[d],u=l[f];m.y>o.y!=u.y>o.y&&o.x<(u.x-m.x)*(o.y-m.y)/(u.y-m.y)+m.x&&(h=!h)}return h}function t(o,l){let h=l.getCenter(new Ee);if(e(h,o))return h;let c=h.y,d=[],f=o.length;for(let m=0;m<f;m++){let u=o[m],x=o[(m+1)%f];if(u.y>c!=x.y>c){let v=u.x+(c-u.y)*(x.x-u.x)/(x.y-u.y);d.push(v)}}return d.length>1&&(d.sort((m,u)=>m-u),h.x=(d[0]+d[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(ft('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?o=>o!==0:o=>(o&1)!==0,a=[];for(let o of this.subPaths){let l=o.getPoints();if(l.length<3)continue;let h=Fa.area(l);if(h===0)continue;let c=new Td;for(let d=0;d<l.length;d++)c.expandByPoint(l[d]);a.push({subPath:o,points:l,boundingBox:c,interiorPoint:t(l,c),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}a.sort((o,l)=>l.absArea-o.absArea);for(let o=0;o<a.length;o++){let l=a[o],h=0;for(let c=o-1;c>=0;c--){let d=a[c];if(d.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,d.points)){l.container=d.exclude?d.container:d,h=d.winding,l.winding+=h;break}}r(l.winding)===r(h)&&(l.exclude=!0)}for(let o of a)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let o of a){if(o.exclude||o.role!=="outer")continue;let l=new Eh;l.curves=o.subPath.curves,n.push(l),s.set(o,l)}for(let o of a){if(o.exclude||o.role!=="hole")continue;let l=s.get(o.container);if(!l)continue;let h=new qn;h.curves=o.subPath.curves,l.holes.push(h)}return n}},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Ad(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Rg(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,f=c.byteLength,m=e.createBuffer();e.bindBuffer(h,m),e.bufferData(h,c,d),l.onUploadCallback();let u;if(c instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=e.HALF_FLOAT;else if(c instanceof Uint16Array)u=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=e.SHORT;else if(c instanceof Uint32Array)u=e.UNSIGNED_INT;else if(c instanceof Int32Array)u=e.INT;else if(c instanceof Int8Array)u=e.BYTE;else if(c instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,c){let d=h.array,f=h.updateRanges;if(e.bindBuffer(c,l),f.length===0)e.bufferSubData(c,0,d);else{f.sort(a);let m=0;for(let u=1;u<f.length;u++){let x=f[m],v=f[u];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++m,f[m]=v)}f.length=m+1;for(let u=0,x=f.length;u<x;u++){let v=f[u];e.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:s,update:o}}function Vo(e,t,i){return new Ho(e,{minFilter:jr,generateMipmaps:t,type:ni,colorSpace:Aa,depthBuffer:i})}function qa(e,t,i){return new Vt({name:e,uniforms:t,vertexShader:bt.cube_vert,fragmentShader:i,side:ui,blending:Ar,depthTest:!1,depthWrite:!1})}function Rd(e){return qa(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(e){return qa(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Cg(){return qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Pg(e,t,i,r,a,n){let s=new $e(0),o=a===!0?0:1,l,h,c=null,d=0,f=null,m=new WeakMap,u=null;function x(E){let R=E.isScene===!0?E.background:null;if(R&&R.isTexture){let p=R.mapping;(p===_r||p===Rr||p===on||p===ln)&&E.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=v(E):R=t.get(R)}return R}function v(E){let R=E.background,p=m.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(E,p));let y=E.backgroundBlurriness;if(p.texture!==R||p.version!==R.pmremVersion||p.blurriness!==y){let P=R.image;if(!(P&&(R.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;u===null&&(u=new S0(e)),p.renderTarget=u.fromTexture(R,y,p.renderTarget),p.texture!==R&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),R.addEventListener("dispose",p.onTextureDispose),p.texture=R),p.version=R.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(E){let R=!1,p=x(E);p===null?b(s,o):p&&p.isColor&&(b(p,1),R=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,n):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(E,R){let p=x(R);p&&p.isCubeTexture?(h===void 0&&(h=new zt(new Jt(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:Ma(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(b0.makeRotationFromEuler(R.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Bh),h.material.toneMapped=At.getTransfer(p.colorSpace)!==Dt,(c!==p||d!==p.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,c=p,d=p.version,f=e.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new zt(new hi(2,2),new Vt({name:"BackgroundMaterial",uniforms:Ma(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=At.getTransfer(p.colorSpace)!==Dt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||d!==p.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,c=p,d=p.version,f=e.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,R){E.getRGB(Jn,wc(e)),i.buffers.color.setClear(Jn.r,Jn.g,Jn.b,R,n)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return s},setClearColor:function(E,R=1){s.set(E),o=R,b(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(s,o)},render:g,addToRenderList:S,dispose:M}}function Lg(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=f(null),n=a,s=!1;function o(L,B,z,O,q){let J=!1,k=d(L,O,z,B);n!==k&&(n=k,h(n.object)),J=m(L,O,z,q),J&&u(L,O,z,q),q!==null&&t.update(q,e.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,M(L,B,z,O),q!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return e.createVertexArray()}function h(L){return e.bindVertexArray(L)}function c(L){return e.deleteVertexArray(L)}function d(L,B,z,O){let q=O.wireframe===!0,J=r[B.id];J===void 0&&(J={},r[B.id]=J);let k=L.isInstancedMesh===!0?L.id:0,he=J[k];he===void 0&&(he={},J[k]=he);let ee=he[z.id];ee===void 0&&(ee={},he[z.id]=ee);let Y=ee[q];return Y===void 0&&(Y=f(l()),ee[q]=Y),Y}function f(L){let B=[],z=[],O=[];for(let q=0;q<i;q++)B[q]=0,z[q]=0,O[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:O,object:L,attributes:{},index:null}}function m(L,B,z,O){let q=n.attributes,J=B.attributes,k=0,he=z.getAttributes();for(let ee in he)if(he[ee].location>=0){let Y=q[ee],ye=J[ee];if(ye===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor)),Y===void 0||Y.attribute!==ye||ye&&Y.data!==ye.data)return!0;k++}return n.attributesNum!==k||n.index!==O}function u(L,B,z,O){let q={},J=B.attributes,k=0,he=z.getAttributes();for(let ee in he)if(he[ee].location>=0){let Y=J[ee];Y===void 0&&(ee==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),ee==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));let ye={};ye.attribute=Y,Y&&Y.data&&(ye.data=Y.data),q[ee]=ye,k++}n.attributes=q,n.attributesNum=k,n.index=O}function x(){let L=n.newAttributes;for(let B=0,z=L.length;B<z;B++)L[B]=0}function v(L){g(L,0)}function g(L,B){let z=n.newAttributes,O=n.enabledAttributes,q=n.attributeDivisors;z[L]=1,O[L]===0&&(e.enableVertexAttribArray(L),O[L]=1),q[L]!==B&&(e.vertexAttribDivisor(L,B),q[L]=B)}function S(){let L=n.newAttributes,B=n.enabledAttributes;for(let z=0,O=B.length;z<O;z++)B[z]!==L[z]&&(e.disableVertexAttribArray(z),B[z]=0)}function b(L,B,z,O,q,J,k){k===!0?e.vertexAttribIPointer(L,B,z,q,J):e.vertexAttribPointer(L,B,z,O,q,J)}function M(L,B,z,O){x();let q=O.attributes,J=z.getAttributes(),k=B.defaultAttributeValues;for(let he in J){let ee=J[he];if(ee.location>=0){let Y=q[he];if(Y===void 0&&(he==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),he==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let ye=Y.normalized,ve=Y.itemSize,ae=t.get(Y);if(ae===void 0)continue;let ue=ae.buffer,Be=ae.type,Ke=ae.bytesPerElement,Qe=Be===e.INT||Be===e.UNSIGNED_INT||Y.gpuType===vs;if(Y.isInterleavedBufferAttribute){let Le=Y.data,pt=Le.isInterleavedBuffer===!0?Le.stride:Le.itemSize,lt=Y.offset;if(Le.isInstancedInterleavedBuffer||Le.isInstancedBufferAttribute){for(let Ie=0;Ie<ee.locationSize;Ie++)g(ee.location+Ie,Le.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Le.meshPerAttribute*Le.count)}else for(let Ie=0;Ie<ee.locationSize;Ie++)v(ee.location+Ie);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let Ie=0;Ie<ee.locationSize;Ie++)b(ee.location+Ie,ve/ee.locationSize,Be,ye,pt*Ke,(lt+ve/ee.locationSize*Ie)*Ke,Qe)}else{if(Y.isInstancedBufferAttribute){for(let Le=0;Le<ee.locationSize;Le++)g(ee.location+Le,Y.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Le=0;Le<ee.locationSize;Le++)v(ee.location+Le);e.bindBuffer(e.ARRAY_BUFFER,ue);for(let Le=0;Le<ee.locationSize;Le++)b(ee.location+Le,ve/ee.locationSize,Be,ye,ve*Ke,ve/ee.locationSize*Le*Ke,Qe)}}else if(k!==void 0){let ye=k[he];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(ee.location,ye);break;case 3:e.vertexAttrib3fv(ee.location,ye);break;case 4:e.vertexAttrib4fv(ee.location,ye);break;default:e.vertexAttrib1fv(ee.location,ye)}}}}S()}function E(){P();for(let L in r){let B=r[L];for(let z in B){let O=B[z];for(let q in O){let J=O[q];for(let k in J)c(J[k].object),delete J[k];delete O[q]}}delete r[L]}}function R(L){if(r[L.id]===void 0)return;let B=r[L.id];for(let z in B){let O=B[z];for(let q in O){let J=O[q];for(let k in J)c(J[k].object),delete J[k];delete O[q]}}delete r[L.id]}function p(L){for(let B in r){let z=r[B];for(let O in z){let q=z[O];if(q[L.id]===void 0)continue;let J=q[L.id];for(let k in J)c(J[k].object),delete J[k];delete q[L.id]}}}function y(L){for(let B in r){let z=r[B],O=L.isInstancedMesh===!0?L.id:0,q=z[O];if(q!==void 0){for(let J in q){let k=q[J];for(let he in k)c(k[he].object),delete k[he];delete q[J]}delete z[O],Object.keys(z).length===0&&delete r[B]}}}function P(){C(),s=!0,n!==a&&(n=a,h(n.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:R,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:v,disableUnusedAttributes:S}}function Ig(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function Ng(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(p){return!(p!==qi&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==vi&&p!==Ei&&!y&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(ft("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),u=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),E=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:E,samples:R}}function Dg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new or,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||r!==0||a;return a=f,r=d.length,m},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,f){i=c(d,f,0)},this.setState=function(d,f,m){let u=d.clippingPlanes,x=d.clipIntersection,v=d.clipShadows,g=e.get(d);if(!a||u===null||u.length===0||n&&!v)n?c(null):h();else{let S=n?0:r,b=S*4,M=g.clippingState||null;l.value=M,M=c(u,f,b,m);for(let E=0;E!==b;++E)M[E]=i[E];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,f,m,u){let x=d!==null?d.length:0,v=null;if(x!==0){if(v=l.value,u!==!0||v===null){let g=m+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,M=m;b!==x;++b,M+=4)s.copy(d[b]).applyMatrix4(S,o),s.normal.toArray(v,M),v[M+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,v}}function Ug(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vh}u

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
	`)}function Og(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:kh}},`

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
	`)}function Fg(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${E0}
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
	`)}function Bg(e){let t=new WeakMap,i=new WeakMap,r=null;function a(f,m=!1){return f==null?null:m?s(f):n(f)}function n(f){if(f&&f.isTexture){let m=f.mapping;if(m===on||m===ln)if(t.has(f)){let u=t.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let x=new Ho(u.height);return x.fromEquirectangularTexture(e,f),t.set(f,x),f.addEventListener("dispose",h),o(x.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,u=m===on||m===ln,x=m===_r||m===Rr;if(u||x){let v=i.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return r===null&&(r=new Go(e)),v=u?r.fromEquirectangular(f,v):r.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,i.set(f,v),v.texture;if(v!==void 0)return v.texture;{let S=f.image;return u&&S&&S.height>0||x&&S&&l(S)?(r===null&&(r=new Go(e)),v=u?r.fromEquirectangular(f):r.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,i.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function o(f,m){return m===on?f.mapping=_r:m===ln&&(f.mapping=Rr),f}function l(f){let m=0,u=6;for(let x=0;x<u;x++)f[x]!==void 0&&m++;return m===u}function h(f){let m=f.target;m.removeEventListener("dispose",h);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function c(f){let m=f.target;m.removeEventListener("dispose",c);let u=i.get(m);u!==void 0&&(i.delete(m),u.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function zg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&zi("WebGLRenderer: "+r+" extension not supported."),a}}}function Vg(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(u=>delete a[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete a[u.id],s.unregister(u);let x=n.get(u);x&&(t.remove(x),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function h(u,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),s.register(x,x.id,x),i.memory.geometries++),x}function c(u){let x=u.attributes;for(let v in x)t.update(x[v],e.ARRAY_BUFFER)}function d(u){let x=u.index,v=u.attributes.position,g=0;if(v===void 0)return;let S=x!==null?x.count:v.count-1,b=v.count>=65535?th:eh,M=new b(Math.ceil(S/3)*6,1),E=M.array;if(x!==null){let p=x.array;g=x.version;for(let y=0,P=0;y<S;y+=3){let C=p[y+0],L=p[y+1],B=p[y+2];E[P++]=C,E[P++]=L,E[P++]=L,E[P++]=B,E[P++]=B,E[P++]=C}}else{g=v.version;for(let p=0,y=0;p<S;p+=3){let P=p+0,C=p+1,L=p+2;E[y++]=P,E[y++]=C,E[y++]=C,E[y++]=L,E[y++]=L,E[y++]=P}}M.version=g;let R=n.get(u);R&&t.remove(R),n.set(u,M)}function f(u){let x=n.get(u);if(x){let v=u.index;v!==null&&x.version<v.version&&d(u)}else d(u);return n.get(u)}function m(){for(let u in a){let x=a[u].deref();x!==void 0&&l(x)}}return{get:h,update:c,getWireframeAttribute:f,dispose:m}}function kg(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(r,f,n,d*s),i.update(f,r,1)}function h(d,f,m){m!==0&&(e.drawElementsInstanced(r,f,n,d*s,m),i.update(f,r,m))}function c(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,f,0,n,d,0,m);let u=0;for(let x=0;x<m;x++)u+=f[x];i.update(u,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function qg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:mt("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function Hg(e,t,i){let r=new WeakMap,a=new Ot;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,f=r.get(o);if(f===void 0||f.count!==d){let m=function(){y.dispose(),r.delete(o),o.removeEventListener("dispose",m)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let E=o.attributes.position.count*M,R=1;E>t.maxTextureSize&&(R=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let p=new Float32Array(E*R*4*d),y=new kl(p,E,R,d);y.type=Ei,y.needsUpdate=!0;let P=M*4;for(let C=0;C<d;C++){let L=g[C],B=S[C],z=b[C],O=E*R*4*C;for(let q=0;q<L.count;q++){let J=q*P;u===!0&&(a.fromBufferAttribute(L,q),p[O+J+0]=a.x,p[O+J+1]=a.y,p[O+J+2]=a.z,p[O+J+3]=0),x===!0&&(a.fromBufferAttribute(B,q),p[O+J+4]=a.x,p[O+J+5]=a.y,p[O+J+6]=a.z,p[O+J+7]=0),v===!0&&(a.fromBufferAttribute(z,q),p[O+J+8]=a.x,p[O+J+9]=a.y,p[O+J+10]=a.z,p[O+J+11]=z.itemSize===4?a.w:1)}}f={count:d,texture:y,size:new Ee(E,R)},r.set(o,f),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let x=0;x<h.length;x++)m+=h[x];let u=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",u),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:n}}function Gg(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,f=t.get(h,d);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;n.get(m)!==c&&(m.update(),n.set(m,c))}return f}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}function Wg(e,t,i,r,a,n){let s=new oi(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Gt;c.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new Yu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zt(c,d),m=new Uo(-1,1,1,-1,0,1),u=null,x=null,v=!1,g,S=null,b=[],M=!1,E=performance.now();this.setSize=function(R,p){s.setSize(R,p),o!==null&&o.setSize(R,p),l!==null&&l.setSize(R,p);for(let y=0;y<b.length;y++){let P=b[y];P.setSize&&P.setSize(R,p)}},this.setEffects=function(R){b=R,M=b.length>0&&b[0].isRenderPass===!0;let p=s.width,y=s.height;b.length>0&&o===null&&(o=new oi(p,y,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new oi(p,y,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let P=a===!0&&b.some(C=>C.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&h===null&&(h=new ca(p,y),n===!0&&(h.format=tr,h.type=Yr)),s.dispose(),s.depthTexture=P?h:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let C=0;C<b.length;C++){let L=b[C];L.setSize&&L.setSize(p,y),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(R,p){if(v||R.toneMapping===Vi&&b.length===0)return!1;if(S=p,p!==null){let y=p.width,P=p.height;(s.width!==y||s.height!==P)&&this.setSize(y,P)}return M===!1&&R.setRenderTarget(s),g=R.toneMapping,R.toneMapping=Vi,!0},this.hasRenderPass=function(){return M},this.end=function(R){R.toneMapping=g,v=!0;let p=performance.now(),y=(p-E)/1e3;E=p;let P=s,C=o;for(let L=0;L<b.length;L++){let B=b[L];B.enabled!==!1&&(B.render(R,C,P,y),B.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(u!==R.outputColorSpace||x!==R.toneMapping){u=R.outputColorSpace,x=R.toneMapping,d.defines={},At.getTransfer(u)===Dt&&(d.defines.SRGB_TRANSFER="");let L=C0[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,R.setRenderTarget(S),R.render(f,m),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}function Ha(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=Yh[a];if(n===void 0&&(n=new Float32Array(a),Yh[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Qt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ei(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function ko(e,t){let i=Jh[t];i===void 0&&(i=new Int32Array(t),Jh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Xg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function jg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Qt(i,t))return;e.uniform2fv(this.addr,t),ei(i,t)}}function Yg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Qt(i,t))return;e.uniform3fv(this.addr,t),ei(i,t)}}function Jg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Qt(i,t))return;e.uniform4fv(this.addr,t),ei(i,t)}}function Kg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Qt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ei(i,t)}else{if(Qt(i,r))return;$h.set(r),e.uniformMatrix2fv(this.addr,!1,$h),ei(i,r)}}function Zg(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Qt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ei(i,t)}else{if(Qt(i,r))return;Zh.set(r),e.uniformMatrix3fv(this.addr,!1,Zh),ei(i,r)}}function $g(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Qt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ei(i,t)}else{if(Qt(i,r))return;Kh.set(r),e.uniformMatrix4fv(this.addr,!1,Kh),ei(i,r)}}function Qg(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function e1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Qt(i,t))return;e.uniform2iv(this.addr,t),ei(i,t)}}function t1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Qt(i,t))return;e.uniform3iv(this.addr,t),ei(i,t)}}function i1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Qt(i,t))return;e.uniform4iv(this.addr,t),ei(i,t)}}function r1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function a1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Qt(i,t))return;e.uniform2uiv(this.addr,t),ei(i,t)}}function n1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Qt(i,t))return;e.uniform3uiv(this.addr,t),ei(i,t)}}function s1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Qt(i,t))return;e.uniform4uiv(this.addr,t),ei(i,t)}}function qo(e){return e.version===0&&(e.compareFunction=Ul,e.needsUpdate=!0),e}function o1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=qo(Hh):n=qh,i.setTexture2D(t||n,a)}function l1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Xh,a)}function h1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=qo(Gh):n=jh,i.setTextureCube(t||n,a)}function c1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Wh,a)}function u1(e){switch(e){case 5126:return Xg;case 35664:return jg;case 35665:return Yg;case 35666:return Jg;case 35674:return Kg;case 35675:return Zg;case 35676:return $g;case 5124:case 35670:return Qg;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return i1;case 5125:return r1;case 36294:return a1;case 36295:return n1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return o1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return h1;case 36289:case 36303:case 36311:case 36292:return c1}}function d1(e,t){e.uniform1fv(this.addr,t)}function p1(e,t){let i=Ha(t,this.size,2);e.uniform2fv(this.addr,i)}function f1(e,t){let i=Ha(t,this.size,3);e.uniform3fv(this.addr,i)}function m1(e,t){let i=Ha(t,this.size,4);e.uniform4fv(this.addr,i)}function g1(e,t){let i=Ha(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function v1(e,t){let i=Ha(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function _1(e,t){let i=Ha(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function x1(e,t){e.uniform1iv(this.addr,t)}function M1(e,t){e.uniform2iv(this.addr,t)}function y1(e,t){e.uniform3iv(this.addr,t)}function S1(e,t){e.uniform4iv(this.addr,t)}function b1(e,t){e.uniform1uiv(this.addr,t)}function T1(e,t){e.uniform2uiv(this.addr,t)}function E1(e,t){e.uniform3uiv(this.addr,t)}function w1(e,t){e.uniform4uiv(this.addr,t)}function A1(e,t,i){let r=this.cache,a=t.length,n=ko(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=qo(Hh):s=qh;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function R1(e,t,i){let r=this.cache,a=t.length,n=ko(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Xh,n[s])}function C1(e,t,i){let r=this.cache,a=t.length,n=ko(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=qo(Gh):s=jh;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function P1(e,t,i){let r=this.cache,a=t.length,n=ko(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Wh,n[s])}function L1(e){switch(e){case 5126:return d1;case 35664:return p1;case 35665:return f1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return M1;case 35668:case 35672:return y1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return T1;case 36295:return E1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function Pd(e,t){e.seq.push(t),e.map[t.id]=t}function I1(e,t,i){let r=e.name,a=r.length;for(Wo.lastIndex=0;;){let n=Wo.exec(r),s=Wo.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Pd(i,h===void 0?new P0(o,e,t):new L0(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new I0(o),Pd(i,c)),i=c}}}function Ld(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function N1(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function D1(e){At._getMatrix(Qh,At.workingColorSpace,e);let t=`mat3( ${Qh.elements.map(i=>i.toFixed(4))} )`;switch(At.getTransfer(e)){case gn:return[t,"LinearTransferOETF"];case Dt:return[t,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Id(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+N1(e.getShaderSource(t),s)}else return a}function U1(e,t){let i=D1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function O1(e,t){let i=U0[t];return i===void 0?(ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function F1(){At.getLuminanceCoefficients(Zn);let e=Zn.x.toFixed(4),t=Zn.y.toFixed(4),i=Zn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yn).join(`
`)}function z1(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function V1(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function Yn(e){return e!==""}function Nd(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Dd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Uh(e){return e.replace(O0,k1)}function k1(e,t){let i=bt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Uh(i)}function Ud(e){return e.replace(F0,q1)}function q1(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Od(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function H1(e){return B0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function G1(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":z0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function W1(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":V0[e.combine]||"ENVMAP_BLENDING_NONE"}function X1(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=H1(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=G1(i),d=W1(i),f=B1(i),m=z1(n),u=a.createProgram(),x,v,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Yn).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter(Yn).join(`
`),v.length>0&&(v+=`
`)):(x=[Od(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yn).join(`
`),v=[Od(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Vi?"#define TONE_MAPPING":"",i.toneMapping!==Vi?bt.tonemapping_pars_fragment:"",i.toneMapping!==Vi?O1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,U1("linearToOutputTexel",i.outputColorSpace),F1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Yn).join(`
`)),s=Uh(s),s=Nd(s,i),s=Dd(s,i),o=Uh(o),o=Nd(o,i),o=Dd(o,i),s=Ud(s),o=Ud(o),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",i.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=g+x+s,b=g+v+o,M=Ld(a,a.VERTEX_SHADER,S),E=Ld(a,a.FRAGMENT_SHADER,b);a.attachShader(u,M),a.attachShader(u,E),i.index0AttributeName!==void 0?a.bindAttribLocation(u,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(u,0,"position"),a.linkProgram(u);function R(C){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(u)||"",B=a.getShaderInfoLog(M)||"",z=a.getShaderInfoLog(E)||"",O=L.trim(),q=B.trim(),J=z.trim(),k=!0,he=!0;if(a.getProgramParameter(u,a.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,u,M,E);else{let ee=Id(a,M,"vertex"),Y=Id(a,E,"fragment");mt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(u,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+ee+`
`+Y)}else O!==""?ft("WebGLProgram: Program Info Log:",O):(q===""||J==="")&&(he=!1);he&&(C.diagnostics={runnable:k,programLog:O,vertexShader:{log:q,prefix:x},fragmentShader:{log:J,prefix:v}})}a.deleteShader(M),a.deleteShader(E),p=new Kn(a,u),y=V1(a,u)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let P=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(u,N0)),P},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(u),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=D0++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=E,this}function j1(e){return e===Cr||e===pn||e===fn}function Y1(e,t,i,r,a,n){let s=new Gl,o=new q0,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function u(p,y,P,C,L,B){let z=C.fog,O=L.geometry,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,k=t.get(p.envMap||q,J),he=f[p.type],ee=r.precision;p.precision!==null&&(ee=r.getMaxPrecision(p.precision),ee!==p.precision&&ft("WebGLProgram.getParameters:",p.precision,"not supported, using",ee,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=Y!==void 0?Y.length:0,ve=0;O.morphAttributes.position!==void 0&&(ve=1),O.morphAttributes.normal!==void 0&&(ve=2),O.morphAttributes.color!==void 0&&(ve=3);let ae,ue,Be,Ke;if(he){let Xe=Yi[he];ae=Xe.vertexShader,ue=Xe.fragmentShader}else{ae=p.vertexShader,ue=p.fragmentShader;let Xe=o.getVertexShaderStage(p),wt=o.getFragmentShaderStage(p);o.update(p,Xe,wt),Be=Xe.id,Ke=wt.id}let Qe=e.getRenderTarget(),Le=e.state.buffers.depth.getReversed(),pt=L.isInstancedMesh===!0,lt=L.isBatchedMesh===!0,Ie=!!p.map,qe=!!p.matcap,_e=!!k,Ae=_e&&k.isPMREMTexture===!0,Te=!!p.aoMap,Ue=!!p.lightMap,Ze=!!p.bumpMap&&p.wireframe===!1,it=!!p.normalMap,rt=!!p.displacementMap,we=!!p.emissiveMap,xt=!!p.metalnessMap,yt=!!p.roughnessMap,G=p.anisotropy>0,K=p.clearcoat>0,le=p.diffuseRoughness>0,Pe=p.dispersion>0,re=p.retroreflectivity>0,xe=p.iridescence>0,fe=p.sheen>0,me=p.transmission>0,ct=G&&!!p.anisotropyMap,I=K&&!!p.clearcoatMap,T=K&&!!p.clearcoatNormalMap,Z=K&&!!p.clearcoatRoughnessMap,Me=le&&!!p.diffuseRoughnessMap,de=xe&&!!p.iridescenceMap,Fe=xe&&!!p.iridescenceThicknessMap,Oe=fe&&!!p.sheenColorMap,j=fe&&!!p.sheenRoughnessMap,ne=!!p.specularMap,ke=!!p.specularColorMap,st=!!p.specularIntensityMap,U=me&&!!p.transmissionMap,Ce=me&&!!p.thicknessMap,be=!!p.gradientMap,De=!!p.alphaMap,Ye=p.alphaTest>0,We=!!p.alphaHash,Se=!!p.extensions,ht=Vi;p.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(ht=e.toneMapping);let Et=Ae?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ot={shaderID:he,shaderType:p.type,shaderName:p.name,vertexShader:ae,fragmentShader:ue,defines:p.defines,customVertexShaderID:Be,customFragmentShaderID:Ke,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:ee,batching:lt,batchingColor:lt&&L._colorsTexture!==null,instancing:pt,instancingColor:pt&&L.instanceColor!==null,instancingMorph:pt&&L.morphTexture!==null,outputColorSpace:Qe===null?e.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Ie,matcap:qe,envMap:_e,envMapMode:_e&&k.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?Et.length-1:null,envMapSize:Ae?Et[0].width:null,aoMap:Te,lightMap:Ue,bumpMap:Ze,normalMap:it,displacementMap:rt,emissiveMap:we,normalMapObjectSpace:it&&p.normalMapType===iu,normalMapTangentSpace:it&&p.normalMapType===io,packedNormalMap:it&&p.normalMapType===io&&j1(p.normalMap.format),metalnessMap:xt,roughnessMap:yt,anisotropy:G,anisotropyMap:ct,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:le,diffuseRoughnessMap:Me,dispersion:Pe,retroreflection:re,iridescence:xe,iridescenceMap:de,iridescenceThicknessMap:Fe,sheen:fe,sheenColorMap:Oe,sheenRoughnessMap:j,specularMap:ne,specularColorMap:ke,specularIntensityMap:st,transmission:me,transmissionMap:U,thicknessMap:Ce,gradientMap:be,opaque:p.transparent===!1&&p.blending===Ta&&p.alphaToCoverage===!1,alphaMap:De,alphaTest:Ye,alphaHash:We,combine:p.combine,mapUv:Ie&&m(p.map.channel),aoMapUv:Te&&m(p.aoMap.channel),lightMapUv:Ue&&m(p.lightMap.channel),bumpMapUv:Ze&&m(p.bumpMap.channel),normalMapUv:it&&m(p.normalMap.channel),displacementMapUv:rt&&m(p.displacementMap.channel),emissiveMapUv:we&&m(p.emissiveMap.channel),metalnessMapUv:xt&&m(p.metalnessMap.channel),roughnessMapUv:yt&&m(p.roughnessMap.channel),anisotropyMapUv:ct&&m(p.anisotropyMap.channel),clearcoatMapUv:I&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:de&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(p.sheenRoughnessMap.channel),specularMapUv:ne&&m(p.specularMap.channel),specularColorMapUv:ke&&m(p.specularColorMap.channel),specularIntensityMapUv:st&&m(p.specularIntensityMap.channel),transmissionMapUv:U&&m(p.transmissionMap.channel),thicknessMapUv:Ce&&m(p.thicknessMap.channel),alphaMapUv:De&&m(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(it||G),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Ie||De),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&it===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Le,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:Ie&&p.map.isVideoTexture===!0&&At.getTransfer(p.map.colorSpace)===Dt,decodeVideoTextureEmissive:we&&p.emissiveMap.isVideoTexture===!0&&At.getTransfer(p.emissiveMap.colorSpace)===Dt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Kt,flipSided:p.side===ui,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Se&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&p.extensions.multiDraw===!0||lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function x(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)y.push(P),y.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(v(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function v(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.diffuseRoughness&&s.enable(25),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),p.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),p.push(s.mask)}function S(p){let y=f[p.type],P;if(y){let C=Yi[y];P=Ba.clone(C.uniforms)}else P=p.uniforms;return P}function b(p,y){let P=c.get(y);return P!==void 0?++P.usedTimes:(P=new X1(e,y,p,a),h.push(P),c.set(y,P)),P}function M(p){if(--p.usedTimes===0){let y=h.indexOf(p);h[y]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function E(p){o.remove(p)}function R(){o.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:E,programs:h,dispose:R}}function J1(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function K1(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Fd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Bd(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,u,x,v,g){let S=e[t];return S===void 0?(S={id:f.id,object:f,geometry:m,material:u,materialVariant:s(f),groupOrder:x,renderOrder:f.renderOrder,z:v,group:g},e[t]=S):(S.id=f.id,S.object=f,S.geometry=m,S.material=u,S.materialVariant=s(f),S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=v,S.group=g),t++,S}function l(f,m,u,x,v,g,S){S.reversedDepth===!0&&(v=-v);let b=o(f,m,u,x,v,g);u.transmission>0?r.push(b):u.transparent===!0?a.push(b):i.push(b)}function h(f,m,u,x,v,g){let S=o(f,m,u,x,v,g);u.transmission>0?r.unshift(S):u.transparent===!0?a.unshift(S):i.unshift(S)}function c(f,m){i.length>1&&i.sort(f||K1),r.length>1&&r.sort(m||Fd),a.length>1&&a.sort(m||Fd)}function d(){for(let f=t,m=e.length;f<m;f++){let u=e[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function Z1(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new Bd,e.set(r,[s])):a>=n.length?(s=new Bd,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function $1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new V,color:new $e};break;case"SpotLight":i={position:new V,direction:new V,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new V,color:new $e,distance:0,decay:0};break;case"HemisphereLight":i={direction:new V,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":i={color:new $e,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=i,i}}}function Q1(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function ev(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function tv(e){let t=new $1,i=Q1(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new V,n=new Ut,s=new Ut;function o(h){let c=0,d=0,f=0,m=0,u=0,x=0,v=0,g=0,S=0,b=0,M=0,E=0,R=0,p=0,y=0,P=0;h.sort(ev);for(let L=0,B=h.length;L<B;L++){let z=h[L],O=z.color,q=z.intensity,J=z.distance,k=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Cr?k=z.shadow.map.texture:k=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)c+=O.r*q,d+=O.g*q,f+=O.b*q;else if(z.isSunLight){let he=t.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ee=z.shadow,Y=i.get(z);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize.copy(ee.mapSize).multiply(ee.getFrameExtents()),r.sunShadow[u]=Y,r.sunShadowMap[u]=k;let ye=ee.getViewportCount();for(let ve=0;ve<ye;ve++)r.sunShadowMatrix[x+ve]=ee.getMatrix(ve),r.sunShadowCascade[x+ve]=ee._cascadeData[ve];x+=ye,u++}r.sun[m]=he,m++}else if(z.isDirectionalLight){let he=t.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let ee=z.shadow,Y=i.get(z);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,r.directionalShadow[v]=Y,r.directionalShadowMap[v]=k,r.directionalShadowMatrix[v]=z.shadow.matrix,E++}r.directional[v]=he,v++}else if(z.isSpotLight){let he=t.get(z);he.position.setFromMatrixPosition(z.matrixWorld),he.color.copy(O).multiplyScalar(q),he.distance=J,he.coneCos=Math.cos(z.angle),he.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),he.decay=z.decay,r.spot[S]=he;let ee=z.shadow;if(z.map&&(r.spotLightMap[y]=z.map,y++,ee.updateMatrices(z),z.castShadow&&P++),r.spotLightMatrix[S]=ee.matrix,z.castShadow){let Y=i.get(z);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,r.spotShadow[S]=Y,r.spotShadowMap[S]=k,p++}S++}else if(z.isRectAreaLight){let he=t.get(z);he.color.copy(O).multiplyScalar(q),he.halfWidth.set(z.width*.5,0,0),he.halfHeight.set(0,z.height*.5,0),r.rectArea[b]=he,b++}else if(z.isPointLight){let he=t.get(z);if(he.color.copy(z.color).multiplyScalar(z.intensity),he.distance=z.distance,he.decay=z.decay,z.castShadow){let ee=z.shadow,Y=i.get(z);Y.shadowIntensity=ee.intensity,Y.shadowBias=ee.bias,Y.shadowNormalBias=ee.normalBias,Y.shadowRadius=ee.radius,Y.shadowMapSize=ee.mapSize,Y.shadowCameraNear=ee.camera.near,Y.shadowCameraFar=ee.camera.far,r.pointShadow[g]=Y,r.pointShadowMap[g]=k,r.pointShadowMatrix[g]=z.shadow.matrix,R++}r.point[g]=he,g++}else if(z.isHemisphereLight){let he=t.get(z);he.skyColor.copy(z.color).multiplyScalar(q),he.groundColor.copy(z.groundColor).multiplyScalar(q),r.hemi[M]=he,M++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=He.LTC_FLOAT_1,r.rectAreaLTC2=He.LTC_FLOAT_2):(r.rectAreaLTC1=He.LTC_HALF_1,r.rectAreaLTC2=He.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=f;let C=r.hash;(C.sunLength!==m||C.directionalLength!==v||C.pointLength!==g||C.spotLength!==S||C.rectAreaLength!==b||C.hemiLength!==M||C.numSunShadows!==u||C.numDirectionalShadows!==E||C.numPointShadows!==R||C.numSpotShadows!==p||C.numSpotMaps!==y)&&(r.sun.length=m,r.directional.length=v,r.spot.length=S,r.rectArea.length=b,r.point.length=g,r.hemi.length=M,r.sunShadow.length=u,r.sunShadowMap.length=u,r.sunShadowMatrix.length=x,r.sunShadowCascade.length=x,r.directionalShadow.length=E,r.directionalShadowMap.length=E,r.directionalShadowMatrix.length=E,r.pointShadow.length=R,r.pointShadowMap.length=R,r.pointShadowMatrix.length=R,r.spotShadow.length=p,r.spotShadowMap.length=p,r.spotLightMatrix.length=p+y-P,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=P,C.sunLength=m,C.directionalLength=v,C.pointLength=g,C.spotLength=S,C.rectAreaLength=b,C.hemiLength=M,C.numSunShadows=u,C.numDirectionalShadows=E,C.numPointShadows=R,C.numSpotShadows=p,C.numSpotMaps=y,r.version=G0++)}function l(h,c){let d=0,f=0,m=0,u=0,x=0,v=0,g=c.matrixWorldInverse;for(let S=0,b=h.length;S<b;S++){let M=h[S];if(M.isSunLight){let E=r.sun[d];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let E=r.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(g),f++}else if(M.isSpotLight){let E=r.spot[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(a),E.direction.transformDirection(g),u++}else if(M.isRectAreaLight){let E=r.rectArea[x];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),s.identity(),n.copy(M.matrixWorld),n.premultiply(g),s.extractRotation(n),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(s),E.halfHeight.applyMatrix4(s),x++}else if(M.isPointLight){let E=r.point[m];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let E=r.hemi[v];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:r}}function zd(e){let t=new tv(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function iv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new zd(e),t.set(a,[o])):n>=s.length?(o=new zd(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function rv(e,t,i){let r=new Oa,a=new Ee,n=new Ee,s=new Ot,o=new Ku,l=new Zu,h={},c=i.maxTextureSize,d={[wr]:ui,[ui]:wr,[Kt]:Kt},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:W0,fragmentShader:X0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let u=new Gt;u.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new zt(u,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sa;let g=this.type;this.render=function(R,p,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;this.type===Nc&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sa);let P=e.getRenderTarget(),C=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Ar),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=g!==this.type;z&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(q=>q.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,q=R.length;O<q;O++){let J=R[O],k=J.shadow;if(k===void 0){ft("WebGLShadowMap:",J,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;a.copy(k.mapSize);let he=k.getFrameExtents();a.multiply(he),n.copy(k.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/he.x),a.x=n.x*he.x,k.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/he.y),a.y=n.y*he.y,k.mapSize.y=n.y));let ee=e.state.buffers.depth.getReversed();if(k.camera._reversedDepth=ee,k.map===null||z===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===ba){if(J.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new oi(a.x,a.y,{format:Cr,type:ni,minFilter:mi,magFilter:mi,generateMipmaps:!1}),k.map.texture.name=J.name+".shadowMap",k.map.depthTexture=new ca(a.x,a.y,Ei),k.map.depthTexture.name=J.name+".shadowMapDepth",k.map.depthTexture.format=er,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ht,k.map.depthTexture.magFilter=Ht}else J.isPointLight?(k.map=new Ho(a.x),k.map.depthTexture=new mh(a.x,ki)):(k.map=new oi(a.x,a.y),k.map.depthTexture=new ca(a.x,a.y,ki)),k.map.depthTexture.name=J.name+".shadowMap",k.map.depthTexture.format=er,this.type===Sa?(k.map.depthTexture.compareFunction=ee?Dl:Nl,k.map.depthTexture.minFilter=mi,k.map.depthTexture.magFilter=mi):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ht,k.map.depthTexture.magFilter=Ht);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==a.x||k.map.height!==a.y)&&k.map.setSize(a.x,a.y);let Y=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();J.isPointLight!==!0&&k.updateMatrices(J,y);let ye=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:y.layers;for(let ve=0;ve<Y;ve++){let ae=k.getCamera(ve);if(J.isPointLight){let ue=k.camera,Be=k.matrix,Ke=J.distance||ue.far;Ke!==ue.far&&(ue.far=Ke,ue.updateProjectionMatrix()),Ga.setFromMatrixPosition(J.matrixWorld),ue.position.copy(Ga),Xo.copy(ue.position),Xo.add(j0[ve]),ue.up.copy(Y0[ve]),ue.lookAt(Xo),ue.updateMatrixWorld(),Be.makeTranslation(-Ga.x,-Ga.y,-Ga.z),ec.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ec,ue.coordinateSystem,ue.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)e.setRenderTarget(k.map,ve),e.clear();else{ve===0&&(e.setRenderTarget(k.map),e.clear());let ue=k.getViewport(ve);s.set(n.x*ue.x,n.y*ue.y,n.x*ue.z,n.y*ue.w),B.viewport(s)}r=k.getFrustum(ve),M(p,y,ae,J,ye,this.type)}k.isPointLightShadow!==!0&&this.type===ba&&S(k,y),k.needsUpdate=!1}g=this.type,v.needsUpdate=!1,e.setRenderTarget(P,C,L)};function S(R,p){let y=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new oi(a.x,a.y,{format:Cr,type:ni}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(p,null,y,f,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(p,null,y,m,x,null)}function b(R,p,y,P){let C=null,L=y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)C=L;else if(C=y.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let B=C.uuid,z=p.uuid,O=h[B];O===void 0&&(O={},h[B]=O);let q=O[z];q===void 0&&(q=C.clone(),O[z]=q,p.addEventListener("dispose",E)),C=q}if(C.visible=p.visible,C.wireframe=p.wireframe,P===ba?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=e.properties.get(C);B.light=y}return C}function M(R,p,y,P,C,L){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&L===ba)&&(!R.frustumCulled||R.intersectsFrustum(r))){R.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,R.matrixWorld);let z=t.update(R),O=R.material;if(Array.isArray(O)){let q=z.groups;for(let J=0,k=q.length;J<k;J++){let he=q[J],ee=O[he.materialIndex];if(ee&&ee.visible){let Y=b(R,ee,P,L);R.onBeforeShadow(e,R,p,y,z,Y,he),e.renderBufferDirect(y,null,z,Y,R,he),R.onAfterShadow(e,R,p,y,z,Y,he)}}}else if(O.visible){let q=b(R,O,P,L);R.onBeforeShadow(e,R,p,y,z,q,null),e.renderBufferDirect(y,null,z,q,R,null),R.onAfterShadow(e,R,p,y,z,q,null)}}let B=R.children;for(let z=0,O=B.length;z<O;z++)M(B[z],p,y,P,C,L)}function E(R){R.target.removeEventListener("dispose",E);for(let p in h){let y=h[p],P=R.target.uuid;P in y&&(y[P].dispose(),delete y[P])}}}function av(e,t){function i(){let U=!1,Ce=new Ot,be=null,De=new Ot(0,0,0,0);return{setMask:function(Ye){be!==Ye&&!U&&(e.colorMask(Ye,Ye,Ye,Ye),be=Ye)},setLocked:function(Ye){U=Ye},setClear:function(Ye,We,Se,ht,Et){Et===!0&&(Ye*=ht,We*=ht,Se*=ht),Ce.set(Ye,We,Se,ht),De.equals(Ce)===!1&&(e.clearColor(Ye,We,Se,ht),De.copy(Ce))},reset:function(){U=!1,be=null,De.set(-1,0,0,0)}}}function r(){let U=!1,Ce=!1,be=null,De=null,Ye=null;return{setReversed:function(We){if(Ce!==We){let Se=t.get("EXT_clip_control");We?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Ce=We;let ht=Ye;Ye=null,this.setClear(ht)}},getReversed:function(){return Ce},setTest:function(We){We?Le(e.DEPTH_TEST):pt(e.DEPTH_TEST)},setMask:function(We){be!==We&&!U&&(e.depthMask(We),be=We)},setFunc:function(We){if(Ce&&(We=du[We]),De!==We){switch(We){case os:e.depthFunc(e.NEVER);break;case ls:e.depthFunc(e.ALWAYS);break;case hs:e.depthFunc(e.LESS);break;case Ea:e.depthFunc(e.LEQUAL);break;case cs:e.depthFunc(e.EQUAL);break;case us:e.depthFunc(e.GEQUAL);break;case ds:e.depthFunc(e.GREATER);break;case ps:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}De=We}},setLocked:function(We){U=We},setClear:function(We){Ye!==We&&(Ye=We,Ce&&(We=1-We),e.clearDepth(We))},reset:function(){U=!1,be=null,De=null,Ye=null,Ce=!1}}}function a(){let U=!1,Ce=null,be=null,De=null,Ye=null,We=null,Se=null,ht=null,Et=null;return{setTest:function(ot){U||(ot?Le(e.STENCIL_TEST):pt(e.STENCIL_TEST))},setMask:function(ot){Ce!==ot&&!U&&(e.stencilMask(ot),Ce=ot)},setFunc:function(ot,Xe,wt){(be!==ot||De!==Xe||Ye!==wt)&&(e.stencilFunc(ot,Xe,wt),be=ot,De=Xe,Ye=wt)},setOp:function(ot,Xe,wt){(We!==ot||Se!==Xe||ht!==wt)&&(e.stencilOp(ot,Xe,wt),We=ot,Se=Xe,ht=wt)},setLocked:function(ot){U=ot},setClear:function(ot){Et!==ot&&(e.clearStencil(ot),Et=ot)},reset:function(){U=!1,Ce=null,be=null,De=null,Ye=null,We=null,Se=null,ht=null,Et=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,c={},d={},f={},m=new WeakMap,u=[],x=null,v=!1,g=null,S=null,b=null,M=null,E=null,R=null,p=null,y=new $e(0,0,0),P=0,C=!1,L=null,B=null,z=null,O=null,q=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,he=0,ee=e.getParameter(e.VERSION);ee.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(ee)[1]),k=he>=1):ee.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),k=he>=2);let Y=null,ye={},ve=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),ue=new Ot().fromArray(ve),Be=new Ot().fromArray(ae);function Ke(U,Ce,be,De){let Ye=new Uint8Array(4),We=e.createTexture();e.bindTexture(U,We),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<be;Se++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(Ce,0,e.RGBA,1,1,De,0,e.RGBA,e.UNSIGNED_BYTE,Ye):e.texImage2D(Ce+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Ye);return We}let Qe={};Qe[e.TEXTURE_2D]=Ke(e.TEXTURE_2D,e.TEXTURE_2D,1),Qe[e.TEXTURE_CUBE_MAP]=Ke(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[e.TEXTURE_2D_ARRAY]=Ke(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Qe[e.TEXTURE_3D]=Ke(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Le(e.DEPTH_TEST),s.setFunc(Ea),it(!1),rt(ll),Le(e.CULL_FACE),Ue(Ar);function Le(U){c[U]!==!0&&(e.enable(U),c[U]=!0)}function pt(U){c[U]!==!1&&(e.disable(U),c[U]=!1)}function lt(U,Ce){return U===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===Ce&&f[e.READ_FRAMEBUFFER]===Ce?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Ce),f[e.DRAW_FRAMEBUFFER]=Ce,f[e.READ_FRAMEBUFFER]=Ce,!0):f[U]===Ce?!1:(e.bindFramebuffer(U,Ce),f[U]=Ce,!0)}function Ie(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),f[U]||null}function qe(U,Ce){let be=u,De=!1;if(U){be=m.get(Ce),be===void 0&&(be=[],m.set(Ce,be));let Ye=U.textures;if(be.length!==Ye.length||be[0]!==e.COLOR_ATTACHMENT0){for(let We=0,Se=Ye.length;We<Se;We++)be[We]=e.COLOR_ATTACHMENT0+We;be.length=Ye.length,De=!0}}else be[0]!==e.BACK&&(be[0]=e.BACK,De=!0);De&&e.drawBuffers(be)}function _e(U){return x!==U?(e.useProgram(U),x=U,!0):!1}let Ae={[Xr]:e.FUNC_ADD,[Uc]:e.FUNC_SUBTRACT,[Oc]:e.FUNC_REVERSE_SUBTRACT};Ae[Fc]=e.MIN,Ae[Bc]=e.MAX;let Te={[zc]:e.ZERO,[Vc]:e.ONE,[kc]:e.SRC_COLOR,[ul]:e.SRC_ALPHA,[jc]:e.SRC_ALPHA_SATURATE,[Wc]:e.DST_COLOR,[Hc]:e.DST_ALPHA,[qc]:e.ONE_MINUS_SRC_COLOR,[dl]:e.ONE_MINUS_SRC_ALPHA,[Xc]:e.ONE_MINUS_DST_COLOR,[Gc]:e.ONE_MINUS_DST_ALPHA,[Yc]:e.CONSTANT_COLOR,[Jc]:e.ONE_MINUS_CONSTANT_COLOR,[Kc]:e.CONSTANT_ALPHA,[Zc]:e.ONE_MINUS_CONSTANT_ALPHA};function Ue(U,Ce,be,De,Ye,We,Se,ht,Et,ot){if(U===Ar){v===!0&&(pt(e.BLEND),v=!1);return}if(v===!1&&(Le(e.BLEND),v=!0),U!==Dc){if(U!==g||ot!==C){if((S!==Xr||E!==Xr)&&(e.blendEquation(e.FUNC_ADD),S=Xr,E=Xr),ot)switch(U){case Ta:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $i:e.blendFunc(e.ONE,e.ONE);break;case hl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case cl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:mt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ta:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $i:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case hl:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",U);break}b=null,M=null,R=null,p=null,y.set(0,0,0),P=0,g=U,C=ot}return}Ye=Ye||Ce,We=We||be,Se=Se||De,(Ce!==S||Ye!==E)&&(e.blendEquationSeparate(Ae[Ce],Ae[Ye]),S=Ce,E=Ye),(be!==b||De!==M||We!==R||Se!==p)&&(e.blendFuncSeparate(Te[be],Te[De],Te[We],Te[Se]),b=be,M=De,R=We,p=Se),(ht.equals(y)===!1||Et!==P)&&(e.blendColor(ht.r,ht.g,ht.b,Et),y.copy(ht),P=Et),g=U,C=!1}function Ze(U,Ce){U.side===Kt?pt(e.CULL_FACE):Le(e.CULL_FACE);let be=U.side===ui;Ce&&(be=!be),it(be),U.blending===Ta&&U.transparent===!1?Ue(Ar):Ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),n.setMask(U.colorWrite);let De=U.stencilWrite;o.setTest(De),De&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Le(e.SAMPLE_ALPHA_TO_COVERAGE):pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function it(U){L!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),L=U)}function rt(U){U!==Lc?(Le(e.CULL_FACE),U!==B&&(U===ll?e.cullFace(e.BACK):U===Ic?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pt(e.CULL_FACE),B=U}function we(U){U!==z&&(k&&e.lineWidth(U),z=U)}function xt(U,Ce,be){U?(Le(e.POLYGON_OFFSET_FILL),(O!==Ce||q!==be)&&(O=Ce,q=be,s.getReversed()&&(Ce=-Ce,be=-be),e.polygonOffset(Ce,be))):pt(e.POLYGON_OFFSET_FILL)}function yt(U){U?Le(e.SCISSOR_TEST):pt(e.SCISSOR_TEST)}function G(U){U===void 0&&(U=e.TEXTURE0+J-1),Y!==U&&(e.activeTexture(U),Y=U)}function K(U,Ce,be){be===void 0&&(Y===null?be=e.TEXTURE0+J-1:be=Y);let De=ye[be];De===void 0&&(De={type:void 0,texture:void 0},ye[be]=De),(De.type!==U||De.texture!==Ce)&&(Y!==be&&(e.activeTexture(be),Y=be),e.bindTexture(U,Ce||Qe[U]),De.type=U,De.texture=Ce)}function le(){let U=ye[Y];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Pe(){try{e.compressedTexImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function re(){try{e.compressedTexImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function xe(){try{e.texSubImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function fe(){try{e.texSubImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function me(){try{e.compressedTexSubImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function ct(){try{e.compressedTexSubImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function I(){try{e.texStorage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function T(){try{e.texStorage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function Z(){try{e.texImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function Me(){try{e.texImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function de(U){return d[U]!==void 0?d[U]:e.getParameter(U)}function Fe(U,Ce){d[U]!==Ce&&(e.pixelStorei(U,Ce),d[U]=Ce)}function Oe(U){ue.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),ue.copy(U))}function j(U){Be.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),Be.copy(U))}function ne(U,Ce){let be=h.get(Ce);be===void 0&&(be=new WeakMap,h.set(Ce,be));let De=be.get(U);De===void 0&&(De=e.getUniformBlockIndex(Ce,U.name),e.uniformBlockBinding(Ce,De,De),be.set(U,De))}function ke(U,Ce,be){let De=h.get(Ce).get(U);l[De]!==be&&(e.bindBufferBase(e.UNIFORM_BUFFER,De,be),l[De]=be)}function st(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},Y=null,ye={},f={},l={},m=new WeakMap,u=[],x=null,v=!1,g=null,S=null,b=null,M=null,E=null,R=null,p=null,y=new $e(0,0,0),P=0,C=!1,L=null,B=null,z=null,O=null,q=null,ue.set(0,0,e.canvas.width,e.canvas.height),Be.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:Le,disable:pt,bindFramebuffer:lt,getBoundFramebuffer:Ie,drawBuffers:qe,useProgram:_e,setBlending:Ue,setMaterial:Ze,setFlipSided:it,setCullFace:rt,setLineWidth:we,setPolygonOffset:xt,setScissorTest:yt,activeTexture:G,bindTexture:K,unbindTexture:le,compressedTexImage2D:Pe,compressedTexImage3D:re,texImage2D:Z,texImage3D:Me,pixelStorei:Fe,getParameter:de,updateUBOMapping:ne,uniformBlockBinding:ke,texStorage2D:I,texStorage3D:T,texSubImage2D:xe,texSubImage3D:fe,compressedTexSubImage2D:me,compressedTexSubImage3D:ct,scissor:Oe,viewport:j,reset:st}}function nv(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ee,c=new WeakMap,d=new Set,f,m=new WeakMap,u=new Set,x=new FinalizationRegistry(I=>u.delete(I)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return v?new OffscreenCanvas(I,T):is("canvas")}function S(I,T,Z){let Me=1,de=ct(I);if((de.width>Z||de.height>Z)&&(Me=Z/Math.max(de.width,de.height)),Me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Fe=Math.floor(Me*de.width),Oe=Math.floor(Me*de.height);f===void 0&&(f=g(Fe,Oe));let j=T?g(Fe,Oe):f;return j.width=Fe,j.height=Oe,j.getContext("2d").drawImage(I,0,0,Fe,Oe),ft("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Fe+"x"+Oe+")."),j}else return"data"in I&&ft("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function b(I){return I.type===Ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){e.generateMipmap(I)}function E(I){return I.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?e.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(I,T,Z,Me,de,Fe=!1){if(I!==null){if(e[I]!==void 0)return e[I];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Oe;Me&&(Oe=t.get("EXT_texture_norm16"),Oe||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===e.RED&&(Z===e.FLOAT&&(j=e.R32F),Z===e.HALF_FLOAT&&(j=e.R16F),Z===e.UNSIGNED_BYTE&&(j=e.R8),Z===e.UNSIGNED_SHORT&&Oe&&(j=Oe.R16_EXT),Z===e.SHORT&&Oe&&(j=Oe.R16_SNORM_EXT)),T===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.R8UI),Z===e.UNSIGNED_SHORT&&(j=e.R16UI),Z===e.UNSIGNED_INT&&(j=e.R32UI),Z===e.BYTE&&(j=e.R8I),Z===e.SHORT&&(j=e.R16I),Z===e.INT&&(j=e.R32I)),T===e.RG&&(Z===e.FLOAT&&(j=e.RG32F),Z===e.HALF_FLOAT&&(j=e.RG16F),Z===e.UNSIGNED_BYTE&&(j=e.RG8),Z===e.UNSIGNED_SHORT&&Oe&&(j=Oe.RG16_EXT),Z===e.SHORT&&Oe&&(j=Oe.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.RG8UI),Z===e.UNSIGNED_SHORT&&(j=e.RG16UI),Z===e.UNSIGNED_INT&&(j=e.RG32UI),Z===e.BYTE&&(j=e.RG8I),Z===e.SHORT&&(j=e.RG16I),Z===e.INT&&(j=e.RG32I)),T===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(j=e.RGB16UI),Z===e.UNSIGNED_INT&&(j=e.RGB32UI),Z===e.BYTE&&(j=e.RGB8I),Z===e.SHORT&&(j=e.RGB16I),Z===e.INT&&(j=e.RGB32I)),T===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),Z===e.UNSIGNED_INT&&(j=e.RGBA32UI),Z===e.BYTE&&(j=e.RGBA8I),Z===e.SHORT&&(j=e.RGBA16I),Z===e.INT&&(j=e.RGBA32I)),T===e.RGB&&(Z===e.UNSIGNED_SHORT&&Oe&&(j=Oe.RGB16_EXT),Z===e.SHORT&&Oe&&(j=Oe.RGB16_SNORM_EXT),Z===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),Z===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),T===e.RGBA){let ne=Fe?gn:At.getTransfer(de);Z===e.FLOAT&&(j=e.RGBA32F),Z===e.HALF_FLOAT&&(j=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(j=ne===Dt?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT&&Oe&&(j=Oe.RGBA16_EXT),Z===e.SHORT&&Oe&&(j=Oe.RGBA16_SNORM_EXT),Z===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function p(I,T){let Z;return I?T===null||T===ki||T===Yr?Z=e.DEPTH24_STENCIL8:T===Ei?Z=e.DEPTH32F_STENCIL8:T===wa&&(Z=e.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ki||T===Yr?Z=e.DEPTH_COMPONENT24:T===Ei?Z=e.DEPTH_COMPONENT32F:T===wa&&(Z=e.DEPTH_COMPONENT16),Z}function y(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==mi?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);r.get(I).__ref=T,u.add(T),x.register(I,T,T)}function C(I){let T=r.get(I).__ref;T!==void 0&&(u.delete(T),x.unregister(T))}function L(I){z(I.target)}function B(I){O(I.target)}function z(I){I.removeEventListener("dispose",L),C(I),J(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&d.delete(I)}function O(I){I.removeEventListener("dispose",B),C(I),he(I)}function q(){for(let I of u){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):z(T))}u.clear(),d.clear()}function J(I){let T=r.get(I);if(T.__webglInit===void 0)return;let Z=I.source,Me=m.get(Z);if(Me){let de=Me[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&k(I),Object.keys(Me).length===0&&m.delete(Z)}r.remove(I)}function k(I){let T=r.get(I);e.deleteTexture(T.__webglTexture);let Z=I.source,Me=m.get(Z);delete Me[T.__cacheKey],s.memory.textures--}function he(I){let T=r.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&z(Z),I.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let Fe=0;Fe<T.__webglFramebuffer[de].length;Fe++)e.deleteFramebuffer(T.__webglFramebuffer[de][Fe]);else e.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)e.deleteFramebuffer(T.__webglFramebuffer[de]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Me=I.textures;for(let de=0,Fe=Me.length;de<Fe;de++){let Oe=r.get(Me[de]);Oe.__webglTexture&&(e.deleteTexture(Oe.__webglTexture),s.memory.textures--),r.remove(Me[de])}r.remove(I)}let ee=0;function Y(){ee=0}function ye(){return ee}function ve(I){ee=I}function ae(){let I=ee;return I>=a.maxTextures&&ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+a.maxTextures),ee+=1,I}function ue(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Be(I,T){let Z=r.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let Me=I.image;if(Me===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(Z,I,T);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+T)}function Ke(I,T){let Z=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Ue(Z,I,T);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+T)}function Qe(I,T){let Z=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){Ue(Z,I,T);return}i.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+T)}function Le(I,T){let Z=r.get(I);if(I.version>0&&Z.__version!==I.version){Ze(Z,I,T);return}i.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+T)}let pt={[fs]:e.REPEAT,[Qi]:e.CLAMP_TO_EDGE,[ms]:e.MIRRORED_REPEAT},lt={[Ht]:e.NEAREST,[gs]:e.NEAREST_MIPMAP_NEAREST,[Sl]:e.NEAREST_MIPMAP_LINEAR,[mi]:e.LINEAR,[eu]:e.LINEAR_MIPMAP_NEAREST,[jr]:e.LINEAR_MIPMAP_LINEAR},Ie={[au]:e.NEVER,[Ul]:e.ALWAYS,[nu]:e.LESS,[Nl]:e.LEQUAL,[su]:e.EQUAL,[Dl]:e.GEQUAL,[ou]:e.GREATER,[lu]:e.NOTEQUAL};function qe(I,T){let Z=T.magFilter,Me=T.minFilter;if(T.type===Ei&&T.format!==er&&T.format!==tr&&t.has("OES_texture_float_linear")===!1&&((Z!==Ht||Me!==Ht&&Me!==gs)&&zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ht,Me=Me!==Ht&&Me!==mi&&T.mipmaps.length>0?gs:Ht),e.texParameteri(I,e.TEXTURE_WRAP_S,pt[T.wrapS]),e.texParameteri(I,e.TEXTURE_WRAP_T,pt[T.wrapT]),(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)&&e.texParameteri(I,e.TEXTURE_WRAP_R,pt[T.wrapR]),e.texParameteri(I,e.TEXTURE_MAG_FILTER,lt[Z]),e.texParameteri(I,e.TEXTURE_MIN_FILTER,lt[Me]),T.compareFunction&&(e.texParameteri(I,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(I,e.TEXTURE_COMPARE_FUNC,Ie[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ht||T.minFilter!==Sl&&T.minFilter!==jr||T.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let de=t.get("EXT_texture_filter_anisotropic");e.texParameterf(I,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function _e(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),P(T));let Me=T.source,de=m.get(Me);de===void 0&&(de={},m.set(Me,de));let Fe=ue(T);if(Fe!==I.__cacheKey){de[Fe]===void 0&&(de[Fe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),de[Fe].usedTimes++;let Oe=de[I.__cacheKey];Oe!==void 0&&(de[I.__cacheKey].usedTimes--,Oe.usedTimes===0&&k(T)),I.__cacheKey=Fe,I.__webglTexture=de[Fe].texture}return Z}function Ae(I,T,Z){return Math.floor(Math.floor(I/Z)/T)}function Te(I,T,Z,Me){let de=I.updateRanges;if(de.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,Z,Me,T.data);else{de.sort((ke,st)=>ke.start-st.start);let Fe=0;for(let ke=1;ke<de.length;ke++){let st=de[Fe],U=de[ke],Ce=st.start+st.count,be=Ae(U.start,T.width,4),De=Ae(st.start,T.width,4);U.start<=Ce+1&&be===De&&Ae(U.start+U.count-1,T.width,4)===be?st.count=Math.max(st.count,U.start+U.count-st.start):(++Fe,de[Fe]=U)}de.length=Fe+1;let Oe=i.getParameter(e.UNPACK_ROW_LENGTH),j=i.getParameter(e.UNPACK_SKIP_PIXELS),ne=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let ke=0,st=de.length;ke<st;ke++){let U=de[ke],Ce=Math.floor(U.start/4),be=Math.ceil(U.count/4),De=Ce%T.width,Ye=Math.floor(Ce/T.width),We=be;i.pixelStorei(e.UNPACK_SKIP_PIXELS,De),i.pixelStorei(e.UNPACK_SKIP_ROWS,Ye),i.texSubImage2D(e.TEXTURE_2D,0,De,Ye,We,1,Z,Me,T.data)}I.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Oe),i.pixelStorei(e.UNPACK_SKIP_PIXELS,j),i.pixelStorei(e.UNPACK_SKIP_ROWS,ne)}}function Ue(I,T,Z){let Me=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Me=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Me=e.TEXTURE_3D);let de=_e(I,T),Fe=T.source;i.bindTexture(Me,I.__webglTexture,e.TEXTURE0+Z);let Oe=r.get(Fe);if(Fe.version!==Oe.__version||de===!0){if(i.activeTexture(e.TEXTURE0+Z),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let Se=At.getPrimaries(At.workingColorSpace),ht=T.colorSpace===ir?null:At.getPrimaries(T.colorSpace),Et=T.colorSpace===ir||Se===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let j=S(T.image,!1,a.maxTextureSize);j=me(T,j);let ne=n.convert(T.format,T.colorSpace),ke=n.convert(T.type),st=R(T.internalFormat,ne,ke,T.normalized,T.colorSpace,T.isVideoTexture);qe(Me,T);let U,Ce=T.mipmaps,be=T.isVideoTexture!==!0,De=Oe.__version===void 0||de===!0,Ye=Fe.dataReady,We=y(T,j);if(T.isDepthTexture)st=p(T.format===tr,T.type),De&&(be?i.texStorage2D(e.TEXTURE_2D,1,st,j.width,j.height):i.texImage2D(e.TEXTURE_2D,0,st,j.width,j.height,0,ne,ke,null));else if(T.isDataTexture)if(Ce.length>0){be&&De&&i.texStorage2D(e.TEXTURE_2D,We,st,Ce[0].width,Ce[0].height);for(let Se=0,ht=Ce.length;Se<ht;Se++)U=Ce[Se],be?Ye&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,U.width,U.height,ne,ke,U.data):i.texImage2D(e.TEXTURE_2D,Se,st,U.width,U.height,0,ne,ke,U.data);T.generateMipmaps=!1}else be?(De&&i.texStorage2D(e.TEXTURE_2D,We,st,j.width,j.height),Ye&&Te(T,j,ne,ke)):i.texImage2D(e.TEXTURE_2D,0,st,j.width,j.height,0,ne,ke,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&De&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,st,Ce[0].width,Ce[0].height,j.depth);for(let Se=0,ht=Ce.length;Se<ht;Se++)if(U=Ce[Se],T.format!==qi)if(ne!==null)if(be){if(Ye)if(T.layerUpdates.size>0){let Et=Pc(U.width,U.height,T.format,T.type);for(let ot of T.layerUpdates){let Xe=U.data.subarray(ot*Et/U.data.BYTES_PER_ELEMENT,(ot+1)*Et/U.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,ot,U.width,U.height,1,ne,Xe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,U.width,U.height,j.depth,ne,U.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Se,st,U.width,U.height,j.depth,0,U.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ye&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,U.width,U.height,j.depth,ne,ke,U.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Se,st,U.width,U.height,j.depth,0,ne,ke,U.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&De&&i.texStorage2D(e.TEXTURE_2D,We,st,Ce[0].width,Ce[0].height);for(let Se=0,ht=Ce.length;Se<ht;Se++)U=Ce[Se],T.format!==qi?ne!==null?be?Ye&&i.compressedTexSubImage2D(e.TEXTURE_2D,Se,0,0,U.width,U.height,ne,U.data):i.compressedTexImage2D(e.TEXTURE_2D,Se,st,U.width,U.height,0,U.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ye&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,U.width,U.height,ne,ke,U.data):i.texImage2D(e.TEXTURE_2D,Se,st,U.width,U.height,0,ne,ke,U.data)}else if(T.isDataArrayTexture)if(be){if(De&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,st,j.width,j.height,j.depth),Ye)if(T.layerUpdates.size>0){let Se=Pc(j.width,j.height,T.format,T.type);for(let ht of T.layerUpdates){let Et=j.data.subarray(ht*Se/j.data.BYTES_PER_ELEMENT,(ht+1)*Se/j.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ht,j.width,j.height,1,ne,ke,Et)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ne,ke,j.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,st,j.width,j.height,j.depth,0,ne,ke,j.data);else if(T.isData3DTexture)be?(De&&i.texStorage3D(e.TEXTURE_3D,We,st,j.width,j.height,j.depth),Ye&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ne,ke,j.data)):i.texImage3D(e.TEXTURE_3D,0,st,j.width,j.height,j.depth,0,ne,ke,j.data);else if(T.isFramebufferTexture){if(De)if(be)i.texStorage2D(e.TEXTURE_2D,We,st,j.width,j.height);else{let Se=j.width,ht=j.height;for(let Et=0;Et<We;Et++)i.texImage2D(e.TEXTURE_2D,Et,st,Se,ht,0,ne,ke,null),Se>>=1,ht>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Se=e.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==Se){Se.appendChild(j),d.add(T),Se.onpaint=Xe=>{let wt=Xe.changedElements;for(let It of d)wt.includes(It.image)&&(It.needsUpdate=!0)},Se.requestPaint();return}let ht;try{ht=Se.getElementImageDefaultSize(j)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;Se.requestPaint();return}let Et=Math.ceil(ht.width),ot=Math.ceil(ht.height);if(Et===0||ot===0)return;(De||I.__width!==Et||I.__height!==ot)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Et,ot,0,e.RGBA,e.UNSIGNED_BYTE,null),I.__width=Et,I.__height=ot),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,j,{width:Et,height:ot}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(be&&De){let Se=ct(Ce[0]);i.texStorage2D(e.TEXTURE_2D,We,st,Se.width,Se.height)}for(let Se=0,ht=Ce.length;Se<ht;Se++)U=Ce[Se],be?Ye&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,ne,ke,U):i.texImage2D(e.TEXTURE_2D,Se,st,ne,ke,U);T.generateMipmaps=!1}else if(be){if(De){let Se=ct(j);i.texStorage2D(e.TEXTURE_2D,We,st,Se.width,Se.height)}Ye&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,ne,ke,j)}else i.texImage2D(e.TEXTURE_2D,0,st,ne,ke,j);b(T)&&T.mipmapsAutoUpdate===!0&&M(Me),Oe.__version=Fe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ze(I,T,Z){if(T.image.length!==6)return;let Me=_e(I,T),de=T.source;i.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+Z);let Fe=r.get(de);if(de.version!==Fe.__version||Me===!0){i.activeTexture(e.TEXTURE0+Z);let Oe=At.getPrimaries(At.workingColorSpace),j=T.colorSpace===ir?null:At.getPrimaries(T.colorSpace),ne=T.colorSpace===ir||Oe===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ke=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Xe=0;Xe<6;Xe++)!ke&&!st?U[Xe]=S(T.image[Xe],!0,a.maxCubemapSize):U[Xe]=st?T.image[Xe].image:T.image[Xe],U[Xe]=me(T,U[Xe]);let Ce=U[0],be=n.convert(T.format,T.colorSpace),De=n.convert(T.type),Ye=R(T.internalFormat,be,De,T.normalized,T.colorSpace),We=T.isVideoTexture!==!0,Se=Fe.__version===void 0||Me===!0,ht=de.dataReady,Et=y(T,Ce);qe(e.TEXTURE_CUBE_MAP,T);let ot;if(T.isDepthTexture){if(Ye=p(T.format===tr,T.type),Se)if(We)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,Ye,Ce.width,Ce.height);else for(let Xe=0;Xe<6;Xe++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ye,Ce.width,Ce.height,0,be,De,null)}else if(ke){We&&Se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Et,Ye,Ce.width,Ce.height);for(let Xe=0;Xe<6;Xe++){ot=U[Xe].mipmaps;for(let wt=0;wt<ot.length;wt++){let It=ot[wt];T.format!==qi?be!==null?We?ht&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,0,0,It.width,It.height,be,It.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,Ye,It.width,It.height,0,It.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,0,0,It.width,It.height,be,De,It.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,Ye,It.width,It.height,0,be,De,It.data)}}}else{if(ot=T.mipmaps,We&&Se){ot.length>0&&Et++;let Xe=ct(U[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Et,Ye,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(st){We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,U[Xe].width,U[Xe].height,be,De,U[Xe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ye,U[Xe].width,U[Xe].height,0,be,De,U[Xe].data);for(let wt=0;wt<ot.length;wt++){let It=ot[wt].image[Xe].image;We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,0,0,It.width,It.height,be,De,It.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,Ye,It.width,It.height,0,be,De,It.data)}}else{We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,be,De,U[Xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,Ye,be,De,U[Xe]);for(let wt=0;wt<ot.length;wt++){let It=ot[wt];We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,0,0,be,De,It.image[Xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,Ye,be,De,It.image[Xe])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),Fe.__version=de.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function it(I,T,Z,Me,de,Fe){let Oe=n.convert(Z.format,Z.colorSpace),j=n.convert(Z.type),ne=R(Z.internalFormat,Oe,j,Z.normalized,Z.colorSpace),ke=r.get(T),st=r.get(Z);if(st.__renderTarget=T,!ke.__hasExternalTextures){let U=Math.max(1,T.width>>Fe),Ce=Math.max(1,T.height>>Fe);de===e.TEXTURE_3D||de===e.TEXTURE_2D_ARRAY?i.texImage3D(de,Fe,ne,U,Ce,T.depth,0,Oe,j,null):i.texImage2D(de,Fe,ne,U,Ce,0,Oe,j,null)}i.bindFramebuffer(e.FRAMEBUFFER,I),xe(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,de,st.__webglTexture,0,re(T)):(de===e.TEXTURE_2D||de>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Me,de,st.__webglTexture,Fe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function rt(I,T,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,I),T.depthBuffer){let Me=T.depthTexture,de=Me&&Me.isDepthTexture?Me.type:null,Fe=p(T.stencilBuffer,de),Oe=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re(T),Fe,T.width,T.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,re(T),Fe,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,Fe,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Oe,e.RENDERBUFFER,I)}else{let Me=T.textures;for(let de=0;de<Me.length;de++){let Fe=Me[de],Oe=n.convert(Fe.format,Fe.colorSpace),j=n.convert(Fe.type),ne=R(Fe.internalFormat,Oe,j,Fe.normalized,Fe.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,re(T),ne,T.width,T.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,re(T),ne,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,ne,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(I,T,Z){let Me=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=r.get(T.depthTexture);de.__renderTarget=T;let Fe=Me?T.depthTexture.image[0]:T.depthTexture.image;(!de.__webglTexture||Fe.width!==T.width||Fe.height!==T.height)&&(Fe.width=T.width,Fe.height=T.height,T.depthTexture.needsUpdate=!0),Me?Le(T.depthTexture,0):Be(T.depthTexture,0);let Oe=de.__webglTexture,j=re(T),ne=Me?e.TEXTURE_CUBE_MAP_POSITIVE_X+Z:e.TEXTURE_2D,ke=T.depthTexture.format===tr?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===er)xe(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ke,ne,Oe,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,ke,ne,Oe,0);else if(T.depthTexture.format===tr)xe(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ke,ne,Oe,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,ke,ne,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(I){let T=r.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Me=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Me){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",de)};Me.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=Me}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let Me=0;Me<6;Me++)we(T.__webglFramebuffer[Me],I,Me);else I.texture.mipmaps.length>0?we(T.__webglFramebuffer[0],I,0):we(T.__webglFramebuffer,I,0);else if(Z){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=e.createRenderbuffer(),rt(T.__webglDepthbuffer[Me],I,!1);else{let de=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Fe=T.__webglDepthbuffer[Me];e.bindRenderbuffer(e.RENDERBUFFER,Fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,Fe)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),rt(T.__webglDepthbuffer,I,!1);else{let Me=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,de)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function yt(I,T,Z){let Me=r.get(I);T!==void 0&&it(Me.__webglFramebuffer,I,I.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&xt(I)}function G(I){let T=I.texture,Z=r.get(I),Me=r.get(T);I.addEventListener("dispose",B),P(I);let de=I.textures,Fe=I.isWebGLCubeRenderTarget===!0,Oe=de.length>1;if(Oe||(Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture()),Me.__version=T.version,s.memory.textures++),Fe){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let ne=0;ne<T.mipmaps.length;ne++)Z.__webglFramebuffer[j][ne]=e.createFramebuffer()}else Z.__webglFramebuffer[j]=e.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Z.__webglFramebuffer[j]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Oe)for(let j=0,ne=de.length;j<ne;j++){let ke=r.get(de[j]);ke.__webglTexture===void 0&&(ke.__webglTexture=e.createTexture(),s.memory.textures++)}if(I.samples>0&&xe(I)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<de.length;j++){let ne=de[j];Z.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let ke=n.convert(ne.format,ne.colorSpace),st=n.convert(ne.type),U=R(ne.internalFormat,ke,st,ne.normalized,ne.colorSpace,I.isXRRenderTarget===!0),Ce=re(I);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ce,U,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}e.bindRenderbuffer(e.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),rt(Z.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Fe){i.bindTexture(e.TEXTURE_CUBE_MAP,Me.__webglTexture),qe(e.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)it(Z.__webglFramebuffer[j][ne],I,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,ne);else it(Z.__webglFramebuffer[j],I,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(T)?M(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Oe){for(let j=0,ne=de.length;j<ne;j++){let ke=de[j],st=r.get(ke),U=e.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,st.__webglTexture),qe(U,ke),it(Z.__webglFramebuffer,I,ke,e.COLOR_ATTACHMENT0+j,U,0),b(ke)&&M(U)}i.unbindTexture()}else{let j=e.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(j,Me.__webglTexture),qe(j,T),T.mipmaps.length>0)for(let ne=0;ne<T.mipmaps.length;ne++)it(Z.__webglFramebuffer[ne],I,T,e.COLOR_ATTACHMENT0,j,ne);else it(Z.__webglFramebuffer,I,T,e.COLOR_ATTACHMENT0,j,0);b(T)?M(j):T.mipmaps.length>0&&e.texParameteri(j,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&xt(I)}function K(I){let T=I.textures;for(let Z=0,Me=T.length;Z<Me;Z++){let de=T[Z];if(b(de)&&de.mipmapsAutoUpdate===!0){let Fe=E(I),Oe=r.get(de).__webglTexture;i.bindTexture(Fe,Oe),M(Fe),i.unbindTexture()}}}let le=[];function Pe(I){if(I.samples>0){if(xe(I)===!1){let T=I.textures,Z=I.width,Me=I.height,de=e.COLOR_BUFFER_BIT,Fe=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Oe=r.get(I),j=T.length>1;if(j)for(let ne=0;ne<T.length;ne++)i.bindFramebuffer(e.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ne=0;ne<T.length;ne++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=e.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=e.STENCIL_BUFFER_BIT)),j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Oe.__webglColorRenderbuffer[ne]);let ke=r.get(T[ne]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ke,0)}e.blitFramebuffer(0,0,Z,Me,0,0,Z,Me,de,e.NEAREST),l===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+ne),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&le.push(Fe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let ne=0;ne<T.length;ne++){i.bindFramebuffer(e.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.RENDERBUFFER,Oe.__webglColorRenderbuffer[ne]);let ke=r.get(T[ne]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Oe.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ne,e.TEXTURE_2D,ke,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function re(I){return Math.min(a.maxSamples,I.samples)}function xe(I){let T=r.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(I){let T=s.render.frame;c.get(I)!==T&&(c.set(I,T),I.update())}function me(I,T){let Z=I.colorSpace,Me=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==Aa&&Z!==ir&&(At.getTransfer(Z)===Dt?(Me!==qi||de!==vi)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Z)),T}function ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=ae,this.resetTextureUnits=Y,this.getTextureUnits=ye,this.setTextureUnits=ve,this.setTexture2D=Be,this.setTexture2DArray=Ke,this.setTexture3D=Qe,this.setTextureCube=Le,this.rebindTextures=yt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=xe,this.dispose=q}function sv(e,t){function i(r,a=ir){let n,s=At.getTransfer(a);if(r===vi)return e.UNSIGNED_BYTE;if(r===_s)return e.UNSIGNED_SHORT_4_4_4_4;if(r===xs)return e.UNSIGNED_SHORT_5_5_5_1;if(r===El)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===wl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===bl)return e.BYTE;if(r===Tl)return e.SHORT;if(r===wa)return e.UNSIGNED_SHORT;if(r===vs)return e.INT;if(r===ki)return e.UNSIGNED_INT;if(r===Ei)return e.FLOAT;if(r===ni)return e.HALF_FLOAT;if(r===Al)return e.ALPHA;if(r===Rl)return e.RGB;if(r===qi)return e.RGBA;if(r===er)return e.DEPTH_COMPONENT;if(r===tr)return e.DEPTH_STENCIL;if(r===Ms)return e.RED;if(r===ys)return e.RED_INTEGER;if(r===Cr)return e.RG;if(r===Ss)return e.RG_INTEGER;if(r===bs)return e.RGBA_INTEGER;if(r===hn||r===cn||r===un||r===dn)if(s===Dt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===hn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===cn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===un)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===dn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===hn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===cn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===un)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===dn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ts||r===Es||r===ws||r===As)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Ts)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Es)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ws)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===As)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Rs||r===Cs||r===Ps||r===Ls||r===Is||r===pn||r===Ns)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Rs||r===Cs)return s===Dt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Ps)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Ls)return n.COMPRESSED_R11_EAC;if(r===Is)return n.COMPRESSED_SIGNED_R11_EAC;if(r===pn)return n.COMPRESSED_RG11_EAC;if(r===Ns)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Ds||r===Us||r===Os||r===Fs||r===Bs||r===zs||r===Vs||r===ks||r===qs||r===Hs||r===Gs||r===Ws||r===Xs||r===js)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Ds)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Us)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Os)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Fs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Bs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===zs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ks)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===qs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Hs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Gs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ws)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Xs)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===js)return s===Dt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ys||r===Js||r===Ks)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===Ys)return s===Dt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Js)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ks)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Zs||r===$s||r===fn||r===Qs)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===Zs)return n.COMPRESSED_RED_RGTC1_EXT;if(r===$s)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===fn)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Qs)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Yr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function ov(e,t){function i(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function r(v,g){g.color.getRGB(v.fogColor.value,wc(e)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function a(v,g,S,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?n(v,g):g.isMeshLambertMaterial?(n(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(n(v,g),d(v,g)):g.isMeshPhongMaterial?(n(v,g),c(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(n(v,g),f(v,g),g.isMeshPhysicalMaterial&&m(v,g,M)):g.isMeshMatcapMaterial?(n(v,g),u(v,g)):g.isMeshDepthMaterial?n(v,g):g.isMeshDistanceMaterial?(n(v,g),x(v,g)):g.isMeshNormalMaterial?n(v,g):g.isLineBasicMaterial?(s(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,S,b):g.isSpriteMaterial?h(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function n(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,i(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,i(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===ui&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,i(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===ui&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,i(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,i(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,M=S.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(Q0.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(tc),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,v.aoMapTransform))}function s(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,i(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,S,b){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*S,v.scale.value=b*.5,g.map&&(v.map.value=g.map,i(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,i(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function m(v,g,S){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,i(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ui&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,v.specularIntensityMapTransform))}function u(v,g){g.matcap&&(v.matcap.value=g.matcap)}function x(v,g){let S=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function lv(e,t,i,r){let a={},n={};function s(S,b){let M=b.program;r.uniformBlockBinding(S,M,a[S.id])}function o(S,b){let M=a[S.id];M===void 0&&(u(S),M=l(S),a[S.id]=M,S.addEventListener("dispose",v));let E=b.program;r.updateUBOMapping(S,E);let R=t.render.frame;n[S.id]!==R&&(h(S),n[S.id]=R)}function l(S){let b=e.createBuffer(),M=S.__size,E=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,M,E),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function h(S){let b=a[S.id],M=S.uniforms,E=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let R=0,p=M.length;R<p;R++){let y=M[R];if(Array.isArray(y))for(let P=0,C=y.length;P<C;P++)c(y[P],R,P,E);else c(y,R,0,E)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(S,b,M,E){if(f(S,b,M,E)===!0){let R=S.__offset,p=S.value;if(Array.isArray(p)){let y=0;for(let P=0;P<p.length;P++){let C=p[P],L=x(C,!0);d(C,S.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,S.__data)}}function d(S,b,M){typeof S=="number"||typeof S=="boolean"?b[M]=S:S.isMatrix3?(b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-M),M):S.toArray(b,M)}function f(S,b,M,E){let R=S.value,p=b+"_"+M;if(Array.isArray(R)){E[p]===void 0&&(E[p]=[]);let y=E[p],P=!1;for(let C=0;C<R.length;C++)m(R[C],y,C)===!0&&(P=!0);return P}return m(R,E,p)}function m(S,b,M){if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:ArrayBuffer.isView(S)?b[M]=S.slice():b[M]=S.clone(),!0;{let E=b[M];if(typeof S=="number"||typeof S=="boolean"){if(E!==S)return b[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(E.equals(S)===!1)return E.copy(S),!0}}return!1}function u(S){let b=S.uniforms,M=0,E=16;for(let p=0,y=b.length;p<y;p++){let P=Array.isArray(b[p])?b[p]:[b[p]];for(let C=0,L=P.length;C<L;C++){let B=P[C],z=Array.isArray(B.value)?B.value:[B.value],O=Array.isArray(b[p])||Array.isArray(B.value),q=M;for(let k=0,he=z.length;k<he;k++){let ee=z[k],Y=x(ee,O),ye=M%E,ve=ye%Y.boundary,ae=ye+ve;M+=ve,ae!==0&&E-ae<Y.storage&&(M+=E-ae),k===0&&(q=M),M+=Y.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((M-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let R=M%E;return R>0&&(M+=E-R),S.__size=M,S.__cache={},this}function x(S,b){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(S){let b=S.target;b.removeEventListener("dispose",v),e.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function g(){for(let S in a)e.deleteBuffer(a[S]);a={},n={}}return{bind:s,update:o,dispose:g}}function hv(){return Ji===null&&(Ji=new hh(em,16,16,Cr,ni),Ji.name="DFG_LUT",Ji.minFilter=mi,Ji.magFilter=mi,Ji.wrapS=Qi,Ji.wrapT=Qi,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Vd,kd,qd,Hd,Gd,Wd,Xd,jd,Yd,Jd,Kd,Zd,$d,Qd,ep,tp,ip,rp,ap,np,sp,op,lp,hp,cp,up,dp,pp,fp,mp,gp,vp,_p,xp,Mp,yp,Sp,bp,Tp,Ep,wp,Ap,Rp,Cp,Pp,Lp,Ip,Np,Dp,Up,Op,Fp,Bp,zp,Vp,kp,qp,Hp,Gp,Wp,Xp,jp,Yp,Jp,Kp,Zp,$p,Qp,ef,tf,rf,af,nf,sf,of,lf,hf,cf,uf,df,pf,ff,mf,gf,vf,_f,xf,Mf,yf,Sf,bf,Tf,Ef,wf,Af,Rf,Cf,Pf,Lf,If,Nf,Df,Uf,Of,Ff,Bf,zf,Vf,kf,qf,Hf,Gf,Wf,Xf,jf,Yf,Jf,Kf,Zf,$f,Qf,e0,t0,i0,r0,a0,n0,s0,o0,l0,h0,c0,u0,d0,p0,f0,m0,g0,v0,_0,x0,bt,Ho,Oh,M0,Fh,y0,S0,He,Yi,Jn,b0,Bh,zh,T0,E0,Vh,kh,w0,A0,R0,Go,C0,qh,Hh,Gh,Wh,Xh,jh,Yh,Jh,Kh,Zh,$h,P0,L0,I0,Wo,Kn,N0,D0,Qh,U0,Zn,O0,F0,B0,z0,V0,k0,q0,H0,G0,W0,X0,j0,Y0,ec,Ga,Xo,J0,K0,Z0,$0,Q0,tc,em,Ji,tm,Ri=ii(()=>{wd(),wd(),Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kd=`#ifdef USE_ALPHAHASH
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
#endif`,qd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,jd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yd=`#ifdef USE_BATCHING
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$d=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qd=`#ifdef USE_IRIDESCENCE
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
#endif`,ep=`#ifdef USE_BUMPMAP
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
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,cp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wp=`#ifdef USE_GRADIENTMAP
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
}`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ANISOTROPY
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Fp=`uniform sampler2D dfgLUT;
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
}`,Bp=`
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Jp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$p=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tf=`#ifdef USE_MORPHTARGETS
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
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hf=`#ifdef USE_NORMALMAP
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
#endif`,cf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,df=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ff=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_f=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ef=`float getShadowMask() {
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
}`,wf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Af=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cf=`#ifdef USE_SKINNING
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
#endif`,Pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,If=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Df=`#ifdef USE_TRANSMISSION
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
#endif`,Uf=`#ifdef USE_TRANSMISSION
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kf=`uniform sampler2D t2D;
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
}`,qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hf=`uniform float backgroundBlurriness;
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
}`,Gf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xf=`#include <common>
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
}`,jf=`#if DEPTH_PACKING == 3200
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
}`,Yf=`#define DISTANCE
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
}`,Jf=`#define DISTANCE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$f=`uniform float scale;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,r0=`#define LAMBERT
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
}`,a0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,o0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,u0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,p0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,_0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Vd,alphahash_pars_fragment:kd,alphamap_fragment:qd,alphamap_pars_fragment:Hd,alphatest_fragment:Gd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:jd,batching_pars_vertex:Yd,batching_vertex:Jd,begin_vertex:Kd,beginnormal_vertex:Zd,bsdfs:$d,iridescence_fragment:Qd,bumpmap_pars_fragment:ep,clipping_planes_fragment:tp,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:np,color_pars_fragment:sp,color_pars_vertex:op,color_vertex:lp,common:hp,defaultnormal_vertex:cp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:pp,emissivemap_pars_fragment:fp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:_p,envmap_pars_fragment:xp,envmap_pars_vertex:Mp,envmap_physical_pars_fragment:Lp,envmap_vertex:yp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:Tp,fog_pars_fragment:Ep,gradientmap_pars_fragment:wp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Rp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Pp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Np,lights_phong_fragment:Dp,lights_phong_pars_fragment:Up,lights_physical_fragment:Op,lights_physical_pars_fragment:Fp,lights_fragment_begin:Bp,lights_fragment_maps:zp,lights_fragment_end:Vp,lightprobes_pars_fragment:kp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Gp,logdepthbuf_vertex:Wp,map_fragment:Xp,map_pars_fragment:jp,map_particle_fragment:Yp,map_particle_pars_fragment:Jp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Zp,morphinstance_vertex:$p,morphcolor_vertex:Qp,morphnormal_vertex:ef,morphtarget_pars_vertex:tf,morphtarget_vertex:rf,normal_fragment_begin:af,normal_fragment_maps:nf,normal_pars_fragment:sf,normal_pars_vertex:of,normal_vertex:lf,normalmap_pars_fragment:hf,clearcoat_normal_fragment_begin:cf,clearcoat_normal_fragment_maps:uf,clearcoat_pars_fragment:df,iridescence_pars_fragment:pf,opaque_fragment:ff,packing:mf,premultiplied_alpha_fragment:gf,project_vertex:vf,dithering_fragment:_f,dithering_pars_fragment:xf,roughnessmap_fragment:Mf,roughnessmap_pars_fragment:yf,shadowmap_pars_fragment:Sf,shadowmap_pars_vertex:bf,shadowmap_vertex:Tf,shadowmask_pars_fragment:Ef,skinbase_vertex:wf,skinning_pars_vertex:Af,skinning_vertex:Rf,skinnormal_vertex:Cf,specularmap_fragment:Pf,specularmap_pars_fragment:Lf,tonemapping_fragment:If,tonemapping_pars_fragment:Nf,transmission_fragment:Df,transmission_pars_fragment:Uf,uv_pars_fragment:Of,uv_pars_vertex:Ff,uv_vertex:Bf,worldpos_vertex:zf,background_vert:Vf,background_frag:kf,backgroundCube_vert:qf,backgroundCube_frag:Hf,cube_vert:Gf,cube_frag:Wf,depth_vert:Xf,depth_frag:jf,distance_vert:Yf,distance_frag:Jf,equirect_vert:Kf,equirect_frag:Zf,linedashed_vert:$f,linedashed_frag:Qf,meshbasic_vert:e0,meshbasic_frag:t0,meshlambert_vert:i0,meshlambert_frag:r0,meshmatcap_vert:a0,meshmatcap_frag:n0,meshnormal_vert:s0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:h0,meshphysical_vert:c0,meshphysical_frag:u0,meshtoon_vert:d0,meshtoon_frag:p0,points_vert:f0,points_frag:m0,shadow_vert:g0,shadow_frag:v0,sprite_vert:_0,sprite_frag:x0},Ho=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fh(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jt(5,5,5),a=new Vt({name:"CubemapFromEquirect",uniforms:Ma(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ui,blending:Ar});a.uniforms.tEquirect.value=t;let n=new zt(r,a),s=t.minFilter;return t.minFilter===jr&&(t.minFilter=mi),new Fo(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Oh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fo(1,10,null),this._boxMesh=new zt(new Jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===_r||e.mapping===Rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}},M0=256,Fh=256,y0=512,S0=class{constructor(e){this._cubeMapGenerator=new Oh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(el(6/a),16),M0),s=Math.min(2*n,Fh),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Vo(n,!1,!1),i.texture.minFilter=mi);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Cg());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===_r||e.mapping===Rr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(el(i),Fh),y0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},He={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Yi={basic:{uniforms:fi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:fi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new $e(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:fi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:fi([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:fi([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new $e(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:fi([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:fi([He.points,He.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:fi([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:fi([He.common,He.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:fi([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:fi([He.sprite,He.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:fi([He.common,He.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:fi([He.lights,He.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}},Yi.physical={uniforms:fi([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},Jn={r:0,b:0,g:0},b0=new Ut,Bh=new _t,Bh.set(-1,0,0,0,1,0,0,0,1),zh=256,T0=3,E0=20,Vh=256,kh=16,w0=3,A0=new V,R0=new $e,Go=class Fm{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Oh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=A0}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(R0));let v=new Fo(r,a,c);return v.position.copy(o),v.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=u,t.background=x,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(zh,el(t))}_fromTexture(t,i){t.mapping===_r||t.mapping===Rr?this._setSize(t.image.length===0?zh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Vo(t,!1,!1),r=Math.log2(t)-T0;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Vo(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ug(),this._integrationMaterial=Og());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/kh);for(let s=0;s<=r;s++){let o=Fm.lodToRoughness(s,r);if(s>r-w0)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Vh*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=Fg());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}},C0={[fl]:"LINEAR_TONE_MAPPING",[ml]:"REINHARD_TONE_MAPPING",[gl]:"CINEON_TONE_MAPPING",[vl]:"ACES_FILMIC_TONE_MAPPING",[xl]:"AGX_TONE_MAPPING",[Ml]:"NEUTRAL_TONE_MAPPING",[_l]:"CUSTOM_TONE_MAPPING"},qh=new wi,Hh=new ca(1,1),Gh=new mh(1),Wh=new kl,Xh=new vu,jh=new fh,Yh=[],Jh=[],Kh=new Float32Array(16),Zh=new Float32Array(9),$h=new Float32Array(4),P0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=u1(t.type)}},L0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=L1(t.type)}},I0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Wo=/(\w+)(\])?(\[|\.)?/g,Kn=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);I1(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}},N0=37297,D0=0,Qh=new _t,U0={[fl]:"Linear",[ml]:"Reinhard",[gl]:"Cineon",[vl]:"ACESFilmic",[xl]:"AgX",[Ml]:"Neutral",[_l]:"Custom"},Zn=new V,O0=/^[ \t]*#include +<([\w\d./]+)>/gm,F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,B0={[Sa]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"},z0={[Rr]:"ENVMAP_MODE_REFRACTION"},V0={[pl]:"ENVMAP_BLENDING_MULTIPLY",[$c]:"ENVMAP_BLENDING_MIX",[Qc]:"ENVMAP_BLENDING_ADD"},k0=0,q0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new H0(e),t.set(e,i)),i}},H0=class{constructor(e){this.id=k0++,this.code=e,this.usedTimes=0}},G0=0,W0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X0=`uniform sampler2D shadow_pass;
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
}`,j0=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],Y0=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],ec=new Ut,Ga=new V,Xo=new V,J0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K0=`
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

}`,Z0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new gh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vt({vertexShader:J0,fragmentShader:K0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new hi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$0=class extends Pr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,f=null,m=null,u=typeof XRWebGLBinding<"u",x=new Z0,v={},g=t.getContextAttributes(),S=null,b=null,M=[],E=[],R=new Ee,p=null,y=null,P=new Si;P.viewport=new Ot;let C=new Si;C.viewport=new Ot;let L=[P,C],B=new pd,z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let ue=M[ae];return ue===void 0&&(ue=new po,M[ae]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ae){let ue=M[ae];return ue===void 0&&(ue=new po,M[ae]=ue),ue.getGripSpace()},this.getHand=function(ae){let ue=M[ae];return ue===void 0&&(ue=new po,M[ae]=ue),ue.getHandSpace()};function q(ae){let ue=E.indexOf(ae.inputSource);if(ue===-1)return;let Be=M[ue];Be!==void 0&&(Be.update(ae.inputSource,ae.frame,l||n),Be.dispatchEvent({type:ae.type,data:ae.inputSource}))}function J(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",k);for(let ae=0;ae<M.length;ae++){let ue=E[ae];ue!==null&&(E[ae]=null,M[ae].disconnect(ue))}z=null,O=null,x.reset();for(let ae in v)delete v[ae];if(e.setRenderTarget(S),f=null,d=null,c=null,r=null,b=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(p),e.setSize(R.width,R.height,!1),y!==null){let ae=y.camera;ae.fov=y.fov,ae.zoom=y.zoom,ae.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){a=ae,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){s=ae,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(ae){l=ae},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&u&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",J),r.addEventListener("inputsourceschange",k),g.xrCompatible!==!0&&await t.makeXRCompatible(),p=e.getPixelRatio(),e.getSize(R),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,Be=null,Ke=null;g.depth&&(Ke=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=g.stencil?tr:er,Be=g.stencil?Yr:ki);let Qe={colorFormat:t.RGBA8,depthFormat:Ke,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer(Qe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new oi(d.textureWidth,d.textureHeight,{format:qi,type:vi,depthTexture:new ca(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new oi(f.framebufferWidth,f.framebufferHeight,{format:qi,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(ae){for(let ue=0;ue<ae.removed.length;ue++){let Be=ae.removed[ue],Ke=E.indexOf(Be);Ke>=0&&(E[Ke]=null,M[Ke].disconnect(Be))}for(let ue=0;ue<ae.added.length;ue++){let Be=ae.added[ue],Ke=E.indexOf(Be);if(Ke===-1){for(let Le=0;Le<M.length;Le++)if(Le>=E.length){E.push(Be),Ke=Le;break}else if(E[Le]===null){E[Le]=Be,Ke=Le;break}if(Ke===-1)break}let Qe=M[Ke];Qe&&Qe.connect(Be)}}function he(ae,ue){ue===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(ue.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let ue=ae.near,Be=ae.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Be=x.depthFar)),B.near=C.near=P.near=ue,B.far=C.far=P.far=Be,(z!==B.near||O!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,O=B.far),B.layers.mask=ae.layers.mask|6,P.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let Ke=ae.parent,Qe=B.cameras;he(B,Ke);for(let Le=0;Le<Qe.length;Le++)he(Qe[Le],Ke);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),y===null&&ae.isPerspectiveCamera&&(y={camera:ae,fov:ae.fov,zoom:ae.zoom}),ee(ae,B,Ke)};function ee(ae,ue,Be){Be===null?ae.matrix.copy(ue.matrixWorld):(ae.matrix.copy(Be.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(ue.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(ue.projectionMatrix),ae.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=vn*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(ae){o=ae,d!==null&&(d.fixedFoveation=ae),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ae)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(ae){return v[ae]};let Y=null;function ye(ae,ue){if(h=ue.getViewerPose(l||n),m=ue,h!==null){let Be=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ke=!1;Be.length!==B.cameras.length&&(B.cameras.length=0,Ke=!0);for(let Le=0;Le<Be.length;Le++){let pt=Be[Le],lt=null;if(f!==null)lt=f.getViewport(pt);else{let qe=c.getViewSubImage(d,pt);lt=qe.viewport,Le===0&&(e.setRenderTargetTextures(b,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(b))}let Ie=L[Le];Ie===void 0&&(Ie=new Si,Ie.layers.enable(Le),Ie.viewport=new Ot,L[Le]=Ie),Ie.matrix.fromArray(pt.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(pt.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(lt.x,lt.y,lt.width,lt.height),Le===0&&(B.matrix.copy(Ie.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ke===!0&&B.cameras.push(Ie)}let Qe=r.enabledFeatures;if(Qe&&Qe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){c=i.getBinding();let Le=c.getDepthInformation(Be[0]);Le&&Le.isValid&&Le.texture&&x.init(Le,r.renderState)}if(Qe&&Qe.includes("camera-access")&&u){e.state.unbindTexture(),c=i.getBinding();for(let Le=0;Le<Be.length;Le++){let pt=Be[Le].camera;if(pt){let lt=v[pt];lt||(lt=new gh,v[pt]=lt);let Ie=c.getCameraImage(pt);lt.sourceTexture=Ie}}}}for(let Be=0;Be<M.length;Be++){let Ke=E[Be],Qe=M[Be];Ke!==null&&Qe!==void 0&&Qe.update(Ke,ue,l||n)}Y&&Y(ae,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),m=null}let ve=new Ad;ve.setAnimationLoop(ye),this.setAnimationLoop=function(ae){Y=ae},this.dispose=function(){}}},Q0=new Ut,tc=new _t,tc.set(-1,0,0,0,1,0,0,0,1),em=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null,tm=class{constructor(e={}){let{canvas:t=Hm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:f=vi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=n;let u=f,x=new Set([bs,Ss,ys]),v=new Set([vi,ki,wa,Yr,_s,xs]),g=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,E=null,R=[],p=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,L=null,B=null,z=null,O=null;this._outputColorSpace=jt;let q=0,J=0,k=null,he=-1,ee=null,Y=new Ot,ye=new Ot,ve=null,ae=new $e(0),ue=0,Be=t.width,Ke=t.height,Qe=1,Le=null,pt=null,lt=new Ot(0,0,Be,Ke),Ie=new Ot(0,0,Be,Ke),qe=!1,_e=new Oa,Ae=new Uu,Te=!1,Ue=!1,Ze=new Ut,it=new V,rt=new Ot,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function yt(){return k===null?Qe:1}let G=i;function K(w,W){return t.getContext(w,W)}let le,Pe,re,xe,fe,me,ct,I,T,Z,Me,de,Fe,Oe,j,ne,ke,st,U,Ce,be,De,Ye;try{let w={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",ot,!1),G===null){let W="webgl2";if(G=K(W,w),G===null)throw K(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(w){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),mt("WebGLRenderer: "+w.message),w}function We(){le=new zg(G),le.init(),be=new sv(G,le),Pe=new Ng(G,le,e,be),re=new av(G,le),Pe.reversedDepthBuffer&&d&&re.buffers.depth.setReversed(!0),B=G.createFramebuffer(),z=G.createFramebuffer(),O=G.createFramebuffer(),xe=new qg(G),fe=new J1,me=new nv(G,le,re,fe,Pe,be,xe),ct=new Bg(P),I=new Rg(G),De=new Lg(G,I),T=new Vg(G,I,xe,De),Z=new Gg(G,T,I,De,xe),st=new Hg(G,Pe,me),j=new Dg(fe),Me=new Y1(P,ct,le,Pe,De,j),de=new ov(P,fe),Fe=new Z1,Oe=new iv(le),ke=new Pg(P,ct,re,Z,m,o),ne=new rv(P,Z,Pe),Ye=new lv(G,xe,Pe,re),U=new Ig(G,le,xe),Ce=new kg(G,le,xe),xe.programs=Me.programs,P.capabilities=Pe,P.extensions=le,P.properties=fe,P.renderLists=Fe,P.shadowMap=ne,P.state=re,P.info=xe}u!==vi&&(y=new Wg(u,t.width,t.height,s,r,a));let Se=new $0(P,G);this.xr=Se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=le.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=le.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Qe},this.setPixelRatio=function(w){w===void 0||w===Qe||(Qe=w,this.setSize(Be,Ke,!1))},this.getSize=function(w){return w.set(Be,Ke)},this.setSize=function(w,W,se=!0){if(Se.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=w,Ke=W,t.width=Math.floor(w*Qe),t.height=Math.floor(W*Qe),se===!0&&(t.style.width=w+"px",t.style.height=W+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(Be*Qe,Ke*Qe).floor()},this.setDrawingBufferSize=function(w,W,se){Be=w,Ke=W,Qe=se,t.width=Math.floor(w*se),t.height=Math.floor(W*se),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,w,W)},this.setEffects=function(w){if(u===vi){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let W=0;W<w.length;W++)if(w[W].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Y)},this.getViewport=function(w){return w.copy(lt)},this.setViewport=function(w,W,se,te){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,W,se,te),re.viewport(Y.copy(lt).multiplyScalar(yt()).round())},this.getScissor=function(w){return w.copy(Ie)},this.setScissor=function(w,W,se,te){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,W,se,te),re.scissor(ye.copy(Ie).multiplyScalar(yt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(w){re.setScissorTest(qe=w)},this.setOpaqueSort=function(w){Le=w},this.setTransparentSort=function(w){pt=w},this.getClearColor=function(w){return w.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,se=!0){let te=0;if(w){let Q=!1;if(k!==null){let Ne=k.texture.format;Q=x.has(Ne)}if(Q){let Ne=k.texture.type,ze=v.has(Ne),Ve=ke.getClearColor(),Je=ke.getClearAlpha(),dt=Ve.r,vt=Ve.g,Rt=Ve.b;ze?(g[0]=dt,g[1]=vt,g[2]=Rt,g[3]=Je,G.clearBufferuiv(G.COLOR,0,g)):(S[0]=dt,S[1]=vt,S[2]=Rt,S[3]=Je,G.clearBufferiv(G.COLOR,0,S))}else te|=G.COLOR_BUFFER_BIT}W&&(te|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(te|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te!==0&&G.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),L=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),y!==null&&y.dispose(),ke.dispose(),Fe.dispose(),Oe.dispose(),me.dispose(),fe.dispose(),ct.dispose(),Z.dispose(),T.dispose(),De.dispose(),Ye.dispose(),Me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Er),Se.removeEventListener("sessionend",pr),Pi.stop()};function ht(w){w.preventDefault(),fc("WebGLRenderer: Context Lost."),C=!0}function Et(){fc("WebGLRenderer: Context Restored."),C=!1;let w=xe.autoReset,W=ne.enabled,se=ne.autoUpdate,te=ne.needsUpdate,Q=ne.type;We(),xe.autoReset=w,ne.enabled=W,ne.autoUpdate=se,ne.needsUpdate=te,ne.type=Q}function ot(w){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Xe(w){let W=w.target;W.removeEventListener("dispose",Xe),wt(W)}function wt(w){It(w),fe.remove(w)}function It(w){let W=fe.get(w).programs;W!==void 0&&(W.forEach(function(se){Me.releaseProgram(se)}),(w.isShaderMaterial||w.isNodeMaterial)&&Me.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,se,te,Q,Ne){W===null&&(W=we);let ze=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ve=pi(w,W,se,te,Q);re.setMaterial(te,ze);let Je=se.index,dt=1;if(te.wireframe===!0){if(Je=T.getWireframeAttribute(se),Je===void 0)return;dt=2}let vt=se.drawRange,Rt=se.attributes.position,tt=vt.start*dt,Pt=(vt.start+vt.count)*dt;Ne!==null&&(tt=Math.max(tt,Ne.start*dt),Pt=Math.min(Pt,(Ne.start+Ne.count)*dt)),Je!==null?(tt=Math.max(tt,0),Pt=Math.min(Pt,Je.count)):Rt!=null&&(tt=Math.max(tt,0),Pt=Math.min(Pt,Rt.count));let Bt=Pt-tt;if(Bt<0||Bt===1/0)return;De.setup(Q,te,Ve,se,Je);let Nt,Lt=U;if(Je!==null&&(Nt=I.get(Je),Lt=Ce,Lt.setIndex(Nt)),Q.isMesh)te.wireframe===!0?(re.setLineWidth(te.wireframeLinewidth*yt()),Lt.setMode(G.LINES)):Lt.setMode(G.TRIANGLES);else if(Q.isLine){let kt=te.linewidth;kt===void 0&&(kt=1),re.setLineWidth(kt*yt()),Q.isLineSegments?Lt.setMode(G.LINES):Q.isLineLoop?Lt.setMode(G.LINE_LOOP):Lt.setMode(G.LINE_STRIP)}else Q.isPoints?Lt.setMode(G.POINTS):Q.isSprite&&Lt.setMode(G.TRIANGLES);if(Q.isBatchedMesh)if(le.get("WEBGL_multi_draw"))Lt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let kt=Q._multiDrawStarts,nt=Q._multiDrawCounts,ai=Q._multiDrawCount,_=Je?I.get(Je).bytesPerElement:1,N=fe.get(te).currentProgram.getUniforms();for(let A=0;A<ai;A++)N.setValue(G,"_gl_DrawID",A),Lt.render(kt[A]/_,nt[A])}else if(Q.isInstancedMesh)Lt.renderInstances(tt,Bt,Q.count);else if(se.isInstancedBufferGeometry){let kt=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,nt=Math.min(se.instanceCount,kt);Lt.renderInstances(tt,Bt,nt)}else Lt.render(tt,Bt)};function Ja(w,W,se,te){L!==null&&w.isNodeMaterial&&L.setObject(te,w),Te===!0&&j.setState(w,se,!1),w.transparent===!0&&w.side===Kt&&w.forceSinglePass===!1?(w.side=ui,w.needsUpdate=!0,Ti(w,W,te),w.side=wr,w.needsUpdate=!0,Ti(w,W,te),w.side=Kt):Ti(w,W,te)}this.compile=function(w,W,se=null){se===null&&(se=w),L!==null&&L.renderStart(w,W,se),E=Oe.get(se),E.init(W),p.push(E),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),w!==se&&w.traverseVisible(function(Q){Q.isLight&&Q.layers.test(W.layers)&&(E.pushLight(Q),Q.castShadow&&E.pushShadow(Q))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),Ue=this.localClippingEnabled,Te=j.init(this.clippingPlanes,Ue),Te===!0&&j.setGlobalState(this.clippingPlanes,W),L!==null&&ne.render(E.state.shadowsArray,se,W);let te=new Set;return w.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Ne=Q.material;if(Ne)if(Array.isArray(Ne))for(let ze=0;ze<Ne.length;ze++){let Ve=Ne[ze];Ja(Ve,se,W,Q),te.add(Ve)}else Ja(Ne,se,W,Q),te.add(Ne)}),E=p.pop(),L!==null&&L.renderEnd(),te},this.compileAsync=function(w,W,se=null){let te=this.compile(w,W,se);return new Promise(Q=>{function Ne(){if(te.forEach(function(ze){let Ve=fe.get(ze).currentProgram;(Ve===void 0||Ve.isReady())&&te.delete(ze)}),te.size===0){Q(w);return}setTimeout(Ne,10)}le.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let Ka=null;function dr(w){Ka&&Ka(w)}function Er(){Pi.stop()}function pr(){Pi.start()}let Pi=new Ad;Pi.setAnimationLoop(dr),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(w){Ka=w,Se.setAnimationLoop(w),w===null?Pi.stop():Pi.start()},Se.addEventListener("sessionstart",Er),Se.addEventListener("sessionend",pr),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(w,W);let se=Se.enabled===!0&&Se.isPresenting===!0,te=y!==null&&(k===null||se)&&y.begin(P,k);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(W),W=Se.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,W,k),E=Oe.get(w,p.length),E.init(W),E.state.textureUnits=me.getTextureUnits(),p.push(E),Ze.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ae.setFromArrayCamera(W):_e.setFromProjectionMatrix(Ze,Li,W.reversedDepth),Ue=this.localClippingEnabled,Te=j.init(this.clippingPlanes,Ue),M=Fe.get(w,R.length),M.init(),R.push(M),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Ne=P.xr.getDepthSensingMesh();Ne!==null&&pa(Ne,W,-1/0,P.sortObjects)}pa(w,W,0,P.sortObjects),M.finish(),L!==null&&L.updateLights(E.state.lightsArray),P.sortObjects===!0&&M.sort(Le,pt),xt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,xt&&ke.addToRenderList(M,w),this.info.autoReset===!0&&this.info.reset(),Te===!0&&j.beginShadows();let Q=E.state.shadowsArray;if(ne.render(Q,w,W),Te===!0&&j.endShadows(),(te&&y.hasRenderPass())===!1){let Ne=M.opaque,ze=M.transmissive;if(E.setupLights(),W.isArrayCamera){let Ve=W.cameras;if(ze.length>0)for(let Je=0,dt=Ve.length;Je<dt;Je++){let vt=Ve[Je];bi(Ne,ze,w,vt)}xt&&ke.render(w);for(let Je=0,dt=Ve.length;Je<dt;Je++){let vt=Ve[Je];Ki(M,w,vt,vt.viewport)}}else ze.length>0&&bi(Ne,ze,w,W),xt&&ke.render(w),Ki(M,w,W)}k!==null&&J===0&&(me.updateMultisampleRenderTarget(k),me.updateRenderTargetMipmap(k)),te&&y.end(P),w.isScene===!0&&w.onAfterRender(P,w,W),De.resetDefaultState(),he=-1,ee=null,p.pop(),p.length>0?(E=p[p.length-1],me.setTextureUnits(E.state.textureUnits),Te===!0&&j.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,R.pop(),R.length>0?M=R[R.length-1]:M=null,L!==null&&L.renderEnd()};function pa(w,W,se,te){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ne=W.isArrayCamera?Ae:_e;if(!w.frustumCulled||w.intersectsFrustum(Ne)){te&&rt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ze);let ze=Z.update(w),Ve=w.material;Ve.visible&&M.push(w,ze,Ve,se,rt.z,null,W)}}else if(w.isMesh||w.isLine||w.isPoints){let Ne=W.isArrayCamera?Ae:_e;if(!w.frustumCulled||w.intersectsFrustum(Ne)){let ze=Z.update(w),Ve=w.material;if(te&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),rt.copy(w.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),rt.copy(ze.boundingSphere.center)),rt.applyMatrix4(w.matrixWorld).applyMatrix4(Ze)),Array.isArray(Ve)){let Je=ze.groups;for(let dt=0,vt=Je.length;dt<vt;dt++){let Rt=Je[dt],tt=Ve[Rt.materialIndex];tt&&tt.visible&&M.push(w,ze,tt,se,rt.z,Rt,W)}}else Ve.visible&&M.push(w,ze,Ve,se,rt.z,null,W)}}}let Q=w.children;for(let Ne=0,ze=Q.length;Ne<ze;Ne++)pa(Q[Ne],W,se,te)}function Ki(w,W,se,te){let{opaque:Q,transmissive:Ne,transparent:ze}=w;E.setupLightsView(se),Te===!0&&j.setGlobalState(P.clippingPlanes,se),te&&re.viewport(Y.copy(te)),Q.length>0&&ci(Q,W,se),Ne.length>0&&ci(Ne,W,se),ze.length>0&&ci(ze,W,se),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function bi(w,W,se,te){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[te.id]===void 0){let Rt=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[te.id]=new oi(1,1,{generateMipmaps:!0,type:Rt?ni:vi,minFilter:jr,samples:Math.max(4,Pe.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Q=E.state.transmissionRenderTarget[te.id],Ne=te.viewport||Y;Q.setSize(Ne.z*P.transmissionResolutionScale,Ne.w*P.transmissionResolutionScale);let ze=P.getRenderTarget(),Ve=P.getActiveCubeFace(),Je=P.getActiveMipmapLevel();P.setRenderTarget(Q),P.getClearColor(ae),ue=P.getClearAlpha(),ue<1&&P.setClearColor(16777215,.5),P.clear(),xt&&ke.render(se);let dt=P.toneMapping;P.toneMapping=Vi;let vt=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),E.setupLightsView(te),Te===!0&&j.setGlobalState(P.clippingPlanes,te),ci(w,se,te),me.updateMultisampleRenderTarget(Q),me.updateRenderTargetMipmap(Q),le.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let tt=0,Pt=W.length;tt<Pt;tt++){let Bt=W[tt],{object:Nt,geometry:Lt,material:kt,group:nt}=Bt;if(kt.side===Kt&&Nt.layers.test(te.layers)){let ai=kt.side;kt.side=ui,kt.needsUpdate=!0,ts(Nt,se,te,Lt,kt,nt),kt.side=ai,kt.needsUpdate=!0,Rt=!0}}Rt===!0&&(me.updateMultisampleRenderTarget(Q),me.updateRenderTargetMipmap(Q))}P.setRenderTarget(ze,Ve,Je),P.setClearColor(ae,ue),vt!==void 0&&(te.viewport=vt),P.toneMapping=dt}function ci(w,W,se){let te=W.isScene===!0?W.overrideMaterial:null;for(let Q=0,Ne=w.length;Q<Ne;Q++){let ze=w[Q],{object:Ve,geometry:Je,group:dt}=ze,vt=ze.material;vt.allowOverride===!0&&te!==null&&(vt=te),Ve.layers.test(se.layers)&&ts(Ve,W,se,Je,vt,dt)}}function ts(w,W,se,te,Q,Ne){L!==null&&Q.isNodeMaterial&&L.setObject(w,Q),w.onBeforeRender(P,W,se,te,Q,Ne),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Q.onBeforeRender(P,W,se,te,w,Ne),Q.transparent===!0&&Q.side===Kt&&Q.forceSinglePass===!1?(Q.side=ui,Q.needsUpdate=!0,P.renderBufferDirect(se,W,te,Q,w,Ne),Q.side=wr,Q.needsUpdate=!0,P.renderBufferDirect(se,W,te,Q,w,Ne),Q.side=Kt):P.renderBufferDirect(se,W,te,Q,w,Ne),w.onAfterRender(P,W,se,te,Q,Ne)}function fr(w){let W=0;for(let se of w)se.texture!==null&&W++;return W}function Ti(w,W,se){W.isScene!==!0&&(W=we);let te=fe.get(w),Q=E.state.lights,Ne=E.state.shadowsArray,ze=Q.state.version,Ve=Me.getParameters(w,Q.state,Ne,W,se,E.state.lightProbeGridArray),Je=Me.getProgramCacheKey(Ve),dt=te.programs;te.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,te.fog=W.fog;let vt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;te.envMap=ct.get(w.envMap||te.environment,vt),te.envMapRotation=te.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,dt===void 0&&(w.addEventListener("dispose",Xe),dt=new Map,te.programs=dt,te.programVariants=new Map);let Rt=dt.get(Je);if(Rt!==void 0){if(te.currentProgram===Rt&&te.lightsStateVersion===ze)return ma(w,Ve),Rt}else Ve.uniforms=Me.getUniforms(w),L!==null&&w.isNodeMaterial&&L.build(w,se,Ve),w.onBeforeCompile(Ve,P),Rt=Me.acquireProgram(Ve,Je),dt.set(Je,Rt),te.uniforms=Ve.uniforms;let tt=te.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(tt.clippingPlanes=j.uniform),ma(w,Ve),te.needsLights=Za(w),te.lightsStateVersion=ze,te.needsLights&&(tt.ambientLightColor.value=Q.state.ambient,tt.sunLights.value=Q.state.sun,tt.sunLightShadows.value=Q.state.sunShadow,tt.directionalLights.value=Q.state.directional,tt.directionalLightShadows.value=Q.state.directionalShadow,tt.spotLights.value=Q.state.spot,tt.spotLightShadows.value=Q.state.spotShadow,tt.rectAreaLights.value=Q.state.rectArea,tt.ltc_1.value=Q.state.rectAreaLTC1,tt.ltc_2.value=Q.state.rectAreaLTC2,tt.pointLights.value=Q.state.point,tt.pointLightShadows.value=Q.state.pointShadow,tt.hemisphereLights.value=Q.state.hemi,tt.sunShadowMatrix.value=Q.state.sunShadowMatrix,tt.sunShadowCascade.value=Q.state.sunShadowCascade,tt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,tt.spotLightMatrix.value=Q.state.spotLightMatrix,tt.spotLightMap.value=Q.state.spotLightMap,tt.pointShadowMatrix.value=Q.state.pointShadowMatrix),te.numLightProbeGrids=fr(E.state.lightProbeGridArray),te.currentProgram=Rt,te.uniformsList=null,Rt}function fa(w,W,se,te,Q){let Ne=fe.get(w),ze=Ne.currentProgram.id+","+te+","+Q,Ve=Ne.programVariants.get(ze);return Ve===void 0?(Ve=Ti(w,W,se),Ne.programVariants.set(ze,Ve)):(Ne.currentProgram=Ve,Ne.uniformsList=null,Ne.outputColorSpace=te,Ne.toneMapping=Q),Ve}function Hr(w){if(w.uniformsList===null){let W=w.currentProgram.getUniforms();w.uniformsList=Kn.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function ma(w,W){let se=fe.get(w);se.outputColorSpace=W.outputColorSpace,se.batching=W.batching,se.batchingColor=W.batchingColor,se.instancing=W.instancing,se.instancingColor=W.instancingColor,se.instancingMorph=W.instancingMorph,se.skinning=W.skinning,se.morphTargets=W.morphTargets,se.morphNormals=W.morphNormals,se.morphColors=W.morphColors,se.morphTargetsCount=W.morphTargetsCount,se.numClippingPlanes=W.numClippingPlanes,se.numIntersection=W.numClipIntersection,se.vertexAlphas=W.vertexAlphas,se.vertexTangents=W.vertexTangents,se.toneMapping=W.toneMapping}function pi(w,W,se,te,Q){W.isScene!==!0&&(W=we),me.resetTextureUnits();let Ne=W.fog,ze=te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial?W.environment:null,Ve=k===null?P.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:At.workingColorSpace,Je=te.isMeshStandardMaterial||te.isMeshLambertMaterial&&!te.envMap||te.isMeshPhongMaterial&&!te.envMap,dt=ct.get(te.envMap||ze,Je),vt=te.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Rt=!!se.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),tt=!!se.morphAttributes.position,Pt=!!se.morphAttributes.normal,Bt=!!se.morphAttributes.color,Nt=Vi;te.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Nt=P.toneMapping);let Lt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,kt=Lt!==void 0?Lt.length:0,nt=fe.get(te),ai=E.state.lights;if(Te===!0&&(Ue===!0||w!==ee)){let $=w===ee&&te.id===he;j.setState(te,w,$)}let _=!1,N=!1;te.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==ai.state.version||Q.isBatchedMesh&&nt.batching===!1||!Q.isBatchedMesh&&nt.batching===!0||Q.isBatchedMesh&&nt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&nt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&nt.instancing===!1||!Q.isInstancedMesh&&nt.instancing===!0||Q.isSkinnedMesh&&nt.skinning===!1||!Q.isSkinnedMesh&&nt.skinning===!0||Q.isInstancedMesh&&nt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&nt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&nt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&nt.instancingMorph===!1&&Q.morphTexture!==null||nt.envMap!==dt||te.fog===!0&&nt.fog!==Ne||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==j.numPlanes||nt.numIntersection!==j.numIntersection)||nt.vertexAlphas!==vt||nt.vertexTangents!==Rt||nt.morphTargets!==tt||nt.morphNormals!==Pt||nt.morphColors!==Bt||nt.morphTargetsCount!==kt||nt.numLightProbeGrids!==fr(E.state.lightProbeGridArray)?_=!0:(nt.outputColorSpace!==Ve||nt.toneMapping!==Nt)&&(N=!0):(_=!0,nt.__version=te.version);let A=nt.currentProgram;(_===!0||N===!0)&&(A=N===!0?fa(te,W,Q,Ve,Nt):Ti(te,W,Q),L&&te.isNodeMaterial&&L.onUpdateProgram(te,A,nt));let D=!1,F=!1,H=!1,ie=A.getUniforms(),oe=nt.uniforms;if(re.useProgram(A.program)&&(D=!0,F=!0,H=!0),te.id!==he&&(he=te.id,F=!0),D||ee!==w){re.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ie.setValue(G,"projectionMatrix",w.projectionMatrix),ie.setValue(G,"viewMatrix",w.matrixWorldInverse);let $=ie.map.cameraPosition;$!==void 0&&$.setValue(G,it.setFromMatrixPosition(w.matrixWorld)),Pe.logarithmicDepthBuffer&&ie.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&ie.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),ee!==w&&(ee=w,F=!0,H=!0)}if(nt.needsLights&&(ai.state.sunShadowMap.length>0&&ie.setValue(G,"sunShadowMap",ai.state.sunShadowMap,me),ai.state.directionalShadowMap.length>0&&ie.setValue(G,"directionalShadowMap",ai.state.directionalShadowMap,me),ai.state.spotShadowMap.length>0&&ie.setValue(G,"spotShadowMap",ai.state.spotShadowMap,me),ai.state.pointShadowMap.length>0&&ie.setValue(G,"pointShadowMap",ai.state.pointShadowMap,me)),Q.isSkinnedMesh){ie.setOptional(G,Q,"bindMatrix"),ie.setOptional(G,Q,"bindMatrixInverse");let $=Q.skeleton;$&&($.boneTexture===null&&$.computeBoneTexture(),ie.setValue(G,"boneTexture",$.boneTexture,me))}Q.isBatchedMesh&&(ie.setOptional(G,Q,"batchingTexture"),ie.setValue(G,"batchingTexture",Q._matricesTexture,me),ie.setOptional(G,Q,"batchingIdTexture"),ie.setValue(G,"batchingIdTexture",Q._indirectTexture,me),ie.setOptional(G,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ie.setValue(G,"batchingColorTexture",Q._colorsTexture,me));let ce=se.morphAttributes;if((ce.position!==void 0||ce.normal!==void 0||ce.color!==void 0)&&st.update(Q,se,A),(F||nt.receiveShadow!==Q.receiveShadow)&&(nt.receiveShadow=Q.receiveShadow,ie.setValue(G,"receiveShadow",Q.receiveShadow)),(te.isMeshStandardMaterial||te.isMeshLambertMaterial||te.isMeshPhongMaterial)&&te.envMap===null&&W.environment!==null&&(oe.envMapIntensity.value=W.environmentIntensity),oe.dfgLUT!==void 0&&(oe.dfgLUT.value=hv()),F){if(ie.setValue(G,"toneMappingExposure",P.toneMappingExposure),nt.needsLights&&Fi(oe,H),Ne&&te.fog===!0&&de.refreshFogUniforms(oe,Ne),de.refreshMaterialUniforms(oe,te,Qe,Ke,E.state.transmissionRenderTarget[w.id]),nt.needsLights&&nt.numLightProbeGrids>0){let $=b,Re=0;for(let je of E.state.lightProbeGridArray)je.texture!==null&&($.textures[Re]=je.texture,$.min[Re]=je.boundingBox.min,$.max[Re]=je.boundingBox.max,$.resolution[Re]=je.resolution,$.intensity[Re]=je.intensity,Re++);for(let je in $)$[je].length=Re;oe.probesSH.value=$.textures,oe.probesMin.value=$.min,oe.probesMax.value=$.max,oe.probesResolution.value=$.resolution,oe.probesIntensity.value=$.intensity}Kn.upload(G,Hr(nt),oe,me)}if(te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(Kn.upload(G,Hr(nt),oe,me),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&ie.setValue(G,"center",Q.center),ie.setValue(G,"modelViewMatrix",Q.modelViewMatrix),ie.setValue(G,"normalMatrix",Q.normalMatrix),ie.setValue(G,"modelMatrix",Q.matrixWorld),te.uniformsGroups!==void 0){let $=te.uniformsGroups;for(let Re=0,je=$.length;Re<je;Re++){let gt=$[Re];Ye.update(gt,A),Ye.bind(gt,A)}}return A}function Fi(w,W){w.ambientLightColor.needsUpdate=W,w.sunLights.needsUpdate=W,w.sunLightShadows.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Za(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,W,se){let te=fe.get(w);te.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),fe.get(w.texture).__webglTexture=W,fe.get(w.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:se,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){let se=fe.get(w);se.__webglFramebuffer=W,se.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,se=0){k=w,q=W,J=se;let te=null,Q=!1,Ne=!1;if(w){let ze=fe.get(w);if(ze.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(G.FRAMEBUFFER,ze.__webglFramebuffer),Y.copy(w.viewport),ye.copy(w.scissor),ve=w.scissorTest,re.viewport(Y),re.scissor(ye),re.setScissorTest(ve),he=-1;return}else if(ze.__webglFramebuffer===void 0)me.setupRenderTarget(w);else if(ze.__hasExternalTextures)me.rebindTextures(w,fe.get(w.texture).__webglTexture,fe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let dt=w.depthTexture;if(ze.__boundDepthTexture!==dt){if(dt!==null&&fe.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(w)}}let Ve=w.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ne=!0);let Je=fe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Je[W])?te=Je[W][se]:te=Je[W],Q=!0):w.samples>0&&me.useMultisampledRTT(w)===!1?te=fe.get(w).__webglMultisampledFramebuffer:Array.isArray(Je)?te=Je[se]:te=Je,Y.copy(w.viewport),ye.copy(w.scissor),ve=w.scissorTest}else Y.copy(lt).multiplyScalar(Qe).round(),ye.copy(Ie).multiplyScalar(Qe).round(),ve=qe;if(se!==0&&(te=B),re.bindFramebuffer(G.FRAMEBUFFER,te)&&re.drawBuffers(w,te),re.viewport(Y),re.scissor(ye),re.setScissorTest(ve),Q){let ze=fe.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,ze.__webglTexture,se)}else if(Ne){let ze=W;for(let Ve=0;Ve<w.textures.length;Ve++){let Je=fe.get(w.textures[Ve]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ve,Je.__webglTexture,se,ze)}}else if(w!==null&&se!==0){let ze=fe.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ze.__webglTexture,se)}he=-1};function ga(w){let W=fe.get(w);return(W.__readFormat!==w.format||W.__readType!==w.type)&&(W.__readFormat=w.format,W.__readType=w.type,W.__formatReadable=Pe.textureFormatReadable(w.format),W.__typeReadable=Pe.textureTypeReadable(w.type)),W}this.readRenderTargetPixels=function(w,W,se,te,Q,Ne,ze,Ve=0){if(!(w&&w.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Je=Je[ze]),Array.isArray(Je)&&(Je=Je[0]),Je){let dt=re.getBoundFramebuffer(G.READ_FRAMEBUFFER);re.bindFramebuffer(G.READ_FRAMEBUFFER,Je);try{let vt=w.textures[Ve],Rt=vt.format,tt=vt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ve);let Pt=ga(vt);if(Pt.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-te&&se>=0&&se<=w.height-Q&&G.readPixels(W,se,te,Q,be.convert(Rt),be.convert(tt),Ne)}finally{re.bindFramebuffer(G.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(w,W,se,te,Q,Ne,ze,Ve=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=fe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ze!==void 0&&(Je=Je[ze]),Array.isArray(Je)&&(Je=Je[0]),Je)if(W>=0&&W<=w.width-te&&se>=0&&se<=w.height-Q){let dt=re.getBoundFramebuffer(G.READ_FRAMEBUFFER);re.bindFramebuffer(G.READ_FRAMEBUFFER,Je);let vt=w.textures[Ve],Rt=vt.format,tt=vt.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ve);let Pt=ga(vt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Bt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Bt),G.bufferData(G.PIXEL_PACK_BUFFER,Ne.byteLength,G.STREAM_READ),G.readPixels(W,se,te,Q,be.convert(Rt),be.convert(tt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),re.bindFramebuffer(G.READ_FRAMEBUFFER,dt);let Nt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Gm(G,Nt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Bt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ne),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Bt),G.deleteSync(Nt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,se=0){let te=Math.pow(2,-se),Q=Math.floor(w.image.width*te),Ne=Math.floor(w.image.height*te),ze=W!==null?W.x:0,Ve=W!==null?W.y:0;me.setTexture2D(w,0),re.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,se,0,0,ze,Ve,Q,Ne),re.unbindTexture()},this.copyTextureToTexture=function(w,W,se=null,te=null,Q=0,Ne=0){let ze,Ve,Je,dt,vt,Rt,tt,Pt,Bt,Nt=w.isCompressedTexture?w.mipmaps[Ne]:w.image;if(se!==null)ze=se.max.x-se.min.x,Ve=se.max.y-se.min.y,Je=se.isBox3?se.max.z-se.min.z:1,dt=se.min.x,vt=se.min.y,Rt=se.isBox3?se.min.z:0;else{let ie=Math.pow(2,-Q);ze=Math.floor(w.width*ie),Ve=Math.floor(w.height*ie),w.isDataArrayTexture?Je=Nt.depth:w.isData3DTexture?Je=Math.floor(Nt.depth*ie):Je=1,dt=0,vt=0,Rt=0}te!==null?(tt=te.x,Pt=te.y,Bt=te.z):(tt=0,Pt=0,Bt=0);let Lt=be.convert(W.format),kt=be.convert(W.type),nt;W.isData3DTexture?(me.setTexture3D(W,0),nt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(me.setTexture2DArray(W,0),nt=G.TEXTURE_2D_ARRAY):(me.setTexture2D(W,0),nt=G.TEXTURE_2D),re.activeTexture(G.TEXTURE0),re.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),re.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),re.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let ai=re.getParameter(G.UNPACK_ROW_LENGTH),_=re.getParameter(G.UNPACK_IMAGE_HEIGHT),N=re.getParameter(G.UNPACK_SKIP_PIXELS),A=re.getParameter(G.UNPACK_SKIP_ROWS),D=re.getParameter(G.UNPACK_SKIP_IMAGES);re.pixelStorei(G.UNPACK_ROW_LENGTH,Nt.width),re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Nt.height),re.pixelStorei(G.UNPACK_SKIP_PIXELS,dt),re.pixelStorei(G.UNPACK_SKIP_ROWS,vt),re.pixelStorei(G.UNPACK_SKIP_IMAGES,Rt);let F=w.isDataArrayTexture||w.isData3DTexture,H=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){let ie=fe.get(w),oe=fe.get(W),ce=fe.get(ie.__renderTarget),$=fe.get(oe.__renderTarget);re.bindFramebuffer(G.READ_FRAMEBUFFER,ce.__webglFramebuffer),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,$.__webglFramebuffer);for(let Re=0;Re<Je;Re++)F&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fe.get(w).__webglTexture,Q,Rt+Re),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fe.get(W).__webglTexture,Ne,Bt+Re)),G.blitFramebuffer(dt,vt,dt+ze,vt+Ve,tt,Pt,tt+ze,Pt+Ve,G.DEPTH_BUFFER_BIT,G.NEAREST);re.bindFramebuffer(G.READ_FRAMEBUFFER,null),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Q!==0||w.isRenderTargetTexture||fe.has(w)){let ie=fe.get(w),oe=fe.get(W);re.bindFramebuffer(G.READ_FRAMEBUFFER,z),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let ce=0;ce<Je;ce++)F?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ie.__webglTexture,Q,Rt+ce):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ie.__webglTexture,Q),H?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,oe.__webglTexture,Ne,Bt+ce):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,oe.__webglTexture,Ne),Q!==0?G.blitFramebuffer(dt,vt,dt+ze,vt+Ve,tt,Pt,tt+ze,Pt+Ve,G.COLOR_BUFFER_BIT,G.NEAREST):H?G.copyTexSubImage3D(nt,Ne,tt,Pt,Bt+ce,dt,vt,ze,Ve):G.copyTexSubImage2D(nt,Ne,tt,Pt,dt,vt,ze,Ve);re.bindFramebuffer(G.READ_FRAMEBUFFER,null),re.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else H?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(nt,Ne,tt,Pt,Bt,ze,Ve,Je,Lt,kt,Nt.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(nt,Ne,tt,Pt,Bt,Nt.width,Nt.height,Je,Lt,Nt.data):G.texSubImage3D(nt,Ne,tt,Pt,Bt,ze,Ve,Je,Lt,kt,Nt):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ne,tt,Pt,ze,Ve,Lt,kt,Nt.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ne,tt,Pt,Nt.width,Nt.height,Lt,Nt.data):G.texSubImage2D(G.TEXTURE_2D,Ne,tt,Pt,ze,Ve,Lt,kt,Nt);re.pixelStorei(G.UNPACK_ROW_LENGTH,ai),re.pixelStorei(G.UNPACK_IMAGE_HEIGHT,_),re.pixelStorei(G.UNPACK_SKIP_PIXELS,N),re.pixelStorei(G.UNPACK_SKIP_ROWS,A),re.pixelStorei(G.UNPACK_SKIP_IMAGES,D),Ne===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(nt),re.unbindTexture()},this.initRenderTarget=function(w){fe.get(w).__webglFramebuffer===void 0&&me.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?me.setTextureCube(w,0):w.isData3DTexture?me.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?me.setTexture2DArray(w,0):me.setTexture2D(w,0),re.unbindTexture()},this.resetState=function(){q=0,J=0,k=null,re.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}}),$n,im=ii(()=>{$n={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}}),Wa,rm,am,nm,ic,jo=ii(()=>{Ri(),Wa=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},rm=new Uo(-1,1,1,-1,0,1),am=class extends Gt{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}},nm=new am,ic=class{constructor(e){this._mesh=new zt(nm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,rm)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}}),rc,sm=ii(()=>{Ri(),jo(),rc=class extends Wa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Vt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ba.clone(e.uniforms),this.material=new Vt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ic(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}}),ac,om,cv=ii(()=>{jo(),ac=class extends Wa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},om=class extends Wa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}}),lm,uv=ii(()=>{Ri(),im(),sm(),cv(),lm=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new oi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rc($n),this.copyPass.material.blending=Ar,this.timer=new fd}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let n=this.passes[r];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){let s=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}ac!==void 0&&(n instanceof ac?i=!0:n instanceof om&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}}),hm,dv=ii(()=>{Ri(),jo(),hm=class extends Wa{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $e}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=r}}}),cm,pv=ii(()=>{Ri(),cm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}}),Yo,fv=ii(()=>{Ri(),jo(),im(),pv(),Yo=class pc extends Wa{constructor(t,i=1,r,a){super(),this.strength=i,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new Ee(t.x,t.y):new Ee(256,256),this.clearColor=new $e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new oi(n,s,{type:ni,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new oi(n,s,{type:ni,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new oi(n,s,{type:ni,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),n=Math.round(n/2),s=Math.round(s/2)}let o=cm;this.highPassUniforms=Ba.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Vt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ba.clone($n.uniforms),this.blendMaterial=new Vt({uniforms:this.copyUniforms,vertexShader:$n.vertexShader,fragmentShader:$n.fragmentShader,premultipliedAlpha:!0,blending:$i,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $e,this._oldClearAlpha=1,this._basic=new yi,this._fsQuad=new ic(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(r,a),this.renderTargetsVertical[n].setSize(r,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=pc.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=pc.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){let i=[],r=t/3;for(let s=0;s<t;s++)i.push(.39894*Math.exp(-.5*s*s/(r*r))/r);let a=[],n=[];for(let s=1;s<t;s+=2){let o=i[s],l=s+1<t?i[s+1]:0,h=o+l;a.push((s*o+(s+1)*l)/h),n.push(h)}return new Vt({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:n}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Vt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}},Yo.BlurDirectionX=new Ee(1,0),Yo.BlurDirectionY=new Ee(0,1)}),nc,mv=ii(()=>{Ri(),nc=class Bm extends zt{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,a=i.color!==void 0?new $e(i.color):new $e(8355711),n=i.textureWidth||512,s=i.textureHeight||512,o=i.clipBias||0,l=i.shader||Bm.ReflectorShader,h=i.multisample!==void 0?i.multisample:4,c=new or,d=new V,f=new V,m=new V,u=new Ut,x=new V(0,0,-1),v=new Ot,g=new V,S=new V,b=new Ot,M=new Ut,E=new oi(n,s,{samples:h,type:ni}),R=new Vt({name:l.name!==void 0?l.name:"unspecified",uniforms:Ba.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=E.texture,R.uniforms.color.value=a,R.uniforms.textureMatrix.value=M,this.material=R,this.onBeforeRender=function(p,y,P){let C=this.getReflectionCamera(P);if(f.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(P.matrixWorld),u.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(u),g.subVectors(f,m),g.dot(d)>0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(f),u.extractRotation(P.matrixWorld),x.set(0,0,-1),x.applyMatrix4(u),x.add(m),S.subVectors(f,x),S.reflect(d).negate(),S.add(f),C.position.copy(g),C.up.set(0,1,0),C.up.applyMatrix4(u),C.up.reflect(d),C.lookAt(S),C.far=P.far,C.updateMatrixWorld(),C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(C.projectionMatrix),M.multiply(C.matrixWorldInverse),M.multiply(r.matrixWorld),c.setFromNormalAndCoplanarPoint(d,f),c.applyMatrix4(C.matrixWorldInverse),v.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let L=C.projectionMatrix;C.isOrthographicCamera?(b.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],b.z=-P.far,b.w=1):(b.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],b.z=-1,b.w=(1+L.elements[10])/L.elements[14]),v.multiplyScalar(2/v.dot(b)),L.elements[2]=v.x,L.elements[6]=v.y,C.isOrthographicCamera?(L.elements[10]=v.z-o,L.elements[14]=v.w-1):(L.elements[10]=v.z+1-o,L.elements[14]=v.w),r.visible=!1;let B=p.getRenderTarget(),z=p.xr.enabled,O=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(E),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(y,C),p.xr.enabled=z,p.shadowMap.autoUpdate=O,p.setRenderTarget(B);let q=P.viewport;q!==void 0&&p.state.viewport(q),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=()=>{super.dispose(),E.dispose(),r.material.dispose()},this.getReflectionCamera=function(p){let y=this._reflectionCameras.get(p);return y===void 0&&(y=p.clone(),this._reflectionCameras.set(p,y)),y}}},nc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function Oi(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Xa.copy(t),Xa[r]=0,Xa.normalize();let h=.5*s/(s+o),c=1-Xa.angleTo(e)/l;return Math.sign(Xa[i])===1?c*h:o/(s+o)+h+h*(1-c)}var Xa,Qn,gv=ii(()=>{Ri(),Xa=new V,Qn=class zm extends Jt{constructor(t=1,i=1,r=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,i/2,r/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new V,h=new V,c=new V(t,i,r).divideScalar(2).subScalar(n),d=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,u=d.length/6,x=new V,v=.5/s;for(let g=0,S=0;g<d.length;g+=3,S+=2)switch(l.fromArray(d,g),h.copy(l),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),d[g+0]=c.x*Math.sign(l.x)+h.x*n,d[g+1]=c.y*Math.sign(l.y)+h.y*n,d[g+2]=c.z*Math.sign(l.z)+h.z*n,f[g+0]=h.x,f[g+1]=h.y,f[g+2]=h.z,Math.floor(g/u)){case 0:x.set(1,0,0),m[S+0]=Oi(x,h,"z","y",n,r),m[S+1]=1-Oi(x,h,"y","z",n,i);break;case 1:x.set(-1,0,0),m[S+0]=1-Oi(x,h,"z","y",n,r),m[S+1]=1-Oi(x,h,"y","z",n,i);break;case 2:x.set(0,1,0),m[S+0]=1-Oi(x,h,"x","z",n,t),m[S+1]=Oi(x,h,"z","x",n,r);break;case 3:x.set(0,-1,0),m[S+0]=1-Oi(x,h,"x","z",n,t),m[S+1]=1-Oi(x,h,"z","x",n,r);break;case 4:x.set(0,0,1),m[S+0]=1-Oi(x,h,"x","y",n,t),m[S+1]=1-Oi(x,h,"y","x",n,i);break;case 5:x.set(0,0,-1),m[S+0]=Oi(x,h,"x","y",n,t),m[S+1]=1-Oi(x,h,"y","x",n,i);break}}static fromJSON(t){return new zm(t.width,t.height,t.depth,t.segments,t.radius)}}});function vv(e,t,i,r){let a=Array.from(e),n=t/i.resolution,s=(i.boundingBox.yMax-i.boundingBox.yMin+i.underlineThickness)*n,o=[],l=0,h=0;(r=="rtl"||r=="tb")&&a.reverse();for(let c=0;c<a.length;c++){let d=a[c];if(d===`
`)l=0,h-=s;else{let f=_v(d,n,l,h,i);r=="tb"?(l=0,h+=i.ascender*n):l+=f.offsetX,o.push(f.path)}}return o}function _v(e,t,i,r,a){let n=a.glyphs[e]||a.glyphs["?"];if(!n){console.error('THREE.Font: character "'+e+'" does not exists in font family '+a.familyName+".");return}let s=new Ed,o,l,h,c,d,f,m,u;if(n.o){let x=n._cachedOutline||(n._cachedOutline=n.o.split(" "));for(let v=0,g=x.length;v<g;)switch(x[v++]){case"m":o=x[v++]*t+i,l=x[v++]*t+r,s.moveTo(o,l);break;case"l":o=x[v++]*t+i,l=x[v++]*t+r,s.lineTo(o,l);break;case"q":h=x[v++]*t+i,c=x[v++]*t+r,d=x[v++]*t+i,f=x[v++]*t+r,s.quadraticCurveTo(d,f,h,c);break;case"b":h=x[v++]*t+i,c=x[v++]*t+r,d=x[v++]*t+i,f=x[v++]*t+r,m=x[v++]*t+i,u=x[v++]*t+r,s.bezierCurveTo(d,f,m,u,h,c);break}}return{offsetX:n.ha*t,path:s}}var um,xv=ii(()=>{Ri(),um=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,i="ltr"){let r=[],a=vv(e,t,this.data,i);for(let n=0,s=a.length;n<s;n++)r.push(...a[n].toShapes());return r}}}),sc,Mv=ii(()=>{sc={glyphs:{0:{ha:714,o:"m 424 575 q 400 596 415 589 q 365 604 385 604 q 329 595 345 604 q 302 574 313 587 q 285 540 292 562 l 285 540 q 265 376 265 481 l 265 376 q 271 247 265 275 l 271 247 q 301 159 282 186 q 355 132 320 132 l 355 132 q 432 188 410 132 l 432 188 q 450 335 450 237 l 450 335 l 450 344 q 452 416 452 374 q 451 472 452 457 q 447 509 450 488 q 439 545 445 529 q 424 575 433 561 m 668 170 l 668 170 q 455 -17 613 22 l 455 -17 q 348 -29 406 -29 q 240 -14 290 -29 l 240 -14 q 94 82 147 13 q 24 246 41 152 l 24 246 q 15 331 20 267 l 15 331 l 13 363 q 154 695 13 593 l 154 695 q 360 767 237 755 l 360 767 l 367 767 q 619 662 535 767 q 703 355 703 557 l 703 355 q 668 170 703 261"},1:{ha:771,o:"m 546 716 l 546 688 l 545 545 q 548 298 545 401 l 548 298 l 552 -5 q 489 -17 540 -17 l 489 -17 l 447 -16 l 439 -16 l 419 -16 l 399 -16 l 368 -17 q 271 -15 319 -17 l 271 -15 l 263 -3 q 258 28 258 4 q 262 345 258 52 l 262 345 l 264 479 q 107 400 184 424 l 107 400 q 104 404 104 400 l 104 404 l 104 456 l 103 478 q 105 607 103 606 q 119 615 107 608 q 148 628 132 622 q 167 637 164 634 q 175 641 170 639 l 175 641 q 328 745 300 701 l 328 745 l 479 742 q 545 744 523 742 l 545 744 q 546 716 546 741 l 546 716"},2:{ha:712,o:"m 701 107 l 701 107 l 699 11 l 699 1 q 688 -12 699 -11 l 688 -12 l 487 -7 q 48 -17 277 -7 l 48 -17 l 42 -9 q 33 35 33 -3 q 34 117 33 73 l 34 117 l 34 120 q 35 181 35 160 l 35 181 q 113 240 35 189 l 113 240 l 197 296 q 331 398 285 357 l 331 398 q 411 529 411 471 l 411 529 q 396 570 411 555 q 356 584 380 584 q 320 573 333 584 q 304 547 307 562 l 304 547 q 287 502 294 506 l 287 502 q 241 501 271 501 l 241 501 l 93 501 l 71 502 l 52 502 q 33 506 36 502 l 33 506 q 46 593 37 565 l 46 593 q 92 674 59 640 q 169 728 124 708 l 169 728 q 365 764 256 764 l 365 764 q 626 687 537 764 l 626 687 q 693 537 693 630 l 693 537 q 586 320 693 418 l 586 320 q 446 215 533 272 l 446 215 l 412 185 l 650 189 q 691 168 680 189 q 701 107 701 148"},3:{ha:710,o:"m 311 297 l 311 297 l 272 296 q 252 306 257 296 q 246 356 246 316 q 249 418 246 396 q 264 439 252 439 l 264 439 l 283 439 l 293 439 l 303 439 q 375 459 349 439 q 400 529 400 479 l 400 529 q 385 573 400 556 q 340 590 369 590 q 300 576 311 590 l 300 576 q 293 567 295 570 l 293 567 q 282 533 288 562 l 282 533 l 283 534 l 281 528 q 270 504 276 509 l 270 504 q 79 507 176 504 l 79 507 l 61 507 l 53 507 q 24 516 27 507 l 24 516 q 27 551 25 524 q 36 600 28 579 l 36 600 q 124 717 65 680 l 124 717 l 124 717 q 361 765 208 765 l 361 765 q 450 759 418 765 q 514 742 481 753 l 514 742 q 625 672 579 720 q 671 553 671 625 q 627 447 671 482 q 518 390 583 411 l 518 390 q 649 320 611 361 q 688 213 688 279 l 688 213 q 528 -2 688 54 l 528 -2 q 321 -29 449 -29 l 321 -29 q 65 59 155 -29 l 65 59 q 12 218 16 101 l 12 218 q 17 224 12 224 l 17 224 l 259 228 q 267 222 266 228 l 267 222 q 340 145 277 145 l 340 145 q 390 164 372 145 q 408 208 408 182 q 400 251 408 234 l 400 251 q 359 288 387 280 q 311 297 331 297"},4:{ha:700,o:"m 651 302 l 683 302 l 694 302 q 706 299 703 302 q 710 285 709 295 l 710 285 l 708 283 l 711 160 q 704 108 711 108 l 704 108 l 676 108 l 665 107 l 623 107 q 625 6 625 62 l 625 6 q 615 -15 625 -14 l 615 -15 q 516 -14 549 -14 l 516 -14 l 498 -14 q 356 -17 405 -14 l 356 -17 l 355 -17 l 355 -17 l 344 -1 l 345 86 l 345 104 q 308 125 345 125 q 234 109 271 125 l 234 109 l 94 108 l 36 106 q -1 119 7 106 l -1 119 q 1 295 -1 228 l 1 295 q 61 421 29 364 q 146 557 94 478 l 146 557 l 146 556 q 159 577 153 566 l 159 577 q 259 734 235 695 l 259 734 q 289 739 264 739 q 318 739 313 739 l 318 739 l 362 741 q 524 744 459 744 l 524 744 l 615 744 l 623 742 q 623 741 623 741 l 623 741 l 623 718 l 620 436 l 620 389 l 620 377 l 619 350 q 651 302 619 302 l 651 302 m 710 284 l 710 285 l 714 290 l 717 284 l 710 284 m 718 281 l 718 281 l 717 284 l 720 284 q 718 281 720 281 m 380 323 l 380 347 l 381 413 q 348 579 381 577 l 348 579 q 331 565 336 573 l 331 565 l 306 521 q 288 487 301 511 q 267 450 274 463 l 267 450 l 240 402 q 188 310 211 353 l 188 310 l 194 296 l 194 284 l 205 273 l 221 273 l 357 275 q 380 302 378 285 l 380 302 l 380 312 l 380 323"},5:{ha:717,o:"m 90 201 l 171 201 l 306 198 q 315 177 310 195 l 315 177 q 352 145 331 151 l 352 145 q 413 240 413 145 l 413 240 q 398 318 413 296 q 350 340 384 340 q 308 305 316 340 l 308 305 l 308 304 q 307 295 307 301 q 305 285 306 290 q 295 280 304 281 l 295 280 q 194 281 261 281 l 194 281 l 82 281 q 64 329 64 281 l 64 329 l 64 349 l 64 356 l 63 463 q 62 560 62 529 l 62 560 l 62 654 q 63 694 62 680 l 63 694 l 63 712 q 72 752 63 739 l 72 752 q 138 751 96 751 l 138 751 l 619 747 l 626 747 q 648 740 644 747 l 648 740 l 648 614 q 646 577 648 587 q 636 568 645 568 l 636 568 l 626 568 q 306 566 446 568 l 306 566 q 302 532 302 550 q 301 510 302 514 l 301 510 l 298 463 q 298 453 298 461 q 297 443 297 445 l 297 443 q 451 492 371 492 l 451 492 q 624 426 559 492 q 689 256 689 360 l 689 256 q 670 145 689 194 l 670 145 q 543 10 635 55 l 543 10 q 352 -29 463 -29 q 156 13 240 -29 l 156 13 q 76 76 106 37 l 76 76 q 37 193 49 116 l 37 193 q 79 201 41 201 l 79 201 l 90 201 m 309 305 l 309 305 l 317 301 l 308 304 q 308 305 308 305 q 309 305 309 305"},6:{ha:711,o:"m 380 352 l 380 352 q 285 227 285 352 l 285 227 q 333 127 285 157 l 333 127 l 338 135 q 343 134 340 134 l 343 134 l 341 125 l 349 122 l 348 123 q 386 115 373 115 q 417 122 399 115 l 417 122 q 473 240 473 146 l 473 240 q 452 322 473 293 q 380 352 431 351 m 294 411 l 294 411 q 456 482 355 482 q 629 416 558 482 q 701 250 701 350 l 701 250 q 598 43 701 121 l 598 43 q 392 -26 517 -18 l 392 -26 q 238 -6 298 -25 q 151 36 177 13 l 151 36 l 151 35 q 41 220 69 118 l 41 220 q 26 365 26 285 l 26 365 q 70 570 26 480 q 195 712 113 660 q 385 771 277 765 l 385 771 q 621 673 550 767 l 621 673 q 667 557 658 624 l 667 557 q 431 546 625 546 l 431 546 q 420 544 421 546 l 420 544 l 419 574 q 382 590 409 590 l 382 590 q 310 541 329 590 l 310 541 q 294 448 294 499 l 294 448 l 294 426 q 294 411 294 420"},7:{ha:714,o:"m 37 557 l 37 694 l 35 725 q 48 755 35 755 l 48 755 q 568 749 224 755 l 568 749 l 669 747 q 681 675 681 746 l 681 675 l 681 652 q 658 494 681 541 q 607 398 636 447 l 607 398 q 393 -8 513 239 l 393 -8 q 379 -16 390 -16 l 379 -16 l 335 -15 l 312 -15 l 287 -15 l 244 -15 l 212 -15 q 94 -5 94 -15 l 94 -5 q 100 10 94 0 q 107 25 105 21 l 107 25 l 313 437 q 368 543 357 524 l 368 543 l 334 543 q 178 542 287 543 l 178 542 l 61 542 q 49 544 53 542 q 37 557 44 547 l 37 557"},8:{ha:708,o:"m 677 531 l 677 531 q 557 379 677 421 l 557 379 q 657 313 637 339 l 657 313 q 699 192 699 261 l 699 192 q 615 30 699 90 l 615 30 q 513 -15 571 -1 q 363 -29 456 -29 q 214 -16 271 -29 l 214 -16 q 66 67 113 7 l 66 67 q 18 191 27 116 l 18 191 q 150 373 29 313 l 150 373 q 41 533 41 423 l 41 533 q 61 624 41 583 l 61 624 q 177 731 95 697 q 353 766 260 766 l 353 766 q 608 688 517 766 l 608 688 q 677 531 677 631 m 447 209 l 447 209 q 357 315 447 315 l 357 315 q 292 286 317 315 q 267 213 267 256 l 267 213 q 295 144 271 169 q 359 118 318 118 q 424 143 400 118 q 447 209 447 168 m 355 616 l 355 616 q 299 586 319 616 q 280 523 280 556 l 280 523 q 359 430 280 430 l 359 430 q 418 457 399 430 q 437 524 437 484 l 437 524 q 355 616 437 616"},9:{ha:711,o:"m 55 185 l 55 185 q 69 200 63 195 l 69 200 l 294 197 q 304 178 298 195 q 319 153 310 161 q 346 146 328 146 q 375 150 363 146 q 395 162 387 155 q 409 181 403 169 l 409 181 q 430 278 426 211 l 430 278 l 430 289 q 430 299 430 291 q 431 307 431 306 l 431 307 q 293 266 372 269 l 293 266 q 143 303 213 266 q 43 409 74 340 l 43 409 q 24 489 26 446 l 24 489 q 177 718 36 641 l 177 718 q 354 762 258 762 l 354 762 q 611 664 528 762 l 611 664 l 611 665 q 678 538 659 605 q 698 387 698 471 l 698 387 q 622 93 698 205 l 622 93 q 303 -34 536 -34 l 303 -34 q 125 24 196 -34 l 125 24 q 55 185 60 72 m 247 491 l 247 491 q 344 384 253 384 q 436 500 436 384 q 345 616 436 616 l 345 616 q 260 560 284 616 l 260 560 q 247 491 247 530"},G:{ha:821,o:"m 788 35 l 788 28 q 788 26 788 28 l 788 26 l 787 22 l 787 22 l 787 21 q 787 20 787 21 l 787 20 q 675 -12 764 2 q 552 -27 585 -27 q 515 -26 519 -27 l 515 -26 l 490 -28 q 445 -30 451 -30 l 445 -30 q 133 73 240 -30 q 25 365 25 176 q 141 653 25 555 q 454 751 256 751 l 454 751 q 543 745 490 751 q 636 725 596 738 l 636 725 q 719 667 685 705 q 765 583 754 629 l 765 583 q 770 543 767 570 q 774 503 772 516 l 774 503 q 753 496 771 496 l 753 496 l 505 500 q 500 514 503 501 l 500 514 l 500 512 q 466 561 492 552 l 466 561 q 435 565 454 565 q 399 559 416 565 q 371 541 382 552 q 351 515 360 530 q 338 483 342 500 q 330 448 333 466 q 326 412 327 430 q 324 378 325 395 q 324 352 324 362 q 325 338 325 341 l 325 338 l 325 304 q 328 260 325 272 q 334 233 331 248 q 344 210 338 218 l 344 210 q 385 173 363 183 q 454 162 407 162 q 544 176 501 162 l 544 176 l 546 253 l 511 256 l 506 254 l 456 254 l 450 253 l 438 266 q 437 292 437 274 l 437 292 l 437 402 q 448 418 437 410 l 448 418 l 481 418 q 576 417 523 418 l 576 417 l 581 417 q 654 417 629 417 l 654 417 l 683 417 l 694 417 q 793 406 781 417 l 793 406 l 788 35"},O:{ha:803,o:"m 300 396 l 298 371 q 297 369 298 371 l 297 369 l 297 367 q 295 321 295 347 q 300 268 295 296 q 313 211 304 239 q 343 165 323 183 l 343 165 q 391 146 364 146 q 436 154 417 146 q 467 173 454 162 q 488 205 479 185 l 488 205 q 512 370 512 258 l 512 370 q 486 530 512 484 q 407 575 459 575 l 407 575 q 361 563 380 575 q 331 536 341 550 q 310 478 321 522 q 300 396 300 434 l 300 396 m 17 367 l 17 367 l 18 378 q 34 486 24 439 q 65 574 43 533 l 65 574 q 211 711 118 665 q 413 758 305 758 q 609 714 521 758 l 609 714 q 692 649 662 688 l 692 649 q 767 518 749 578 q 785 379 785 458 l 785 379 q 713 112 785 204 l 713 112 l 690 83 q 562 1 645 30 q 397 -28 479 -27 l 397 -28 q 168 30 258 -28 l 168 30 q 17 367 17 128"},D:{ha:805,o:"m 195 738 l 251 738 l 342 740 q 678 661 581 740 l 678 661 q 723 610 698 646 l 723 610 q 793 382 793 507 l 793 382 q 641 54 793 160 l 641 54 q 431 -11 549 -10 l 431 -11 l 429 -13 l 417 -13 l 287 -12 q 65 -16 198 -12 l 65 -16 q 56 25 56 1 l 56 25 l 57 43 l 57 119 l 58 228 l 58 406 q 57 498 57 468 l 57 498 l 57 578 l 57 589 l 57 729 q 110 736 57 733 q 195 738 164 738 l 195 738 m 458 569 l 458 569 q 396 592 430 589 l 396 592 q 365 593 385 592 q 335 594 344 593 l 335 594 q 323 574 326 581 l 323 574 l 314 556 l 314 529 q 318 300 314 444 l 318 300 l 321 159 q 341 141 324 144 l 341 141 q 418 147 391 142 l 418 147 q 515 381 515 182 l 515 381 q 458 569 515 529"},B:{ha:767,o:"m 53 545 l 53 545 l 53 555 l 53 585 q 55 729 53 648 l 55 729 l 54 730 l 81 732 q 246 739 208 739 l 246 739 l 474 739 q 667 690 590 739 l 667 690 q 712 627 695 667 q 729 538 729 588 l 729 538 q 600 375 729 442 l 600 375 q 712 310 673 354 q 750 202 750 266 l 750 202 q 649 30 750 89 l 649 30 q 460 -14 574 -14 l 460 -14 l 314 -12 q 64 -16 220 -12 l 64 -16 q 51 212 51 13 q 53 545 51 411 m 339 136 l 357 136 q 483 225 483 136 l 483 225 q 449 300 483 281 l 449 300 q 355 318 418 316 l 355 318 l 341 318 l 332 291 q 329 192 329 241 q 339 136 329 144 l 339 136 m 462 463 l 462 463 q 472 508 472 481 l 472 508 q 435 577 472 559 q 358 594 398 594 q 318 565 318 594 l 318 565 q 321 458 318 513 l 321 458 l 322 432 q 343 410 323 414 l 343 410 l 367 413 q 462 463 441 422"},Y:{ha:744,o:"m 663 736 l 747 736 l 763 736 q 771 724 768 734 l 771 724 l 756 695 l 756 696 l 724 635 q 631 458 652 502 l 631 458 l 615 426 q 523 243 588 374 l 523 243 q 522 193 522 227 l 522 193 l 522 -8 q 513 -16 520 -16 l 513 -16 l 233 -18 q 222 13 222 -4 l 222 13 l 223 74 l 223 88 l 224 103 l 224 139 q 172 357 224 241 l 172 357 q 139 426 161 382 l 139 426 l 66 572 q 51 602 63 577 q 23 654 38 626 l 23 654 l 23 654 q -16 733 -16 713 l -16 733 q 0 735 -16 735 l 0 735 l 125 735 q 282 734 229 735 l 282 734 q 363 499 297 731 l 363 499 l 385 421 q 490 733 435 554 l 490 733 q 563 737 491 737 l 563 737 l 625 737 q 663 736 647 737 l 663 736"},E:{ha:638,o:"m 55 534 l 56 604 l 53 733 q 57 731 54 733 l 57 731 q 616 738 428 738 l 616 738 q 619 735 618 737 l 619 735 l 619 598 q 618 565 619 578 l 618 565 q 589 557 615 557 l 589 557 l 585 557 q 339 561 467 557 l 339 561 q 338 545 339 557 q 336 529 337 534 l 336 529 l 334 511 q 331 446 332 492 l 331 446 l 482 450 q 539 451 521 451 l 539 451 l 546 451 q 585 449 576 451 q 595 439 595 447 l 595 439 l 594 435 l 594 423 l 597 298 l 596 297 l 596 298 q 359 291 448 291 l 359 291 l 336 291 l 336 172 l 601 181 q 629 174 623 181 l 629 174 q 628 138 628 162 l 628 138 l 632 5 q 621 -9 632 -7 l 621 -9 l 459 -7 q 269 -11 411 -7 l 269 -11 l 188 -13 q 63 -16 104 -16 l 63 -16 l 61 -15 l 62 -15 q 52 -5 57 -10 l 52 -5 l 52 12 l 55 534"},P:{ha:746,o:"m 57 59 l 57 323 l 58 523 l 58 727 q 67 728 59 728 l 67 728 l 85 728 q 101 729 96 728 l 101 729 l 162 731 q 198 732 185 732 l 198 732 l 275 732 l 419 735 q 483 733 448 735 l 483 733 l 487 733 q 508 734 503 734 l 508 734 q 675 672 605 734 l 675 672 q 728 595 708 642 q 748 498 748 548 q 737 413 748 448 q 711 354 727 378 l 711 354 q 461 238 646 255 l 461 238 l 356 234 q 351 52 351 117 l 351 52 l 352 37 l 352 -3 q 344 -12 350 -10 l 344 -12 l 65 -17 q 57 59 57 7 l 57 59 m 484 532 l 484 532 q 381 587 465 583 l 381 587 q 347 587 369 587 l 347 587 q 340 443 341 587 l 340 443 l 339 407 l 340 377 q 446 403 400 378 q 492 492 492 427 l 492 492 q 484 532 492 519"},R:{ha:762,o:"m 206 733 l 273 734 l 430 736 q 520 734 479 736 l 520 734 q 686 683 629 731 q 743 546 743 634 l 743 546 q 707 442 743 485 q 603 366 671 399 l 603 366 q 734 200 711 332 l 734 200 q 743 134 740 171 q 748 84 746 97 l 748 84 l 753 60 q 767 -4 761 16 l 767 -4 l 765 -5 q 613 -11 682 -11 q 492 -8 544 -11 l 492 -8 l 489 -8 q 457 136 474 -8 l 457 136 l 454 157 q 435 229 452 210 q 377 248 418 248 l 377 248 l 371 247 l 345 247 l 345 99 l 345 83 l 345 -6 q 338 -12 344 -11 l 338 -12 q 186 -14 284 -14 q 57 -15 88 -14 l 57 -15 l 54 -14 l 53 -14 q 50 -13 52 -14 l 50 -13 l 51 31 l 51 46 l 53 249 l 53 284 l 53 321 l 54 447 l 54 464 l 53 575 q 55 730 53 575 l 55 730 q 83 734 55 734 l 83 734 l 114 734 l 144 734 l 206 733 m 770 -2 l 770 -2 l 767 -4 l 767 -3 q 770 -2 767 -2 m 767 -4 l 767 -4 l 767 -4 q 767 -4 767 -4 l 767 -4 m 454 575 l 454 575 q 375 588 424 588 l 375 588 l 347 588 q 342 506 342 580 q 344 406 342 431 l 344 406 q 497 511 497 409 l 497 511 q 454 575 497 555"},U:{ha:789,o:"m 754 407 l 755 378 l 753 241 q 733 130 753 178 q 680 52 713 82 l 680 52 q 413 -30 589 -30 q 138 56 236 -30 l 138 56 q 79 133 103 85 q 51 241 56 181 l 51 241 q 53 618 53 445 l 53 618 q 51 669 51 618 q 55 733 51 721 l 55 733 l 65 733 q 261 737 137 737 l 261 737 q 293 734 270 735 q 325 733 316 734 l 325 733 l 340 731 q 345 465 344 634 l 345 465 l 342 269 q 398 171 342 171 l 398 171 q 439 192 422 171 q 456 239 455 213 l 456 239 l 458 244 l 459 409 l 460 423 q 457 642 460 537 l 457 642 l 456 678 q 455 716 455 699 q 460 740 455 733 l 460 740 q 745 738 649 740 l 745 738 q 753 732 748 735 l 753 732 l 753 732 l 758 729 q 754 491 754 636 l 754 491 l 754 407"},C:{ha:760,o:"m 24 389 l 24 389 q 63 557 36 500 l 63 557 q 219 710 115 665 l 219 710 q 419 751 311 751 l 419 751 q 685 651 601 751 l 685 651 q 743 504 735 592 l 743 504 l 747 458 q 642 451 739 451 l 642 451 l 564 452 l 558 452 l 516 453 l 504 452 l 494 452 q 473 492 480 452 q 452 545 466 532 q 418 558 438 558 q 385 551 399 558 q 361 535 371 544 q 346 508 352 525 l 346 508 q 332 444 334 478 q 329 368 329 410 l 329 368 l 329 356 l 327 307 q 403 169 327 172 l 403 169 q 431 176 423 169 l 431 176 q 467 250 452 194 l 467 250 q 476 270 471 262 l 476 270 l 494 270 l 517 269 l 596 269 l 620 270 l 666 269 l 694 269 l 723 269 l 743 269 q 751 258 749 268 l 751 258 l 750 242 q 723 138 745 185 l 723 138 q 592 10 681 52 q 396 -32 503 -32 l 396 -32 q 117 78 210 -32 q 24 389 24 188"},T:{ha:644,o:"m 652 593 l 653 554 q 649 538 653 538 l 649 538 q 473 540 649 538 l 473 540 q 472 392 472 492 q 472 252 472 291 l 472 252 l 474 -7 q 464 -14 472 -14 l 464 -14 l 361 -13 l 361 -13 l 329 -13 l 239 -13 q 185 -13 203 -13 l 185 -13 l 177 -6 q 170 2 176 -5 l 170 2 q 174 193 170 45 l 174 193 l 179 453 l 178 465 q 172 522 175 513 q 159 532 168 531 q 146 533 150 533 l 146 533 l 126 532 l 5 534 q -1 591 -1 546 l -1 591 l 0 634 l 0 647 q -2 730 -1 725 l -2 730 q 2 729 -1 730 l 2 729 l 624 735 q 647 732 643 735 q 652 722 652 729 l 652 722 l 652 593"},I:{ha:411,o:"m 49 -1 l 50 52 q 56 190 50 151 l 56 190 q 62 618 56 402 l 62 618 q 60 680 60 649 l 60 680 l 60 696 q 58 723 58 711 q 61 738 58 735 l 61 738 q 244 732 165 732 q 352 735 322 732 l 352 735 q 353 727 353 733 l 353 727 l 350 727 l 350 550 l 353 152 q 354 145 353 148 l 354 145 l 354 144 q 356 138 356 141 l 356 138 l 360 -4 q 351 -13 357 -10 l 351 -13 l 334 -13 l 61 -17 q 48 -10 56 -15 l 48 -10 l 49 -1"},N:{ha:843,o:"m 794 342 l 794 342 l 794 309 l 794 128 l 795 42 l 795 18 l 795 -5 q 771 -9 792 -9 l 771 -9 l 759 -9 l 605 -11 q 460 -10 508 -11 l 460 -10 q 407 132 453 -2 l 407 132 l 313 379 l 296 377 l 295 327 l 295 195 l 297 63 l 297 8 q 288 -15 297 -14 l 288 -15 q 195 -14 239 -14 l 195 -14 l 180 -14 l 106 -16 l 97 -16 l 62 -17 l 60 -16 q 44 6 44 0 l 44 6 l 44 15 l 44 25 l 47 215 q 53 689 47 529 l 53 689 l 54 730 q 390 738 54 734 l 390 738 q 399 716 393 736 l 399 716 l 399 718 l 402 708 q 490 470 438 604 q 542 333 542 336 l 542 333 l 559 334 l 561 732 q 632 736 561 736 l 632 736 l 755 734 l 791 734 q 794 342 794 572"},a:{ha:769,o:"m 253 321 l 275 324 l 280 324 l 292 324 q 318 326 309 324 l 318 326 l 344 330 q 425 366 412 334 l 425 366 q 432 405 432 381 l 432 405 q 429 424 429 410 q 415 453 429 438 q 382 468 401 468 l 382 468 l 380 468 q 333 388 333 468 l 333 388 q 325 385 331 384 q 298 386 319 386 l 298 386 l 46 386 q 63 459 48 420 l 63 459 q 175 567 92 534 q 339 603 258 600 l 339 603 l 369 604 l 384 606 q 390 604 387 606 l 390 604 l 396 604 l 418 605 q 449 602 425 605 l 449 602 l 463 600 q 474 600 467 600 q 505 596 481 600 q 563 580 528 593 l 563 580 q 708 400 683 533 l 708 400 q 719 275 719 344 l 719 275 q 722 255 722 264 l 722 255 l 720 221 l 720 165 q 720 156 720 164 l 720 156 l 719 123 l 719 119 q 721 112 721 116 l 721 112 l 720 107 l 720 97 q 734 9 720 51 l 734 9 l 739 -1 l 519 -1 l 501 -1 q 471 -1 481 -1 l 471 -1 q 441 79 456 28 l 441 79 q 420 49 435 65 q 397 32 404 32 l 397 32 q 287 -8 325 -3 l 287 -8 q 227 -18 231 -18 q 223 -18 223 -18 l 223 -18 q 47 63 106 -18 l 47 63 q 17 160 17 105 l 17 160 q 127 305 17 278 l 127 305 q 237 319 156 312 l 237 319 l 253 321 m 436 196 l 436 211 l 436 227 q 432 273 436 251 l 432 273 q 401 260 421 268 q 368 248 380 253 q 346 230 356 243 q 336 194 336 217 q 350 153 336 172 q 382 135 365 135 l 382 135 q 434 161 418 135 l 434 161 l 435 166 l 436 196"},u:{ha:751,o:"m 337 584 l 337 537 l 336 227 q 372 177 336 177 l 372 177 q 402 230 402 177 l 402 230 l 402 583 l 563 584 l 722 584 l 722 0 l 449 0 l 426 80 q 254 -18 363 -18 l 254 -18 q 97 36 161 -18 l 97 36 l 97 40 q 77 57 89 42 q 58 84 64 73 l 58 84 q 26 253 26 142 l 26 253 l 27 269 l 27 583 l 182 583 l 337 584"},l:{ha:376,o:"m 31 0 l 30 767 l 154 767 q 330 766 211 767 l 330 766 l 330 0 l 31 0"}," ":{ha:350,o:""}},resolution:1e3,familyName:"Bowlby",ascender:1111,descender:-455,underlinePosition:0,underlineThickness:0,boundingBox:{yMin:-300,yMax:1e3,xMin:0,xMax:1e3}}});function oc(e,t,i,r,a){let n=[0,1,2].map(M=>Math.ceil((i[M]-t[M])/r)+1),[s,o,l]=n,h=new Float32Array(s*o*l).fill(9),c=(M,E,R)=>M+s*(E+o*R),d=4;for(let M=0;M<l;M+=d)for(let E=0;E<o;E+=d)for(let R=0;R<s;R+=d){let p=e(t[0]+(R+1.5)*r,t[1]+(E+1.5)*r,t[2]+(M+1.5)*r),y=Math.abs(p)>r*4.6;for(let P=M;P<Math.min(l,M+d);P++)for(let C=E;C<Math.min(o,E+d);C++)for(let L=R;L<Math.min(s,R+d);L++)h[c(L,C,P)]=y?p:e(t[0]+L*r,t[1]+C*r,t[2]+P*r)}let f=new Int32Array(s*o*l).fill(-1),m=[],u=[],x=[],v=[],g=r*.6;for(let M=0;M<l-1;M++)for(let E=0;E<o-1;E++)for(let R=0;R<s-1;R++){let p=0,y=0,P=0,C=0,L=Y=>h[c(R+(Y&1),E+(Y>>1&1),M+(Y>>2&1))];for(let Y=0;Y<8;Y++)for(let ye of[1,2,4])if(!(Y&ye)){let ve=L(Y),ae=L(Y|ye);if(ve<0!=ae<0){let ue=ve/(ve-ae);y+=(Y&1)+(ye===1?ue:0),P+=(Y>>1&1)+(ye===2?ue:0),C+=(Y>>2&1)+(ye===4?ue:0),p++}}if(!p)continue;let B=t[0]+(R+y/p)*r,z=t[1]+(E+P/p)*r,O=t[2]+(M+C/p)*r,q=e(B+g,z,O)-e(B-g,z,O),J=e(B,z+g,O)-e(B,z-g,O),k=e(B,z,O+g)-e(B,z,O-g),he=Math.hypot(q,J,k)||1;q/=he,J/=he,k/=he;let ee=Math.min(1,Math.max(0,e(B+q*.16,z+J*.16,O+k*.16)/.16*.75+.25));f[c(R,E,M)]=m.length/3,m.push(B,z,O),u.push(q,J,k),x.push(...a(B,z,O,q,J,k,ee))}let S=(M,E,R,p,y)=>{M<0||E<0||R<0||p<0||(y?v.push(M,E,R,M,R,p):v.push(M,R,E,M,p,R))};for(let M=1;M<l-1;M++)for(let E=1;E<o-1;E++)for(let R=1;R<s-1;R++){let p=h[c(R,E,M)]<0;p!==h[c(R+1,E,M)]<0&&S(f[c(R,E-1,M-1)],f[c(R,E,M-1)],f[c(R,E,M)],f[c(R,E-1,M)],p),p!==h[c(R,E+1,M)]<0&&S(f[c(R-1,E,M-1)],f[c(R-1,E,M)],f[c(R,E,M)],f[c(R,E,M-1)],p),p!==h[c(R,E,M+1)]<0&&S(f[c(R-1,E-1,M)],f[c(R,E-1,M)],f[c(R,E,M)],f[c(R-1,E,M)],p)}let b=new Gt;return b.setAttribute("position",new Mt(m,3)),b.setAttribute("normal",new Mt(u,3)),b.setAttribute("color",new Mt(x,3)),b.setIndex(v),b}function es(e={}){let t=new Wi({vertexColors:!e.color,color:e.color||"#fff",roughness:.56,metalness:0,clearcoat:.55,clearcoatRoughness:.38,envMapIntensity:1.05,emissive:"#ff5a10",emissiveIntensity:0}),i=(e.freq||9).toFixed(2),r=(e.amp||.5).toFixed(2);return t.customProgramCacheKey=()=>"crispy"+i+"_"+r,t.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOb=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOb; uniform mat3 normalMatrix;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bl(vec3 p){float a=n3(p*${i});float b=n3(p*${i}*2.7+4.);return smoothstep(.35,.95,a)*.7+b*.35;}`).replace("#include <color_fragment>",`#include <color_fragment>
{float q=n3(vOb*3.1+2.),r=bl(vOb);diffuseColor.rgb*=mix(vec3(.62,.46,.38),vec3(1.22,1.16,1.05),smoothstep(.25,.75,q));diffuseColor.rgb*=.78+.42*r;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.012;float b0=bl(vOb);vec3 g=vec3(bl(vOb+vec3(e,0,0))-b0,bl(vOb+vec3(0,e,0))-b0,bl(vOb+vec3(0,0,e))-b0)/e;g=normalMatrix*g*.09*${r};normal=normalize(normal-(g-dot(g,normal)*normal));}`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
clearcoatNormal=normalize(mix(clearcoatNormal,normal,.55));`)},t}function yv(e=1.05){let t=new Ct,i=[ti(at(-.15,0,0),at(.95,.5,.49)),ti(at(-.6,.04,.06),at(.5,.47,.43),.2),ti(at(.36,.06,.03),at(.52,.47,.43),.2),ti(at(-.1,-.14,0),at(.72,.42,.44),.2),ti(at(.99,.13,0),at(.38,.345,.32),.22),ti(at(.97,-.02,.15),at(.25,.23,.19),.14),kr(at(1.1,.07,0),at(1.44,.015,0),.2,.16,.14),ti(at(1.49,.015,0),at(.055,.175,.185),.035),kr(at(1.02,-.17,0),at(1.27,-.2,0),.14,.09,.1),ti(at(1.12,.3,.15),at(.12,.06,.1),.08),ti(at(.47,-.18,.3),at(.28,.3,.2),.16),kr(at(.5,-.3,.33),at(.76,-.63,.37),.16,.1,.12),kr(at(.76,-.63,.37),at(1.06,-.66,.36),.1,.078,.06),ti(at(-.68,-.1,.29),at(.36,.37,.23),.16),kr(at(-.78,-.25,.33),at(-1.03,-.56,.39),.2,.115,.12),kr(at(-1.03,-.56,.39),at(-1.36,-.6,.38),.11,.08,.06),pm(at(.79,.55,.27),at(-.3,.85,.33),at(1,.3,.25),at(.27,.165,.058),.07)],r=Jo(i),a=(C,L,B)=>r(C,L,Math.abs(B)),n=Tr("#E8842A"),s=Tr("#B53C0E"),o=Tr("#6A1A06"),l=Tr("#2A0A04"),h=es({freq:7.5,amp:e}),c=oc(a,at(-1.56,-.86,-.68),at(1.66,.92,.68),.031,(C,L,B,z,O,q,J)=>{let k=qr(s,n,cr(-.35,.8,O*.75+.25+.12*Math.sin(C*4)));return k=qr(k,o,(1-J)*.95),k=qr(k,o,cr(.62,.86,L)*.8),k=qr(k,l,Math.max(cr(1.02,1.1,C)*cr(-.5,-.56,L),cr(-1.27,-1.36,C)*cr(-.42,-.5,L))),k=qr(k,Tr("#F0A05A"),cr(1.46,1.5,C)*.55),k}),d=pe(c,h);t.add(d);let f=Ge("#2A0A06",.35,{clearcoat:1}),m=new $t(1,28,20);for(let C of[1,-1])t.add(pe(m,f,[1.537,.03,.068*C],[0,0,0],[.018,.05,.03]));let u=new Sr(Array.from({length:30},(C,L)=>{let B=L/29,z=B*Math.PI*3.6;return new V(-1.02-B*.3,.2+Math.sin(z)*.1+B*.1,Math.cos(z)*.1*(B<.1?B*10:1))})),x=es({color:"#A8380F"});t.add(pe(new zr(u,70,.034,10),x));let v=Ge("#D9BE62",.38,{clearcoat:.5}),g=Ge("#9A7A2C",.5);t.add(pe(new ut(.062,.066,4.05,20),v,[.06,.02,0],[0,0,Math.PI/2]));for(let C of[-1.86,-1.5,1.74,2.02])t.add(pe(new Gn(.065,.014,8,24),g,[C,.02,0],[0,Math.PI/2,0]));let S=new $t(.15,32,24),b=S.attributes.position;for(let C=0;C<b.count;C++){let L=b.getY(C)/.15,B=Math.hypot(b.getX(C),b.getZ(C))/.15;b.setY(C,b.getY(C)-Math.sign(L)*.045*Math.exp(-B*B*9))}S.computeVertexNormals();let M=new Ct;M.add(pe(S,Ge("#C40C1C",.22,{clearcoat:1,clearcoatRoughness:.05})),pe(new ut(.009,.012,.09,8),Ge("#4A2A12"),[.01,.15,0],[0,0,-.25]),pe(m,Ge("#2E9A3C",.4,{clearcoat:.6}),[.07,.17,.02],[.3,.2,.4],[.065,.01,.032])),M.position.set(1.42,-.255,0),M.rotation.set(.35,0,-.25),t.add(M);let E=new Ct,R=new Ct,p=Ge("#fff",.12,{clearcoat:1}),y=Ge("#120405",.08,{clearcoat:1}),P=[];for(let C of[1,-1]){E.add(pe(new Gn(.066,.015,10,24,Math.PI),f,[1.2,.235,.243*C],[-.12*C,.72*C,Math.PI],[1,.7,1])),R.add(pe(m,p,[1.17,.25,.205*C],[0,0,0],[.105,.115,.1]));let L=pe(m,y,[1.232,.255,.262*C],[0,0,0],[.043,.048,.043]);P.push(L),R.add(L),R.add(pe(new Fu(.018,.13,6,10),f,[1.2,.4,.22*C],[.9*C,.4*C,-.95]))}for(let C of[1,-1])t.add(pe(m,new Wi({color:"#ff5c7a",roughness:.7,transparent:!0,opacity:.5,emissive:"#ff3b5c",emissiveIntensity:.08}),[1.22,.085,.292*C],[0,.45*C,0],[.085,.055,.02]));return R.visible=!1,t.add(E,R),{G:t,skin:h,tail:x,sleep:E,wake:R,pupils:P}}function Sv(){let e=new Zl,t=(i,r,a,n)=>{let s=new zt(new hi(...n),new yi({color:new $e(i).multiplyScalar(r),side:Kt}));s.position.set(...a),s.lookAt(0,0,0),e.add(s)};return e.background=new $e("#2b1512"),t("#fff2dc",9,[-2,6,4],[5,2.4]),t("#ffffff",5,[5,3,3],[1.2,4]),t("#ff7a2a",3.2,[0,-5,2],[8,3]),t("#7aa8ff",5,[-5,2,-5],[3,5]),t("#ffd9a0",2,[-6,0,4],[2,5]),e}function bv(){let e=(()=>{let o=7;return(l,h)=>(o=o*16807%2147483647,l+o/2147483647*(h-l))})(),t=(o,l,h=64)=>pe(new wh(o.map(c=>new Ee(...c)),h),l),i=new $t(1,32,24),r=()=>t([[0,0],[1.15,0],[1.5,.12],[1.62,.2],[1.6,.235],[1.45,.17],[1.1,.06],[0,.06]],Ge("#fff",.18,{clearcoat:1,side:Kt})),a=new Ct;{let o=Jo([ti(at(-.25,.5,0),at(.72,.52,.56)),ti(at(.15,.5,.05),at(.62,.42,.46),.2),kr(at(.4,.5,0),at(1.12,.66,0),.33,.17,.22),ti(at(-.7,.42,.1),at(.35,.36,.38),.2)]);a.add(r(),pe(oc(o,at(-1.3,-.2,-.8),at(1.5,1.2,.8),.035,(h,c,d,f,m,u,x)=>qr(qr(Tr("#A83A0C"),Tr("#E58A2C"),cr(-.3,.9,m)),Tr("#5A1705"),1-x+cr(.85,1.15,h)*.5)),es({freq:10,amp:.7})));let l=Ge("#F2E2C4",.4,{clearcoat:.4});a.add(pe(new ut(.075,.09,.5,18),l,[1.36,.72,0],[0,0,-1.36]),pe(i,l,[1.6,.82,.06],[0,0,0],[.12,.1,.1]),pe(i,l,[1.62,.72,-.06],[0,0,0],[.11,.1,.1]));for(let h=0;h<9;h++)a.add(pe(i,Ge("#3FA046",.5),[e(-1.2,1.1),.1,e(.75,1.15)],[e(0,3),e(0,3),0],[.1,.03,.06]))}let n=new Ct;{let o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d");l.fillStyle="#E9B587",l.fillRect(0,0,512,512),l.translate(256,256);for(let u=0;u<1500;u++){let x=u/1500,v=x*21,g=x*236;l.fillStyle=`hsl(${18+Math.sin(v*5)*5},${52+Math.sin(u)*8}%,${(Math.floor(v/Math.PI)%2?58:80)+Math.sin(u*1.7)*4}%)`,l.beginPath(),l.arc(Math.cos(v)*g,Math.sin(v)*g,13,0,7),l.fill()}l.fillStyle="#4FA04A";for(let u=0;u<46;u++){let x=e(0,6.3),v=e(0,60);l.beginPath(),l.ellipse(Math.cos(x)*v,Math.sin(x)*v,9,4,x,0,7),l.fill()}l.lineWidth=20,l.strokeStyle="#7A2408",l.beginPath(),l.arc(0,0,246,0,7),l.stroke();let h=new hr(o);h.colorSpace=jt,h.anisotropy=8;let c=new Wi({map:h,roughness:.45,clearcoat:.7,clearcoatRoughness:.3}),d=es({color:"#B4440F",freq:8,amp:.8}),f=new hi(4.6,2.3,60,24),m=f.attributes.position;for(let u=0;u<m.count;u++){let x=m.getX(u),v=m.getY(u);m.setZ(u,.07*Math.cos(v*2.4)+.015*Math.sin(x*26)),m.setY(u,v*Math.sqrt(Math.max(.02,1-(x/2.4)**2)))}f.computeVertexNormals(),n.add(pe(f,Ge("#1F7A34",.4,{clearcoat:.5,side:Kt}),[0,-.05,.1],[-Math.PI/2,0,.1])),[[-.95,.62,-.2,.62],[-.1,.6,.1,.6],[.78,.56,.38,.56]].forEach(([u,x,v,g])=>{let S=new Ct;S.add(pe(new ut(g,g,.3,72,1,!0),d,[0,0,0],[Math.PI/2,0,0]),pe(new vh(g*.985,72),c,[0,0,.15]),pe(new Gn(g*.97,.045,12,72),d,[0,0,.15])),S.position.set(u,x,v),S.rotation.set(-.32,.3,u),n.add(S)})}let s=new Ct;{let o=Ge("#1b1718",.42,{metalness:.5,clearcoat:.4,side:Kt}),l=Ge("#6A3A1A",.6),h=t([[0,0],[1.3,0],[1.62,.22],[1.7,.22],[1.7,.28],[1.58,.28],[1.26,.08],[0,.08]],o);h.scale.set(1,1,.78),s.add(h,pe(new ut(1.75,1.75,.14,60),l,[0,-.09,0],[0,0,0],[1.12,1,.86]));let c=new Hn(1,1),d=c.attributes.position;for(let S=0;S<d.count;S++){let b=1+.22*Math.sin(d.getX(S)*9+d.getY(S)*7+d.getZ(S)*5);d.setXYZ(S,d.getX(S)*b,d.getY(S)*b,d.getZ(S)*b)}c.computeVertexNormals();let f=420,m=new ha(c,Ge("#ffffff",.4,{clearcoat:.7}),f),u=new Zt,x=["#8E3F12","#B5601E","#6B2A0C","#CF8A3C","#A24A14","#C41E1E","#4F9E3A","#F0E2C8"];for(let S=0;S<f;S++){let b=e(0,6.283),M=Math.sqrt(e(0,1))*1.24,E=e(.055,.115),R=S<f*.86?Math.floor(e(0,5)):5+Math.floor(e(0,3));u.position.set(Math.cos(b)*M,.1+(1-(M/1.3)**2)*e(.1,.42),Math.sin(b)*M*.76),u.rotation.set(e(0,6),e(0,6),e(0,6)),u.scale.set(E,E*e(.5,.9),E*e(.7,1.2)),R>5&&u.scale.multiplyScalar(.7),u.updateMatrix(),m.setMatrixAt(S,u.matrix),m.setColorAt(S,new $e(x[R]))}s.add(m);let v=Jo([ti(at(0,0,0),at(.5,.09,.42)),ti(at(.34,-.01,.16),at(.26,.07,.22),.12),ti(at(-.34,-.01,.1),at(.25,.07,.26),.12),ti(at(.05,-.01,-.3),at(.3,.07,.2),.12)]);s.add(pe(oc(v,at(-.75,-.2,-.7),at(.75,.25,.7),.035,()=>[1,.98,.94]),new Wi({vertexColors:!0,roughness:.3,clearcoat:.8}),[.05,.53,.12],[.18,.2,0]),pe(i,Ge("#FF9D00",.12,{clearcoat:1}),[.05,.62,.14],[0,0,0],[.2,.15,.2]));let g=Ge("#4C9A2A",.35,{clearcoat:.8});s.add(pe(new $t(.2,28,18,0,6.3,0,Math.PI/2),g,[1.05,.36,.55],[2.5,0,-.3]),pe(new vh(.185,28),Ge("#D9E27A",.25,{clearcoat:1}),[1.05,.37,.555],[-.62,0,-.3]))}return{pata:[a,"#F2B705",[0,.42,0],3.5],belly:[n,"#0B5B32",[0,.42,.1],3.75],sisig:[s,"#B80E22",[0,.16,0],3.75]}}var at,dm,ti,kr,pm,Jo,Tr,qr,cr,Ge,pe,Tv=ii(()=>{Ri(),at=(e,t,i)=>[e,t,i],dm=(e,t,i)=>{let r=Math.max(i-Math.abs(e-t),0)/i;return Math.min(e,t)-r*r*i*.25},ti=(e,t,i=.12)=>({k:i,f:(r,a,n)=>{r-=e[0],a-=e[1],n-=e[2];let s=Math.hypot(r/t[0],a/t[1],n/t[2]),o=Math.hypot(r/(t[0]*t[0]),a/(t[1]*t[1]),n/(t[2]*t[2]));return o<1e-6?-Math.min(...t):s*(s-1)/o}}),kr=(e,t,i,r,a=.12)=>{let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=n[0]*n[0]+n[1]*n[1]+n[2]*n[2];return{k:a,f:(o,l,h)=>{o-=e[0],l-=e[1],h-=e[2];let c=Math.min(1,Math.max(0,(o*n[0]+l*n[1]+h*n[2])/s));return Math.hypot(o-n[0]*c,l-n[1]*c,h-n[2]*c)-(i+(r-i)*c)}}},pm=(e,t,i,r,a)=>{let n=d=>{let f=Math.hypot(...d);return d.map(m=>m/f)},s=n(t),o=n(i),l=s[0]*o[0]+s[1]*o[1]+s[2]*o[2];o=n(o.map((d,f)=>d-s[f]*l));let h=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],c=ti([0,0,0],r,a);return{k:a,f:(d,f,m)=>(d-=e[0],f-=e[1],m-=e[2],c.f(d*s[0]+f*s[1]+m*s[2],d*h[0]+f*h[1]+m*h[2],d*o[0]+f*o[1]+m*o[2]))}},Jo=e=>(t,i,r)=>{let a=e[0].f(t,i,r);for(let n=1;n<e.length;n++)a=dm(a,e[n].f(t,i,r),e[n].k);return a},Tr=e=>{let t=new $e(e);return[t.r,t.g,t.b]},qr=(e,t,i)=>(i=Math.min(1,Math.max(0,i)),e.map((r,a)=>r+(t[a]-r)*i)),cr=(e,t,i)=>(i=Math.min(1,Math.max(0,(i-e)/(t-e))),i*i*(3-2*i)),Ge=(e,t=.5,i={})=>new Wi({color:e,roughness:t,...i}),pe=(e,t,i=[0,0,0],r=[0,0,0],a=[1,1,1])=>{let n=new zt(e,t);return n.position.set(...i),n.rotation.set(...r),n.scale.set(...a),n}});function gi(e,t,i,{n:r=260,v:a=60,c1:n=Xt(Zo),c2:s=n,trail:o=10,life:l=2.4,g:h=9,drag:c=1.15,size:d=1.6,core:f=!0,gain:m=1.6,tw:u=.8,delay:x=0,flat:v=0,gap:g=.035}={}){let S=Ft(n,m),b=Ft(s,m),M=X(0,6);for(let E=0;E<r;E++){let R=1-2*(E+.5)/r,p=Math.sqrt(1-R*R),y=E*2.399963+M,P=f&&E%4===0,C=a*(P?.5:1)*X(.92,1.06),L=l*X(.75,1.15),B=P?b:S,z=Math.cos(y)*p*C,O=R*C*(1-v)+a*.06,q=Math.sin(y)*p*C;for(let J=0;J<o;J++)e.put(i.x,i.y,i.z,z,O,q,B,t+x,L,c,d*(J?.8:1.25),h,J*g,J?u:u*.5,2.6)}}function Ev(e,t,i='400 200px "Bowlby One", Impact, sans-serif'){let r=document.createElement("canvas"),a=r.getContext("2d",{willReadFrequently:!0});a.font=i;let n=Math.ceil(a.measureText(e).width)+10;r.width=n,r.height=230,a.font=i,a.textBaseline="middle",a.fillStyle="#fff",a.fillText(e,5,115);let s=a.getImageData(0,0,n,230).data,o=[];for(let l=0;l<230;l+=t)for(let h=0;h<n;h+=t)s[(l*n+h)*4+3]>128&&o.push([(h-n/2)/n,(115-l)/n,1-l/230]);return o}function Ko(e,t,i,r,a,{c:n,step:s=7,life:o=2.6,g:l=3,size:h=1.8,drag:c=2.3,gain:d=1.8,trail:f=4,cols:m,z:u=0,tw:x=.6}={}){let v=Ft(n||Xt(Zo),d),g=m&&m.map(S=>Ft(S,d));for(let[S,b,M]of Ev(r,s)){let E=g?g[Math.min(g.length-1,Math.max(0,Math.floor((1-M-.16)*g.length*1.4+X(-.3,.3))))]:v,R=o*X(.85,1.15);for(let p=0;p<f;p++)e.put(i.x,i.y,i.z,S*a*c,b*a*c,X(-u,u)*c,E,t+(u?X(0,.1):0),R,c,h*X(.8,1.2),l,p*.05,x,p?6:0)}}function wv(e=256){let t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),r=i.createImageData(e,e),a=(o,l)=>{let h=Math.sin(o*127.1+l*311.7)*43758.5453;return h-Math.floor(h)},n=(o,l)=>{let h=Math.floor(o),c=Math.floor(l),d=o-h,f=l-c,m=d*d*(3-2*d),u=f*f*(3-2*f);return(a(h,c)*(1-m)+a(h+1,c)*m)*(1-u)+(a(h,c+1)*(1-m)+a(h+1,c+1)*m)*u};for(let o=0;o<e;o++)for(let l=0;l<e;l++){let h=l/e*2-1,c=o/e*2-1,d=Math.hypot(h,c*1.12),f=0,m=.5,u=3.2;for(let g=0;g<6;g++)f+=m*n(h*u+9,c*u+5),m*=.52,u*=2.05;let x=Math.max(0,Math.min(1,(1-d)*1.5+(f-.52)*1.9))*Math.max(0,Math.min(1,(1-d)*3.2)),v=(o*e+l)*4;r.data[v]=r.data[v+1]=Math.min(255,f*300),r.data[v+2]=Math.max(0,Math.min(255,(1-(c*.5+.5))*200+(f-.4)*260)),r.data[v+3]=255*x}i.putImageData(r,0,0);let s=new hr(t);return s.colorSpace=ir,s.premultiplyAlpha=!1,s}var X,Xt,ri,ja,lc,Ft,Zo,hc,fm=ii(()=>{Ri(),X=(e,t)=>e+Math.random()*(t-e),Xt=e=>e[Math.random()*e.length|0],ri=Math.PI*2,ja=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}`,lc=class{constructor(e,t){this.n=e,this.i=0;let i=this.g=new Gt,r=(a,n)=>{let s=new xi(new Float32Array(e*n),n);return s.setUsage(cu),i.setAttribute(a,s),s};this.P=r("position",3),this.V=r("aV",3),this.C=r("aC",3),this.A=r("aA",4),this.B=r("aB",4);for(let a=0;a<e;a++)this.A.array[a*4]=-999;this.m=new Vt({transparent:!0,depthWrite:!1,blending:$i,uniforms:{t:{value:0},px:{value:t},mx:{value:60},gain:{value:1}},vertexShader:`attribute vec3 aV,aC;attribute vec4 aA,aB;uniform float t,px,mx;varying vec3 c;varying float a;
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float u=t-aA.x-aB.y,L=aA.y,k=aA.z;c=aC;a=0.;gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;if(u<0.||u>L)return;
      float e=1.-exp(-k*u);vec3 p=position+aV*e/k-vec3(0.,aB.x,0.)*(u/k-e/(k*k));vec4 mv=viewMatrix*vec4(p,1.);float q=u/L;
      a=(1.-q*q)*exp(-aB.y*aB.w);float tw=aB.z;if(tw>0.){float f=h(floor(t*22.)+aA.x*91.+position.x+aV.x*7.+aV.y*3.);a*=mix(1.,f*1.7,tw*smoothstep(.25,.6,q+step(50.,L)));}
      c*=1.+2.5*exp(-u*9.);a*=mix(1.,smoothstep(3.,75.,-mv.z),step(.3,aA.w));gl_Position=projectionMatrix*mv;float s=aA.w*px/-mv.z*(1.-.5*q)*(1.-.55*clamp(aB.y*2.,0.,1.));if(s<1.5){a*=max(s/1.5,.12);s=1.5;}gl_PointSize=min(s,mx);}`,fragmentShader:"uniform float gain;varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||a<=0.)discard;float k=exp(-d*d*5.);gl_FragColor=vec4((c*k+vec3(1.)*pow(k,7.)*.7*dot(c,vec3(.4)))*a*gain,1.);}"}),this.o=new Ao(i,this.m),this.o.frustumCulled=!1,this.lo=1/0,this.hi=-1}put(e,t,i,r,a,n,s,o,l,h,c,d=0,f=0,m=0,u=2.6){let x=this.i;this.i=(x+1)%this.n;let v=x*3,g=x*4;this.P.array[v]=e,this.P.array[v+1]=t,this.P.array[v+2]=i,this.V.array[v]=r,this.V.array[v+1]=a,this.V.array[v+2]=n,this.C.array[v]=s.r,this.C.array[v+1]=s.g,this.C.array[v+2]=s.b,this.A.array[g]=o,this.A.array[g+1]=l,this.A.array[g+2]=h,this.A.array[g+3]=c,this.B.array[g]=d,this.B.array[g+1]=f,this.B.array[g+2]=m,this.B.array[g+3]=u,this.lo=Math.min(this.lo,x),this.hi=Math.max(this.hi,x)}tick(e){this.m.uniforms.t.value=e;for(let[t,i]of[[this.P,3],[this.V,3],[this.C,3],[this.A,4],[this.B,4]])t.clearUpdateRanges(),this.hi>=0&&(t.addUpdateRange(this.lo*i,(this.hi-this.lo+1)*i),t.needsUpdate=!0);this.lo=1/0,this.hi=-1}wipe(){for(let e=0;e<this.n;e++)this.A.array[e*4]=-1e9;this.lo=0,this.hi=this.n-1}},Ft=(e,t=1)=>new $e(e).multiplyScalar(t),Zo=["#ffb429","#ff3b3b","#46ff7a","#ffe9c0","#ff5ec4","#ff7a1a","#4fc3ff","#b98cff"],hc=class{constructor(e,t,i){this.n=e,this.i=0;let r=new hi(1,1),a=this.g=new Oo;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("uv",r.attributes.uv);let n=(s,o)=>{let l=new Fr(new Float32Array(e*o),o);return a.setAttribute(s,l),l};this.P=n("aP",4),this.V=n("aV",4),this.L=n("aL",4),a.instanceCount=e;for(let s=0;s<e;s++)this.L.array[s*4]=-999;this.m=new Vt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},map:{value:t},lp:{value:new V(0,-9999,0)},lc:{value:new $e(0,0,0)},lr:{value:60},base:{value:new $e("#0d0c1c")},top:{value:new $e("#39446e")},hz:{value:new $e(.03,.02,.045)},op:{value:1},near:{value:i?1.2:70}},vertexShader:"attribute vec4 aP,aV,aL;uniform float t,near;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){u=uv;float q=t-aL.x;a=0.;gl_Position=vec4(2.);if(q<0.||q>aL.y)return;float f=q/aL.y,s=aP.w*(1.+aL.z*sqrt(f));vec3 c=aP.xyz+aV.xyz*(1.-exp(-q*.9))/.9;vec4 mv=viewMatrix*vec4(c,1.);float r=aV.w+q*.05*sign(aV.w-3.);vec2 p=position.xy*s;p=vec2(p.x*cos(r)-p.y*sin(r),p.x*sin(r)+p.y*cos(r));mv.xy+=p;w=c;vD=-mv.z;a=aL.w*min(1.,q*5.+step(500.,aL.y))*pow(1.-f,1.4)*smoothstep(near*.25,near*1.6,-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform sampler2D map;uniform vec3 lp,lc,base,top;uniform vec3 hz;uniform float lr,op;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){vec4 m=texture2D(map,u);float al=m.a*a*op;if(al<.004)discard;float d=distance(w,lp)/lr;vec3 c=mix(base,top,smoothstep(.15,1.,m.b))*(.72+m.r*.4);c=mix(c,hz,1.-exp(-vD*.0011));c+=lc*(.45+m.r*.6)/(1.+d*d*4.);gl_FragColor=vec4(c,al);}"}),this.o=new zt(a,this.m),this.o.frustumCulled=!1}put(e,t,i,r,a,n=[0,0,0],s=this.m.uniforms.t.value){let o=this.i*4;this.i=(this.i+1)%this.n,this.P.array.set([e.x,e.y,e.z,t],o),this.V.array.set([...n,X(0,ri)],o),this.L.array.set([s,i,r,a],o),this.dirty=!0}tick(e){this.m.uniforms.t.value=e,this.dirty&&(this.P.needsUpdate=this.V.needsUpdate=this.L.needsUpdate=!0,this.dirty=!1)}wipe(){for(let e=0;e<this.n;e++)this.L.array[e*4]=-999;this.dirty=!0}}});function Av(e,t,i){let r=new Zl,a={S:r,u:{t:{value:0}}};r.fog=new Eu("#0d0a1c",9e-4);let n=new Go(e);a.env=n.fromScene(Sv(),.04).texture,r.environment=a.env,r.environmentIntensity=.16,a.sky=new Vt({side:ui,depthWrite:!1,fog:!1,uniforms:{t:a.u.t,lit:{value:new $e(0,0,0)},glow:{value:1},md:{value:new V(.42,.36,-.83).normalize()}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform float t,glow;uniform vec3 lit,md;varying vec3 d;${ja}
    float star(vec3 q,float s){vec3 p=q*s;vec3 a=abs(q);vec2 v=a.x>a.y&&a.x>a.z?p.yz/a.x:a.y>a.z?p.xz/a.y:p.xy/a.z;vec2 i=floor(v),f=fract(v)-.5;float h=h2(i+s);vec2 o=vec2(h2(i+3.1),h2(i+7.7))-.5;return step(.86,h)*smoothstep(.12,.0,length(f-o*.7))*max(0.,.55+.45*sin(t*(1.+h*3.)+h*60.))*(h-.8)*6.;}
    void main(){vec3 q=normalize(d);float y=q.y;vec3 c=mix(vec3(.035,.022,.06),vec3(.004,.006,.022),smoothstep(0.,.5,y));c+=vec3(.34,.12,.05)*exp(-max(y,0.)*9.)*glow*.75+vec3(.055,.032,.11)*exp(-max(y,0.)*3.2)*(.35+.65*glow);c=mix(c,vec3(.006,.006,.015),smoothstep(0.,-.12,y));
    float st=star(q,70.)+star(q,130.)*.6+star(q,34.)*1.5;float band=exp(-pow(dot(q,normalize(vec3(.5,.55,.6))),2.)*14.);vec2 sp=q.xz/(abs(y)+.35);c+=band*vec3(.05,.05,.11)*fbm(sp*4.+3.)*smoothstep(.0,.3,y);c+=st*smoothstep(-.02,.25,y)*vec3(.8,.88,1.)*(1.25-.75*glow);
    float m=dot(q,md);float disc=smoothstep(.99945,.9996,m);vec2 mu=(q-md*m).xy*90.;c+=disc*vec3(1.5,1.42,1.2)*(.62+.6*fbm(mu*1.6+4.))+vec3(.16,.17,.26)*pow(max(m,0.),900.)+vec3(.035,.04,.075)*pow(max(m,0.),40.);
    float cl=smoothstep(.5,.95,fbm(sp*vec2(1.3,2.2)+t*.006));c+=cl*(vec3(.02,.016,.035)+vec3(.12,.05,.03)*exp(-y*6.)*glow+lit*.09)*smoothstep(.02,.2,y);c+=lit*.02*exp(-max(y,0.)*2.);gl_FragColor=vec4(c*vec3(.34,.36,.44)+lit*.02,1.);}`});let s=new zt(new $t(10,48,32),a.sky);s.frustumCulled=!1,s.renderOrder=-10,r.add(s);let o=t?900:1500,l=new Oo().copy(new Jt(1,1,1)),h=new Float32Array(o*4),c=new Float32Array(o*4);a.pow={value:new V(1,1,1)};let d=0,f=(K,le,Pe,re,xe,fe)=>{d>=o||(h.set([K,Ci+re/2,le,fe],d*4),c.set([Pe,re,xe,Math.random()],d*4),d++)};for(let K=0;K<270;K++){let le=K%2,Pe=le?230:-230,re=Pe+(Math.random()+Math.random()+Math.random()-1.5)*430,xe=-X(470,860),fe=Math.exp(-Math.pow((re-Pe)/130,2));f(re,xe,X(16,34),26+Math.pow(Math.random(),1.5)*90+fe*X(40,190),X(16,34),re>0?0:1)}for(let K=0;K<150;K++){let le=X(-900,900);f(le,-X(440,475),X(14,40),X(8,34),20,le>0?0:1)}for(;d<o;){let K=X(0,ri),le=34+Math.pow(Math.random(),.75)*620,Pe=Math.cos(K)*le,re=Math.sin(K)*le;if(re<-14-Math.abs(Pe)*.06)continue;let xe=15;f(Math.round(Pe/xe)*xe+X(-2,2),Math.round(re/xe)*xe+X(-2,2),X(8,12),le<80?X(6,20):X(6,26)+(Math.random()<.05?X(20,60):0),X(8,12),2)}l.setAttribute("o",new Fr(h,4)),l.setAttribute("z",new Fr(c,4)),l.instanceCount=o,a.city=new Vt({uniforms:{t:a.u.t,pow:a.pow,lit:a.sky.uniforms.lit},vertexShader:"attribute vec4 o,z;uniform vec3 pow;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;void main(){n=normal;wp=o.xyz+position*z.xyz;r=z.w;u=abs(normal.x)>.5?vec2(wp.z,wp.y):vec2(wp.x,wp.y);float s=o.w<.5?pow.x:o.w<1.5?pow.y:pow.z;p=clamp((s*1.3-r)*6.,0.,1.);ht=position.y+.5;vec4 mv=viewMatrix*vec4(wp,1.);dist=-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform float t;uniform vec3 lit;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;${ja}
    void main(){vec3 c=vec3(.007,.008,.016)*(1.+ht);c+=max(n.y,0.)*vec3(.012,.013,.024);c+=lit*(max(n.y,0.)*.03+max(-n.z,0.)*.0+.006);
    if(abs(n.y)<.5){float fy=3.4,fx=mix(2.2,4.2,fract(r*7.3));vec2 g=vec2(u.x/fx,(wp.y+${(-Ci).toFixed(1)})/fy),i=floor(g),f=fract(g);float h=h2(i+floor(r*999.));float on=step(mix(.62,.93,fract(r*13.7)),h);float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.28,f.y)*smoothstep(.85,.76,f.y);float aa=clamp(dist*.0011,0.,1.);w=mix(w,.3,aa);vec3 wc=mix(vec3(1.,.62,.26),mix(vec3(.72,.86,1.),vec3(1.,.82,.6),fract(r*5.1)),step(.55,fract(h*17.)));float fl=step(.985,h)*step(.5,fract(t*.7+h*9.));c+=wc*on*w*(.1+.55*fract(h*43.)*fract(h*43.))*p*(1.-fl);if(fract(r*31.)>.9&&ht>.975)c+=mix(vec3(1.,.15,.3),vec3(.2,.6,1.),step(.5,fract(r*57.)))*.4*p;}
    float hz=1.-exp(-dist*.00085);c=mix(c,vec3(.011,.0065,.015)*(.4+.6*p)+lit*.012,hz*.75);gl_FragColor=vec4(c,1.);}`});let m=new zt(l,a.city);m.frustumCulled=!1,r.add(m);let u=t?2600:6e3,x=new Float32Array(u*3),v=new Float32Array(u*4);for(let K=0;K<u;K++){let le=30+Math.pow(Math.random(),.8)*800,Pe=X(0,ri),re=Math.cos(Pe)*le,xe=Math.sin(Pe)*le,fe=2;if(Math.random()<.5?re=(Math.round(re/15)+.5)*15:xe=(Math.round(xe/15)+.5)*15,xe<-14){if(Math.random()<.75){K--;continue}xe=-X(436,442),re=X(-900,900),fe=re>0?0:1}x.set([re,Ci+X(3,5),xe],K*3);let me=Math.random();v.set(me<.7?[1,.55,.2,fe]:me<.9?[1,.85,.6,fe]:[.4,.7,1,fe],K*4)}let g=new Gt;g.setAttribute("position",new xi(x,3)),g.setAttribute("c",new xi(v,4)),a.lamp=new Vt({transparent:!0,depthWrite:!1,blending:$i,uniforms:{pow:a.pow,px:{value:700}},vertexShader:"attribute vec4 c;uniform vec3 pow;uniform float px;varying vec3 k;void main(){float s=c.w<.5?pow.x:c.w<1.5?pow.y:pow.z;float r=fract(sin(position.x*12.9+position.z*78.2)*43758.5);k=c.rgb*clamp((s*1.3-r)*6.,0.,1.)*2.6;vec4 mv=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(3.6*px/-mv.z,1.7,16.);}",fragmentShader:"varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k*exp(-d*d*4.)*step(d,1.),1.);}"});let S=new Ao(g,a.lamp);S.frustumCulled=!1,r.add(S);let b=t?512:1024;a.sea=new nc(new hi(4200,2600),{textureWidth:b,textureHeight:b,clipBias:.02,multisample:0,shader:{name:"dagat",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lit:{value:new $e}},vertexShader:"uniform mat4 textureMatrix;varying vec4 q;varying vec3 w;void main(){q=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t;uniform vec3 lit;varying vec4 q;varying vec3 w;${ja}
    void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;float fr=.03+.97*pow(1.-max(V.y,0.),4.);vec2 p=w.xz;float a=n2(p*.16+vec2(t*.35,t*.22))+.5*n2(p*.43-vec2(t*.5,-t*.3))+.25*n2(p*1.3+t*.8)-.87,b=n2(p*.16+vec2(-t*.3,t*.27)+40.)+.5*n2(p*.43+vec2(t*.4,t*.35)+9.)+.25*n2(p*1.3-t*.7)-.87;vec2 uv=q.xy/q.w,k=vec2(a*.012,b*.055)*(.45+.55*clamp(60./D,0.,1.));vec3 c=vec3(0.);for(int i=0;i<6;i++){float f=float(i)/5.-.5;c+=texture2D(tDiffuse,uv+k+vec2(a*.004*f,f*.05)).rgb;}c/=6.;c=min(c,vec3(5.));float sp=smoothstep(.5,.8,a+b);c=c*fr*1.9+vec3(.003,.005,.012)+sp*vec3(.02,.025,.04)*fr+lit*.012*fr;c=mix(c,vec3(.03,.016,.032),(1.-exp(-D*.0006))*.35);gl_FragColor=vec4(c,1.);}`}}),a.sea.rotation.x=-Math.PI/2,a.sea.position.set(0,Ci,-1322),r.add(a.sea);let M=pe(new hi(4200,2400),new yi({color:"#050509"}),[0,Ci-.1,1188],[-Math.PI/2,0,0]);r.add(M);let E=new Ct;a.roof=E;let R=Ge("#5a5250",.82,{envMapIntensity:.6});R.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;${ja}`).replace("#include <color_fragment>",`#include <color_fragment>
float q=fbm(vW.xz*1.3+vW.y),w=fbm(vW.xz*7.+vW.y*5.);diffuseColor.rgb*=.45+.75*q+.35*(w-.5);vec2 tl=abs(fract(vW.xz/1.4)-.5);diffuseColor.rgb*=mix(1.,.45,smoothstep(.485,.496,max(tl.x,tl.y)));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.22,.9,smoothstep(.38,.6,q));`)},E.add(pe(new Jt(17,26,15),R,[0,-13,.5]));let p=Ge("#6d4a3c",.85);for(let[K,le,Pe,re]of[[0,-6.8,17,.3],[-8.4,.5,.3,15],[8.4,.5,.3,15]])E.add(pe(new Jt(Pe,.85,re),p,[K,.42,le]),pe(new Jt(Pe+.12,.08,re+.12),R,[K,.88,le]));let y=document.createElement("canvas");y.width=1024,y.height=512;{let K=y.getContext("2d");for(let le=0;le<5;le++){let Pe=30+le*3%11;K.fillStyle=`hsl(${20+le*2},48%,${Pe*.62}%)`,K.fillRect(0,le*103,1024,101);for(let re=0;re<90;re++){K.strokeStyle=`rgba(${Math.random()<.5?"20,8,2":"190,120,60"},${X(.04,.16)})`,K.lineWidth=X(.5,2.5);let xe=le*103+X(2,99);K.beginPath(),K.moveTo(0,xe),K.bezierCurveTo(340,xe+X(-9,9),680,xe+X(-9,9),1024,xe+X(-6,6)),K.stroke()}}}let P=new hr(y);P.colorSpace=jt,P.anisotropy=8;let C=new Wi({map:P,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});E.add(pe(new Qn(3.1,.07,1.15,4,.02),C,[.15,.74,0]));let L=Ge("#3a2010",.6);for(let K of[-1.25,1.55])for(let le of[-.45,.45])E.add(pe(new Jt(.08,.72,.08),L,[K,.36,le]));let B=new hi(2,.62,90,16),z=B.attributes.position;for(let K=0;K<z.count;K++){let le=z.getX(K),Pe=z.getY(K);z.setZ(K,.012*Math.cos(Pe*9)+.003*Math.sin(le*95)),z.setY(K,Pe*Math.pow(Math.max(.02,1-Math.pow(Math.abs(le)/1.02,3)),.5))}B.computeVertexNormals(),E.add(pe(B,Ge("#1c7a35",.32,{clearcoat:.8,side:Kt}),[.72,.785,.06],[-Math.PI/2,0,0]));{let K=110,le=new Float32Array(K*4),Pe=new Float32Array(K*4),re=new Oo().copy(new Jt(1,1,1));for(let fe=0;fe<K;fe++){let me=X(-85,85),ct=-X(24,150),I=X(-15,-3)-(Math.abs(me)<14?5:0),T=I-Ci;le.set([me,Ci+T/2,ct,me>0?0:1],fe*4),Pe.set([X(4,10),T,X(4,9),Math.random()],fe*4)}re.setAttribute("o",new Fr(le,4)),re.setAttribute("z",new Fr(Pe,4)),re.instanceCount=K;let xe=new zt(re,a.city);xe.frustumCulled=!1,E.add(xe)}{let K=(re,xe,fe)=>{let me=document.createElement("canvas");me.width=re,me.height=xe;let ct=me.getContext("2d"),I=ct.createRadialGradient(re/2,xe/2,0,re/2,xe/2,re/2);fe.forEach(([Z,Me])=>I.addColorStop(Z,Me)),ct.fillStyle=I,ct.fillRect(0,0,re,xe);let T=new hr(me);return T.colorSpace=jt,T},le=K(256,256,[[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]);for(let[re,xe,fe,me,ct,I,T]of[[0,-9,-38,150,20,"#5a3a9a",.09],[-20,-10,-85,230,34,"#27509a",.11],[30,-6,-190,520,80,"#b0472e",.09],[0,6,-380,1100,150,"#3a2c78",.12]])E.add(pe(new hi(me,ct),new yi({map:le,color:I,transparent:!0,opacity:T,depthWrite:!1,blending:$i,fog:!1}),[re,xe,fe]));let Pe=K(128,128,[[0,"rgba(255,255,255,.95)"],[.55,"rgba(255,255,255,.6)"],[.72,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]);for(let[re,xe,fe,me,ct,I]of[[-2.05,2.86,2.2,.2,"#ffb04a",.5],[-1.74,2.62,2,.11,"#ff7a3a",.55],[-2.3,2.45,1.8,.15,"#ffd98a",.35],[2,2.9,2.1,.22,"#ffc04a",.45],[1.72,2.66,2.3,.1,"#ff5a3a",.55],[2.32,2.38,1.7,.14,"#ffe0a0",.35],[-.78,3.6,2.2,.14,"#ffb04a",.45],[.82,3.66,2,.17,"#ffd98a",.4]])E.add(pe(new hi(me,me),new yi({map:Pe,color:ct,transparent:!0,opacity:I,depthWrite:!1,blending:$i,fog:!1}),[re,xe,fe]))}let O=bv(),q=(K,le,Pe,re,xe=0)=>{let fe=O[K][0];fe.scale.setScalar(re),fe.position.set(le,.8,Pe),fe.rotation.y=xe,E.add(fe)};q("sisig",.38,.16,.125,.2),q("pata",.98,.08,.13,.5),O.belly[0].children[0].visible=!1,q("belly",1.44,.12,.115,-.25);{let K=new $t(1,28,20),le=[["#ff7a10",.055,9],["#4a1030",.024,26],["#9ac43a",.05,5],["#e8b820",.06,4]];for(let[Pe,re,xe]of le){let fe=new ha(K,Ge(Pe,.35,{clearcoat:.8}),xe),me=new Zt;for(let ct=0;ct<xe;ct++){let I=X(0,ri),T=Math.sqrt(Math.random())*.15;me.position.set(-.98+Math.cos(I)*T,.84+re+X(0,.09)*(1-T*5),.12+Math.sin(I)*T),me.scale.setScalar(re),me.updateMatrix(),fe.setMatrixAt(ct,me.matrix)}E.add(fe)}E.add(pe(new wh([[0,0],[.1,0],[.19,.06],[.215,.1],[.205,.1],[.18,.065],[.09,.015],[0,.015]].map(Pe=>new Ee(...Pe)),48),Ge("#d8c8a8",.3,{clearcoat:1,side:Kt}),[-.98,.78,.12]))}let J=new Ct;a.lap=J;let k=Ge("#8d9099",.28,{metalness:.9,envMapIntensity:2.2}),he=Ge("#08080a",.3,{clearcoat:.6});J.add(pe(new Qn(.92,.026,.6,4,.012),k,[0,.013,0]));{let K=document.createElement("canvas");K.width=900,K.height=380;let le=K.getContext("2d");le.fillStyle="#101014",le.fillRect(0,0,900,380);for(let re=0;re<5;re++)for(let xe=0;xe<14;xe++)le.fillStyle="#24242b",le.beginPath(),le.roundRect(12+xe*62.8,12+re*73,56,64,9),le.fill(),le.fillStyle="rgba(255,190,120,.8)",le.fillRect(35+xe*62.8,38+re*73,10,10);let Pe=new hr(K);Pe.colorSpace=jt,J.add(pe(new hi(.82,.31),new Wi({map:Pe,roughness:.5,emissiveMap:Pe,emissive:"#fff",emissiveIntensity:.3}),[0,.0275,-.09],[-Math.PI/2,0,0])),J.add(pe(new hi(.3,.17),Ge("#7b7e87",.25,{metalness:.8}),[0,.0272,.18],[-Math.PI/2,0,0]))}let ee=new Ct;ee.position.set(0,.024,-.29),ee.rotation.x=-.2,ee.add(pe(new Qn(.92,.62,.018,4,.009),k,[0,.31,-.01]),pe(new Qn(.905,.605,.004,2,.002),he,[0,.31,0])),a.cv=document.createElement("canvas"),a.cv.width=1024,a.cv.height=660,a.ct=new hr(a.cv),a.ct.colorSpace=jt,a.ct.anisotropy=8,a.screen=pe(new hi(.875,.564),new yi({map:a.ct,color:new $e(1.15,1.15,1.15)}),[0,.312,.004]),ee.add(a.screen),(()=>{{let K=new Ct,le=Ge("#ffd21f",.4,{clearcoat:.5}),Pe=Ge("#ff7a1a",.45),re=Ge("#101010",.2),xe=pe(new $t(.085,24,18),le,[0,.07,0]);xe.scale.set(1.15,.85,1);let fe=pe(new $t(.024,16,12),Pe,[.105,.155,0]);fe.scale.set(1.3,.5,1),K.add(xe,fe,pe(new $t(.035,16,12),le,[-.095,.1,0]),pe(new $t(.056,24,18),le,[.045,.165,0]),pe(new $t(.011,8,8),re,[.085,.185,.033]),pe(new $t(.011,8,8),re,[.085,.185,-.033]),pe(new ut(0,.033,.085,20),Ge("#d3122c",.45),[.035,.25,0],[0,0,.18]),pe(new $t(.012,10,8),Ge("#ffc81e",.3),[.027,.294,0])),K.position.set(-.74,.776,.43),K.rotation.y=-.9,E.add(K)}{let K=document.createElement("canvas");K.width=300,K.height=240;let le=K.getContext("2d");le.fillStyle="#ffd84a",le.fillRect(0,0,300,240),le.fillStyle="#3a0710",le.textAlign="center",le.font='800 62px "Baloo 2", sans-serif',le.fillText("HUWAG",150,100),le.fillText("I-DEPLOY",150,175);let Pe=new hr(K);Pe.colorSpace=jt,ee.add(pe(new hi(.17,.136),new Wi({map:Pe,roughness:.7,emissiveMap:Pe,emissive:"#fff",emissiveIntensity:.22}),[.39,.57,.016],[0,0,-.13]))}{let K=new Ct,le=new Hn(1,2),Pe=le.attributes.position;for(let xe=0;xe<Pe.count;xe++){let fe=Pe.getX(xe),me=Pe.getY(xe),ct=Pe.getZ(xe),I=1+.3*Math.sin(fe*8+me*5)*Math.sin(ct*7+fe*3);Pe.setXYZ(xe,fe*I,me*I,ct*I)}le.computeVertexNormals();let re=Ge("#e59b3a",.55,{clearcoat:.4,emissive:"#5a2405",emissiveIntensity:.5});for(let xe=0;xe<22;xe++){let fe=pe(le,re,[-.62+xe*.062+X(-.015,.015),1.57+X(-.05,.05),-1.75+X(-.05,.05)],[X(0,6),X(0,6),X(0,6)],[X(.07,.11),X(.035,.06),X(.055,.085)]);K.add(fe)}K.visible=!1,a.chich=K,E.add(K)}})(),J.add(ee),J.position.set(-.33,.776,.14),J.rotation.y=.06,E.add(J);let Y=Ge("#26201e",.55,{metalness:.7,side:Kt});E.add(pe(new ut(.42,.42,2.3,40,1,!0,Math.PI*.5,Math.PI),Y,[.15,.72,-1.75],[0,0,Math.PI/2]));for(let K of[-.9,1.2])E.add(pe(new ut(.025,.025,.5,8),Y,[K,.2,-1.55]),pe(new ut(.025,.025,.5,8),Y,[K,.2,-1.95]));a.coal=new Vt({uniforms:{t:a.u.t,k:{value:1}},vertexShader:"varying vec3 w,n;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t,k;varying vec3 w,n;${ja} void main(){float h=fbm(w.xz*17.+vec2(t*.1,w.y*14.-t*.22));float e=smoothstep(.44,.74,h)*(1.1-.75*max(n.y,0.));gl_FragColor=vec4(vec3(.018,.014,.013)*(1.+n.y)+vec3(1.5,.24,.025)*e*e*k+vec3(.7,.4,.1)*pow(e,6.)*k,1.);}`});{let K=new ha(new Hn(1,1),a.coal,260),le=new Zt;for(let Pe=0;Pe<260;Pe++){let re=X(-.33,.33);le.position.set(X(-.95,1.25),.47+Math.abs(re)*.5+X(0,.1),-1.75+re),le.scale.set(X(.04,.085),X(.035,.06),X(.04,.08)),le.rotation.set(X(0,6),X(0,6),0),le.updateMatrix(),K.setMatrixAt(Pe,le.matrix)}E.add(K)}let ye=Ge("#b99a4a",.5);for(let K of[-1.02,1.32]){E.add(pe(new ut(.04,.05,1.5,12),ye,[K,.74,-1.75]));for(let le of[1,-1])E.add(pe(new ut(.026,.03,.34,10),ye,[K,1.56,-1.75+.09*le],[.55*le,0,0]))}a.pig=yv(.28),a.rig=new Ct,a.rig.rotation.order="YZX",a.rig.add(a.pig.G),a.rig.scale.setScalar(.6),a.home=new V(.12,1.57,-1.75),a.rig.position.copy(a.home),a.rig.traverse(K=>{K.castShadow=!0}),r.add(a.rig),a.pig.G.traverse(K=>{K.isMesh&&K.layers.set(1)});let ve=Ge("#3b3f46",.4,{metalness:.7}),ae=i?2.5:5.6;for(let K of[-ae,ae])E.add(pe(new ut(.05,.06,3.6,12),ve,[K,1.8,-4.4]),pe(new ut(.05,.06,3.6,12),ve,[K*1.02,1.8,2.2]));let ue=[[[-ae,3.5,-4.4],[ae,3.5,-4.4],1.15],[[-ae,3.5,-4.4],[-ae*1.02,3.5,2.2],.7],[[ae,3.5,-4.4],[ae*1.02,3.5,2.2],.7]],Be=[],Ke=Ge("#0a0a0a",.7);for(let[K,le,Pe]of ue){let re=me=>new V(K[0]+(le[0]-K[0])*me,K[1]-Pe*4*me*(1-me),K[2]+(le[2]-K[2])*me),xe=Array.from({length:30},(me,ct)=>re(ct/29));E.add(pe(new zr(new Sr(xe),60,.009,5),Ke));let fe=i?11:19;for(let me=1;me<fe;me++){let ct=re(me/fe);ct.y-=.09,Be.push(ct)}}Be.sort((K,le)=>K.x-le.x),a.bulbs=new ha(new $t(.052,14,12),new yi({color:"#fff"}),Be.length),a.bulbs.pos=Be;{let K=new Zt;Be.forEach((le,Pe)=>{K.position.copy(le),K.updateMatrix(),a.bulbs.setMatrixAt(Pe,K.matrix),a.bulbs.setColorAt(Pe,new $e(3.6,1.75,.6))})}E.add(a.bulbs);{let K=a.sea.onBeforeRender;a.sea.onBeforeRender=(...le)=>{a.seaOn!==!1&&K.apply(a.sea,le)}}a.parols=[];let Qe=(()=>{let K=[],le=[];for(let re=0;re<5;re++){let xe=Math.PI/2+re/5*ri,fe=ri/5/2,me=[Math.cos(xe)*1,Math.sin(xe)*1,0];for(let ct of[1,-1]){let I=[Math.cos(xe+fe*ct)*.42,Math.sin(xe+fe*ct)*.42,0];for(let T of[.3,-.3])K.push(...ct*T>0?[0,0,T,...me,...I]:[0,0,T,...I,...me]),le.push(...ct*T>0?[0,.5,1,.5,.42,ct>0?1:0]:[0,.5,.42,ct>0?1:0,1,.5])}}let Pe=new Gt;return Pe.setAttribute("position",new Mt(K,3)),Pe.setAttribute("uv",new Mt(le,2)),Pe.computeVertexNormals(),Pe})(),Le=i?[[-1.35,2.28,-4.3,.36],[1.35,2.28,-4.3,.36],[-2.4,2,-1.6,.3],[2.4,2,-1.6,.3]]:[[-3.1,2.18,-4.3,.42],[3.1,2.18,-4.3,.42],[-4.6,2.35,-2.2,.4],[4.6,2.35,-2.2,.4],[-1.25,1.98,-4.35,.28],[1.45,1.98,-4.35,.28]],pt=[["#ff2a3a","#ffd23a"],["#18b85a","#ffe9a0"],["#ff4fa8","#ffd23a"],["#2a7bff","#fff0b0"],["#ffb020","#ff3030"],["#a044ff","#ffd0f0"]];Le.forEach(([K,le,Pe,re],xe)=>{let fe=new Ct,me=new Vt({side:Kt,uniforms:{t:a.u.t,on:{value:1},a:{value:new $e(pt[xe][0])},b:{value:new $e(pt[xe][1])}},vertexShader:"varying vec2 u;varying vec3 n;void main(){u=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,on;uniform vec3 a,b;varying vec2 u;varying vec3 n;void main(){float r=u.x,w=.5+.5*sin(r*13.-t*3.2);vec3 c=mix(a,b,smoothstep(.35,.65,w));float rib=smoothstep(.02,.05,abs(fract(r*5.)-.5)*.2+.02)*smoothstep(0.,.05,abs(u.y-.5)+.01);c*=mix(1.0,.42,r)*(.72+.35*normalize(n).z)*mix(.4,1.,rib);gl_FragColor=vec4(c*on+a*.02,1.);}"});fe.add(new zt(Qe,me));let ct=new yi({color:new $e(pt[xe][1]).multiplyScalar(.8)});fe.add(new zt(new Gn(1.06,.025,8,60),ct));for(let I of[-1,1])for(let T=0;T<7;T++)fe.add(pe(new hi(.035,.75),me,[I*.62+(T-3)*.035,-1.18,0],[0,0,I*.06+(T-3)*.03]));fe.position.set(K,le,Pe),fe.scale.setScalar(re),E.add(fe),a.parols.push({g:fe,m:me,ring:ct,rc:ct.color.clone()}),E.add(pe(new ut(.005,.005,.9,4),Ke,[K,le+re*1.05+.4,Pe]))});let lt=new um(sc),Ie=new Ct,qe=i?.56:1,_e=1.4*qe;a.letters=[];let Ae=new $t(.034*Math.sqrt(qe),10,8),Te=(K,le)=>{let Pe=[...K].map(fe=>{let me=lt.generateShapes(fe,_e);return{c:fe,sh:me,w:sc.glyphs[fe].ha/1e3*_e}}),re=Pe.reduce((fe,me)=>fe+me.w*1.02,0),xe=-re/2;return Pe.forEach(fe=>{let me=new Ct,ct=new Gu(fe.sh,{depth:.2*qe,bevelEnabled:!0,bevelSize:.018*qe,bevelThickness:.03*qe,bevelSegments:3,curveSegments:10}),I=new Wi({color:"#8a0614",roughness:.75,emissive:"#ff1c1c",emissiveIntensity:.85,envMapIntensity:2}),T=Ge("#d79a3a",.24,{metalness:1,envMapIntensity:5});me.add(new zt(ct,[I,T]));let Z=[];fe.sh.forEach(j=>[j,...j.holes].forEach(ne=>{let ke=ne.getLength(),st=Math.max(6,Math.round(ke/(.125*qe)));ne.getSpacedPoints(st).slice(0,-1).forEach(U=>Z.push(U))}));let Me=fe.w/2,de=_e*.36,Fe=new ha(Ae,new yi,Z.length),Oe=new Zt;Z.forEach((j,ne)=>{Oe.position.set(j.x+(Me-j.x)*.055,j.y+(de-j.y)*.055,.25*qe),Oe.updateMatrix(),Fe.setMatrixAt(ne,Oe.matrix),Fe.setColorAt(ne,new $e(3,1.65,.6))}),me.add(Fe),me.position.set(xe,le,0),xe+=fe.w*1.02,Ie.add(me),a.letters.push({g:me,fm:I,I:Fe,n:Z.length,on:1,row:K,w:fe.w,h:_e*.72})}),re};Te("GOODBYE",1.17*qe);let Ue=Te("PRODUCTION",0);for(let K=0;K<=8;K++)Ie.add(pe(new Jt(.05*qe,2.5*qe+2.2,.05*qe),ve,[-Ue/2+Ue*K/8,qe*1.1-1.1,-.12]));for(let K of[-.12,1.06,2.25])Ie.add(pe(new Jt(Ue+.2,.05*qe,.05*qe),ve,[0,K*qe,-.1]));Ie.position.set(0,i?2.95:2.62,-5.9),a.sign=Ie,E.add(Ie),E.traverse(K=>{K.isMesh&&(K.receiveShadow=!0,!K.material.isShaderMaterial&&!K.material.isMeshBasicMaterial&&(K.castShadow=!0))}),r.add(E),Ie.traverse(K=>{K.castShadow=!1}),mm(E),a.parols.forEach(K=>K.g.traverse(le=>le.layers.enable(0)));let Ze=new V;a.lap.updateWorldMatrix(!0,!0);let it=[[.13,.792,.02],[.3,.784,-.12],[.2,.784,-.34],[-.2,.784,-.4],[-.62,.784,-.44],[-.9,.79,-.52],[-1.05,.72,-.68],[-1.18,.75,-1.05],[-1.2,1.2,-1.5],[-1.12,1.53,-1.72],[-.98,1.58,-1.75]].map(K=>new V(...K));a.cord=new Sr(it,!1,"centripetal"),a.cordM=Ge("#c9a878",.85),a.cordM.onBeforeCompile=K=>{K.uniforms.cut=a.cut,K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying float vC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=uv.x;vR=uv.y;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
uniform float cut;varying float vC;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vC<cut)discard;diffuseColor.rgb*=.55+.6*step(.5,fract(vC*150.+vR*2.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(9.,2.4,.3)*exp(-(vC-cut)*90.)*step(.0001,cut);`)},a.cut={value:0};let rt=new zt(new zr(a.cord,260,.011,8),a.cordM);rt.castShadow=!0,rt.layers.set(1),r.add(rt);let we=a.L={};we.moon=new Nh("#8ea6ff",.55),we.moon.position.set(12,16,-14),we.key=new cd("#ffc078",90,22,.75,.7,2),we.key.position.set(-2.6,5.2,3.4),we.key.target.position.set(.2,.9,-1),we.key.castShadow=!0,we.key.shadow.mapSize.set(t?1024:2048,t?1024:2048),we.key.shadow.bias=-6e-4,we.key.shadow.normalBias=.02,we.key.shadow.radius=6,we.key.shadow.camera.near=1,we.key.shadow.camera.far=16,we.coal=new Vr("#ff5a18",5,7,2),we.coal.position.set(.15,.85,-1.55),we.sign=new Vr("#ff8a3a",26,16,1.7),we.sign.position.set(0,3.2,-4.3),we.fire=new Vr("#ff8a30",0,60,1.8),we.boom=new Nh("#ffd9a0",0),we.boom.position.set(0,80,-30),we.spark=new Vr("#ffb050",0,3,2),we.rim=new Vr("#4f7dff",7,8,2),we.rim.position.set(-2.5,2.3,-2.9),we.rim2=new Vr("#7a5cff",5,7,2),we.rim2.position.set(2.8,1.9,-2.4),we.fill=new Vr("#ffb87a",3.2,6,2),we.fill.position.set(1.7,1.9,1.7),r.add(we.rim,we.rim2,we.fill),r.add(we.moon,we.key,we.key.target,we.coal,we.sign,we.fire,we.boom,we.spark),Object.values(we).forEach(K=>K.layers.enable(1)),a.tex=wv(t?128:256),a.clouds=new hc(t?110:210,a.tex,!1);let xt=a.clouds.n;for(let K=0;K<xt;K++){let le=K*2.39996,Pe=40+Math.sqrt(K/xt)*1150;a.clouds.put(new V(Math.cos(le)*Pe,330+X(-16,16)-Pe*.02,Math.sin(le)*Pe-60),X(230,420)*(1+Pe/1300),1e6,0,X(.5,.85),[0,0,0],-10)}a.clouds.m.uniforms.lr.value=260,a.clouds.o.layers.set(1),a.clouds.o.renderOrder=2,r.add(a.clouds.o),a.smoke=new hc(t?220:420,a.tex,!0),a.smoke.m.uniforms.base.value.set("#15121c"),a.smoke.m.uniforms.top.value.set("#4b4a66"),a.smoke.o.layers.set(1),a.smoke.o.renderOrder=3,r.add(a.smoke.o);let yt=new Hn(1,4),G=yt.attributes.position;for(let K=0;K<G.count;K++){let le=G.getX(K),Pe=G.getY(K),re=G.getZ(K),xe=1+.16*Math.sin(le*5+Pe*3)+.1*Math.sin(re*8+le*4);G.setXYZ(K,le*xe,(Pe*.3+.38*(le*le+re*re*.6))*xe,re*.72*xe)}return yt.computeVertexNormals(),a.chm=es({color:"#D9762A",freq:3.2,amp:1.1}),a.ch=new ha(yt,a.chm,90),a.ch.frustumCulled=!1,a.ch.visible=!1,a.ch.layers.set(1),r.add(a.ch),a}var Ci,mm,Rv=ii(()=>{Ri(),mv(),gv(),xv(),Mv(),Tv(),fm(),Ci=-26,mm=e=>(e.traverse(t=>t.layers.set(1)),e)}),ur,Ya,cc,ge,di,Cv=ii(()=>{ur=(e,t)=>e+Math.random()*(t-e),Ya=e=>e[Math.random()*e.length|0],cc=Math.PI*2,RAW=Promise.all([0,1,2].map(e=>fetch("sounds/explosion"+e+".mp3").then(t=>t.ok?t.arrayBuffer():null).catch(()=>null))),ge=(()=>{let e,t,i,r,a,n,s,o,l=!1,h,c,d={};function f(p,{body:y,decay:P,lp:C,rate:L,sub:B,drive:z,echo:O=[],tail:q=0,debris:J=0}){let k=e.sampleRate,he=p*k|0,ee=e.createBuffer(2,he,k);for(let Y=0;Y<2;Y++){let ye=ee.getChannelData(Y),ve=0,ae=0,ue=0,Be=0,Ke=0,Qe=0;for(let lt=0;lt<he;lt++){let Ie=lt/k,qe=Math.random()*2-1,_e=110+C*Math.exp(-Ie*L),Ae=1-Math.exp(-cc*_e/k);ve+=Ae*(qe-ve),ae+=Ae*(ve-ae);let Te=Math.min(9,Math.sqrt(k/2/_e)*.95);ue+=.02*(qe-ue),Be+=cc*(B+190*Math.exp(-Ie*26))/k,J&&Ie>.12&&Math.random()<J*Math.exp(-Ie*1.5)/k*90&&(Qe=.5+Math.random()*.5),Qe*=.9965,Ke=qe-Ke*.5;let Ue=(Ie<.0035?qe*1.6:0)+qe*Math.exp(-Ie*85)*1.1+ae*Te*y*Math.exp(-Ie/P)+Math.sin(Be)*1.25*Math.exp(-Ie/(P*.75))+ue*5*q*Math.exp(-Ie/1.5)*Math.min(1,Ie*8);ye[lt]=Math.tanh(Ue*z)+Ke*Qe*.32}for(let[lt,Ie]of O){let qe=(lt+Y*.013)*k|0,_e=0;for(let Te=he-1;Te>=qe;Te--);let Ae=ye.slice(0,he-qe);for(let Te=0;Te<Ae.length;Te++)_e+=.22*(Ae[Te]-_e),ye[Te+qe]+=_e*Ie}let Le=0;for(let lt=0;lt<he;lt++)Le=Math.max(Le,Math.abs(ye[lt]));let pt=Math.min(1,he);for(let lt=0;lt<he;lt++)ye[lt]=ye[lt]/Le*Math.min(pt,(he-lt)/(k*.25))}return ee}function m(){if(e){e.resume();return}let p=window.AudioContext||window.webkitAudioContext;if(!p)return;e=new p,RAW.then(q=>q.forEach(J=>J&&e.decodeAudioData(J.slice(0)).then(k=>{let he=0;for(let ee=0;ee<k.numberOfChannels;ee++)for(let Y of k.getChannelData(ee))he=Math.max(he,Math.abs(Y));if(he>0)for(let ee=0;ee<k.numberOfChannels;ee++){let Y=k.getChannelData(ee);for(let ye=0;ye<Y.length;ye++)Y[ye]/=he}(d.r=d.r||[]).push(k)}).catch(()=>{})));let y=q=>{let J=e.createGain();return J.gain.value=q,J};o=y(l?0:1),s=e.createWaveShaper();let P=new Float32Array(4097);for(let q=0;q<4097;q++){let J=(q/2048-1)*2;P[q]=Math.tanh(J*1.35)*.985}s.curve=P;let C=y(.5);C.connect(s).connect(o).connect(e.destination),r=y(1.5),r.connect(C);let L=e.createDynamicsCompressor();L.threshold.value=-20,L.ratio.value=5,t=y(1),i=y(.62),t.connect(L).connect(i).connect(C),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let B=n.getChannelData(0);for(let q=0;q<B.length;q++)B[q]=Math.random()*2-1;let z=e.createBuffer(2,e.sampleRate*1.8,e.sampleRate);for(let q=0;q<2;q++){let J=z.getChannelData(q);for(let k=0;k<J.length;k++)J[k]=(Math.random()*2-1)*Math.pow(1-k/J.length,3.5)}let O=e.createConvolver();O.buffer=z,a=y(.25),a.connect(O).connect(t),d.s=[0,1,2].map(()=>f(.75,{body:1.1,decay:.075,lp:7500,rate:26,sub:72,drive:2.6,echo:[[.09,.3],[.21,.16]]})),setTimeout(()=>{d.m=f(1.9,{body:1.25,decay:.24,lp:5200,rate:9,sub:58,drive:3,tail:.3,echo:[[.13,.4],[.31,.26],[.55,.14]]}),setTimeout(()=>{d.xl=f(4.6,{body:1.5,decay:.62,lp:6500,rate:4.2,sub:46,drive:3.8,tail:.85,debris:1.6,echo:[[.17,.5],[.42,.36],[.8,.24],[1.3,.14]]})},60)},60)}let u=()=>e&&e.state!=="closed";function x(p){let y=ge.ear&&p?ge.ear():null;if(!y)return{d:0,delay:0,gain:1,lp:0,pan:null,wet:0};let P=p.x-y.p.x,C=p.y-y.p.y,L=p.z-y.p.z,B=Math.hypot(P,C,L);return{d:B,delay:Math.min(1.8,Math.max(0,B-4)/340),gain:1/(1+Math.max(0,B-6)/210),lp:B<12?0:Math.max(800,17e3*Math.exp(-B/300)),pan:Math.max(-.9,Math.min(.9,(P*y.r.x+C*y.r.y+L*y.r.z)/(B||1))),wet:Math.min(.85,B/450)}}function v(p,y,P,C){let L=x(C);g(p,y*L.gain,P,L.pan===null?ur(-.3,.3):L.pan,L.lp,L.delay,L.wet)}function g(p,y,P=1,C=0,L,B=0,z=0){if(!u()||!p)return;let O=e.createBufferSource(),q=e.createGain();O.buffer=p,O.playbackRate.value=P,q.gain.value=y;let J=O;if(L){let he=e.createBiquadFilter();he.type="lowpass",he.frequency.value=L,J=J.connect(he)}if(e.createStereoPanner){let he=e.createStereoPanner();he.pan.value=C,J=J.connect(he)}if(J.connect(q).connect(r),z){let he=e.createGain();he.gain.value=z,q.connect(he).connect(a)}O.start(e.currentTime+B);let k=e.currentTime+B;z<.45&&(i.gain.cancelScheduledValues(k),i.gain.setTargetAtTime(.62-Math.min(.5,y*.4),k,.005),i.gain.setTargetAtTime(.62,k+.2+y*.3,.25))}function S(p,y,P,C,L=.002){p.gain.setValueAtTime(1e-4,y),p.gain.exponentialRampToValueAtTime(P,y+L),p.gain.exponentialRampToValueAtTime(1e-4,y+C)}function b(p,y,P,C,L,B,z){let O=e.createBufferSource();O.buffer=n,O.loop=!0;let q=e.createBiquadFilter();q.type=P,q.frequency.setValueAtTime(C,p),q.frequency.exponentialRampToValueAtTime(L,p+y);let J=e.createGain();S(J,p,B,y),O.connect(q).connect(J),z.forEach(k=>J.connect(k)),O.start(p,Math.random()),O.stop(p+y+.05)}function M(p,y,P,C,L,B,z,O){let q=e.createOscillator();q.type=y,q.frequency.setValueAtTime(P,p),q.frequency.exponentialRampToValueAtTime(C,p+L);let J=e.createGain();return S(J,p,B,L,O),q.connect(J),z.forEach(k=>J.connect(k)),q.start(p),q.stop(p+L+.05),q}function E(p,y,P,C,L=.05){let B=e.createBufferSource();B.buffer=n,B.loop=!0;let z=e.createBiquadFilter();z.type=p,z.frequency.value=y,z.Q.value=P;let O=e.createGain();return O.gain.value=0,O.gain.setTargetAtTime(C,e.currentTime,L),B.connect(z).connect(O).connect(t),B.start(),{g:O,b:z,s:B}}let R=(p,y=.04)=>{p.g.gain.setTargetAtTime(0,e.currentTime,y),p.s.stop(e.currentTime+y*8)};return{get ac(){return e},get bus(){return t},get wet(){return a},nz:b,osc:M,init:m,mute(p){l=p,o&&o.gain.setTargetAtTime(p?0:1,e.currentTime,.02)},pop(p=1,y){d.r?.length?v(Ya(d.r),.4+.3*p,ur(1.5,2),y):v(Ya(d.s||[null]),Math.min(1,.5+.42*p),ur(.92,1.2),y)},boom(p=1,y){if(!d.r?.length)return v(d.xl||d.m||d.s&&d.s[0],.65+p*.4,ur(.92,1.1),y);let P=p>=1.2;v(Ya(d.r),P?1.3:.6+p*.5,P?.72:ur(.85,1.05),y),p>=.75&&v(Ya(d.r),P?1.1:.55,P?.45:.55,y)},far(p){d.r?.length?v(Ya(d.r),.8,ur(.7,.95),p):v(d.m,.8,ur(.85,1.15),p)},crackle(p=24,y=1.1,P){if(u()){let C=x(P);for(let L=0;L<p;L++)b(e.currentTime+C.delay+.15+Math.random()*y,.035,"highpass",2200*(C.lp?.6:1),C.lp?Math.min(5200,C.lp):5200,ur(.15,.6)*C.gain,[t,a])}},tick(){u()&&b(e.currentTime,.018,"highpass",3500,6500,ur(.06,.25),[t])},hiss(p){u()&&(p&&!h?h=E("bandpass",5200,.6,.15):!p&&h&&(R(h),h=null))},roar(p){u()&&(p&&!c?c=[E("lowpass",700,.8,.9,.08),E("bandpass",1600,.5,.5,.15)]:!p&&c&&(c.forEach(y=>R(y,.05)),c=null))},whistle(p=1.2){if(!u())return;let y=e.currentTime,P=M(y,"sine",620,3300,p,.34,[t,a],.1),C=e.createOscillator(),L=e.createGain();C.frequency.value=17,L.gain.value=70,C.connect(L).connect(P.frequency),C.start(y),C.stop(y+p)},ping(){if(!u())return;let p=e.currentTime;M(p,"sine",780,800,.09,.2,[t]),M(p+.08,"sine",1170,1180,.16,.2,[t])},fizzle(){u()&&b(e.currentTime,.7,"highpass",5e3,900,.3,[t])},torotot(){if(!u())return;let p=e.currentTime;[[0,.13],[.18,.13],[.36,.75]].forEach(([y,P],C)=>{let L=p+y;[233,236,349].forEach((B,z)=>{let O=e.createOscillator();O.type="sawtooth",O.frequency.setValueAtTime(B*.9,L),O.frequency.linearRampToValueAtTime(B*(C===2?1.12:1),L+P*.5),O.frequency.linearRampToValueAtTime(B*.94,L+P);let q=e.createBiquadFilter();q.type="bandpass",q.frequency.value=950,q.Q.value=1.4;let J=e.createGain();S(J,L,z===2?.2:.42,P,.02),O.connect(q).connect(J),J.connect(t),J.connect(a),O.start(L),O.stop(L+P+.05)})})}}})(),di=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}}}),Pv=Vm(()=>{Ri(),uv(),dv(),fv(),sm(),Rv(),fm(),Cv();var e=_=>(_||"").replace(/[\u0000-\u001f<>]/g,"").replace(/\s+/g," ").trim().slice(0,32),t=e(new URLSearchParams(location.search).get("to")),i="BUGS",r=_=>document.querySelector(_),a=document.body,n=(_,N,A)=>new V(_,N,A),s=_=>_*_*(3-2*_),o=_=>1-Math.pow(1-_,3),l=_=>Math.min(1,Math.max(0,_)),h=(_,N,A)=>_+(N-_)*A,c=innerHeight>innerWidth,d=Math.min(innerWidth,innerHeight)<600||/Android|iPhone|iPad/i.test(navigator.userAgent),f=matchMedia("(prefers-reduced-motion: reduce)").matches,m,u,x,v,g,S,b,M,E=0,R=0,p=Math.min(devicePixelRatio||1,d?1.6:1.5);function y(){m=new tm({canvas:r("#c"),antialias:!1,powerPreference:"high-performance"}),m.shadowMap.enabled=!0,m.shadowMap.type=Sa,m.toneMapping=Vi,m.outputColorSpace=Aa,m.info.autoReset=!0,u=Av(m,d,c),x=new Si(40,1,.05,6e3),x.layers.enable(1),u.roof.traverse(F=>{[].concat(F.material||[]).forEach(H=>{H.isMeshPhysicalMaterial&&H.metalness<.3&&!H.userData.soft&&(H.userData.soft=1,H.clearcoat*=.45,H.roughness=Math.max(H.roughness,.46))})}),u.mats=new Map,u.S.traverse(F=>{[].concat(F.material||[]).forEach(H=>{H.isMeshStandardMaterial&&!u.mats.has(H)&&(u.mats.set(H,H.envMapIntensity||1),H.envMap=u.env)})}),b=new lc(d?42e3:9e4,700),M=new lc(d?12e3:26e3,700),u.S.add(b.o,M.o),b.o.renderOrder=M.o.renderOrder=5;let _=90,N=new Gt,A=new Float32Array(_*3),D=new Float32Array(_*4);for(let F=0;F<_;F++)A.set([X(-.9,1.2),.55,-1.75+X(-.3,.3)],F*3),D.set([X(0,9),X(2.2,5),X(-.3,.3),X(.35,.8)],F*4);N.setAttribute("position",new xi(A,3)),N.setAttribute("b",new xi(D,4)),u.baga=new Ao(N,new Vt({transparent:!0,depthWrite:!1,blending:$i,uniforms:{t:u.u.t,px:{value:700}},vertexShader:"attribute vec4 b;uniform float t,px;varying float a;void main(){float u=mod(t+b.x,b.y)/b.y;vec3 p=position;p.y+=u*b.w*3.6;p.x+=sin(u*7.+b.x*9.)*.12*(1.+u*2.)+b.z*u;p.z+=cos(u*6.+b.x*5.)*.12;vec4 mv=viewMatrix*vec4(p,1.);a=(1.-u)*smoothstep(0.,.1,u)*(.6+.4*sin(t*20.+b.x*40.));gl_Position=projectionMatrix*mv;gl_PointSize=clamp(.022*px/-mv.z,1.4,14.);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(5.,1.5,.25)*exp(-d*d*5.)*a,1.);}"})),u.baga.frustumCulled=!1,u.baga.layers.set(1),u.S.add(u.baga),u.flame=new zt(new ut(.02,.16,1,28,24,!0).translate(0,-.5,0),new Vt({transparent:!0,depthWrite:!1,side:Kt,blending:$i,uniforms:{t:u.u.t,k:{value:0}},vertexShader:"varying vec2 u;varying vec3 n,e;uniform float t;void main(){u=uv;vec3 p=position;float q=1.-uv.y;p.xz*=1.+.35*sin(q*16.-t*60.)*q;n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);e=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float t,k;varying vec2 u;varying vec3 n,e;void main(){float q=clamp(1.-u.y,0.,.999);float f=pow(abs(dot(n,e))+.0001,1.6)*pow(1.-q,1.5)*(.75+.25*sin(q*40.-t*90.));gl_FragColor=vec4(mix(vec3(1.,.9,.65)*3.2,vec3(2.6,.6,.06),smoothstep(0.,.5,q))*f*k,1.);}"})),u.flame.layers.enable(1),u.S.add(u.flame),v=new lm(m,new oi(4,4,{type:ni,samples:2})),v.addPass(new hm(u.S,x)),g=new Yo(new Ee(256,256),.34,.6,1);{let F=g.materialHighPassFilter,H="texture2D( tDiffuse, vUv )";F.fragmentShader.includes(H)||console.error("bloom guard"),F.fragmentShader=F.fragmentShader.replace(H,"min(max("+H+",vec4(0.)),vec4(40.))")}v.addPass(g),S=new rc({uniforms:{tDiffuse:{value:null},t:{value:0},ex:{value:1.2},fl:{value:0},ca:{value:.0011},asp:{value:1},fade:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t,ex,fl,ca,asp,fade;varying vec2 u;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 o=d*r2*ca*14.;vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b);c=min(max(c,vec3(0.)),vec3(60.))*ex+vec3(1.,.86,.62)*fl;c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.1);c+=vec3(-.006,.0,.014)*(1.-l);c*=1.-smoothstep(.16,.78,r2*mix(1.,1.25,step(1.,asp)))*.62;float g=fract(sin(dot(u*vec2(913.,717.)+t,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*.028*(1.-l*.6);gl_FragColor=vec4(c*fade,1.);}`}),v.addPass(S),P()}function P(){E=innerWidth,R=innerHeight,m.setPixelRatio(p),m.setSize(E,R,!1),v.setPixelRatio(p),v.setSize(E,R),g.setSize(E*p/2,R*p/2),x.aspect=E/R,S.uniforms.asp.value=E/R,x.updateProjectionMatrix()}var C=0,L=0,B=0,z=1,O=0,q=[],J=new Set,k=0,he=1,ee=n(0,0,0),Y=0,ye="idle",ve=_=>new Promise(N=>q.push([L+_,N,O])),ae=(_,N)=>new Promise(A=>{let D=0,F=O,H=ie=>{if(F!==O)return J.delete(H);D=Math.min(_,D+ie),N(D/_,ie),D>=_&&(J.delete(H),A())};J.add(H)}),ue={p:n(0,2,6),l:n(0,2,0),f:40,r:0},Be={p:n(0,0,0),l:n(0,0,0),f:40,r:0},Ke={p:n(0,0,0),l:n(0,0,0),f:40,r:0},Qe=null,Le=1,pt=1,lt=0,Ie=(_,N=0)=>{Be.p.copy(ue.p),Be.l.copy(ue.l),Be.f=ue.f,Be.r=ue.r,Qe=_,Le=N?0:1,pt=N||1,lt=0},qe={x:0,y:0,sx:0,sy:0},_e={idle:(_,N)=>{let A=Math.sin(N*.21)*.85,D=1-s(Math.min(1,N/7));c?(_.p.set(A*.6+qe.sx*.35,1.95+qe.sy*.15,5.7+Math.sin(N*.11)*.2+D*2.2),_.l.set(0,2.12,-2.2),_.f=57):(_.p.set(A+qe.sx*.6,1.78+qe.sy*.22+Math.sin(N*.13)*.06+D*1.3,5.15+D*3),_.l.set(0,1.9,-2.4),_.f=42);let F=s(l(Math.min((L-Bt)/.6,(Nt-L)/.8)));_.l.y+=(c?.9:1.9)*F},home:(_,N)=>{let A=Math.sin(N*.17)*.55,D=1-s(Math.min(1,N/5));c?(_.p.set(A*.5+qe.sx*.3,2.25+D*1.6,6.5+D*3),_.l.set(0,2.25,-2.2),_.f=60):(_.p.set(A+qe.sx*.5,2.15+D*1.5+qe.sy*.2,6.1+D*3.2),_.l.set(0,1.95,-2.4),_.f=46)},code:(_,N)=>{let A=Math.min(1,N/9);c?(_.p.set(-.3+qe.sx*.04,1.42-A*.05,2.05-A*.22),_.l.set(-.33,1.36,-.4),_.f=48):(_.p.set(-.3+qe.sx*.05,1.27,1.62-A*.2),_.l.set(-.3,1.27,-.6),_.f=45)},sign:(_,N)=>{c?(_.p.set(0,1.75,3.7),_.l.set(0,2.9,-5),_.f=56):(_.p.set(.2,1.6,1.9+N*.1),_.l.set(0,3.1,-5),_.f=56)},face:(_,N)=>{let A=u.rig.position;_.p.set(A.x+(c?1.7:1.42)-N*.03,A.y+.16,A.z+(c?2.1:1.12)),_.l.set(A.x+(c?.74:.56),A.y+.06,A.z),_.f=38},low:(_,N)=>{let A=u.rig.position;_.p.set(-2.5,.42,c?.9:.1),_.l.set(A.x*.7,Math.max(1.6,A.y),A.z),_.f=c?62:56},bay:(_,N)=>{_.p.set(Math.sin(N*.05)*6+qe.sx*5,Ci+7+Math.sin(N*.4)*.25+qe.sy*2,-22-Math.min(N,40)*.25),_.l.set(qe.sx*-6,c?62:56,-330),_.f=c?64:54,_.r=Math.sin(N*.3)*.004}},Ae={th:.9,ph:.7,R:3.4,f:48,lx:0};_e.orbit=_=>{let N=u.rig.position;_.p.set(N.x+Ae.R*Math.cos(Ae.ph)*Math.sin(Ae.th),N.y+Ae.R*Math.sin(Ae.ph),N.z+Ae.R*Math.cos(Ae.ph)*Math.cos(Ae.th)),_.l.set(N.x,N.y+Ae.lx,N.z),_.f=Ae.f+(c?10:0)};var Te=[],Ue={pad(_,N=.1,A=700,D=2){let F=ge.ac;if(!F)return;let H=F.currentTime,ie=F.createBiquadFilter(),oe=F.createGain();ie.type="lowpass",ie.frequency.setValueAtTime(A*.4,H),ie.frequency.linearRampToValueAtTime(A,H+D*1.5),oe.gain.setValueAtTime(0,H),oe.gain.linearRampToValueAtTime(N,H+D),ie.connect(oe),oe.connect(ge.bus),oe.connect(ge.wet);let ce=[];_.forEach(Re=>[-7,0,6].forEach(je=>{let gt=F.createOscillator();gt.type="sawtooth",gt.frequency.value=440*Math.pow(2,(Re-69)/12),gt.detune.value=je+X(-2,2),gt.connect(ie),gt.start(),ce.push(gt)}));let $={G:oe,f:ie,os:ce};return Te.push($),$},stop(_=.6){let N=ge.ac;N&&(Te.forEach(A=>{A.G.gain.cancelScheduledValues(N.currentTime),A.G.gain.setTargetAtTime(0,N.currentTime,_/3),A.os.forEach(D=>D.stop(N.currentTime+_*3))}),Te=[])},rise(_){let N=this.pad([38,45,50,57,62],.16,900,_*.8),A=ge.ac;N&&(N.f.frequency.cancelScheduledValues(A.currentTime),N.f.frequency.setValueAtTime(200,A.currentTime),N.f.frequency.exponentialRampToValueAtTime(5200,A.currentTime+_),N.os.forEach(D=>D.detune.linearRampToValueAtTime(D.detune.value+200,A.currentTime+_)))},bell(_,N=.12,A=0){let D=ge.ac;if(!D)return;let F=440*Math.pow(2,(_-69)/12),H=D.currentTime+A;ge.osc(H,"sine",F,F,2.4,N,[ge.bus,ge.wet],.004),ge.osc(H,"sine",F*2.76,F*2.76,.8,N*.3,[ge.bus,ge.wet],.003)},async finale(_){let N=[[38,50,57,62,66],[43,50,55,59,67],[45,52,57,61,64],[38,50,57,62,69]],A=[[74,78,81,86],[74,79,83,86],[73,76,81,85],[74,78,81,90]];for(let D=0;D<24&&_===O;D++){this.stop(1.6),this.pad(N[D%4],D<8?.15:.09,1700,.7);for(let F=0;F<8;F++)this.bell(A[D%4][F%4]+(F>3?12:0)*(F%2),.075,F*.42);await ve(3.4)}}},Ze=()=>{let _=ge.ac;if(!_)return;let N=_.currentTime;ge.osc(N,"sawtooth",190,26,1.1,.5,[ge.bus,ge.wet],.01),ge.osc(N,"square",95,14,.9,.22,[ge.bus],.01),ge.nz(N,.12,"lowpass",2500,300,.9,[ge.bus,ge.wet])},it=7,rt=()=>[`// final_v${it}_FINAL_totoo_na`,"parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// huwag galawin, gumagana to","lechon.sleep()"],we={li:-1,c:0,off:0,lines:rt()},xt=45,yt=xt*.6,G=74,K=_=>118+_*59;function le(){let _=u.cv.getContext("2d");if(we.off>=1){_.fillStyle="#000",_.fillRect(0,0,1024,660),u.ct.needsUpdate=!0;return}let N=_.createLinearGradient(0,0,0,660);if(N.addColorStop(0,"#2b0d18"),N.addColorStop(1,"#170710"),_.fillStyle=N,_.fillRect(0,0,1024,660),_.fillStyle="#3b1623",_.fillRect(0,0,1024,58),["#ff5f57","#febc2e","#28c840"].forEach((A,D)=>{_.fillStyle=A,_.beginPath(),_.arc(32+D*32,29,9,0,7),_.fill()}),_.font='500 23px "JetBrains Mono", monospace',_.fillStyle="#d9a8b4",_.textBaseline="middle",_.fillText("production.js",142,30),_.font=`500 ${xt}px "JetBrains Mono", monospace`,we.lines.forEach((A,D)=>{let F=A.startsWith("//");for(let H=0;H<A.length;H++){let ie=D<we.li||D===we.li&&H<we.c,oe=D===we.li?we.c-H:99;if(ie&&oe>7)_.globalAlpha=.1,_.fillStyle="#ff7a3a";else if(ie)_.globalAlpha=1-oe/8,_.fillStyle="#ffb14a";else{_.globalAlpha=1;let ce=A.indexOf(".");_.fillStyle=F?"#b98693":H<ce?"#ffd05a":H===ce||A[H]==="("||A[H]===")"?"#fff":"#ff8ca0"}_.fillText(A[H],G+H*yt,K(D)+(ie?Math.min(6,oe):0))}}),_.globalAlpha=1,we.li>=0&&we.lit){let A=G+we.c*yt,D=K(we.li),F=X(70,105),H=_.createRadialGradient(A,D,0,A,D,F);H.addColorStop(0,"#fffbe8"),H.addColorStop(.16,"rgba(255,214,110,.95)"),H.addColorStop(.45,"rgba(255,120,30,.38)"),H.addColorStop(1,"rgba(255,60,0,0)"),_.fillStyle=H,_.fillRect(A-F,D-F,F*2,F*2)}if(we.off>0){_.fillStyle="#000";let A=we.off*330;_.fillRect(0,0,1024,A),_.fillRect(0,660-A,1024,A)}u.ct.needsUpdate=!0}var Pe=(_,N)=>u.screen.localToWorld(n((_/1024-.5)*.875,(.5-N/660)*.564,.012)),re=["#ffc04a","#ff8a2a","#fff0c8","#ff5a2a"];function xe(_,N,A=1,D=.012,F=.6){for(let H=0;H<N;H++){let ie=X(0,ri),oe=X(-1,1),ce=Math.sqrt(1-oe*oe),$=A*X(.2,1.2);for(let Re=0;Re<3;Re++)b.put(_.x,_.y,_.z,Math.cos(ie)*ce*$,oe*$+A*.25,Math.sin(ie)*ce*$+A*.15,Ft(Xt(re),2.4),C,F*X(.5,1.2),1.6,D,4.5,Re*.012,0,14)}}async function fe(_,N){we.li=_,we.c=0,we.lit=!0;let A=we.lines[_].length;await ae(A/N,D=>{we.c=D*A;let F=Pe(G+we.c*yt,K(_));xe(F,d?2:4,.9,.009,.45),u.L.spark.position.copy(F).add(n(0,0,.12)),u.L.spark.intensity=X(.1,.22),Math.random()<.5&&ge.tick()})}var me=_=>{let N=r("#chat");if(N.innerHTML="",!_)return;let A=document.createElement("div");A.innerHTML="<b>Mang Boy</b>",A.append(_),N.append(A),ge.ping()},ct=(_,N)=>u.letters.filter(A=>A.row===_).forEach(N);function I(_,N){let A=document.createElement("canvas"),D=A.getContext("2d",{willReadFrequently:!0}),F='400 200px "Bowlby One", Impact, sans-serif';D.font=F;let H=Math.ceil(D.measureText(_).width)+10;A.width=H,A.height=260,D.font=F,D.textBaseline="middle",D.fillStyle="#fff",D.fillText(_,5,130);let ie=D.getImageData(0,0,H,260).data,oe=[];for(let ce=0;ce<260;ce+=N)for(let $=0;$<H;$+=N)ie[(ce*H+$)*4+3]>128&&oe.push([$-H/2,130-ce]);return{o:oe,w:H}}function T(_){if(_.length<=11||!_.includes(" "))return[_];let N=_.length/2,A=-1;for(let D=0;D<_.length;D++)_[D]===" "&&(A<0||Math.abs(D-N)<Math.abs(A-N))&&(A=D);return[_.slice(0,A),_.slice(A+1)]}function Z(_,N,A,D,F,H,{cols:ie=["#fff6d0","#ffc81e"],life:oe=2.6,size:ce=1.8,step:$=7,min:Re=800,gain:je=2.1,drag:gt=2.8,tag:Gr}={}){let et=I(N,$),St=D/Math.max(et.w,Re),mr=[],gr=ie.map(Zi=>Ft(Zi,je));for(let[Zi,Bi]of et.o){let uc=F.x*Zi*St+H.x*Bi*St,dc=F.y*Zi*St+H.y*Bi*St,gm=F.z*Zi*St+H.z*Bi*St,vm=gr[Bi>0?0:gr.length-1];_.put(A.x,A.y,A.z,uc*gt,dc*gt,gm*gt,vm,C,oe,gt,ce*X(.85,1.15),0,X(0,.05),.45,0),mr.push([A.x+uc,A.y+dc,A.z+gm,uc,dc,vm])}return mr}function Me(_,N,A,D=1){for(let[F,H,ie,oe,ce,$]of _){let Re=Math.hypot(oe,ce)||1,je=X(3,13)*D;b.put(F,H,ie,oe/Re*je+X(-3,3)*D,ce/Re*je+X(-1,6)*D,X(-4,4),$,C,X(.7,1.7),1.1,A,9,0,1,6)}}function de(){let _=u.tag,N=Math.max(1.5,x.position.distanceTo(u.rig.position)*(c?.14:.16)),A=n(0,0,0).setFromMatrixColumn(x.matrixWorld,1);_.scale.set(N,N,1),_.quaternion.copy(x.quaternion),_.position.copy(u.rig.position).addScaledVector(A,-N*.4-u.rig.scale.x*.9)}function Fe(){let _=document.createElement("canvas");_.width=768,_.height=256;let N=_.getContext("2d");N.fillStyle="#ffd84a",N.beginPath(),N.roundRect(6,6,756,244,34),N.fill(),N.lineWidth=12,N.strokeStyle="#c40c1c",N.stroke(),N.fillStyle="#3a0710",N.textAlign="center",N.textBaseline="middle";let A=T(i),D=A.length>1?104:132,F=oe=>`800 ${oe}px "Baloo 2", sans-serif`;N.font=F(D);let H=Math.max(...A.map(oe=>N.measureText(oe).width));H>700&&(D*=700/H,N.font=F(D)),A.forEach((oe,ce)=>N.fillText(oe,384,132+(ce-(A.length-1)/2)*D*1.02));let ie=new hr(_);ie.colorSpace=jt,u.tag&&(u.S.remove(u.tag),u.tag.material.map.dispose()),u.tag=new zt(new hi(1,1/3),new yi({map:ie,transparent:!0,depthWrite:!1,color:new $e(.85,.85,.85)})),u.tag.visible=!1,u.tag.renderOrder=6,u.S.add(u.tag)}async function Oe(){if(ye!=="idle")return;i=(e(r("#bug").value)||"bugs").toUpperCase(),Fe(),ye="on",O++,q=[],J.clear(),me(""),S.uniforms.fade.value=1,ge.init(),di(20),a.classList.add("play"),document.activeElement?.blur?.(),Ue.pad([26,38,45],.13,380,3),Ie(_e.code,1.9),await ve(1.25),ge.hiss(!0),await fe(0,40),ge.pop(.5,Pe(G+24*yt,K(0))),xe(Pe(G+24*yt,K(0)),40,1.6),await fe(1,20),u.parols.forEach((A,D)=>setTimeout(()=>{ye==="on"&&(A.off=1,ge.pop(.7,A.g.position),xe(A.g.position,70,2.6,.03,.9),k=.02)},D*95)),di(40),await fe(2,22),j(),me("Boss, nawala yung ilaw??"),await fe(3,20),Ze(),ge.boom(.7,n(230,0,-520)),k=.03,ae(1.3,A=>{u.pow.value.x=1-A}),await fe(4,18),Ze(),ge.boom(.7,n(-230,0,-520)),k=.03,ae(1.3,A=>{u.pow.value.y=1-A}),me("pati BGC boss"),await fe(5,22),Ze(),ge.boom(.8,n(0,0,-90)),k=.04,ae(1.5,A=>{u.pow.value.z=1-A,he=1-A}),await fe(6,24),ge.hiss(!1),u.L.spark.intensity=0,we.lit=!1,Ie(_e.sign,.55),await ve(.5);let _=u.letters.filter(A=>A.row==="PRODUCTION");for(let A=0;A<_.length;A++){let D=_[A];D.on=0;let F=D.g.localToWorld(n(D.w/2,D.h/2,.3));xe(F,d?60:110,4.2,.045,1.1),ge.pop(.75+A*.03,F),di(25),k=.03,await ve(.115)}ge.boom(.8,n(0,2,-4.3)),k=.07,await ve(1.15),me("BOSS YUNG PRODUCTION"),await ve(.75),Ie(_e.code,.8),await ve(.7),ge.hiss(!0),await fe(7,40),ge.pop(.6),ct("GOODBYE",A=>{A.fl=1}),await fe(8,20),we.lit=!1,await ae(.22,A=>{we.off=A}),ge.pop(.4);let N=u.cord.getPointAt(0);Ie(A=>{let D=u.cut.value,F=u.cord.getPointAt(l(D+.03)),H=s(l((D-.35)/.5));A.p.set(F.x+h(.62,1.05,H),F.y+h(.78,.4,H),Math.max(.66,F.z+h(.5,1.15,H)+(c?.25:0))),A.l.copy(F),A.f=c?52:44},.9),await ae(3.3,A=>{let D=A<.5?1.7*A*A+.15*A:A;u.cut.value=Math.max(5e-4,D),u.cordM.userData.k=D,N=u.cord.getPointAt(Math.min(1,D)),xe(N,d?4:8,1.3,.011,.5),u.L.spark.position.copy(N).add(n(.03,.1,.06)),u.L.spark.intensity=X(.25,.55),Math.random()<.7&&ge.tick(),Math.random()<.3&&u.smoke.put(N,.08,1.4,3,.3,[0,.25,0])}),ge.hiss(!1),ge.fizzle(),Ue.stop(.4),u.L.spark.intensity=0;for(let A=0;A<8;A++)u.smoke.put(N,.14,2,3,.4,[X(-.1,.1),.3,X(-.1,.1)]);await ve(.7),Ie(_e.face,1.1),await ve(.75),me("hay salamat, tumigil din"),await ve(1.7),me(""),await st()}async function j(){let _=u.bulbs.count,N=O;for(let A=0;A<_&&N===O;A++)u.bulbs.off=A+1,A%2===0&&xe(u.bulbs.pos[A],d?14:26,1.9,.022,.8),A%4===0&&(ge.pop(.45,u.bulbs.pos[A]),k=.015),await ve(.028)}var ne={rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,look:0,s:.6},ke=()=>u.rig.localToWorld(n(-1.9,0,0));async function st(){ne.awake=!0,ge.pop(1),di([20,30,20]),xe(ke(),160,3,.02,.9),k=.03,await ve(.75),me("BOSS YUNG BABOY"),ge.roar(!0),ge.crackle(40,1.2),await ae(.75,$=>{ne.roll=Math.sin(L*60)*.12,ne.flame=.35*$,k=.02+$*.02}),Ie(_e.low,.5),await ae(.7,$=>{ne.roll=Math.sin(L*60)*.14,ne.flame=.35+$*.4,k=.035}),Ue.rise(6.2),ge.boom(.95),di(400),me("");for(let $=0;$<(d?40:90);$++){let Re=X(0,ri),je=X(2,7);u.smoke.put(n(.1,.5,-1.75),X(.5,1.1),X(2.5,5),3.2,.5,[Math.cos(Re)*je,X(.1,1),Math.sin(Re)*je])}xe(n(.1,1.2,-1.75),300,8,.035,1.4);let _=u.rig.position,N=_.x,A=_.z;ne.roll=0,ae(2.8,$=>{u.pow.value.z=l($*1.5)*(Math.random()<.15&&$<.6?.5:1),he=$*.7}),Ie($=>{$.p.set(c?.3:1.15,1.25,c?7.2:6.2),$.l.copy(u.rig.position),$.f=c?54:44},.9),ge.whistle(4.8),u.tag.visible=!0,me("BOSS DALA NIYA ANG "+i),await ae(1.5,$=>{let Re=s(l($*1.7));ne.rz=Math.PI/2*Re,ne.flame=1,_.y=u.home.y+.5*Re+15*Math.pow($,3.2),ne.roll=$*$*3,k=.09*(1-$*.5)});let D=_.y,F=_.x,H=_.z,ie=ne.roll,oe=ne.s,ce=ue.p.clone();Ie(($,Re)=>{_e.bay($,0);let je=$.p,gt=$.l.clone(),Gr=s(l(Re/1.1)),et=s(l((Re-.25)/1.9)),St=s(l((Re-2.15)/1.1));je.set(ce.x+(je.x-ce.x)*et,ce.y+(15-ce.y)*Gr+(je.y-15)*St,ce.z+(-30-ce.z)*et+(je.z+30)*St),$.l.copy(u.rig.position).lerp(gt,.2*St),$.f=54},.35),await ae(3.4,$=>{let Re=1-Math.pow(1-$,1.8),je=Math.pow($,1.5);_.y=D+(116-D)*Re,_.x=F*(1-je)+Math.sin($*11)*.6*(1-$),_.z=H+(-330-H)*je,ne.yaw=Math.PI/2*s(l($*1.6)),ne.rz=Math.PI/2+(.42-Math.PI/2)*s($),ne.roll=ie+$*20,ne.s=oe+(15-oe)*$*$,ne.flame=1-s(l(($-.9)/.1)),k=.03*(1-$)}),ge.roar(!1),Ue.stop(.15),Ue.bell(86,.1),await Ce()}var U=[];async function Ce(){let _=u.rig.position.clone();a.classList.add("boom"),ne.glow=0,u.rig.visible=!1,ne.flame=0,ge.boom(1.5,_.clone().multiplyScalar(.4)),ge.crackle(90,3,_.clone().multiplyScalar(.4)),di([600]),S.uniforms.fl.value=1.3,k=.25,z=.3,Y=1,ee.set(1,.62,.3),u.clouds.m.uniforms.lp.value.copy(_).y-=60;let N={gain:2},A=d?.42:1,D=ce=>({...ce,v:ce.v*1.5,size:ce.size*2.6});gi(b,C,_,D({n:430*A,v:78,c1:"#ffb030",c2:"#fff0c8",trail:14,life:2.4,g:8,drag:.95,size:1.5,gain:2.1,gap:.05})),gi(b,C,_,D({n:240*A,v:44,c1:"#ff3a2a",c2:"#ff9a3a",trail:10,life:2.1,g:6,size:1.5,delay:.06})),gi(b,C,_,D({n:180*A,v:112,c1:"#fff2d8",trail:9,life:2.6,g:5,drag:1.3,size:1.1,flat:.93,core:!1})),gi(b,C,_,D({n:360*A,v:22,c1:"#ffd27a",trail:2,life:3,g:5,drag:1,size:.5,tw:1}));for(let ce=0;ce<(d?36:80);ce++){let $=X(0,ri),Re=X(-1,1),je=Math.sqrt(1-Re*Re),gt=X(6,26);u.smoke.put(_,X(5,11),X(3,6),2.6,.2,[Math.cos($)*je*gt,Re*gt,Math.sin($)*je*gt])}U=[],u.smoke.m.uniforms.near.value=16,u.ch.visible=!0;let F=ue.p.clone().sub(_).normalize();for(let ce=0;ce<u.ch.count;ce++){let $=n(X(-1,1),X(-1,1),X(-1,1)).normalize();ce<26&&$.multiplyScalar(.42).add(F).normalize(),U.push({p:_.clone(),v:$.multiplyScalar(X(7,30)),a:X(0,6),b:X(0,6),va:X(-6,6),vb:X(-6,6),s:X(.16,.55)})}Ie(_e.bay,.8),z=1,u.tag.visible=!1,me(""),await ve(.35),e(r("#bug").value)&&await(async()=>{let ce=n(0,0,0).setFromMatrixColumn(x.matrixWorld,0),$=n(0,0,0).setFromMatrixColumn(x.matrixWorld,1),Re=T(i),je=c?125:215,gt=[];Re.forEach((Gr,et)=>{let St=_.clone().addScaledVector($,((Re.length-1)/2-et)*je*.2+10);gt.push(...Z(b,Gr,St,je,ce,$,{size:c?1.7:2.3,step:8,min:760,life:2.35,gain:1,cols:["#ffd23a","#ff5a1a"]}))}),ge.boom(.9,_),ge.crackle(30,1.2,_),Y=Math.max(Y,.5),await ve(1.5),Me(gt,_,2.5,6),ge.boom(1.3,_),ge.crackle(70,1.8,_),k=.12,S.uniforms.fl.value=.12,me("Paalam, "+i+"!"),await ve(.5)})(),[[-52,12,-20],[50,20,-10],[-18,44,-40],[26,-20,6]].forEach(([ce,$,Re],je)=>setTimeout(()=>{ye==="on"&&(gi(b,C,_.clone().add(n(ce*2.4,$*1.2,Re)),{n:220*A,v:60,trail:10,life:2.6,size:3}),ge.boom(.6,_.clone().add(n(ce,$,Re))),Y=Math.max(Y,.6),di(40))},je*210)),await ve(.2),me(""),Ue.pad([38,45,50],.1,500,2),z=1,u.ch.visible=!1,he=.25;let H=c?.5:1,ie=n(0,c?118:116,-330),oe=c?168:290;ge.boom(1.4,ie),ge.crackle(70,3,ie),di([400,60,200]),S.uniforms.fl.value=.8,ee.set(1,.7,.35),Y=1.3,k=.12,Ko(M,C,ie,"2027",oe,{step:d?6:4,life:1e5,g:0,size:c?2:2.5,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),Ko(b,C,ie,"2027",oe*1.02,{step:d?12:8,life:3.4,g:7,size:1.6,cols:["#fff4dc","#ffc04a","#ff8a2a"],trail:6,z:14}),gi(b,C,ie,{n:420*A,v:120,c1:"#ffb030",c2:"#ffe9c0",trail:12,life:4.6,g:9,size:1.7,gap:.06}),ae(1.6,ce=>{u.pow.value.set(ce,ce,1),he=h(.25,1,ce)}),u.parols.forEach(ce=>{ce.off=0}),Ue.finale(O);{let ce=n(1,0,0),$=n(0,1,0),Re=(t||"ka-dev").toUpperCase()+"!";Z(M,"HAPPY NEW YEAR",n(0,c?196:216,-330),c?150:200,ce,$,{life:1e5,size:c?1.5:2,step:9,min:800,gain:1.1,cols:["#fff6e0"]}),Z(M,Re,n(0,c?166:181,-330),c?160:225,ce,$,{life:1e5,size:c?1.8:2.3,step:8,min:1300,gain:1.35,cols:["#ffe27a","#ff6a3a"]})}t&&(r("#end h2").textContent="Manigong Bagong Taon, "+t+"!");for(let ce=0;ce<11;ce++)setTimeout(()=>{if(ye!=="on"&&ye!=="end")return;let $=ce%2?1:-1,Re=n($*X(120,250)*H,X(70,200),-X(330,420));ht(Re,ce)},350+ce*260);await ve(3.2),ge.torotot(),r("#end").hidden=!1,a.classList.add("tapos"),ye="end",r("#revert").focus({preventScroll:!0}),De(O),tt(O)}async function be(_){await ve(5.5),_===O&&(await ae(.6,N=>{S.uniforms.fade.value=1-N}),u.smoke.wipe(),u.smoke.m.uniforms.near.value=1.2,u.ch.visible=!1,u.rig.visible=!1,u.chich.visible=!0,u.pow.value.set(1,1,1),he=1,u.bulbs.off=0,u.parols.forEach(N=>{N.off=0}),u.letters.forEach(N=>{N.on=1,N.fl=0}),we={li:-1,c:0,off:0,lines:["// 2027: walang deploy","parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// gumagana ulit. wag galawin","lechon.eat()"]},le(),M.wipe(),Ko(M,C,n(0,c?92:66,-330),"2027",c?130:185,{step:d?6:4,life:1e5,g:0,size:2.2,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),a.classList.add("home"),Ie(_e.home),me("Happy New Year boss! Chicharon tayo"),await ae(.9,N=>{S.uniforms.fade.value=N}),await ve(2.6),_===O&&me(""))}async function De(_){let N=c?.42:1;for(let A=0;_===O;A++){let D=n(Xt([-1,1])*X(120,250)*N,X(60,190),-X(300,420)),F=A%5;if(!document.hidden&&!(pr&&r("#sindi").getAttribute("aria-pressed")==="true")&&(Ye(D,F),A%6===5&&!pr))for(let H=-3;H<=3;H++)setTimeout(()=>_===O&&gi(b,C,n(H*62*N,34,-400),{n:d?60:130,v:55,c1:"#ffc860",trail:14,life:3.6,g:10,drag:1.4,size:1.1,gap:.06}),(H+3)*90);await ve(pr?X(2.4,4.5):X(.35,1))}}function Ye(_,N=Xt([0,1,2,3])){let A=O,D=.9;for(let F=0;F<46;F++)b.put(_.x+X(-1,1),Ci+4,_.z,0,(_.y-Ci)*1.35,0,Ft("#ffd9a0",1.4),C,D,.75,.9,9,F*.012,.4,7);setTimeout(()=>{if(A===O)if(N===4){let F=Xt(Zo);Ko(b,C,_,Xt(["404","500","NaN","502","null","418"]),70,{c:F,step:d?10:8}),ee.set(...Ft(F).toArray()),Y=Math.max(Y,.55),ge.far(_)}else ht(_,N===1?2:N)},D*1e3)}function We(){Pt(),O++,q=[],J.clear(),it++,ye="idle",z=1,Ue.stop(.4),ge.roar(!1),ge.hiss(!1),b.wipe(),M.wipe(),u.smoke.wipe(),u.smoke.m.uniforms.near.value=1.2,u.rig.visible=!0,u.chich.visible=!1,u.tag&&(u.tag.visible=!1),r("#para").hidden=!0,r("#share").textContent="I-share",u.ch.visible=!1,u.rig.position.copy(u.home),Object.assign(ne,{rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,s:.6}),u.pow.value.set(1,1,1),he=1,u.cut.value=0,we={li:-1,c:0,off:0,lines:rt()},u.bulbs.off=0,u.parols.forEach(_=>{_.off=0}),u.letters.forEach(_=>{_.on=1,_.fl=0}),Y=0,r("#end").hidden=!0,a.className="handa",Ie(_e.idle),S.uniforms.fade.value=0,ae(.8,_=>{S.uniforms.fade.value=_}),le(),Se(),setTimeout(()=>ye==="idle"&&me("Boss ok na? Wag nyo na galawin ha"),1200),r("#light").focus({preventScroll:!0})}async function Se(){let _=O,N=0;for(await ve(.6);_===O&&ye==="idle";){let A=N%3!==2,D=n(Xt([-1,1])*X(60,A?330:190)*(c?.45:1),X(55,A?150:105),-X(A?470:300,A?660:420));ht(D,N++,A?.85:1),await ve(X(.6,1.5))}}function ht(_,N=0,A=1){let D=d?.5:1,[F,H]=Xt([["#ffc04a","#fff0c8"],["#ff3a2a","#ffb030"],["#3aff86","#eafff0"],["#4aa8ff","#f0f8ff"],["#ff4fb0","#ffd0ec"],["#b070ff","#ffe6a0"]]),ie=N%4,oe=ie===0?{n:300*D,v:80,c1:F,trail:5,life:2.3,g:8,drag:1.5,size:2,gain:2.2,gap:.025}:ie===1?{n:230*D,v:86,c1:F,c2:H,trail:16,life:3,g:8,drag:1.25,size:1.6,gain:1.9,gap:.045}:ie===2?{n:190*D,v:62,c1:"#ffb040",c2:"#ffd890",trail:24,life:4.8,g:13,drag:1.75,size:1.4,gain:1.7,gap:.075,core:!1}:{n:150*D,v:92,c1:F,trail:9,life:2.4,g:6,drag:1.3,size:2.1,gain:2.2,flat:.9,core:!1};oe.v*=A,gi(b,C,_,oe),ie===3&&gi(b,C,_,{n:90*D,v:34*A,c1:H,trail:4,life:1.8,size:1.5,gain:2}),b.put(_.x,_.y,_.z,0,0,0,Ft("#fff6e0",2.2),C,.16,0,26*A,0,0,0,0);for(let ce=0;ce<(d?4:8);ce++)u.smoke.put(_,X(7,15)*A,X(3.5,6),2.4,.17,[X(-9,9),X(-5,8),X(-5,5)]);ee.set(...Ft(F).toArray()),Y=Math.max(Y,.75),ge.boom(.6,_),(ie===1||ie===2)&&ge.crackle(ie===2?30:16,1.6,_)}var Et=n(0,0,0),ot=new Zt,Xe=new $e,wt=0,It=0,Ja=0;function Ka(_){requestAnimationFrame(Ka);let N=(_-B)/1e3||0;B=_;let A=Math.min(.05,N),D=A*z;L+=A,C+=D,u.u.t.value=C,N<.2&&(wt+=N,++It===70&&(wt/It>.027&&p>.75&&!window.__lock&&(p=Math.max(.75,p*.82),P()),wt=It=0));for(let et of[...J])et(A);if(q.length){let et=q.filter(St=>St[0]<=L);q=q.filter(St=>St[0]>L),et.forEach(St=>St[2]===O&&St[1]())}qe.sx+=(qe.x-qe.sx)*A*2.5,qe.sy+=(qe.y-qe.sy)*A*2.5;let F=u.rig;if((ye==="idle"||ye==="on"&&!ne.awake)&&(ne.roll=Math.sin(L*.55)*.38),ne.look+=A*30,F.rotation.set(0,ne.yaw,ne.rz),u.pig.G.rotation.x=ne.roll,F.scale.setScalar(ne.s),u.pig.skin.emissiveIntensity=ne.glow,u.pig.tail.emissiveIntensity=ne.glow,u.pig.sleep.visible=!ne.awake,u.pig.wake.visible=ne.awake,ne.awake&&u.pig.pupils.forEach(et=>{et.position.y=.255+Math.sin(ne.look)*.012}),F.updateMatrixWorld(!0),u.tag&&u.tag.visible&&de(),u.flame.material.uniforms.k.value=ne.flame,u.flame.visible=ne.flame>.01,u.flame.visible){let et=ke(),St=F.localToWorld(n(1,0,0)).sub(F.localToWorld(n(0,0,0))).normalize();u.flame.position.copy(et),u.flame.quaternion.setFromUnitVectors(n(0,1,0),St),u.flame.scale.set(1+ne.flame*.5,.5+ne.flame*1.5+X(0,.3),1+ne.flame*.5);let mr=(F.position.y-(F.ly??F.position.y))/Math.max(A,.001)*.45;for(let gr=0;gr<(d?7:16)*ne.flame;gr++){let Zi=X(4,11);for(let Bi=0;Bi<3;Bi++)b.put(et.x+X(-.03,.03),et.y-X(0,.1),et.z+X(-.03,.03),-St.x*Zi+X(-1,1),-St.y*Zi+mr+X(-1,1),-St.z*Zi+X(-1,1),Ft(Xt(re),2.6),C,X(.25,1.1),.9,.045,5,Bi*.012,.3,10)}Math.random()<.8*ne.flame&&u.smoke.put(et.clone().addScaledVector(St,-.7),X(.3,.6),X(2,4.5),4+Math.min(4,F.position.y*.03),.42,[-St.x*2+X(-.4,.4),-St.y*3,X(-.4,.4)])}F.ly=F.position.y,u.L.fire.position.copy(ke()).add(n(.1,-.1,.3)),u.L.fire.intensity=ne.flame*X(5,8),u.smoke.m.uniforms.lp.value.copy(u.L.fire.position),u.smoke.m.uniforms.lc.value.setRGB(.9,.34,.09).multiplyScalar(ne.flame),u.smoke.m.uniforms.lr.value=3.5,Y>.02&&!u.rig.visible&&(u.smoke.m.uniforms.lp.value.copy(F.position),u.smoke.m.uniforms.lc.value.setRGB(.8,.36,.13).multiplyScalar(Y),u.smoke.m.uniforms.lr.value=60);let H=u.bulbs,ie=H.off||0,oe=1-ie/H.count;for(let et=0;et<H.count;et++){let St=et<ie?0:.8+.2*Math.sin(L*2+et*1.7);H.setColorAt(et,Xe.setRGB(.02+2*St,.02+.96*St,.02+.31*St))}H.instanceColor.needsUpdate=!0,u.parols.forEach((et,St)=>{let mr=et.off?0:1;et.m.uniforms.on.value+=(mr-et.m.uniforms.on.value)*Math.min(1,A*14),et.ring.color.copy(et.rc).multiplyScalar(.03+.97*et.m.uniforms.on.value),et.g.rotation.y=Math.sin(L*.5+St)*.22});let ce=0;u.letters.forEach((et,St)=>{let mr=et.on*(et.fl?Math.sin(L*47+St)+Math.sin(L*31)>-.9?.8:.1:1);ce+=mr,et.fm.emissiveIntensity=.3*mr;for(let gr=0;gr<et.n;gr++){let Zi=(Math.floor(L*7)-gr)%4===0?1:.42,Bi=mr*Zi;et.I.setColorAt(gr,Xe.setRGB(.03+2*Bi,.025+1.04*Bi,.02+.32*Bi))}et.I.instanceColor.needsUpdate=!0});let $=.85+.15*Math.sin(L*9)*Math.sin(L*5.3);u.L.coal.intensity=2.6*$,u.L.sign.intensity=5*ce/17,u.L.key.intensity=9+40*oe;let Re=.05+.13*oe+Y*.08+(F.position.y>60?.42:0);Math.abs(Re-(u.ek||0))>.002&&(u.ek=Re,u.mats.forEach((et,St)=>{St.envMapIntensity=et*Re})),Y*=Math.pow(.3,D);let je=u.sky.uniforms.lit.value.setRGB(ee.x,ee.y,ee.z).multiplyScalar(Y*.8);if(u.sea.material.uniforms.lit.value.copy(je),u.sea.material.uniforms.t.value=C,u.sky.uniforms.glow.value=he,u.L.boom.intensity=Y*5,u.clouds.m.uniforms.lc.value.setRGB(1.5*ee.x,1.5*ee.y,1.5*ee.z).multiplyScalar(Y),ne.flame>.3&&F.position.y>200?(u.clouds.m.uniforms.lp.value.copy(F.position),u.clouds.m.uniforms.lc.value.setRGB(.9,.4,.14),u.clouds.m.uniforms.lr.value=60):u.clouds.m.uniforms.lr.value=230,u.clouds.o.visible=ue.p.y>40,u.roof.visible=ue.p.y<260&&ue.p.z>-15,u.baga.visible=u.roof.visible,u.sea.visible=ue.p.y<300,Ja++,u.seaOn=!u.roof.visible||ue.p.y>6||Ja%5===0,m.shadowMap.autoUpdate=!1,m.shadowMap.needsUpdate=u.roof.visible&&ue.p.y<60&&(Ja%3===0||ne.awake),u.ch.visible&&(U.forEach((et,St)=>{et.v.y-=7*D,et.v.multiplyScalar(Math.exp(-.25*D)),et.p.addScaledVector(et.v,D),et.a+=et.va*D,et.b+=et.vb*D,ot.position.copy(et.p),ot.rotation.set(et.a,et.b,0),ot.scale.setScalar(et.s),ot.updateMatrix(),u.ch.setMatrixAt(St,ot.matrix)}),u.ch.instanceMatrix.needsUpdate=!0),we.li>=0&&ye==="on"&&!u.codeDone&&(le(),u.codeDone=we.off>=1),ye!=="on"&&(u.codeDone=!1),lt+=A,Qe){Ke.r=0,Ke.p.copy(ue.p),Ke.l.copy(ue.l),Qe(Ke,lt),Le=Math.min(1,Le+A/pt);let et=s(Le);ue.p.lerpVectors(Be.p,Ke.p,et),ue.l.lerpVectors(Be.l,Ke.l,et),ue.f=h(Be.f,Ke.f,et),ue.r=h(Be.r,Ke.r,et)}let gt=f?0:k;x.position.copy(ue.p).add(Et.set(Math.sin(L*.9)*.006+X(-gt,gt),Math.sin(L*1.3)*.006+X(-gt,gt),0)),x.lookAt(Et.copy(ue.l)),x.rotateZ(ue.r+X(-gt,gt)*.12),Math.abs(x.fov-ue.f)>.01&&(x.fov=ue.f,x.updateProjectionMatrix()),k*=Math.pow(.02,A),x.near=ue.p.y>60?.3:.05,x.updateProjectionMatrix();let Gr=R*p/2/Math.tan(x.fov*Math.PI/360);[b.m,M.m,u.lamp,u.baga.material].forEach(et=>{et.uniforms.px.value=Gr}),b.tick(C),M.tick(C),u.clouds.tick(C),u.smoke.tick(C),S.uniforms.t.value=L%10,S.uniforms.fl.value*=Math.pow(f?1e-6:8e-4,A),S.uniforms.ex.value=h(1.5,1.15,oe*.5+he*.5),g.strength=.29,v.render(A)}addEventListener("pointermove",_=>{qe.x=_.clientX/innerWidth*2-1,qe.y=1-_.clientY/innerHeight*2}),r("#light").addEventListener("click",Oe),r("#revert").addEventListener("click",We),r("#mute").addEventListener("click",_=>{let N=_.currentTarget,A=N.getAttribute("aria-pressed")!=="true";N.setAttribute("aria-pressed",A),N.setAttribute("aria-label",A?"Buksan ang tunog":"Patayin ang tunog"),ge.mute(A)}),r("#share").addEventListener("click",async _=>{let N=_.currentTarget,A=r("#para");if(A.hidden){A.hidden=!1,A.focus(),N.textContent="Ipadala";return}let D=e(A.value),F=location.origin+location.pathname+(D?"?to="+encodeURIComponent(D):""),H={title:"GOODBYE PRODUCTION",text:D?"May paputok para kay "+D+"!":"Huwag mag-deploy ng December 31.",url:F};try{navigator.share?await navigator.share(H):(await navigator.clipboard.writeText(F),N.textContent="Nakopya ang link",setTimeout(()=>{N.textContent="Ipadala"},1800))}catch{}}),r("#bug").addEventListener("keydown",_=>{_.key==="Enter"&&(_.preventDefault(),Oe())}),t&&(r("#go p").textContent="Para kay "+t+". Huwag mag-deploy ng December 31.");var dr=0,Er=-1,pr=!1,Pi=0,pa=null,Ki=null,bi={x:0,y:-24.7,z:-67};function ci(_,N,A,{stripe:D,w:F=512,h:H=256,size:ie=92,news:oe}={}){let ce=document.createElement("canvas");ce.width=F,ce.height=H;let $=ce.getContext("2d");if($.fillStyle=_,$.fillRect(0,0,F,H),oe){$.fillStyle="rgba(40,30,25,.55)";for(let je=10;je<H;je+=11)for(let gt=6;gt<F;gt+=X(14,46))$.fillRect(gt,je,X(8,34),3)}if(D){$.fillStyle=D;for(let je=-H;je<F+H;je+=64)$.beginPath(),$.moveTo(je,0),$.lineTo(je+30,0),$.lineTo(je+30+H*.5,H),$.lineTo(je+H*.5,H),$.fill()}if(A){$.fillStyle=N,$.fillRect(0,14,F,8),$.fillRect(0,H-22,F,8),$.font=ie+'px "Bowlby One",Impact,sans-serif',$.textAlign="center",$.textBaseline="middle",$.lineWidth=14,$.strokeStyle=_;for(let je of[.25,.75])$.strokeText(A,F*je,H/2,F*.46),$.fillText(A,F*je,H/2,F*.46)}let Re=new hr(ce);return Re.colorSpace=jt,Re.anisotropy=4,new Wi({map:Re,roughness:.5,clearcoat:.35})}var ts=(_,N)=>new zr(new Sr(Array.from({length:33},(A,D)=>new V(Math.cos(D/32*ri)*_,Math.sin(D/32*ri)*_,0))),64,N,8),fr=(_,N,A,D=.5,F=1.5)=>{let H=[new V(_,N,A),new V(_+D*.2,N+F*.5,A),new V(_+D,N+F,A+.1)];return{m:pe(new zr(new Sr(H),16,.07,6),Ge("#4f8a4a",.8)),tip:[_+D,N+F,A+.1]}};function Ti(..._){let N=new Ct;return _.forEach(A=>N.add(A)),N}var fa=()=>Ge("#c9a36a",.75),Hr=[{id:"lusis",n:"Lusis",make(){let _=new Ct,N=[];_.add(pe(new ut(1.9,1.35,2.3,32),Ge("#a8482a",.7),[0,1.15,0]),pe(new ut(2.05,2.05,.35,32),Ge("#8a3820",.7),[0,2.25,0]));for(let A=0;A<5;A++){let D=(A-2)*.24,F=new Ct;F.position.set((A-2)*.45,2.2,A%2*.5-.2),F.rotation.z=-D;let H=new ut(.15,.15,6,10);H.translate(0,3,0);let ie=pe(H,Ge("#8d8f98",.55,{metalness:.5}),[0,2.4,0]);F.add(pe(new ut(.05,.05,8.2,8),Ge("#b9bcc6",.35,{metalness:.8}),[0,4.1,0]),ie),_.add(F),N.push({r:F,coat:ie})}return{g:_,rods:N,tip:[0,10.6,0]}},async run(_,N){ge.hiss(!0),await ze(6.5,d?200:420,N,(A,D)=>{for(let F=0;F<D;F++){let H=Math.random()*5|0,{r:ie,coat:oe}=_.rods[H];oe.scale.y=Math.max(.02,1-A);let ce=ie.localToWorld(new V(0,2.4+6*(1-A),0)),$=X(0,ri),Re=X(4,13);Fi(ce,Math.cos($)*Re,Math.sin($)*Re,X(-5,5),Xt(["#fff3c8","#ffd77a","#ffb648"]),X(.25,.6),X(.5,.95),5,2.6,4,.02)}w("#ffd890",1.1),Math.random()<.35&&ge.tick()}),ge.hiss(!1)},say:"Lusis muna, pang good boy"},{id:"fountain",n:"Fountain",make(){let _=fr(0,7.6,0,.4,1);return{g:Ti(pe(new ut(.55,2.9,7.4,40),ci("#c3122b","#ffd24a","FOUNTAIN",{size:70}),[0,3.9,0]),pe(new ut(3.1,3.3,.5,40),Ge("#ffc81e",.35,{metalness:.4}),[0,.25,0]),pe(new ut(.5,.6,.5,24),Ge("#ffc81e",.35,{metalness:.4}),[0,7.6,0]),_.m),fuse:_.m,tip:_.tip}},async run(_,N){ge.hiss(!0),ge.roar(!0);let A=[["#ffd060","#ffb030"],["#ff5a3a","#ffd0a0"],["#5affa0","#eafff0"],["#ffffff","#ffe27a"]];await ze(7,d?230:460,N,(D,F)=>{let H=s(l(D*7))*s(l((1-D)*7)),ie=A[Math.min(3,D*4|0)];for(let oe=0;oe<F;oe++)Fi(pi(0,8,0),X(-5.5,5.5),X(17,33)*(.3+.7*H),X(-4,4),Xt(ie),X(.9,1.7),X(.4,.75),15,.45,4,.035);w(ie[0],1.3*H),Math.random()<.12&&Za(pi(0,9,0),3,.1)}),ge.roar(!1),ge.hiss(!1),N()&&ge.crackle(24,1,pi(0,8,0))},say:"Ganda! Parang demo na walang bug"},{id:"trompillo",n:"Trompillo",make(){let _=new Ct;_.position.set(0,7.6,.9),_.add(pe(ts(3,.16),Ge("#ffc81e",.35,{metalness:.5})),pe(new ut(.5,.5,.6,24),Ge("#c3122b",.4),[0,0,0],[Math.PI/2,0,0]));let N=ci("#1f7a4a","#ffe27a","",{stripe:"#ffd24a"});for(let A=0;A<4;A++){let D=A/4*ri;_.add(pe(new ut(.08,.08,3,8),fa(),[Math.cos(D)*1.5,Math.sin(D)*1.5,0],[0,0,D-Math.PI/2]),pe(new ut(.42,.42,2.5,20),N,[Math.cos(D)*3,Math.sin(D)*3,0],[0,0,D]))}return{g:Ti(pe(new Jt(.55,8.6,.55),Ge("#6b4426",.8),[0,4.3,0]),pe(new Jt(4,.5,2.2),Ge("#6b4426",.8),[0,.25,0]),_),w:_,tip:[3,7.6,1.4]}},async run(_,N){ge.hiss(!0);let A=0;se("sine",500,1500,6.8,.05),await ze(7,d?240:480,N,(D,F,H)=>{A=17*s(l(D*5))*(.25+.75*s(l((1-D)*5))),_.w.rotation.z-=A*H;for(let ie=0;ie<F;ie++){let oe=_.w.rotation.z+(Math.random()*4|0)/4*ri+X(0,A*H),ce=Math.cos(oe),$=Math.sin(oe),Re=6+A*X(.8,1.5);Fi(pi(ce*3.3,7.6+$*3.3,1.4),$*Re+ce*6,-ce*Re+$*6,X(-1.5,1.5),Xt(D<.5?["#ffd060","#ffb030","#fff0c8"]:["#ff5ac8","#ffd060","#7ad0ff"]),X(.5,1.1),X(.4,.7),7,1.3,4,.025)}w(D<.5?"#ffc060":"#ff8ad0",1.2)}),ge.hiss(!1)},say:"Umiikot parang spinner ng CI"},{id:"kwitis",n:"Kwitis",make(){let _=new Ct,N=fr(0,4.6,.3,.7,-1);_.add(pe(new ut(.62,.62,3.8,28),ci("#c3122b","#ffd24a","KWITIS",{size:80}),[0,6.6,0]),pe(new ut(0,.85,1.7,28),Ge("#ffc81e",.35,{metalness:.4}),[0,9.35,0]),pe(new ut(.11,.11,9.4,8),fa(),[.6,4.2,-.2]),N.m);let A=Ge("#1f6b3a",.12,{transparent:!0,opacity:.75,clearcoat:1});return{g:Ti(pe(new ut(1.15,1.15,2.8,28),A,[.6,1.4,-.2]),pe(new ut(.45,1.15,1,28),A,[.6,3.3,-.2]),_),fly:_,fuse:N.m,tip:N.tip}},async run(_,N){for(let A=0;A<3&&N();A++){let D=n(X(-1,1)*(c?24:85),X(48,82),-210),F=pi(0,2,0);if(_.g.visible=!0,_.fly.visible=!0,A&&await Ve(_,N,.5),!N()||(te(1.3),await ae(1.25,H=>{if(!N())return;let ie=Math.pow(H,1.7),oe=F.clone().lerp(D,ie);oe.x+=Math.sin(H*20)*.5,_.fly.position.copy(oe).sub(F),_.fly.rotation.x=-.75*H,_.fly.rotation.z=-(D.x-F.x)/140*H,_.fly.scale.setScalar(1+ie);for(let ce=0;ce<(d?6:12);ce++)Fi(oe,X(-3,3),X(-16,-5),X(-3,3),Xt(["#ffe0a0","#ffb040"]),X(.4,.9),X(.5,.9)*(1+ie*2),6,1.4,3,.03);H<.35&&w("#ffc070",1.2)}),_.fly.visible=!1,_.fly.position.set(0,0,0),_.fly.rotation.set(0,0,0),_.fly.scale.setScalar(1),!N()))return;ht(D,A,.62),ge.boom(1,D.clone().multiplyScalar(.4)),di(60),await ve(1.1)}},say:"Yan ang deploy na umaangat"},{id:"roman",n:"Roman Candle",make(){let _=fr(0,9.9,0,.4,.9);return{g:Ti(pe(new ut(.85,.85,9.6,32),ci("#23368f","#ffe27a","ROMAN CANDLE",{stripe:"#c3122b",size:56,h:512}),[0,5,0]),pe(new ut(.9,.9,.4,32),Ge("#ffc81e",.35),[0,9.7,0]),pe(new Jt(1.5,2.1,2.4),Ge("#8b8680",.95),[-1.65,1.05,0]),pe(new Jt(1.5,2.1,2.4),Ge("#8b8680",.95),[1.65,1.05,0]),_.m),fuse:_.m,tip:_.tip}},async run(_,N){let A=["#ff4a3a","#5affa0","#5ab4ff","#ffd24a","#ff6ad0","#b98cff","#ffffff","#ff8a2a"];for(let D=0;D<10&&N();D++){let F=A[D%8],H=pi(0,10,0),ie=[X(-7,7),46,-X(8,16)];Q(),_.g.position.y=.05;for(let ce=0;ce<16;ce++)b.put(H.x,H.y,H.z,...ie,Ft(F,2.4),C,1.05,.45,ce?1:1.9,13,ce*.022,.3,6);for(let ce=0;ce<24;ce++)Fi(H,X(-5,5),X(8,24),X(-4,4),"#ffc060",X(.2,.5),.45,10,1.5,2,.03);w(F,1.6);let oe=O;setTimeout(()=>{if(oe!==O)return;let ce=1,$=(1-Math.exp(-.45*ce))/.45,Re=H.clone().add(n(ie[0]*$,ie[1]*$-13*(ce/.45-$/.45),ie[2]*$));gi(b,C,Re,{n:d?45:90,v:20,c1:F,c2:"#fff6e0",trail:5,life:1.1,g:7,drag:1.7,size:.9,gain:2.1}),ge.pop(.8,Re)},1e3),await ve(D<8?.55:.2)}await ve(1)},say:"Sampung commit, sunod-sunod"},{id:"sinturon",n:"Sinturon ni Hudas",make(){let _=new Ct,N=[],A=fa(),D=Ge("#d3122c",.5,{clearcoat:.4}),F=Ge("#ffc81e",.45),H=new ut(.24,.24,1.05,12),ie=[];_.add(pe(new ut(.26,.3,11,14),A,[-6,5.5,0]),pe(new ut(.26,.3,11,14),A,[6,5.5,0]),pe(new ut(.24,.24,13.4,14),A,[0,10.7,0],[0,0,Math.PI/2]));for(let ce=0;ce<52;ce++){let $=ce/51,Re=-5.2+$*10.4,je=9.9-4.6*Math.pow(Math.abs(Math.sin($*Math.PI*2)),.8);ie.push(new V(Re,je,.1));for(let gt of[-1,1])N.push(pe(H,ce%6===5?F:D,[Re+gt*.17,je-.35,.1+gt*.18],[0,0,gt*.5]))}_.add(pe(new zr(new Sr(ie),150,.07,6),Ge("#3d6b3a",.8))),N.forEach(ce=>_.add(ce));let oe=pe(new ut(.85,.85,2.6,24),ci("#c3122b","#ffd24a","2026",{size:90}),[5.2,8.2,.1]);return _.add(oe),{g:_,b:N,big:oe,tip:[-5.2,10,.4]}},async run(_,N){for(let A=0;A<52&&N();A++){let D=_.b[A*2],F=_.b[A*2+1],H=D.getWorldPosition(n(0,0,0));D.visible=F.visible=!1;for(let ie=0;ie<(d?10:18);ie++)Fi(H,X(-15,15),X(-10,16),X(-9,9),Xt(["#fff0c8","#ffc050","#ff4a30"]),X(.15,.45),X(.35,.7),12,2,2,.02);b.put(H.x,H.y,H.z,0,0,0,Ft("#fff0d0",2.2),C,.09,0,5,0,0,0,0),ga(H,3,["#ff2a3a","#ff5a4a"]),ge.pop(X(.35,.7),H),A%4===0&&Za(H,3,.16),w("#ffc070",X(.8,1.8)),W(.03),A%3===0&&di(15),await ve(Math.max(.035,.11-A*.0016))}N()&&(await ve(.35),N()&&(_.big.visible=!1,Ne(_.big.getWorldPosition(n(0,0,0)),1.2,["#ffd060","#ff4a30"]),ga(pi(5,8,0),60,["#ff2a3a","#ffd24a"])))},say:"Ubos ang 2026. Next!"},{id:"bawang",n:"Bawang",make(){let _=ci("#d9bd8b","#8a2a1a","",{news:!0}),N=new Ct,A=new $t(3,40,28),D=A.attributes.position;for(let H=0;H<D.count;H++){let ie=D.getX(H),oe=D.getY(H),ce=D.getZ(H),$=Math.atan2(ce,ie),Re=1+.07*Math.cos($*6)*(1-Math.abs(oe)/3.2),je=oe>1.6?1-(oe-1.6)*.28:1;D.setXYZ(H,ie*Re*je,oe*.86+(oe>1.6?(oe-1.6)*.9:0),ce*Re*je)}A.computeVertexNormals();let F=fr(0,5.6,0,.9,1.8);return N.add(pe(A,_,[0,2.6,0]),pe(new ut(.75,.5,1.5,16),_,[0,5.8,0]),pe(new ut(.62,.62,.35,20),Ge("#c3122b",.6),[0,5.35,0]),F.m),{g:N,fuse:F.m,tip:F.tip,wait:1.7}},async run(_,N){_.g.visible=!1,Ne(pi(0,3,0),1.5,["#fff0c8","#ffb040"]),ga(pi(0,3,0),90,["#e8d0a0","#fff0d0"]),S.uniforms.fl.value=.55,W(.3),di([250]),await ve(1.6)},say:"Aray ko! Bilang daliri... sampu pa!"},{id:"triangulo",n:"Triangulo",make(){let _=fr(0,6,0,.7,1.6);return{g:Ti(pe(new ut(3.7,3.7,1.7,3),ci("#e6dcc6","#c3122b","",{news:!0}),[0,2.1,0],[Math.PI/2,Math.PI,0]),pe(new ut(1.3,1.3,1.8,3),Ge("#c3122b",.55),[0,2.1,.03],[Math.PI/2,Math.PI,0]),_.m),fuse:_.m,tip:_.tip,wait:1.3}},async run(_,N){for(let A=0;A<3&&N();A++){let D=(A-1)*5;A===0&&(_.g.visible=!1),Ne(pi(D,3,0),1,A===1?["#ff6a4a","#ffd060"]:["#fff0c8","#ffd060"]),ga(pi(D,3,0),40,["#fff6e0","#e8dcc0"]),W(.14),di(90),await ve(.42)}await ve(.8)},say:"Tatlong sulok, tatlong putok"},{id:"whistle",n:"Whistle Bomb",make(){let _=new Ct,N=fr(0,.9,1,.6,-.5);_.add(pe(new ut(1,1,5,30),ci("#5b2a9a","#ffe27a","WHISTLE",{size:78}),[0,3.8,0]),pe(new ut(0,1.15,2,30),Ge("#ffc81e",.35,{metalness:.4}),[0,7.3,0]),N.m);for(let A=0;A<3;A++){let D=A/3*ri+.5;_.add(pe(new Jt(1.5,1.9,.14),Ge("#d3122c",.45),[Math.cos(D)*1.5,1.6,Math.sin(D)*1.5],[0,-D,0]))}return{g:Ti(pe(new ut(1.8,2.1,.6,30),Ge("#444a55",.5,{metalness:.6}),[0,.3,0]),_),fly:_,fuse:N.m,tip:N.tip}},async run(_,N){ge.whistle(1.7);let A=n(0,0,0);await ae(1.75,D=>{if(!N())return;let F=D*D,H=5*Math.sin(D*Math.PI);_.fly.position.set(Math.cos(D*22)*H-H*.2,F*38,Math.sin(D*22)*H),_.fly.rotation.y=D*40,_.fly.rotation.z=Math.sin(D*22)*.25,A.copy(ma()).add(_.fly.position);for(let ie=0;ie<(d?7:14);ie++)Fi(A,X(-4,4),X(-14,-4),X(-4,4),Xt(["#d0a0ff","#ffe0ff","#ffd060"]),X(.4,1),X(.4,.8),6,1.2,4,.03);w("#c090ff",1.3*(1-D))}),_.fly.visible=!1,N()&&(A.y+=4,gi(b,C,A,{n:d?110:220,v:36,c1:"#b070ff",c2:"#fff0ff",trail:9,life:1.7,g:8,drag:1.6,size:1.3,gain:2.2}),Ne(A,1.3,["#ffffff","#d0a0ff"]),ge.crackle(40,1.6,A),di([160]),await ve(1.6))},say:"Narinig yan hanggang kabilang barangay"},{id:"paru",n:"Paru-paro",make(){let _=new Ct,N=ci("#e0338a","#ffe27a","",{stripe:"#ffd24a"}),A=ci("#2a8ad0","#ffe27a","",{stripe:"#ffffff"}),D=new $t(1,28,16);for(let F of[-1,1])_.add(pe(D,N,[F*2.5,.3,-.8],[0,F*.45,F*.22],[2.5,.16,1.5]),pe(D,A,[F*1.9,.2,1.3],[0,-F*.5,F*.18],[1.8,.14,1.1]));return _.add(pe(new ut(.42,.42,4.4,22),Ge("#c3122b",.45),[0,.4,0],[Math.PI/2,0,0]),pe(new $t(.5,18,14),Ge("#ffc81e",.4),[0,.4,-2.3])),_.position.y=3.6,_.rotation.x=.75,{g:Ti(pe(new ut(1.5,1.8,2.6,28),Ge("#444a55",.5,{metalness:.6}),[0,1.3,0]),_),fly:_,home:[0,3.6,0],tip:[0,2.6,2]}},async run(_,N){se("sawtooth",160,620,2.7,.07),ge.hiss(!0);let A=n(0,0,0);if(await ae(2.8,H=>{if(!N())return;_.fly.position.set(Math.sin(H*15)*(3+H*7),3.6+H*H*34,Math.cos(H*11)*4*H),_.fly.rotation.set(.2,H*60,Math.sin(H*18)*.4),A.copy(ma()).add(_.fly.position);let ie=H*60;for(let oe=0;oe<(d?8:16);oe++){let ce=ie+Xt([0,Math.PI])+X(-.3,.3),$=X(8,17);Fi(A,Math.cos(ce)*$,X(-3,3),Math.sin(ce)*$,Xt(H<.5?["#5affa0","#eafff0"]:["#ff6ad0","#ffe0f4"]),X(.4,.9),X(.4,.8),7,1.5,4,.028)}w(H<.5?"#7affb0":"#ff8ad0",1.2*(1-H*.6))}),ge.hiss(!1),_.fly.visible=!1,!N())return;let D=[],F=d?170:320;for(let H=0;H<F;H++){let ie=H/F*Math.PI*4,oe=Math.exp(Math.sin(ie))-2*Math.cos(4*ie)+Math.pow(Math.sin((2*ie-Math.PI)/24),5);D.push([Math.sin(ie)*oe*5.2,Math.cos(ie)*oe*5.2])}Lt(A,D,"#ff6ad0","#7ad0ff",1.1),ge.boom(.8,A),ge.crackle(24,1.4,A),w("#ff8ad0",2),Y=Math.max(Y,.5),ee.set(1,.4,.8),await ve(2)},say:"Lumipad na parang intern sa Friday"},{id:"cake",n:"25 Shots",make(){let _=new Ct,N=Ge("#1a1214",.9),A=Ge("#c3122b",.5),D=new ut(.5,.5,.9,18),F=new ut(.38,.38,.06,18),H=fr(3.3,3.4,2.4,.8,.9);_.add(pe(new Jt(7,4.4,7),ci("#c3122b","#ffd24a","25 SHOTS",{size:74}),[0,2.2,0]));for(let ie=0;ie<5;ie++)for(let oe=0;oe<5;oe++)_.add(pe(D,A,[(ie-2)*1.25,4.75,(oe-2)*1.25]),pe(F,N,[(ie-2)*1.25,5.2,(oe-2)*1.25]));return _.add(H.m),_.rotation.y=-.35,{g:_,fuse:H.m,tip:[3.6,4.4,3.4]}},async run(_,N){let A=["#ff4a3a","#ffd24a","#5affa0","#5ab4ff","#ff6ad0"];for(let D=0;D<25&&N();D++){let F=D/5|0,H=(F%2?4-D%5:D%5)-2,ie=A[F],oe=pi(H*1.2,5.4,0),ce=[H*(c?5.5:11),D>19?56:49,-14];Q(),W(.03);for(let Re=0;Re<14;Re++)b.put(oe.x,oe.y,oe.z,...ce,Ft("#ffd890",2),C,.95,.5,Re?.8:1.3,13,Re*.026,.6,5);w("#ffc070",1.5);let $=O;setTimeout(()=>{if($!==O)return;let Re=(1-Math.exp(-.45))/.5,je=oe.clone().add(n(ce[0]*Re,ce[1]*Re-13*(.9/.5-Re/.5),ce[2]*Re));gi(b,C,je,{n:d?55:120,v:D>19?34:26,c1:ie,c2:"#fff6e0",trail:d?5:7,life:D>19?2:1.4,g:7,drag:1.6,size:1.05,gain:2.1}),ge.boom(D>19?.7:.35,je),D%5===4&&ge.crackle(18,1,je),Y=Math.max(Y,.25),ee.set(...Ft(ie).toArray())},900),await ve(D>19?.08:D%5===4?.42:.17)}await ve(1.9)},say:"25 shots, zero rollback"},{id:"torotot",n:"Torotot",make(){let _=new Ct;_.add(pe(new ut(2.5,.3,8.4,40,1,!0),(()=>{let A=ci("#ff5ac8","#ffe27a","2027",{stripe:"#ffd24a",size:80});return A.side=Kt,A})(),[0,0,0]),pe(new ut(.34,.3,1.1,20),Ge("#ffc81e",.3,{metalness:.5}),[0,-4.6,0]));let N=pe(ts(2.5,.16),Ge("#ffc81e",.3,{metalness:.5}),[0,4.2,0],[Math.PI/2,0,0]);return _.add(N),_.position.set(0,5.4,0),_.rotation.z=-.75,{g:Ti(pe(new ut(.22,.22,4,12),fa(),[-1.4,2,0]),pe(new ut(1.7,1.9,.5,30),Ge("#6b4426",.8),[-1.4,.25,0]),_),h:_,tip:null}},async run(_,N){for(let A=0;A<2&&N();A++)ge.torotot(),await ze(1.15,d?90:200,N,(D,F)=>{let H=1+.09*Math.sin(D*46);_.h.scale.setScalar(H);for(let ie=0;ie<F;ie++)Fi(pi(3,8.6,0),X(8,26),X(6,24),X(-7,7),Xt(["#ff4a5a","#ffd24a","#5affa0","#5ab4ff","#ff6ad0"]),X(1.2,2.4),X(.5,.9),11,1.6,1,0)}),_.h.scale.setScalar(1),await ve(.5)},say:"Yan ang ligtas boss, 10/10 daliri!"}],ma=()=>new V(bi.x,u.st?u.st.position.y:bi.y,bi.z),pi=(_,N,A)=>ma().add(n(_,N,A));function Fi(_,N,A,D,F,H,ie,oe=8,ce=1.2,$=3,Re=.03){let je=Ft(F,2);for(let gt=0;gt<$;gt++)b.put(_.x,_.y,_.z,N,A,D,je,C,H,ce,ie,oe,gt*Re,.45,7)}function Za(_,N,A=.14){for(let D=0;D<(d?Math.ceil(N/2):N);D++)u.smoke.put(_,X(1.5,3.2),X(1.8,3.6),2.4,A,[X(-4,4),X(1,6),X(-3,3)])}function ga(_,N,A){for(let D=0;D<N;D++)b.put(_.x,_.y,_.z,X(-22,22),X(2,30),X(-14,14),Ft(Xt(A),1.1),C,X(1.4,3),2.2,X(.5,.9),9,0,.9,4)}function w(_,N){Pi=Math.max(Pi,N),pa=_}function W(_){k=Math.max(k,_),clearTimeout(W.t),W.t=setTimeout(()=>{k=0},130)}function se(_,N,A,D,F){ge.ac&&ge.osc(ge.ac.currentTime,_,N,A,D,F,[ge.bus],.15)}function te(_){ge.ac&&ge.nz(ge.ac.currentTime,_,"bandpass",900,4600,.55,[ge.bus,ge.wet])}function Q(){ge.ac&&(ge.nz(ge.ac.currentTime,.16,"lowpass",1100,160,.9,[ge.bus,ge.wet]),ge.osc(ge.ac.currentTime,"sine",150,48,.18,.5,[ge.bus]))}function Ne(_,N,A){b.put(_.x,_.y,_.z,0,0,0,Ft("#fff6e0",2.6),C,.13,0,26*N,0,0,0,0),gi(b,C,_,{n:Math.round((d?90:190)*N),v:34*N,c1:A[0],c2:A[1],trail:5,life:.9,g:11,drag:2.4,size:.85,gain:2.2,gap:.02}),Za(_,Math.round(9*N),.3),w(A[0],3.2*N),Y=Math.max(Y,.45*N),ee.set(1,.7,.4),ge.boom(N,_)}async function ze(_,N,A,D){let F=0;await ae(_,(H,ie)=>{if(!A())return;F+=N*Math.min(ie,.05);let oe=F|0;F-=oe,D(H,oe,ie)})}async function Ve(_,N,A=1){ge.hiss(!0),_.fuse&&(_.fuse.visible=!0),await ae(A,()=>{if(!N()||!_.tip)return;let D=_.g.localToWorld(new V(..._.tip));for(let F=0;F<(d?3:6);F++)Fi(D,X(-6,6),X(-2,9),X(-5,5),Xt(["#fff0c8","#ffb648"]),X(.12,.35),X(.28,.5),8,2.5,2,.02);w("#ffc070",.55)}),N()&&ge.hiss(!1),_.fuse&&(_.fuse.visible=!1)}function Je(){if(u.st)return u.st;bi.z=c?-67:-58;let _=new Ct,N=fa(),A=Ge("#5a3c22",.9);_.position.set(bi.x,bi.y,bi.z);for(let oe=0;oe<5;oe++)_.add(pe(new ut(.72,.72,25,16),N,[0,-1.15,-4.2+oe*2.1],[0,0,Math.PI/2]));for(let oe=0;oe<12;oe++)_.add(pe(new Jt(1.92,.34,10.4),Ge(Xt(["#7a4f2c","#6d4526","#875a34"]),.82),[-11+oe*2,-.18,0]));for(let oe of[-9,0,9])_.add(pe(new Jt(.35,.4,10.6),A,[oe,-.55,0]));let D=[[-11.4,-4.6],[11.4,-4.6]],F=["#ff5a3a","#ffd24a","#5affa0","#5ab4ff","#ff6ad0"];for(let[oe,ce]of D)_.add(pe(new ut(.16,.2,12.5,10),N,[oe,6,ce]));let H=new $t(.24,12,10),ie=[];for(let oe=0;oe<=22;oe++){let ce=oe/22,$=-11.4+ce*22.8,Re=12-3.2*4*ce*(1-ce)*.5;ie.push(new V($,Re,-4.6)),oe&&oe<22&&_.add(pe(H,new yi({color:Ft(F[oe%5],2.1)}),[$,Re-.3,-4.6]))}_.add(pe(new zr(new Sr(ie),60,.05,5),Ge("#101010",.7)));for(let oe=0;oe<13;oe++)_.add(pe(H,new yi({color:Ft("#ffb648",2)}),[-11.7+oe*1.95,.12,5]));return _.visible=!1,u.st=_,u.S.add(_),_}function dt(_){dr++,ge.hiss(!1),ge.roar(!1),vt(!1);let N=Je();Ki&&(N.remove(Ki.g),Ki.g.traverse(F=>{F.geometry&&F.geometry.dispose()})),Er=_,Ki=Hr[_].make(),N.add(Ki.g);let A=Ki.g,D=dr;ae(.45,F=>{if(dr===D){let H=1-Math.pow(1-F,3);A.scale.setScalar(Math.max(.01,H*(1+.25*Math.sin(F*Math.PI))))}}),r("#mga").querySelectorAll("button").forEach((F,H)=>{F.setAttribute("aria-checked",H===_),F.tabIndex=H===_?0:-1,H===_&&F.parentNode.scrollTo({left:F.offsetLeft-(F.parentNode.clientWidth-F.offsetWidth)/2,behavior:"smooth"})})}function vt(_){let N=r("#sindi");N.setAttribute("aria-pressed",_),N.textContent=_?"patayin":"sindihan"}async function Rt(){if(!pr)return;if(ge.init(),r("#sindi").getAttribute("aria-pressed")==="true"){dt(Er),ge.fizzle(),Za(pi(0,6,0),4,.2);return}let _=++dr,N=O,A=Hr[Er],D=Ki,F=()=>dr===_&&O===N;if(vt(!0),me(""),Ki.g.scale.setScalar(1),D.tip&&await Ve(D,F,D.wait||.9),!F()||(await A.run(D,F),!F())||(me(A.say),await ve(.7),!F()))return;dt(Er);let H=dr;await ve(2.4),O===N&&dr===H&&me("")}async function tt(_,N=3.6){if(await ve(N),_!==O||pr)return;let A=Je(),D=u.L,F=["fill","rim","rim2"];pr=!0,A.visible=!0,u.lo||(u.lo=F.map($=>[D[$].position.clone(),D[$].intensity,D[$].distance,D[$].color.clone()]));let H=($,Re,je,gt)=>{$.position.set(bi.x+Re[0],bi.y+Re[1],bi.z+Re[2]),$.intensity=je,$.distance=90,$.color.set(gt)};H(D.fill,[-9,15,17],980,"#ffd0a0"),H(D.rim,[11,13,-9],520,"#8a7aff"),H(D.rim2,[0,9,6],0,"#ffc070");let ie=0;J.add($=>{ie+=$,A.position.y=bi.y+Math.sin(ie*.8)*.18,A.rotation.z=Math.sin(ie*.6)*.012,A.rotation.x=Math.sin(ie*.7+1)*.008,Pi*=Math.pow(.004,$),D.rim2.intensity=Pi*900*(.8+.4*Math.random()),pa&&D.rim2.color.set(pa)}),u.rig.position.copy(ma()).y+=6,Ie(_e.show,1.8),r("#end").classList.add("tinda"),r("#tinda").hidden=!1,a.classList.add("tinda"),dt(0),r("#sindi").focus({preventScroll:!0}),me("Boss, pili ka ng paputok!");let ce=O;await ve(3),ce===O&&r("#sindi").getAttribute("aria-pressed")!=="true"&&me("")}function Pt(){dr++,pr=!1,Pi=0,k=0,r("#end").classList.remove("tinda"),r("#tinda").hidden=!0,u.st&&(u.st.visible=!1),u.lo&&["fill","rim","rim2"].forEach((_,N)=>{let A=u.L[_],[D,F,H,ie]=u.lo[N];A.position.copy(D),A.intensity=F,A.distance=H,A.color.copy(ie)})}_e.show=(_,N)=>{_.p.set(Math.sin(N*.16)*1.6+qe.sx*2.2,Ci+(c?8.5:6.6)+Math.sin(N*.4)*.2+qe.sy*.8,-22),_.l.set(qe.sx*-4,Ci+(innerHeight<=480?18:c?51:50),-330),_.f=innerHeight<=480?74:c?67:65,_.r=Math.sin(N*.3)*.003},Hr.forEach((_,N)=>{let A=document.createElement("button");A.type="button",A.setAttribute("role","radio"),A.setAttribute("aria-checked","false"),A.tabIndex=N?-1:0,A.textContent=_.n,A.addEventListener("click",()=>{ge.init(),dt(N),me("")}),r("#mga").append(A)}),r("#mga").addEventListener("keydown",_=>{let N={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[_.key];N&&(_.preventDefault(),dt((Er+N+Hr.length)%Hr.length),r("#mga").children[Er].focus({preventScroll:!0}))}),r("#sindi").addEventListener("click",Rt),r("#mga").addEventListener("wheel",_=>{let N=_.currentTarget;N.scrollWidth>N.clientWidth&&Math.abs(_.deltaY)>Math.abs(_.deltaX)&&(_.preventDefault(),N.scrollLeft+=_.deltaY)},{passive:!1});var Bt=-9,Nt=-9;function Lt(_,N,A,D,F=2.6){let H=[Ft(A,2.1),Ft(D,2.1)];N.forEach(([ie,oe],ce)=>{for(let $ of[1,.93])b.put(_.x,_.y,_.z,ie*$*2.6,oe*$*2.6,X(-2,2),H[ce%2],C,X(2,2.5),2.6,F*($<1?.7:1),3,0,.7,4)})}function kt(_,N){let A=[];if(N===1){for(let D=0;D<150;D++){let F=D/150*ri,H=16*Math.pow(Math.sin(F),3),ie=13*Math.cos(F)-5*Math.cos(2*F)-2*Math.cos(3*F)-Math.cos(4*F);A.push([H*1.9,ie*1.9])}Lt(_,A,"#ff3a6a","#ffb0d0")}else if(N===4){let D=[];for(let F=0;F<10;F++){let H=Math.PI/2+F*Math.PI/5,ie=F%2?14:34;D.push([Math.cos(H)*ie,Math.sin(H)*ie])}D.forEach((F,H)=>{let ie=D[(H+1)%10];for(let oe=0;oe<16;oe++)A.push([F[0]+(ie[0]-F[0])*oe/16,F[1]+(ie[1]-F[1])*oe/16])}),Lt(_,A,"#ffe27a","#ffffff")}else if(N===3){for(let D=0;D<110;D++){let F=D/110*ri;A.push([Math.cos(F)*32,Math.sin(F)*32]),A.push([Math.cos(F)*17,Math.sin(F)*17])}Lt(_,A,"#3affc0","#b070ff")}else if(N===5){for(let D=0;D<200;D++){let F=D*.19,H=D/200*36;A.push([Math.cos(F)*H,Math.sin(F)*H]),A.push([-Math.cos(F)*H,-Math.sin(F)*H])}Lt(_,A,"#b070ff","#8ff5ff"),ge.crackle(50,2,_)}else N===2?(gi(b,C,_,{n:d?90:170,v:52,c1:"#ffb040",c2:"#ffd890",trail:26,life:4.6,g:12,drag:1.75,size:2.2,gain:1.9,gap:.075,core:!1}),ge.crackle(30,2,_)):gi(b,C,_,{n:d?170:300,v:66,c1:"#ff3a2a",c2:"#ffd23a",trail:8,life:2.4,g:7,drag:1.5,size:2.5,gain:2.2,gap:.03})}function nt(_,N){let A=null,D=1e9;if(u.parols.forEach((Re,je)=>{let gt=Re.g.getWorldPosition(n(0,0,0)).project(x),Gr=(gt.x+1)/2*innerWidth,et=(1-gt.y)/2*innerHeight,St=Math.hypot(Gr-_,et-N);gt.z<1&&St<D&&(D=St,A={p:Re,k:je,v:gt})}),!A||D>Math.max(44,innerWidth*.05))return!1;let{p:F,k:H}=A,ie=performance.now();if(ie-(F.t||0)<900)return!0;F.t=ie,Bt=L-Nt>0?L:Bt,Nt=L+3.4,ge.init(),di(25);let oe=F.g.getWorldPosition(n(0,0,0)),ce=n(Math.max(-1,Math.min(1,oe.x/4.6))*(c?24:80),c?78:74,-200),$=O;xe(oe,60,2.2,.035,.8),F.off=1,setTimeout(()=>{$===O&&(F.off=0)},450);for(let Re=0;Re<40;Re++){let je=.8;b.put(oe.x,oe.y,oe.z,(ce.x-oe.x)/je*1,(ce.y-oe.y)/je,(ce.z-oe.z)/je,Ft("#ffd9a0",1.5),C,je,.01,1.1,0,Re*.008,.4,5)}return ge.pop(.5,oe),setTimeout(()=>{$===O&&ye==="idle"&&(kt(ce,H),b.put(ce.x,ce.y,ce.z,0,0,0,Ft("#fff6e0",2),C,.14,0,14,0,0,0,0),ee.set(...Ft(["#ff5a3a","#ff3a6a","#ffb040","#3affc0","#ffe27a","#b070ff"][H]).toArray()),Y=Math.max(Y,.8),ge.boom(.9,ce.clone().multiplyScalar(.5)))},800),!0}r("#c").addEventListener("pointermove",_=>{let N=r("#c");if(ye!=="idle"||!u)return void(N.style.cursor="");let A=u.parols.some(D=>{let F=D.g.getWorldPosition(n(0,0,0)).project(x);return Math.hypot((F.x+1)/2*innerWidth-_.clientX,(1-F.y)/2*innerHeight-_.clientY)<Math.max(44,innerWidth*.05)});N.style.cursor=A?"pointer":""}),r("#c").addEventListener("pointerdown",_=>{if(ye==="idle")return void nt(_.clientX,_.clientY);if(ye!=="end")return;let N=n(_.clientX/innerWidth*2-1,1-_.clientY/innerHeight*2,.5).unproject(x).sub(x.position).normalize(),A=(-330-x.position.z)/N.z;if(A>0){let D=x.position.clone().addScaledVector(N,A);D.y=Math.max(10,D.y),Ye(D),di(20)}});var ai;addEventListener("resize",()=>{clearTimeout(ai),ai=setTimeout(P,100)}),(async()=>{try{await Promise.race([Promise.all([document.fonts.load('40px "Bowlby One"'),document.fonts.load('500 40px "JetBrains Mono"')]),new Promise(_=>setTimeout(_,2500))]),await new Promise(_=>setTimeout(_,30)),y()}catch(_){console.error(_),a.classList.add("wala");return}ge.ear=()=>({p:x.position,r:new V().setFromMatrixColumn(x.matrixWorld,0)}),le(),Ie(_e.idle),u.ch.visible=!0,v.render(0),u.ch.visible=!1,requestAnimationFrame(Ka),Se(),await ve(.25),a.classList.add("handa"),await ae(1.6,_=>{S.uniforms.fade.value=s(_)}),await ve(1),ye==="idle"&&me("Boss, live na! Wag nyo na galawin ha")})(),location.hash==="#test"&&(window.__f={demo(){O++,J.clear(),q=[],ye="end",a.className="tapos",r("#end").hidden=!1,u.rig.visible=!1,S.uniforms.fade.value=1,Ie(_e.bay);{let _=[...document.querySelectorAll("body *")].find(N=>!N.children.length&&N.textContent.includes("Media Noche"));_&&(_.style.display="none")}tt(O,.1)},get job(){return r("#sindi").getAttribute("aria-pressed")==="true"},get W(){return u},get fade(){return S.uniforms.fade.value},get phase(){return ye},get pr(){return p},get R(){return m},get bloom(){return g},set pr(_){p=_,P()},get C(){return ue},pig:ne,shot:Ie,SH:_e})});Pv()})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
