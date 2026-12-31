(()=>{var ri=(e,t,i)=>()=>{if(i)throw i[0];try{return e&&(t=e(e=0)),t}catch(r){throw i=[r],r}},Gm=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(i){throw t=0,i}};function Wm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xm(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function ss(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function jm(){let e=ss("canvas");return e.style.display="block",e}function _c(...e){let t="THREE."+e.shift();$r?$r("log",t,...e):console.log(t,...e)}function xc(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let i=e[1];i&&i.isStackTrace?e[0]+=" "+i.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function ft(...e){e=xc(e);let t="THREE."+e.shift();if($r)$r("warn",t,...e);else{let i=e[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...e)}}function mt(...e){e=xc(e);let t="THREE."+e.shift();if($r)$r("error",t,...e);else{let i=e[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...e)}}function ki(...e){let t=e.join(" ");t in kl||(kl[t]=!0,ft(...e))}function Ym(e,t,i){return new Promise(function(r,a){function n(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}function ya(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(oi[e&255]+oi[e>>8&255]+oi[e>>16&255]+oi[e>>24&255]+"-"+oi[t&255]+oi[t>>8&255]+"-"+oi[t>>16&15|64]+oi[t>>24&255]+"-"+oi[i&63|128]+oi[i>>8&255]+"-"+oi[i>>16&255]+oi[i>>24&255]+oi[r&255]+oi[r>>8&255]+oi[r>>16&255]+oi[r>>24&255]).toLowerCase()}function Tt(e,t,i){return Math.max(t,Math.min(i,e))}function Jm(e,t){return(e%t+t)%t}function rl(e,t,i){return(1-i)*e+i*t}function al(e){return Math.pow(2,Math.floor(Math.log2(e)))}function nl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Km(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=nl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/i,-1)}function Zm(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let i=nl(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*i)}function $m(){let e={enabled:!0,workingColorSpace:La,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===Nt&&(a.r=xr(a.r),a.g=xr(a.g),a.b=xr(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Nt&&(a.r=Sa(a.r),a.g=Sa(a.g),a.b=Sa(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===nr?Mn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[s].fromXYZ).multiply(this.spaces[n].toXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[La]:{primaries:t,whitePoint:r,transfer:Mn,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:t,whitePoint:r,transfer:Nt,toXYZ:Hl,fromXYZ:Gl,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),e}function xr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Sa(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}function sl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?vu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}function ol(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}function ll(e,t,i,r,a){for(let n=0,s=e.length-3;n<=s;n+=3){Br.fromArray(e,n);let o=a.x*Math.abs(Br.x)+a.y*Math.abs(Br.y)+a.z*Math.abs(Br.z),l=t.dot(Br),h=i.dot(Br),c=r.dot(Br);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}function Qm(e,t,i,r,a,n,s,o){let l;if(t.side===di?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,t.side===Cr,o),l===null)return null;Vn.copy(o),Vn.applyMatrix4(e.matrixWorld);let h=i.ray.origin.distanceTo(Vn);return h<i.near||h>i.far?null:{distance:h,point:Vn.clone(),object:e}}function os(e,t,i,r,a,n,s,o,l,h){e.getVertexAttribute("position",o,Nn),e.getVertexAttribute("position",l,Dn),e.getVertexAttribute("position",h,Un);let c=Qm(e,t,i,r,Nn,Dn,Un,dh);if(c){let d=new k;rh.getBarycoord(dh,Nn,Dn,Un,d),a&&(e.getVertexAttribute("uv",o,On),e.getVertexAttribute("uv",l,Fn),e.getVertexAttribute("uv",h,Bn),c.uv=new Ee().addScaledVector(On,d.x).addScaledVector(Fn,d.y).addScaledVector(Bn,d.z)),n&&(e.getVertexAttribute("uv1",o,On),e.getVertexAttribute("uv1",l,Fn),e.getVertexAttribute("uv1",h,Bn),c.uv1=new Ee().addScaledVector(On,d.x).addScaledVector(Fn,d.y).addScaledVector(Bn,d.z)),s&&(e.getVertexAttribute("normal",o,hh),e.getVertexAttribute("normal",l,ch),e.getVertexAttribute("normal",h,uh),c.normal=new k().addScaledVector(hh,d.x).addScaledVector(ch,d.y).addScaledVector(uh,d.z),c.normal.dot(r.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new k,materialIndex:0};rh.getNormal(Nn,Dn,Un,f.normal),c.face=f,c.barycoord=d}return c}function Mc(e,t,i,r,a,n,s){let o=Po.distanceSqToPoint(e);if(o<i){let l=new k;Po.closestPointToPoint(e,l),l.applyMatrix4(r);let h=a.ray.origin.distanceTo(l);if(h<a.near||h>a.far)return;n.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:s})}}function hl(){let e=0,t=0,i=0,r=0;function a(n,s,o,l){e=n,t=o,i=-3*n+3*s-2*o-l,r=2*n-2*s+o+l}return{initCatmullRom:function(n,s,o,l,h){a(s,o,h*(o-n),h*(l-s))},initNonuniformCatmullRom:function(n,s,o,l,h,c,d){let f=(s-n)/h-(o-n)/(h+c)+(o-s)/c,m=(o-s)/c-(l-s)/(c+d)+(l-o)/d;f*=c,m*=c,a(s,o,f,m)},calc:function(n){let s=n*n,o=s*n;return e+t*n+i*s+r*o}}}function yc(e,t,i,r,a){let n=(r-t)*.5,s=(a-i)*.5,o=e*e,l=e*o;return(2*i-2*r+n+s)*l+(-3*i+3*r-2*n-s)*o+n*e+i}function eg(e,t){let i=1-e;return i*i*t}function tg(e,t){return 2*(1-e)*e*t}function ig(e,t){return e*e*t}function nn(e,t,i,r){return eg(e,t)+tg(e,i)+ig(e,r)}function rg(e,t){let i=1-e;return i*i*i*t}function ag(e,t){let i=1-e;return 3*i*i*e*t}function ng(e,t){return 3*(1-e)*e*e*t}function sg(e,t){return e*e*e*t}function sn(e,t,i,r,a){return rg(e,t)+ag(e,i)+ng(e,r)+sg(e,a)}function og(e,t,i=2){let r=t&&t.length,a=r?t[0]*i:e.length,n=Sc(e,0,a,i,!0),s=[];if(!n||n.next===n.prev)return s;let o,l,h;if(r&&(n=dg(e,t,n,i)),e.length>80*i){o=e[0],l=e[1];let c=o,d=l;for(let f=i;f<a;f+=i){let m=e[f],u=e[f+1];m<o&&(o=m),u<l&&(l=u),m>c&&(c=m),u>d&&(d=u)}h=Math.max(c-o,d-l),h=h!==0?32767/h:0}return on(n,s,i,o,l,h,0),s}function Sc(e,t,i,r,a){let n;if(a===bg(e,t,i,r)>0)for(let s=t;s<i;s+=r)n=wc(s/r|0,e[s],e[s+1],n);else for(let s=i-r;s>=t;s-=r)n=wc(s/r|0,e[s],e[s+1],n);return n&&ba(n,n.next)&&(cn(n),n=n.next),n}function Yr(e,t){if(!e)return e;t||(t=e);let i=e,r;do if(r=!1,!i.steiner&&(ba(i,i.next)||qt(i.prev,i,i.next)===0)){if(cn(i),i=t=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==t);return t}function on(e,t,i,r,a,n,s){if(!e)return;!s&&n&&vg(e,r,a,n);let o=e;for(;e.prev!==e.next;){let l=e.prev,h=e.next;if(n?hg(e,r,a,n):lg(e)){t.push(l.i,e.i,h.i),cn(e),e=h.next,o=h.next;continue}if(e=h,e===o){s?s===1?(e=cg(Yr(e),t),on(e,t,i,r,a,n,2)):s===2&&ug(e,t,i,r,a,n):on(Yr(e),t,i,r,a,n,1);break}}}function lg(e){let t=e.prev,i=e,r=e.next;if(qt(t,i,r)>=0)return!1;let a=t.x,n=i.x,s=r.x,o=t.y,l=i.y,h=r.y,c=Math.min(a,n,s),d=Math.min(o,l,h),f=Math.max(a,n,s),m=Math.max(o,l,h),u=r.next;for(;u!==t;){if(u.x>=c&&u.x<=f&&u.y>=d&&u.y<=m&&ln(a,o,n,l,s,h,u.x,u.y)&&qt(u.prev,u,u.next)>=0)return!1;u=u.next}return!0}function hg(e,t,i,r){let a=e.prev,n=e,s=e.next;if(qt(a,n,s)>=0)return!1;let o=a.x,l=n.x,h=s.x,c=a.y,d=n.y,f=s.y,m=Math.min(o,l,h),u=Math.min(c,d,f),x=Math.max(o,l,h),v=Math.max(c,d,f),g=cl(m,u,t,i,r),S=cl(x,v,t,i,r),b=e.prevZ,M=e.nextZ;for(;b&&b.z>=g&&M&&M.z<=S;){if(b.x>=m&&b.x<=x&&b.y>=u&&b.y<=v&&b!==a&&b!==s&&ln(o,c,l,d,h,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=m&&M.x<=x&&M.y>=u&&M.y<=v&&M!==a&&M!==s&&ln(o,c,l,d,h,f,M.x,M.y)&&qt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=g;){if(b.x>=m&&b.x<=x&&b.y>=u&&b.y<=v&&b!==a&&b!==s&&ln(o,c,l,d,h,f,b.x,b.y)&&qt(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=S;){if(M.x>=m&&M.x<=x&&M.y>=u&&M.y<=v&&M!==a&&M!==s&&ln(o,c,l,d,h,f,M.x,M.y)&&qt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cg(e,t){let i=e;do{let r=i.prev,a=i.next.next;!ba(r,a)&&Tc(r,i,i.next,a)&&hn(r,a)&&hn(a,r)&&(t.push(r.i,i.i,a.i),cn(i),cn(i.next),i=e=a),i=i.next}while(i!==e);return Yr(i)}function ug(e,t,i,r,a,n){let s=e;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Mg(s,o)){let l=Ec(s,o);s=Yr(s,s.next),l=Yr(l,l.next),on(s,t,i,r,a,n,0),on(l,t,i,r,a,n,0);return}o=o.next}s=s.next}while(s!==e)}function dg(e,t,i,r){let a=[];for(let n=0,s=t.length;n<s;n++){let o=t[n]*r,l=n<s-1?t[n+1]*r:e.length,h=Sc(e,o,l,r,!1);h===h.next&&(h.steiner=!0),a.push(xg(h))}a.sort(pg);for(let n=0;n<a.length;n++)i=fg(a[n],i);return i}function pg(e,t){let i=e.x-t.x;if(i===0&&(i=e.y-t.y,i===0)){let r=(e.next.y-e.y)/(e.next.x-e.x),a=(t.next.y-t.y)/(t.next.x-t.x);i=r-a}return i}function fg(e,t){let i=mg(e,t);if(!i)return t;let r=Ec(i,e);return Yr(r,r.next),Yr(i,i.next)}function mg(e,t){let i=t,r=e.x,a=e.y,n=-1/0,s;if(ba(e,i))return i;do{if(ba(e,i.next))return i.next;if(a<=i.y&&a>=i.next.y&&i.next.y!==i.y){let d=i.x+(a-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(d<=r&&d>n&&(n=d,s=i.x<i.next.x?i:i.next,d===r))return s}i=i.next}while(i!==t);if(!s)return null;let o=s,l=s.x,h=s.y,c=1/0;i=s;do{if(r>=i.x&&i.x>=l&&r!==i.x&&bc(a<h?r:n,a,l,h,a<h?n:r,a,i.x,i.y)){let d=Math.abs(a-i.y)/(r-i.x);hn(i,e)&&(d<c||d===c&&(i.x>s.x||i.x===s.x&&gg(s,i)))&&(s=i,c=d)}i=i.next}while(i!==o);return s}function gg(e,t){return qt(e.prev,e,t.prev)<0&&qt(t.next,e,e.next)<0}function vg(e,t,i,r){let a=e;do a.z===0&&(a.z=cl(a.x,a.y,t,i,r)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==e);a.prevZ.nextZ=null,a.prevZ=null,_g(a)}function _g(e){let t,i=1;do{let r=e,a;e=null;let n=null;for(t=0;r;){t++;let s=r,o=0;for(let h=0;h<i&&(o++,s=s.nextZ,!!s);h++);let l=i;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||r.z<=s.z)?(a=r,r=r.nextZ,o--):(a=s,s=s.nextZ,l--),n?n.nextZ=a:e=a,a.prevZ=n,n=a;r=s}n.nextZ=null,i*=2}while(t>1);return e}function cl(e,t,i,r,a){return e=(e-i)*a|0,t=(t-r)*a|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function xg(e){let t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e);return i}function bc(e,t,i,r,a,n,s,o){return(a-s)*(t-o)>=(e-s)*(n-o)&&(e-s)*(r-o)>=(i-s)*(t-o)&&(i-s)*(n-o)>=(a-s)*(r-o)}function ln(e,t,i,r,a,n,s,o){return!(e===s&&t===o)&&bc(e,t,i,r,a,n,s,o)}function Mg(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!yg(e,t)&&(hn(e,t)&&hn(t,e)&&Sg(e,t)&&(qt(e.prev,e,t.prev)||qt(e,t.prev,t))||ba(e,t)&&qt(e.prev,e,e.next)>0&&qt(t.prev,t,t.next)>0)}function qt(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function ba(e,t){return e.x===t.x&&e.y===t.y}function Tc(e,t,i,r){let a=hs(qt(e,t,i)),n=hs(qt(e,t,r)),s=hs(qt(i,r,e)),o=hs(qt(i,r,t));return!!(a!==n&&s!==o||a===0&&ls(e,i,t)||n===0&&ls(e,r,t)||s===0&&ls(i,e,r)||o===0&&ls(i,t,r))}function ls(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function hs(e){return e>0?1:e<0?-1:0}function yg(e,t){let i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&Tc(i,i.next,e,t))return!0;i=i.next}while(i!==e);return!1}function hn(e,t){return qt(e.prev,e,e.next)<0?qt(e,t,e.next)>=0&&qt(e,e.prev,t)>=0:qt(e,t,e.prev)<0||qt(e,e.next,t)<0}function Sg(e,t){let i=e,r=!1,a=(e.x+t.x)/2,n=(e.y+t.y)/2;do i.y>n!=i.next.y>n&&i.next.y!==i.y&&a<(i.next.x-i.x)*(n-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==e);return r}function Ec(e,t){let i=ul(e.i,e.x,e.y),r=ul(t.i,t.x,t.y),a=e.next,n=t.prev;return e.next=t,t.prev=e,i.next=a,a.prev=i,r.next=i,i.prev=r,n.next=r,r.prev=n,r}function wc(e,t,i,r){let a=ul(e,t,i);return r?(a.next=r.next,a.prev=r,r.next.prev=a,r.next=a):(a.prev=a,a.next=a),a}function cn(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ul(e,t,i){return{i:e,x:t,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function bg(e,t,i,r){let a=0;for(let n=t,s=i-r;n<i;n+=r)a+=(e[s]-e[n])*(e[n+1]+e[s+1]),s=n;return a}function Ac(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Rc(e,t){for(let i=0;i<t.length;i++)e.push(t[i].x),e.push(t[i].y)}function Tg(e,t,i){if(i.shapes=[],Array.isArray(e))for(let r=0,a=e.length;r<a;r++){let n=e[r];i.shapes.push(n.uuid)}else i.shapes.push(e.uuid);return i.options=Object.assign({},t),t.extrudePath!==void 0&&(i.options.extrudePath=t.extrudePath.toJSON()),i}function Ta(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let a=e[i][r];if(Cc(a))a.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=a.clone();else if(Array.isArray(a))if(Cc(a[0])){let n=[];for(let s=0,o=a.length;s<o;s++)n[s]=a[s].clone();t[i][r]=n}else t[i][r]=a.slice();else t[i][r]=a}}return t}function mi(e){let t={};for(let i=0;i<e.length;i++){let r=Ta(e[i]);for(let a in r)t[a]=r[a]}return t}function Cc(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eg(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Pc(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:At.workingColorSpace}function Ea(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function cs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function Lc(e,t,i,r,a){let n=1-e;return n*n*n*t+3*n*n*e*i+3*n*e*e*r+e*e*e*a}function wg(e,t,i,r,a){let n=1-e;return 3*n*n*(i-t)+6*n*e*(r-i)+3*e*e*(a-r)}function Ag(e,t,i,r,a){let n=(e-t)/(a-t);for(let s=0;s<8;s++){let o=Lc(n,t,i,r,a)-e;if(Math.abs(o)<1e-10)break;let l=wg(n,t,i,r,a);if(Math.abs(l)<1e-10)break;n=Math.max(0,Math.min(1,n-o/l))}return n}function Ic(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]+=t}function Nc(e,t){for(let i=0,r=e.length;i!==r;i+=2)e[i]*=t}function Rg(){this._document.hidden===!1&&this.reset()}function Dc(e,t,i,r){let a=Cg(r);switch(i){case Ll:return e*t;case Ts:return e*t/a.components*a.byteLength;case Es:return e*t/a.components*a.byteLength;case Ir:return e*t*2/a.components*a.byteLength;case ws:return e*t*2/a.components*a.byteLength;case Il:return e*t*3/a.components*a.byteLength;case Gi:return e*t*4/a.components*a.byteLength;case As:return e*t*4/a.components*a.byteLength;case pn:case fn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case mn:case gn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cs:case Ls:return Math.max(e,16)*Math.max(t,8)/4;case Rs:case Ps:return Math.max(e,8)*Math.max(t,8)/2;case Is:case Ns:case Us:case Os:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ds:case vn:case Fs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Bs:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case zs:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Vs:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ks:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qs:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Hs:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Gs:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ws:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Xs:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case js:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ys:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Js:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ks:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Zs:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case $s:case Qs:case eo:return Math.ceil(e/4)*Math.ceil(t/4)*16;case to:case io:return Math.ceil(e/4)*Math.ceil(t/4)*8;case _n:case ro:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Cg(e){switch(e){case _i:case Al:return{byteLength:1,components:1};case Pa:case Rl:case si:return{byteLength:2,components:1};case Ss:case bs:return{byteLength:2,components:4};case Hi:case ys:case wi:return{byteLength:4,components:1};case Cl:case Pl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}var Uc,dl,Oc,wa,Fc,Aa,Cr,di,Kt,Pr,Ra,tr,pl,fl,Bc,Jr,zc,Vc,kc,qc,Hc,Gc,Wc,Xc,ml,gl,jc,Yc,Jc,Kc,Zc,$c,Qc,eu,tu,us,ds,ps,Ca,fs,ms,gs,vs,vl,iu,ru,qi,_l,xl,Ml,yl,Sl,bl,Tl,El,Mr,Lr,un,dn,_s,ir,xs,Ht,Ms,wl,gi,au,Kr,_i,Al,Rl,Pa,ys,Hi,wi,si,Ss,bs,Zr,Cl,Pl,Ll,Il,Gi,rr,ar,Ts,Es,Ir,ws,As,pn,fn,mn,gn,Rs,Cs,Ps,Ls,Is,Ns,Ds,Us,Os,vn,Fs,Bs,zs,Vs,ks,qs,Hs,Gs,Ws,Xs,js,Ys,Js,Ks,Zs,$s,Qs,eo,to,io,_n,ro,xn,ao,no,Nl,Dl,Ul,Ol,nu,so,su,nr,jt,La,Mn,Nt,oo,ou,lu,hu,cu,Fl,uu,du,Bl,zl,pu,fu,Vl,Ni,Ia,mu,kl,$r,gu,Nr,oi,lo,yn,Ee,Dr,k,ho,ql,_t,co,Hl,Gl,At,Na,vu,_u,uo,xu,po,Ai,Ft,Mu,li,Wl,yu,Dt,Qr,Di,Su,bu,yr,Sn,xi,Xl,jl,ea,Yl,Tu,Jl,ta,sr,bn,Da,Eu,wu,Kl,Zl,$l,Ql,Au,ia,fo,mo,go,Zt,Ct,Ru,vo,eh,Ui,Ur,Ze,hi,Cu,th,Oi,or,_o,lr,ra,aa,ih,xo,Mo,yo,So,bo,To,rh,Or,hr,Fi,Tn,na,sa,oa,Sr,br,Fr,Ua,En,wn,Br,Pu,Yt,An,Lu,Mi,ah,nh,Mt,Iu,Oa,Eo,la,Nu,Ri,wo,ha,yi,Fa,Wi,Rn,Cn,Gt,Ao,Du,Uu,cr,Ou,ca,ur,Ro,Pn,Ln,sh,Si,oh,zr,In,lh,Nn,Dn,Un,hh,ch,uh,On,Fn,Bn,Co,zn,dh,Vn,Vt,ph,Vr,ua,fh,kn,mh,Fu,Ba,za,da,kr,Bu,qn,Va,gh,zu,Vu,vh,Po,Hn,Gn,Lo,_h,dr,pa,xh,Mh,Jt,ku,yh,ut,qu,Xi,Io,Hu,Sh,bh,No,Do,Uo,Tr,Th,Gu,Eh,Wu,wh,Ah,Rh,Wn,Xu,Xn,Ch,ju,ka,Yu,Ju,jn,Ph,ci,$t,Yn,qr,qa,Ku,Zu,kt,$u,Qu,ji,ed,td,Ha,id,rd,ad,nd,Yi,Ga,sd,od,ld,Lh,Wa,hd,cd,ud,dd,Oo,Fo,Ih,Nh,Bo,Jn,Kn,Ji,Dh,Er,Uh,Oh,bi,pd,fd,md,Hr,zo,gd,Fh,Vo,fa,ma,ko,vd,_d,qo,xd,Ho,Md,yd,Sd,bd,Td,Ed,wd,Zn,Ad,Wt,Pg,Lg,Bh,Rd,Cd,Pd=ri(()=>{Uc=0,dl=1,Oc=2,wa=1,Fc=2,Aa=3,Cr=0,di=1,Kt=2,Pr=0,Ra=1,tr=2,pl=3,fl=4,Bc=5,Jr=100,zc=101,Vc=102,kc=103,qc=104,Hc=200,Gc=201,Wc=202,Xc=203,ml=204,gl=205,jc=206,Yc=207,Jc=208,Kc=209,Zc=210,$c=211,Qc=212,eu=213,tu=214,us=0,ds=1,ps=2,Ca=3,fs=4,ms=5,gs=6,vs=7,vl=0,iu=1,ru=2,qi=0,_l=1,xl=2,Ml=3,yl=4,Sl=5,bl=6,Tl=7,El=300,Mr=301,Lr=302,un=303,dn=304,_s=1e3,ir=1001,xs=1002,Ht=1003,Ms=1004,wl=1005,gi=1006,au=1007,Kr=1008,_i=1009,Al=1010,Rl=1011,Pa=1012,ys=1013,Hi=1014,wi=1015,si=1016,Ss=1017,bs=1018,Zr=1020,Cl=35902,Pl=35899,Ll=1021,Il=1022,Gi=1023,rr=1026,ar=1027,Ts=1028,Es=1029,Ir=1030,ws=1031,As=1033,pn=33776,fn=33777,mn=33778,gn=33779,Rs=35840,Cs=35841,Ps=35842,Ls=35843,Is=36196,Ns=37492,Ds=37496,Us=37488,Os=37489,vn=37490,Fs=37491,Bs=37808,zs=37809,Vs=37810,ks=37811,qs=37812,Hs=37813,Gs=37814,Ws=37815,Xs=37816,js=37817,Ys=37818,Js=37819,Ks=37820,Zs=37821,$s=36492,Qs=36494,eo=36495,to=36283,io=36284,_n=36285,ro=36286,xn=2300,ao=2301,no=2302,Nl=2303,Dl=2400,Ul=2401,Ol=2402,nu=3200,so=0,su=1,nr="",jt="srgb",La="srgb-linear",Mn="linear",Nt="srgb",oo=7680,ou=519,lu=512,hu=513,cu=514,Fl=515,uu=516,du=517,Bl=518,zl=519,pu=35044,fu=35048,Vl="300 es",Ni=2e3,Ia=2001,mu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array},typeof Float16Array<"u"&&(mu.Float16Array=Float16Array),kl={},$r=null,gu={[us]:us,[ps]:gs,[fs]:fs,[Ca]:ms,[ds]:ds,[gs]:ps,[vs]:vs,[ms]:Ca},Nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,e);e.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],lo=Math.PI/180,yn=180/Math.PI,Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,n=this.y-e.y;return this.x=a*i-n*r+e.x,this.y=a*r+n*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,n,s){let o=i[r+0],l=i[r+1],h=i[r+2],c=i[r+3],d=a[n+0],f=a[n+1],m=a[n+2],u=a[n+3];if(c!==u||o!==d||l!==f||h!==m){let x=o*d+l*f+h*m+c*u;x<0&&(d=-d,f=-f,m=-m,u=-u,x=-x);let v=1-s;if(x<.9995){let g=Math.acos(x),S=Math.sin(g);v=Math.sin(v*g)/S,s=Math.sin(s*g)/S,o=o*v+d*s,l=l*v+f*s,h=h*v+m*s,c=c*v+u*s}else{o=o*v+d*s,l=l*v+f*s,h=h*v+m*s,c=c*v+u*s;let g=1/Math.sqrt(o*o+l*l+h*h+c*c);o*=g,l*=g,h*=g,c*=g}}e[t]=o,e[t+1]=l,e[t+2]=h,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],h=i[r+3],c=a[n],d=a[n+1],f=a[n+2],m=a[n+3];return e[t]=s*m+h*c+o*f-l*d,e[t+1]=o*m+h*d+l*c-s*f,e[t+2]=l*m+h*f+s*d-o*c,e[t+3]=h*m-s*c-o*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,a=e._z,n=e._order,s=Math.cos,o=Math.sin,l=s(i/2),h=s(r/2),c=s(a/2),d=o(i/2),f=o(r/2),m=o(a/2);switch(n){case"XYZ":this._x=d*h*c+l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c-d*f*m;break;case"YXZ":this._x=d*h*c+l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c+d*f*m;break;case"ZXY":this._x=d*h*c-l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c-d*f*m;break;case"ZYX":this._x=d*h*c-l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c+d*f*m;break;case"YZX":this._x=d*h*c+l*f*m,this._y=l*f*c+d*h*m,this._z=l*h*m-d*f*c,this._w=l*h*c-d*f*m;break;case"XZY":this._x=d*h*c-l*f*m,this._y=l*f*c-d*h*m,this._z=l*h*m+d*f*c,this._w=l*h*c+d*f*m;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+n)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10],d=i+s+c;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-o)*f,this._y=(a-l)*f,this._z=(n-r)*f}else if(i>s&&i>c){let f=2*Math.sqrt(1+i-s-c);this._w=(h-o)/f,this._x=.25*f,this._y=(r+n)/f,this._z=(a+l)/f}else if(s>c){let f=2*Math.sqrt(1+s-i-c);this._w=(a-l)/f,this._x=(r+n)/f,this._y=.25*f,this._z=(o+h)/f}else{let f=2*Math.sqrt(1+c-i-s);this._w=(n-r)/f,this._x=(a+l)/f,this._y=(o+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=t._x,o=t._y,l=t._z,h=t._w;return this._x=i*h+n*s+r*l-a*o,this._y=r*h+n*o+a*s-i*l,this._z=a*h+n*l+i*o-r*s,this._w=n*h-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,n=e._w,s=this.dot(e);s<0&&(i=-i,r=-r,a=-a,n=-n,s=-s);let o=1-t;if(s<.9995){let l=Math.acos(s),h=Math.sin(l);o=Math.sin(o*l)/h,t=Math.sin(t*l)/h,this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+r*t,this._z=this._z*o+a*t,this._w=this._w*o+n*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=e.elements,n=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*n,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*n,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*n,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,a=e.x,n=e.y,s=e.z,o=e.w,l=2*(n*r-s*i),h=2*(s*t-a*r),c=2*(a*i-n*t);return this.x=t+o*l+n*c-s*h,this.y=i+o*h+s*l-a*c,this.z=r+o*c+a*h-n*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,a=e.z,n=t.x,s=t.y,o=t.z;return this.x=r*o-a*s,this.y=a*n-i*o,this.z=i*s-r*n,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ho.copy(this).projectOnVector(e),this.sub(ho)}reflect(e){return this.sub(ho.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Tt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ho=new k,ql=new Dr,_t=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,a,n,s,o,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,n,s,o,l)}set(e,t,i,r,a,n,s,o,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=s,h[3]=t,h[4]=a,h[5]=o,h[6]=i,h[7]=n,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,a=this.elements,n=i[0],s=i[3],o=i[6],l=i[1],h=i[4],c=i[7],d=i[2],f=i[5],m=i[8],u=r[0],x=r[3],v=r[6],g=r[1],S=r[4],b=r[7],M=r[2],w=r[5],R=r[8];return a[0]=n*u+s*g+o*M,a[3]=n*x+s*S+o*w,a[6]=n*v+s*b+o*R,a[1]=l*u+h*g+c*M,a[4]=l*x+h*S+c*w,a[7]=l*v+h*b+c*R,a[2]=d*u+f*g+m*M,a[5]=d*x+f*S+m*w,a[8]=d*v+f*b+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8];return t*n*h-t*s*l-i*a*h+i*s*o+r*a*l-r*n*o}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],n=e[4],s=e[5],o=e[6],l=e[7],h=e[8],c=h*n-s*l,d=s*o-h*a,f=l*a-n*o,m=t*c+i*d+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let u=1/m;return e[0]=c*u,e[1]=(r*l-h*i)*u,e[2]=(s*i-r*n)*u,e[3]=d*u,e[4]=(h*t-r*o)*u,e[5]=(r*a-s*t)*u,e[6]=f*u,e[7]=(i*o-l*t)*u,e[8]=(n*t-i*a)*u,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,n,s){let o=Math.cos(a),l=Math.sin(a);return this.set(i*o,i*l,-i*(o*n+l*s)+n+e,-r*l,r*o,-r*(-l*n+o*s)+s+t,0,0,1),this}scale(e,t){return ki("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(co.makeScale(e,t)),this}rotate(e){return ki("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(co.makeRotation(-e)),this}translate(e,t){return ki("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},co=new _t,Hl=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gl=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),At=$m(),vu=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Na===void 0&&(Na=ss("canvas")),Na.width=e.width,Na.height=e.height;let r=Na.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ss("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=xr(a[n]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xr(t[i]/255)*255):t[i]=xr(t[i]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_u=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=ya(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(sl(r[n].image)):a.push(sl(r[n]))}else a=sl(r);i.url=a}return t||(e.images[this.uuid]=i),i}},xu=0,po=new k,Ai=class il extends Nr{constructor(t=il.DEFAULT_IMAGE,i=il.DEFAULT_MAPPING,r=ir,a=ir,n=gi,s=Kr,o=Gi,l=_i,h=il.DEFAULT_ANISOTROPY,c=nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ya(),this.name="",this.source=new uo(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){ft(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){ft(`Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==El)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case ir:t.x=t.x<0?0:1;break;case xs:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case ir:t.y=t.y<0?0:1;break;case xs:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}},Ai.DEFAULT_IMAGE=null,Ai.DEFAULT_MAPPING=El,Ai.DEFAULT_ANISOTROPY=1,Ft=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,a=this.w,n=e.elements;return this.x=n[0]*t+n[4]*i+n[8]*r+n[12]*a,this.y=n[1]*t+n[5]*i+n[9]*r+n[13]*a,this.z=n[2]*t+n[6]*i+n[10]*r+n[14]*a,this.w=n[3]*t+n[7]*i+n[11]*r+n[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Tt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a,n=e.elements,s=n[0],o=n[4],l=n[8],h=n[1],c=n[5],d=n[9],f=n[2],m=n[6],u=n[10];if(Math.abs(o-h)<.01&&Math.abs(l-f)<.01&&Math.abs(d-m)<.01){if(Math.abs(o+h)<.1&&Math.abs(l+f)<.1&&Math.abs(d+m)<.1&&Math.abs(s+c+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(s+1)/2,g=(c+1)/2,S=(u+1)/2,b=(o+h)/4,M=(l+f)/4,w=(d+m)/4;return v>g&&v>S?v<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(v),r=b/i,a=M/i):g>S?g<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(g),i=b/r,a=w/r):S<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(S),i=M/a,r=w/a),this.set(i,r,a,t),this}let x=Math.sqrt((m-d)*(m-d)+(l-f)*(l-f)+(h-o)*(h-o));return Math.abs(x)<.001&&(x=1),this.x=(m-d)/x,this.y=(l-f)/x,this.z=(h-o)/x,this.w=Math.acos((s+c+u-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Tt(this.x,e.x,t.x),this.y=Tt(this.y,e.y,t.y),this.z=Tt(this.z,e.z,t.z),this.w=Tt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Tt(this.x,e,t),this.y=Tt(this.y,e,t),this.z=Tt(this.z,e,t),this.w=Tt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Tt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Mu=class extends Nr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];let r=i.count;for(let a=0;a<r;a++)this.textures[a]=new Ai({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,n=this.textures.length;a<n;a++){let s=this.textures[a],o=s.images?s.images[0]:s.image;o.width=e,o.height=t,o.depth=i,s.isData3DTexture!==!0&&(s.isArrayTexture=o.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Mu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wl=class extends Ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},yu=class extends Ai{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Dt=class Sm{static{this.prototype.isMatrix4=!0}constructor(t,i,r,a,n,s,o,l,h,c,d,f,m,u,x,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,a,n,s,o,l,h,c,d,f,m,u,x,v)}set(t,i,r,a,n,s,o,l,h,c,d,f,m,u,x,v){let g=this.elements;return g[0]=t,g[4]=i,g[8]=r,g[12]=a,g[1]=n,g[5]=s,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=d,g[14]=f,g[3]=m,g[7]=u,g[11]=x,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sm().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),r.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let i=this.elements,r=t.elements,a=1/Qr.setFromMatrixColumn(t,0).length(),n=1/Qr.setFromMatrixColumn(t,1).length(),s=1/Qr.setFromMatrixColumn(t,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,a=t.y,n=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(n),d=Math.sin(n);if(t.order==="XYZ"){let f=s*c,m=s*d,u=o*c,x=o*d;i[0]=l*c,i[4]=-l*d,i[8]=h,i[1]=m+u*h,i[5]=f-x*h,i[9]=-o*l,i[2]=x-f*h,i[6]=u+m*h,i[10]=s*l}else if(t.order==="YXZ"){let f=l*c,m=l*d,u=h*c,x=h*d;i[0]=f+x*o,i[4]=u*o-m,i[8]=s*h,i[1]=s*d,i[5]=s*c,i[9]=-o,i[2]=m*o-u,i[6]=x+f*o,i[10]=s*l}else if(t.order==="ZXY"){let f=l*c,m=l*d,u=h*c,x=h*d;i[0]=f-x*o,i[4]=-s*d,i[8]=u+m*o,i[1]=m+u*o,i[5]=s*c,i[9]=x-f*o,i[2]=-s*h,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let f=s*c,m=s*d,u=o*c,x=o*d;i[0]=l*c,i[4]=u*h-m,i[8]=f*h+x,i[1]=l*d,i[5]=x*h+f,i[9]=m*h-u,i[2]=-h,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let f=s*l,m=s*h,u=o*l,x=o*h;i[0]=l*c,i[4]=x-f*d,i[8]=u*d+m,i[1]=d,i[5]=s*c,i[9]=-o*c,i[2]=-h*c,i[6]=m*d+u,i[10]=f-x*d}else if(t.order==="XZY"){let f=s*l,m=s*h,u=o*l,x=o*h;i[0]=l*c,i[4]=-d,i[8]=h*c,i[1]=f*d+x,i[5]=s*c,i[9]=m*d-u,i[2]=u*d-m,i[6]=o*c,i[10]=x*d+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,bu)}lookAt(t,i,r){let a=this.elements;return xi.subVectors(t,i),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),yr.crossVectors(r,xi),yr.lengthSq()===0&&(Math.abs(r.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),yr.crossVectors(r,xi)),yr.normalize(),Sn.crossVectors(xi,yr),a[0]=yr.x,a[4]=Sn.x,a[8]=xi.x,a[1]=yr.y,a[5]=Sn.y,a[9]=xi.y,a[2]=yr.z,a[6]=Sn.z,a[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],h=r[12],c=r[1],d=r[5],f=r[9],m=r[13],u=r[2],x=r[6],v=r[10],g=r[14],S=r[3],b=r[7],M=r[11],w=r[15],R=a[0],p=a[4],y=a[8],P=a[12],C=a[1],L=a[5],B=a[9],z=a[13],O=a[2],H=a[6],J=a[10],q=a[14],oe=a[3],Q=a[7],Y=a[11],ye=a[15];return n[0]=s*R+o*C+l*O+h*oe,n[4]=s*p+o*L+l*H+h*Q,n[8]=s*y+o*B+l*J+h*Y,n[12]=s*P+o*z+l*q+h*ye,n[1]=c*R+d*C+f*O+m*oe,n[5]=c*p+d*L+f*H+m*Q,n[9]=c*y+d*B+f*J+m*Y,n[13]=c*P+d*z+f*q+m*ye,n[2]=u*R+x*C+v*O+g*oe,n[6]=u*p+x*L+v*H+g*Q,n[10]=u*y+x*B+v*J+g*Y,n[14]=u*P+x*z+v*q+g*ye,n[3]=S*R+b*C+M*O+w*oe,n[7]=S*p+b*L+M*H+w*Q,n[11]=S*y+b*B+M*J+w*Y,n[15]=S*P+b*z+M*q+w*ye,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[12],s=t[1],o=t[5],l=t[9],h=t[13],c=t[2],d=t[6],f=t[10],m=t[14],u=t[3],x=t[7],v=t[11],g=t[15],S=l*m-h*f,b=o*m-h*d,M=o*f-l*d,w=s*m-h*c,R=s*f-l*c,p=s*d-o*c;return i*(x*S-v*b+g*M)-r*(u*S-v*w+g*R)+a*(u*b-x*w+g*p)-n*(u*M-x*R+v*p)}determinantAffine(){let t=this.elements,i=t[0],r=t[4],a=t[8],n=t[1],s=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return i*(s*c-o*h)-r*(n*c-o*l)+a*(n*h-s*l)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=i,a[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],a=t[2],n=t[3],s=t[4],o=t[5],l=t[6],h=t[7],c=t[8],d=t[9],f=t[10],m=t[11],u=t[12],x=t[13],v=t[14],g=t[15],S=i*o-r*s,b=i*l-a*s,M=i*h-n*s,w=r*l-a*o,R=r*h-n*o,p=a*h-n*l,y=c*x-d*u,P=c*v-f*u,C=c*g-m*u,L=d*v-f*x,B=d*g-m*x,z=f*g-m*v,O=S*z-b*B+M*L+w*C-R*P+p*y;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return t[0]=(o*z-l*B+h*L)*H,t[1]=(a*B-r*z-n*L)*H,t[2]=(x*p-v*R+g*w)*H,t[3]=(f*R-d*p-m*w)*H,t[4]=(l*C-s*z-h*P)*H,t[5]=(i*z-a*C+n*P)*H,t[6]=(v*M-u*p-g*b)*H,t[7]=(c*p-f*M+m*b)*H,t[8]=(s*B-o*C+h*y)*H,t[9]=(r*C-i*B-n*y)*H,t[10]=(u*R-x*M+g*S)*H,t[11]=(d*M-c*R-m*S)*H,t[12]=(o*P-s*L-l*y)*H,t[13]=(i*L-r*P+a*y)*H,t[14]=(x*b-u*w-v*S)*H,t[15]=(c*w-d*b+f*S)*H,this}scale(t){let i=this.elements,r=t.x,a=t.y,n=t.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=t.x,o=t.y,l=t.z,h=n*s,c=n*o;return this.set(h*s+r,h*o-a*l,h*l+a*o,0,h*o+a*l,c*o+r,c*l-a*s,0,h*l-a*o,c*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,a,n,s){return this.set(1,r,n,0,t,1,s,0,i,a,1,0,0,0,0,1),this}compose(t,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,h=n+n,c=s+s,d=o+o,f=n*h,m=n*c,u=n*d,x=s*c,v=s*d,g=o*d,S=l*h,b=l*c,M=l*d,w=r.x,R=r.y,p=r.z;return a[0]=(1-(x+g))*w,a[1]=(m+M)*w,a[2]=(u-b)*w,a[3]=0,a[4]=(m-M)*R,a[5]=(1-(f+g))*R,a[6]=(v+S)*R,a[7]=0,a[8]=(u+b)*p,a[9]=(v-S)*p,a[10]=(1-(f+x))*p,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,i,r){let a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];let n=this.determinantAffine();if(n===0)return r.set(1,1,1),i.identity(),this;let s=Qr.set(a[0],a[1],a[2]).length(),o=Qr.set(a[4],a[5],a[6]).length(),l=Qr.set(a[8],a[9],a[10]).length();n<0&&(s=-s),Di.copy(this);let h=1/s,c=1/o,d=1/l;return Di.elements[0]*=h,Di.elements[1]*=h,Di.elements[2]*=h,Di.elements[4]*=c,Di.elements[5]*=c,Di.elements[6]*=c,Di.elements[8]*=d,Di.elements[9]*=d,Di.elements[10]*=d,i.setFromRotationMatrix(Di),r.x=s,r.y=o,r.z=l,this}makePerspective(t,i,r,a,n,s,o=Ni,l=!1){let h=this.elements,c=2*n/(i-t),d=2*n/(r-a),f=(i+t)/(i-t),m=(r+a)/(r-a),u,x;if(l)u=n/(s-n),x=s*n/(s-n);else if(o===Ni)u=-(s+n)/(s-n),x=-2*s*n/(s-n);else if(o===Ia)u=-s/(s-n),x=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,i,r,a,n,s,o=Ni,l=!1){let h=this.elements,c=2/(i-t),d=2/(r-a),f=-(i+t)/(i-t),m=-(r+a)/(r-a),u,x;if(l)u=1/(s-n),x=s/(s-n);else if(o===Ni)u=-2/(s-n),x=-(s+n)/(s-n);else if(o===Ia)u=-1/(s-n),x=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=m,h[2]=0,h[6]=0,h[10]=u,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Qr=new k,Di=new Dt,Su=new k(0,0,0),bu=new k(1,1,1),yr=new k,Sn=new k,xi=new k,Xl=new Dt,jl=new Dr,ea=class bm{constructor(t=0,i=0,r=0,a=bm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,a=this._order){return this._x=t,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let a=t.elements,n=a[0],s=a[4],o=a[8],l=a[1],h=a[5],c=a[9],d=a[2],f=a[6],m=a[10];switch(i){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,n),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-s,h)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Tt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,h));break;case"YZX":this._z=Math.asin(Tt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,n)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-c,m),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xl,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return jl.setFromEuler(this),this.setFromQuaternion(jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}},ea.DEFAULT_ORDER="XYZ",Yl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tu=0,Jl=new k,ta=new Dr,sr=new Dt,bn=new k,Da=new k,Eu=new k,wu=new Dr,Kl=new k(1,0,0),Zl=new k(0,1,0),$l=new k(0,0,1),Ql={type:"added"},Au={type:"removed"},ia={type:"childadded",child:null},fo={type:"childremoved",child:null},mo=!0,go=!0,Zt=class Tm extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tm.DEFAULT_UP.clone();let t=new k,i=new ea,r=new Dr,a=new k(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Dt},normalMatrix:{value:new _t}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=mo,this.matrixWorldAutoUpdate=go,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ta.setFromAxisAngle(t,i),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,i){return ta.setFromAxisAngle(t,i),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,i){return Jl.copy(t).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?bn.copy(t):bn.set(t,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Da,bn,this.up):sr.lookAt(bn,Da,this.up),this.quaternion.setFromRotationMatrix(sr),a&&(sr.extractRotation(a.matrixWorld),ta.setFromRotationMatrix(sr),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(mt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ql),ia.child=t,this.dispatchEvent(ia),ia.child=null):mt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Au),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ql),ia.child=t,this.dispatchEvent(ia),ia.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(t,i);if(n!==void 0)return n}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,t,Eu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,wu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let i=t.x,r=t.y,a=t.z,n=this.matrix.elements;n[12]+=i-n[0]*i-n[4]*r-n[8]*a,n[13]+=r-n[1]*i-n[5]*r-n[9]*a,n[14]+=a-n[2]*i-n[6]*r-n[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i,r=!1){let a=this.parent;if(t===!0&&a!==null&&a.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),i===!0){let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateWorldMatrix(!1,!0,r)}return r}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,a.name=this.name,a.castShadow=this.castShadow,a.receiveShadow=this.receiveShadow,a.visible=this.visible,a.frustumCulled=this.frustumCulled,a.renderOrder=this.renderOrder,a.static=this.static,a.matrixAutoUpdate=this.matrixAutoUpdate,a.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(a.count=this.count),this.isInstancedMesh&&(a.type="InstancedMesh",a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(a.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let d=l[h];n(t.shapes,d)}else n(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(n(t.materials,this.material[l]));a.material=o}else a.material=n(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),h=s(t.textures),c=s(t.images),d=s(t.shapes),f=s(t.skeletons),m=s(t.animations),u=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),h.length>0&&(r.textures=h),c.length>0&&(r.images=c),d.length>0&&(r.shapes=d),f.length>0&&(r.skeletons=f),m.length>0&&(r.animations=m),u.length>0&&(r.nodes=u)}return r.object=a,r;function s(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let a=t.children[r];this.add(a.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ki('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),go=t}},Zt.DEFAULT_UP=new k(0,1,0),Ct=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ru={type:"move"},vo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){n=!0;for(let u of e.hand.values()){let x=t.getJointPose(u,i),v=this._getHandJoint(l,u);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let h=l.joints["index-finger-tip"],c=l.joints["thumb-tip"],d=h.position.distanceTo(c.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Ru)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ct;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},Ur={h:0,s:0,l:0},Ze=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=Jm(e,1),t=Tt(t,0,1),i=Tt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,n=2*i-a;this.r=ol(n,a,e+1/3),this.g=ol(n,a,e),this.b=ol(n,a,e-1/3)}return At.colorSpaceToWorking(this,r),this}setStyle(e,t=jt){function i(a){a!==void 0&&parseFloat(a)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(n===6)return this.setHex(parseInt(a,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){let i=eh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return At.workingToColorSpace(hi.copy(this),e),Math.round(Tt(hi.r*255,0,255))*65536+Math.round(Tt(hi.g*255,0,255))*256+Math.round(Tt(hi.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(hi.copy(this),t);let i=hi.r,r=hi.g,a=hi.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,h=(s+n)/2;if(s===n)o=0,l=0;else{let c=n-s;switch(l=h<=.5?c/(n+s):c/(2-n-s),n){case i:o=(r-a)/c+(r<a?6:0);break;case r:o=(a-i)/c+2;break;case a:o=(i-r)/c+4;break}o/=6}return e.h=o,e.s=l,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=jt){At.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,r=hi.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(Ur),Ui.s===0&&(Ui.h=Ur.h),Ur.s===0&&(Ur.h=Ui.h);let i=rl(Ui.h,Ur.h,t),r=rl(Ui.s,Ur.s,t),a=rl(Ui.l,Ur.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new Ze,Ze.NAMES=eh,Cu=class Em{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ze(t),this.density=i}clone(){return new Em(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},th=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Oi=new k,or=new k,_o=new k,lr=new k,ra=new k,aa=new k,ih=new k,xo=new k,Mo=new k,yo=new k,So=new Ft,bo=new Ft,To=new Ft,rh=class rn{constructor(t=new k,i=new k,r=new k){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,a){a.subVectors(r,i),Oi.subVectors(t,i),a.cross(Oi);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(t,i,r,a,n){Oi.subVectors(a,i),or.subVectors(r,i),_o.subVectors(t,i);let s=Oi.dot(Oi),o=Oi.dot(or),l=Oi.dot(_o),h=or.dot(or),c=or.dot(_o),d=s*h-o*o;if(d===0)return n.set(0,0,0),null;let f=1/d,m=(h*l-o*c)*f,u=(s*c-o*l)*f;return n.set(1-m-u,u,m)}static containsPoint(t,i,r,a){return this.getBarycoord(t,i,r,a,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(t,i,r,a,n,s,o,l){return this.getBarycoord(t,i,r,a,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,lr.x),l.addScaledVector(s,lr.y),l.addScaledVector(o,lr.z),l)}static getInterpolatedAttribute(t,i,r,a,n,s){return So.setScalar(0),bo.setScalar(0),To.setScalar(0),So.fromBufferAttribute(t,i),bo.fromBufferAttribute(t,r),To.fromBufferAttribute(t,a),s.setScalar(0),s.addScaledVector(So,n.x),s.addScaledVector(bo,n.y),s.addScaledVector(To,n.z),s}static isFrontFacing(t,i,r,a){return Oi.subVectors(r,i),or.subVectors(t,i),Oi.cross(or).dot(a)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,a){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,i,r,a){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oi.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Oi.cross(or).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return rn.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,a,n){return rn.getInterpolation(t,this.a,this.b,this.c,i,r,a,n)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,a=this.b,n=this.c,s,o;ra.subVectors(a,r),aa.subVectors(n,r),xo.subVectors(t,r);let l=ra.dot(xo),h=aa.dot(xo);if(l<=0&&h<=0)return i.copy(r);Mo.subVectors(t,a);let c=ra.dot(Mo),d=aa.dot(Mo);if(c>=0&&d<=c)return i.copy(a);let f=l*d-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return s=l/(l-c),i.copy(r).addScaledVector(ra,s);yo.subVectors(t,n);let m=ra.dot(yo),u=aa.dot(yo);if(u>=0&&m<=u)return i.copy(n);let x=m*h-l*u;if(x<=0&&h>=0&&u<=0)return o=h/(h-u),i.copy(r).addScaledVector(aa,o);let v=c*u-m*d;if(v<=0&&d-c>=0&&m-u>=0)return ih.subVectors(n,a),o=(d-c)/(d-c+(m-u)),i.copy(a).addScaledVector(ih,o);let g=1/(v+x+f);return s=x*g,o=f*g,i.copy(r).addScaledVector(ra,s).addScaledVector(aa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Or=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let n=0,s=a.count;n<s;n++)e.isMesh===!0?e.getVertexPosition(n,Fi):Fi.fromBufferAttribute(a,n),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Tn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Tn.copy(i.boundingBox)),Tn.applyMatrix4(e.matrixWorld),this.union(Tn)}let r=e.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ua),En.subVectors(this.max,Ua),na.subVectors(e.a,Ua),sa.subVectors(e.b,Ua),oa.subVectors(e.c,Ua),!ll(Pu,na,sa,oa,En)))return!1;Sr.subVectors(sa,na),br.subVectors(oa,sa),Fr.subVectors(na,oa);let t=[0,-Sr.z,Sr.y,0,-br.z,br.y,0,-Fr.z,Fr.y,Sr.z,0,-Sr.x,br.z,0,-br.x,Fr.z,0,-Fr.x,-Sr.y,Sr.x,0,-br.y,br.x,0,-Fr.y,Fr.x,0];return ll(t,na,sa,oa,En)?(wn.crossVectors(Sr,br),t=[wn.x,wn.y,wn.z],ll(t,na,sa,oa,En)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new k,new k,new k,new k,new k,new k,new k,new k],Fi=new k,Tn=new Or,na=new k,sa=new k,oa=new k,Sr=new k,br=new k,Fr=new k,Ua=new k,En=new k,wn=new k,Br=new k,Pu=[1,0,0,0,1,0,0,0,1],Yt=new k,An=new Ee,Lu=0,Mi=class extends Nr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=pu,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?nl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXY(t,An.x,An.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Km(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zm(e,this.array)}},ah=class extends Mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}},nh=class extends Mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Mt=class extends Mi{constructor(e,t,i){super(new Float32Array(e),t,i)}},Iu=new Or,Oa=new k,Eo=new k,la=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Iu.setFromPoints(e).getCenter(i);let r=0;for(let a=0,n=e.length;a<n;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);let t=Oa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Oa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Eo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(Eo)),this.expandByPoint(Oa.copy(e.center).sub(Eo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Nu=0,Ri=new Dt,wo=new Zt,ha=new k,yi=new Or,Fa=new Or,Wi=new k,Rn=new k,Cn=new k,Gt=class wm extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wm(t)?nh:ah)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new _t().getNormalMatrix(t);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ri.makeRotationFromQuaternion(t),this.applyMatrix4(Ri),this}rotateX(t){return Ri.makeRotationX(t),this.applyMatrix4(Ri),this}rotateY(t){return Ri.makeRotationY(t),this.applyMatrix4(Ri),this}rotateZ(t){return Ri.makeRotationZ(t),this.applyMatrix4(Ri),this}translate(t,i,r){return Ri.makeTranslation(t,i,r),this.applyMatrix4(Ri),this}scale(t,i,r){return Ri.makeScale(t,i,r),this.applyMatrix4(Ri),this}lookAt(t){return wo.lookAt(t),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=t.length;a<n;a++){let s=t[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Mt(r,3))}else{let r=Math.min(t.length,i.count);for(let a=0;a<r;a++){let n=t[a];i.setXYZ(a,n.x,n.y,n.z||0)}t.length>i.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Or);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){mt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];yi.setFromBufferAttribute(n),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,yi.min),Cn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Rn),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&mt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new la);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){mt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let r=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];Fa.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(yi.min,Fa.min),Cn.addVectors(yi.max,Fa.max),yi.expandByPoint(Rn),yi.expandByPoint(Cn)):(yi.expandByPoint(Fa.min),yi.expandByPoint(Fa.max))}yi.getCenter(r);let a=0;for(let n=0,s=t.count;n<s;n++)Wi.fromBufferAttribute(t,n),a=Math.max(a,r.distanceToSquared(Wi));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Wi.fromBufferAttribute(o,h),l&&(ha.fromBufferAttribute(t,h),Wi.add(ha)),a=Math.max(a,r.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&mt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){mt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv,s=this.getAttribute("tangent");(s===void 0||s.count!==r.count)&&(s=new Mi(new Float32Array(4*r.count),4),this.setAttribute("tangent",s));let o=[],l=[],h=new Uint8Array(r.count);for(let P=0;P<r.count;P++)o[P]=new k,l[P]=new k;let c=new k,d=new k,f=new k,m=new Ee,u=new Ee,x=new Ee,v=new k,g=new k;function S(P,C,L){h[P]=h[C]=h[L]=1,c.fromBufferAttribute(r,P),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,L),m.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),x.fromBufferAttribute(n,L),d.sub(c),f.sub(c),u.sub(m),x.sub(m);let B=1/(u.x*x.y-x.x*u.y);isFinite(B)&&(v.copy(d).multiplyScalar(x.y).addScaledVector(f,-u.y).multiplyScalar(B),g.copy(f).multiplyScalar(u.x).addScaledVector(d,-x.x).multiplyScalar(B),o[P].add(v),o[C].add(v),o[L].add(v),l[P].add(g),l[C].add(g),l[L].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,C=b.length;P<C;++P){let L=b[P],B=L.start,z=L.count;for(let O=B,H=Math.min(t.count,B+z);O<H;O+=3)S(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let M=new k,w=new k,R=new k,p=new k;function y(P){R.fromBufferAttribute(a,P),p.copy(R);let C=o[P];M.copy(C),M.sub(R.multiplyScalar(R.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),w.crossVectors(p,C);let L=w.dot(l[P])<0?-1:1;s.setXYZW(P,M.x,M.y,M.z,L)}for(let P=0,C=r.count;P<C;++P)h[P]&&y(P);this._transformed=!0}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==i.count)r=new Mi(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let f=0,m=r.count;f<m;f++)r.setXYZ(f,0,0,0);let a=new k,n=new k,s=new k,o=new k,l=new k,h=new k,c=new k,d=new k;if(t)for(let f=0,m=t.count;f<m;f+=3){let u=t.getX(f+0),x=t.getX(f+1),v=t.getX(f+2);a.fromBufferAttribute(i,u),n.fromBufferAttribute(i,x),s.fromBufferAttribute(i,v),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),o.fromBufferAttribute(r,u),l.fromBufferAttribute(r,x),h.fromBufferAttribute(r,v),o.add(c),l.add(c),h.add(c),r.setXYZ(u,o.x,o.y,o.z),r.setXYZ(x,l.x,l.y,l.z),r.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,m=i.count;f<m;f+=3)a.fromBufferAttribute(i,f+0),n.fromBufferAttribute(i,f+1),s.fromBufferAttribute(i,f+2),c.subVectors(s,n),d.subVectors(a,n),c.cross(d),r.setXYZ(f+0,c.x,c.y,c.z),r.setXYZ(f+1,c.x,c.y,c.z),r.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)Wi.fromBufferAttribute(t,i),Wi.normalize(),t.setXYZ(i,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,d=o.normalized,f=new h.constructor(l.length*c),m=0,u=0;for(let x=0,v=l.length;x<v;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*c;for(let g=0;g<c;g++)f[u++]=h[m++]}return new Mi(f,c,d)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new wm,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],h=t(l,r);i.setAttribute(o,h)}let n=this.morphAttributes;for(let o in n){let l=[],h=n[o];for(let c=0,d=h.length;c<d;c++){let f=h[c],m=t(f,r);l.push(m)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let h=s[o];i.addGroup(h.start,h.count,h.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let h=r[l];t.data.attributes[l]=h.toJSON(t.data)}let a={},n=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];c.push(m.toJSON(t.data))}c.length>0&&(a[l]=c,n=!0)}n&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let a=t.attributes;for(let h in a){let c=a[h];this.setAttribute(h,c.clone(i))}let n=t.morphAttributes;for(let h in n){let c=[],d=n[h];for(let f=0,m=d.length;f<m;f++)c.push(d[f].clone(i));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let h=0,c=s.length;h<c;h++){let d=s[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ao=new k,Du=new k,Uu=new _t,cr=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ao.subVectors(i,t).cross(Du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(Ao),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(n<0||n>1)?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Uu.getNormalMatrix(e),r=this.coplanarPoint(Ao).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ou=0,ca=class extends Nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ou++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=Ra,this.side=Cr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ou,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(t){let a=r(e.textures),n=r(e.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new cr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ee().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ur=new k,Ro=new k,Pn=new k,Ln=new k,sh=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ro.copy(e).add(t).multiplyScalar(.5),Pn.copy(t).sub(e).normalize(),Ln.copy(this.origin).sub(Ro);let a=e.distanceTo(t)*.5,n=-this.direction.dot(Pn),s=Ln.dot(this.direction),o=-Ln.dot(Pn),l=Ln.lengthSq(),h=Math.abs(1-n*n),c,d,f,m;if(h>0)if(c=n*o-s,d=n*s-o,m=a*h,c>=0)if(d>=-m)if(d<=m){let u=1/h;c*=u,d*=u,f=c*(c+n*d+2*s)+d*(n*c+d+2*o)+l}else d=a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;else d=-a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;else d<=-m?(c=Math.max(0,-(-n*a+s)),d=c>0?-a:Math.min(Math.max(-a,-o),a),f=-c*c+d*(d+2*o)+l):d<=m?(c=0,d=Math.min(Math.max(-a,-o),a),f=d*(d+2*o)+l):(c=Math.max(0,-(n*a+s)),d=c>0?a:Math.min(Math.max(-a,-o),a),f=-c*c+d*(d+2*o)+l);else d=n>0?-a:a,c=Math.max(0,-(n*d+s)),f=-c*c+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(Ro).addScaledVector(Pn,d),f}intersectSphere(e,t){if(e.radius<0)return null;ur.subVectors(e.center,this.origin);let i=ur.dot(this.direction),r=ur.dot(ur)-i*i,a=e.radius*e.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,n,s,o,l=1/this.direction.x,h=1/this.direction.y,c=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(a=(e.min.y-d.y)*h,n=(e.max.y-d.y)*h):(a=(e.max.y-d.y)*h,n=(e.min.y-d.y)*h),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),c>=0?(s=(e.min.z-d.z)*c,o=(e.max.z-d.z)*c):(s=(e.max.z-d.z)*c,o=(e.min.z-d.z)*c),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,i,r,a){let n=this.origin,s=this.direction,o=s.x,l=s.y,h=s.z,c=e.x-n.x,d=e.y-n.y,f=e.z-n.z,m=t.x-n.x,u=t.y-n.y,x=t.z-n.z,v=i.x-n.x,g=i.y-n.y,S=i.z-n.z,b=Math.abs(o),M=Math.abs(l),w=Math.abs(h),R,p,y,P,C,L,B,z,O,H,J,q;if(b>=M&&b>=w?(y=o,L=c,O=m,q=v,o>=0?(R=l,p=h,P=d,C=f,B=u,z=x,H=g,J=S):(R=h,p=l,P=f,C=d,B=x,z=u,H=S,J=g)):M>=w?(y=l,L=d,O=u,q=g,l>=0?(R=h,p=o,P=f,C=c,B=x,z=m,H=S,J=v):(R=o,p=h,P=c,C=f,B=m,z=x,H=v,J=S)):(y=h,L=f,O=x,q=S,h>=0?(R=o,p=l,P=c,C=d,B=m,z=u,H=v,J=g):(R=l,p=o,P=d,C=c,B=u,z=m,H=g,J=v)),y===0)return null;let oe=R/y,Q=p/y,Y=1/y,ye=P-oe*L,ve=C-Q*L,ie=B-oe*O,ce=z-Q*O,Be=H-oe*q,Je=J-Q*q,$e=Be*ce-Je*ie,Pe=ye*Je-ve*Be,pt=ie*ve-ce*ye;if(r){if($e<0||Pe<0||pt<0)return null}else if(($e<0||Pe<0||pt<0)&&($e>0||Pe>0||pt>0))return null;let lt=$e+Pe+pt;if(lt===0)return null;let Le=Y*($e*L+Pe*O+pt*q);return(lt>0?Le<0:Le>0)?null:this.at(Le/lt,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Si=class extends ca{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oh=new Dt,zr=new sh,In=new la,lh=new k,Nn=new k,Dn=new k,Un=new k,hh=new k,ch=new k,uh=new k,On=new Ee,Fn=new Ee,Bn=new Ee,Co=new Ft,zn=new Ft,dh=new k,Vn=new k,Vt=class extends Zt{constructor(e=new Gt,t=new Si){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,a=r.attributes[e],n=r.morphAttributes[e],s=r.morphTargetsRelative;i.fromBufferAttribute(a,t);let o=this.morphTargetInfluences;if(n&&o){zn.setScalar(0);for(let l=0,h=n.length;l<h;l++){let c=o[l];c!==0&&(Co.fromBufferAttribute(n[l],t),s?zn.addScaledVector(Co,c):zn.addScaledVector(Co.sub(i),c))}i.add(zn)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),In.copy(i.boundingSphere),In.applyMatrix4(a),zr.copy(e.ray).recast(e.near),!(In.containsPoint(zr.origin)===!1&&(zr.intersectSphere(In,lh)===null||zr.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(oh.copy(a).invert(),zr.copy(e.ray).applyMatrix4(oh),!(i.boundingBox!==null&&zr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,zr)))}_computeIntersections(e,t,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,h=a.attributes.uv1,c=a.attributes.normal,d=a.groups,f=a.drawRange;if(s!==null)if(Array.isArray(n))for(let m=0,u=d.length;m<u;m++){let x=d[m],v=n[x.materialIndex],g=Math.max(x.start,f.start),S=Math.min(s.count,Math.min(x.start+x.count,f.start+f.count));for(let b=g,M=S;b<M;b+=3){let w=s.getX(b),R=s.getX(b+1),p=s.getX(b+2);r=os(this,v,e,i,l,h,c,w,R,p),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),u=Math.min(s.count,f.start+f.count);for(let x=m,v=u;x<v;x+=3){let g=s.getX(x),S=s.getX(x+1),b=s.getX(x+2);r=os(this,n,e,i,l,h,c,g,S,b),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let m=0,u=d.length;m<u;m++){let x=d[m],v=n[x.materialIndex],g=Math.max(x.start,f.start),S=Math.min(o.count,Math.min(x.start+x.count,f.start+f.count));for(let b=g,M=S;b<M;b+=3){let w=b,R=b+1,p=b+2;r=os(this,v,e,i,l,h,c,w,R,p),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=x.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),u=Math.min(o.count,f.start+f.count);for(let x=m,v=u;x<v;x+=3){let g=x,S=x+1,b=x+2;r=os(this,n,e,i,l,h,c,g,S,b),r&&(r.faceIndex=Math.floor(x/3),t.push(r))}}}},ph=class extends Ai{constructor(e=null,t=1,i=1,r,a,n,s,o,l=Ht,h=Ht,c,d){super(null,n,s,o,l,h,r,a,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vr=class extends Mi{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ua=new Dt,fh=new Dt,kn=[],mh=new Or,Fu=new Dt,Ba=new Vt,za=new la,da=class extends Vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Vr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Fu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Or),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),mh.copy(e.boundingBox).applyMatrix4(ua),this.boundingBox.union(mh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new la),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ua),za.copy(e.boundingSphere).applyMatrix4(ua),this.boundingSphere.union(za)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,a=i.length+1,n=e*a+1;for(let s=0;s<i.length;s++)i[s]=r[n+s]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),za.copy(this.boundingSphere),za.applyMatrix4(i),e.ray.intersectsSphere(za)!==!1))for(let a=0;a<r;a++){this.getMatrixAt(a,ua),fh.multiplyMatrices(i,ua),Ba.matrixWorld=fh,Ba.raycast(e,kn);for(let n=0,s=kn.length;n<s;n++){let o=kn[n];o.instanceId=a,o.object=this,t.push(o)}kn.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Vr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ph(new Float32Array(r*this.count),r,this.count,Ts,wi));let a=this.morphTexture.source.data.data,n=0;for(let l=0;l<i.length;l++)n+=i[l];let s=this.geometry.morphTargetsRelative?1:1-n,o=r*e;return a[o]=s,a.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},kr=new la,Bu=new Ee(.5,.5),qn=new k,Va=class{constructor(e=new cr,t=new cr,i=new cr,r=new cr,a=new cr,n=new cr){this.planes=[e,t,i,r,a,n]}set(e,t,i,r,a,n){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){let r=this.planes,a=e.elements,n=a[0],s=a[1],o=a[2],l=a[3],h=a[4],c=a[5],d=a[6],f=a[7],m=a[8],u=a[9],x=a[10],v=a[11],g=a[12],S=a[13],b=a[14],M=a[15];if(r[0].setComponents(l-n,f-h,v-m,M-g).normalize(),r[1].setComponents(l+n,f+h,v+m,M+g).normalize(),r[2].setComponents(l+s,f+c,v+u,M+S).normalize(),r[3].setComponents(l-s,f-c,v-u,M-S).normalize(),i)r[4].setComponents(o,d,x,b).normalize(),r[5].setComponents(l-o,f-d,v-x,M-b).normalize();else if(r[4].setComponents(l-o,f-d,v-x,M-b).normalize(),t===Ni)r[5].setComponents(l+o,f+d,v+x,M+b).normalize();else if(t===Ia)r[5].setComponents(o,d,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Bu.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(qn.x=r.normal.x>0?e.max.x:e.min.x,qn.y=r.normal.y>0?e.max.y:e.min.y,qn.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(qn)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gh=new Dt,zu=class Am{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let i=t.cameras,r=this._frustums;for(let a=0;a<i.length;a++){let n=i[a];gh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r[a]===void 0&&(r[a]=new Va),r[a].setFromProjectionMatrix(gh,n.coordinateSystem,n.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsObject(t))return!0;return!1}intersectsSprite(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsSphere(t))return!0;return!1}intersectsBox(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].intersectsBox(t))return!0;return!1}containsPoint(t){let i=this._frustums;for(let r=0;r<this._count;r++)if(i[r].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let i=this._frustums,r=t._frustums;for(let a=0;a<t._count;a++)i[a]===void 0&&(i[a]=new Va),i[a].copy(r[a]);return this._count=t._count,this}clone(){return new Am().copy(this)}},Vu=class extends ca{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vh=new Dt,Po=new sh,Hn=new la,Gn=new k,Lo=class extends Zt{constructor(e=new Gt,t=new Vu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,a=e.params.Points.threshold,n=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hn.copy(i.boundingSphere),Hn.applyMatrix4(r),Hn.radius+=a,e.ray.intersectsSphere(Hn)===!1)return;vh.copy(r).invert(),Po.copy(e.ray).applyMatrix4(vh);let s=a/r.getMaxScaleOnAxis(),o=s*s,l=i.index,h=i.attributes.position;if(l!==null){let c=Math.max(0,n.start),d=Math.min(l.count,n.start+n.count);for(let f=c,m=d;f<m;f++){let u=l.getX(f);Gn.fromBufferAttribute(h,u),Mc(Gn,u,o,r,e,t,this)}}else{let c=Math.max(0,n.start),d=Math.min(h.count,n.start+n.count);for(let f=c,m=d;f<m;f++)Gn.fromBufferAttribute(h,f),Mc(Gn,f,o,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}},_h=class extends Ai{constructor(e=[],t=Mr,i,r,a,n,s,o,l,h){super(e,t,i,r,a,n,s,o,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dr=class extends Ai{constructor(e,t,i,r,a,n,s,o,l){super(e,t,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},pa=class extends Ai{constructor(e,t,i=Hi,r,a,n,s=Ht,o=Ht,l,h=rr,c=1){if(h!==rr&&h!==ar)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:c};super(d,r,a,n,s,o,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xh=class extends pa{constructor(e,t=Hi,i=Mr,r,a,n=Ht,s=Ht,o,l=rr){let h={width:e,height:e,depth:1},c=[h,h,h,h,h,h];super(e,e,t,i,r,a,n,s,o,l),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Mh=class extends Ai{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Jt=class Rm extends Gt{constructor(t=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],h=[],c=[],d=[],f=0,m=0;u("z","y","x",-1,-1,r,i,t,s,n,0),u("z","y","x",1,-1,r,i,-t,s,n,1),u("x","z","y",1,1,t,r,i,a,s,2),u("x","z","y",1,-1,t,r,-i,a,s,3),u("x","y","z",1,-1,t,i,r,a,n,4),u("x","y","z",-1,-1,t,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(d,2));function u(x,v,g,S,b,M,w,R,p,y,P){let C=M/p,L=w/y,B=M/2,z=w/2,O=R/2,H=p+1,J=y+1,q=0,oe=0,Q=new k;for(let Y=0;Y<J;Y++){let ye=Y*L-z;for(let ve=0;ve<H;ve++){let ie=ve*C-B;Q[x]=ie*S,Q[v]=ye*b,Q[g]=O,h.push(Q.x,Q.y,Q.z),Q[x]=0,Q[v]=0,Q[g]=R>0?1:-1,c.push(Q.x,Q.y,Q.z),d.push(ve/p),d.push(1-Y/y),q+=1}}for(let Y=0;Y<y;Y++)for(let ye=0;ye<p;ye++){let ve=f+ye+H*Y,ie=f+ye+H*(Y+1),ce=f+(ye+1)+H*(Y+1),Be=f+(ye+1)+H*Y;l.push(ve,ie,Be),l.push(ie,ce,Be),oe+=6}o.addGroup(m,oe,P),m+=oe,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ku=class Cm extends Gt{constructor(t=1,i=1,r=4,a=8,n=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:i,capSegments:r,radialSegments:a,heightSegments:n},i=Math.max(0,i),r=Math.max(1,Math.floor(r)),a=Math.max(3,Math.floor(a)),n=Math.max(1,Math.floor(n));let s=[],o=[],l=[],h=[],c=i/2,d=Math.PI/2*t,f=i,m=2*d+f,u=r*2+n,x=a+1,v=new k,g=new k;for(let S=0;S<=u;S++){let b=0,M=0,w=0,R=0;if(S<=r){let P=S/r,C=P*Math.PI/2;M=-c-t*Math.cos(C),w=t*Math.sin(C),R=-t*Math.cos(C),b=P*d}else if(S<=r+n){let P=(S-r)/n;M=-c+P*i,w=t,R=0,b=d+P*f}else{let P=(S-r-n)/r,C=P*Math.PI/2;M=c+t*Math.sin(C),w=t*Math.cos(C),R=t*Math.sin(C),b=d+f+P*d}let p=Math.max(0,Math.min(1,b/m)),y=0;S===0?y=-.5/a:S===u&&(y=.5/a);for(let P=0;P<=a;P++){let C=P/a,L=C*Math.PI*2,B=Math.sin(L),z=Math.cos(L);g.x=-w*z,g.y=M,g.z=w*B,o.push(g.x,g.y,g.z),v.set(-w*z,R,w*B),v.normalize(),l.push(v.x,v.y,v.z),h.push(C+y,p)}if(S>0){let P=(S-1)*x;for(let C=0;C<a;C++){let L=P+C,B=P+C+1,z=S*x+C,O=S*x+C+1;s.push(L,B,z),s.push(B,O,z)}}}this.setIndex(s),this.setAttribute("position",new Mt(o,3)),this.setAttribute("normal",new Mt(l,3)),this.setAttribute("uv",new Mt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cm(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},yh=class Pm extends Gt{constructor(t=1,i=32,r=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:i,thetaStart:r,thetaLength:a},i=Math.max(3,i);let n=[],s=[],o=[],l=[],h=new k,c=new Ee;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=i;d++,f+=3){let m=r+d/i*a;h.x=t*Math.cos(m),h.y=t*Math.sin(m),s.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(s[f]/t+1)/2,c.y=(s[f+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=i;d++)n.push(d,d+1,0);this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("normal",new Mt(o,3)),this.setAttribute("uv",new Mt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pm(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ut=class Lm extends Gt{constructor(t=1,i=1,r=1,a=32,n=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:a,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:l};let h=this;a=Math.floor(a),n=Math.floor(n);let c=[],d=[],f=[],m=[],u=0,x=[],v=r/2,g=0;S(),s===!1&&(t>0&&b(!0),i>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function S(){let M=new k,w=new k,R=0,p=(i-t)/r;for(let y=0;y<=n;y++){let P=[],C=y/n,L=C*(i-t)+t;for(let B=0;B<=a;B++){let z=B/a,O=z*l+o,H=Math.sin(O),J=Math.cos(O);w.x=L*H,w.y=-C*r+v,w.z=L*J,d.push(w.x,w.y,w.z),M.set(H,p,J).normalize(),f.push(M.x,M.y,M.z),m.push(z,1-C),P.push(u++)}x.push(P)}for(let y=0;y<a;y++)for(let P=0;P<n;P++){let C=x[P][y],L=x[P+1][y],B=x[P+1][y+1],z=x[P][y+1];(t>0||P!==0)&&(c.push(C,L,z),R+=3),(i>0||P!==n-1)&&(c.push(L,B,z),R+=3)}h.addGroup(g,R,0),g+=R}function b(M){let w=u,R=new Ee,p=new k,y=0,P=M===!0?t:i,C=M===!0?1:-1;for(let B=1;B<=a;B++)d.push(0,v*C,0),f.push(0,C,0),m.push(.5,.5),u++;let L=u;for(let B=0;B<=a;B++){let z=B/a*l+o,O=Math.cos(z),H=Math.sin(z);p.x=P*H,p.y=v*C,p.z=P*O,d.push(p.x,p.y,p.z),f.push(0,C,0),R.x=O*.5+.5,R.y=H*.5*C+.5,m.push(R.x,R.y),u++}for(let B=0;B<a;B++){let z=w+B,O=L+B;M===!0?c.push(O,O+1,z):c.push(O+1,O,z),y+=3}h.addGroup(g,y,M===!0?1:2),g+=y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qu=class Im extends Gt{constructor(t=[],i=[],r=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:a};let n=[],s=[];o(a),h(r),c(),this.setAttribute("position",new Mt(n,3)),this.setAttribute("normal",new Mt(n.slice(),3)),this.setAttribute("uv",new Mt(s,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let b=new k,M=new k,w=new k;for(let R=0;R<i.length;R+=3)m(i[R+0],b),m(i[R+1],M),m(i[R+2],w),l(b,M,w,S)}function l(S,b,M,w){let R=w+1,p=[];for(let y=0;y<=R;y++){p[y]=[];let P=S.clone().lerp(M,y/R),C=b.clone().lerp(M,y/R),L=R-y;for(let B=0;B<=L;B++)B===0&&y===R?p[y][B]=P:p[y][B]=P.clone().lerp(C,B/L)}for(let y=0;y<R;y++)for(let P=0;P<2*(R-y)-1;P++){let C=Math.floor(P/2);P%2===0?(f(p[y][C+1]),f(p[y+1][C]),f(p[y][C])):(f(p[y][C+1]),f(p[y+1][C+1]),f(p[y+1][C]))}}function h(S){let b=new k;for(let M=0;M<n.length;M+=3)b.x=n[M+0],b.y=n[M+1],b.z=n[M+2],b.normalize().multiplyScalar(S),n[M+0]=b.x,n[M+1]=b.y,n[M+2]=b.z}function c(){let S=new k;for(let b=0;b<n.length;b+=3){S.x=n[b+0],S.y=n[b+1],S.z=n[b+2];let M=v(S)/2/Math.PI+.5,w=g(S)/Math.PI+.5;s.push(M,1-w)}u(),d()}function d(){for(let S=0;S<s.length;S+=6){let b=s[S+0],M=s[S+2],w=s[S+4],R=Math.max(b,M,w),p=Math.min(b,M,w);R>.9&&p<.1&&(b<.2&&(s[S+0]+=1),M<.2&&(s[S+2]+=1),w<.2&&(s[S+4]+=1))}}function f(S){n.push(S.x,S.y,S.z)}function m(S,b){let M=S*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function u(){let S=new k,b=new k,M=new k,w=new k,R=new Ee,p=new Ee,y=new Ee;for(let P=0,C=0;P<n.length;P+=9,C+=6){S.set(n[P+0],n[P+1],n[P+2]),b.set(n[P+3],n[P+4],n[P+5]),M.set(n[P+6],n[P+7],n[P+8]),R.set(s[C+0],s[C+1]),p.set(s[C+2],s[C+3]),y.set(s[C+4],s[C+5]),w.copy(S).add(b).add(M).divideScalar(3);let L=v(w);x(R,C+0,S,L),x(p,C+2,b,L),x(y,C+4,M,L)}}function x(S,b,M,w){w<0&&S.x===1&&(s[b]=S.x-1),M.x===0&&M.z===0&&(s[b]=w/2/Math.PI+.5)}function v(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Im(t.vertices,t.indices,t.radius,t.detail)}},Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),a=0;t.push(0);for(let n=1;n<=e;n++)i=this.getPoint(n/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,a=i.length,n;t?n=t:n=e*i[a-1];let s=0,o=a-1,l;for(;s<=o;)if(r=Math.floor(s+(o-s)/2),l=i[r]-n,l<0)s=r+1;else if(l>0)o=r-1;else{o=r;break}if(r=o,i[r]===n)return r/(a-1);let h=i[r],c=i[r+1]-h,d=(n-h)/c;return(r+d)/(a-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),n=this.getPoint(r),s=t||(a.isVector2?new Ee:new k);return s.copy(n).sub(a).normalize(),s}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],a=[],n=[],s=new k,o=new Dt;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new k)}a[0]=new k,n[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),c=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),c<=l&&(l=c,i.set(0,1,0)),d<=l&&i.set(0,0,1),s.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],s),n[0].crossVectors(r[0],a[0]);for(let f=1;f<=e;f++){if(a[f]=a[f-1].clone(),n[f]=n[f-1].clone(),s.crossVectors(r[f-1],r[f]),s.length()>Number.EPSILON){s.normalize();let m=Math.acos(Tt(r[f-1].dot(r[f]),-1,1));a[f].applyMatrix4(o.makeRotationAxis(s,m))}n[f].crossVectors(r[f],a[f])}if(t===!0){let f=Math.acos(Tt(a[0].dot(a[e]),-1,1));f/=e,r[0].dot(s.crossVectors(a[0],a[e]))>0&&(f=-f);for(let m=1;m<=e;m++)a[m].applyMatrix4(o.makeRotationAxis(r[m],f*m)),n[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:n}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Io=class extends Xi{constructor(e=0,t=0,i=1,r=1,a=0,n=Math.PI*2,s=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=n,this.aClockwise=s,this.aRotation=o}getPoint(e,t=new Ee){let i=t,r=Math.PI*2,a=this.aEndAngle-this.aStartAngle,n=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(n?a=0:a=r),this.aClockwise===!0&&!n&&(a===r?a=-r:a=a-r);let s=this.aStartAngle+e*a,o=this.aX+this.xRadius*Math.cos(s),l=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){let h=Math.cos(this.aRotation),c=Math.sin(this.aRotation),d=o-this.aX,f=l-this.aY;o=d*h-f*c+this.aX,l=d*c+f*h+this.aY}return i.set(o,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Hu=class extends Io{constructor(e,t,i,r,a,n){super(e,t,i,i,r,a,n),this.isArcCurve=!0,this.type="ArcCurve"}},Sh=new k,bh=new k,No=new hl,Do=new hl,Uo=new hl,Tr=class extends Xi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){let i=t,r=this.points,a=r.length,n=(a-(this.closed?0:1))*e,s=Math.floor(n),o=n-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/a)+1)*a:o===0&&s===a-1&&(s=a-2,o=1);let l,h;this.closed||s>0?l=r[(s-1)%a]:(bh.subVectors(r[0],r[1]).add(r[0]),l=bh);let c=r[s%a],d=r[(s+1)%a];if(this.closed||s+2<a?h=r[(s+2)%a]:(Sh.subVectors(r[a-1],r[a-2]).add(r[a-1]),h=Sh),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(c),f),u=Math.pow(c.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);u<1e-4&&(u=1),m<1e-4&&(m=u),x<1e-4&&(x=u),No.initNonuniformCatmullRom(l.x,c.x,d.x,h.x,m,u,x),Do.initNonuniformCatmullRom(l.y,c.y,d.y,h.y,m,u,x),Uo.initNonuniformCatmullRom(l.z,c.z,d.z,h.z,m,u,x)}else this.curveType==="catmullrom"&&(No.initCatmullRom(l.x,c.x,d.x,h.x,this.tension),Do.initCatmullRom(l.y,c.y,d.y,h.y,this.tension),Uo.initCatmullRom(l.z,c.z,d.z,h.z,this.tension));return i.set(No.calc(o),Do.calc(o),Uo.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},Th=class extends Xi{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(sn(e,r.x,a.x,n.x,s.x),sn(e,r.y,a.y,n.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Gu=class extends Xi{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,a=this.v1,n=this.v2,s=this.v3;return i.set(sn(e,r.x,a.x,n.x,s.x),sn(e,r.y,a.y,n.y,s.y),sn(e,r.z,a.z,n.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Eh=class extends Xi{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wu=class extends Xi{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wh=class extends Xi{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(nn(e,r.x,a.x,n.x),nn(e,r.y,a.y,n.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ah=class extends Xi{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,r=this.v0,a=this.v1,n=this.v2;return i.set(nn(e,r.x,a.x,n.x),nn(e,r.y,a.y,n.y),nn(e,r.z,a.z,n.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rh=class extends Xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,r=this.points,a=(r.length-1)*e,n=Math.floor(a),s=a-n,o=r[n===0?n:n-1],l=r[n],h=r[n>r.length-2?r.length-1:n+1],c=r[n>r.length-3?r.length-1:n+2];return i.set(yc(s,o.x,l.x,h.x,c.x),yc(s,o.y,l.y,h.y,c.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Wn=Object.freeze({__proto__:null,ArcCurve:Hu,CatmullRomCurve3:Tr,CubicBezierCurve:Th,CubicBezierCurve3:Gu,EllipseCurve:Io,LineCurve:Eh,LineCurve3:Wu,QuadraticBezierCurve:wh,QuadraticBezierCurve3:Ah,SplineCurve:Rh}),Xu=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wn[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),a=0;for(;a<r.length;){if(r[a]>=i){let n=r[a]-i,s=this.curves[a],o=s.getLength(),l=o===0?0:1-n/o;return s.getPointAt(l,t)}a++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,a=this.curves;r<a.length;r++){let n=a[r],s=n.isEllipseCurve?e*2:n.isLineCurve||n.isLineCurve3?1:n.isSplineCurve?e*n.points.length:e,o=n.getPoints(s);for(let l=0;l<o.length;l++){let h=o[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Wn[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Xn=class extends Xu{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Eh(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let a=new wh(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,n){let s=new Th(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(a,n));return this.curves.push(s),this.currentPoint.set(a,n),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Rh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,n){let s=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(e+s,t+o,i,r,a,n),this}absarc(e,t,i,r,a,n){return this.absellipse(e,t,i,i,r,a,n),this}ellipse(e,t,i,r,a,n,s,o){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,a,n,s,o),this}absellipse(e,t,i,r,a,n,s,o){let l=new Io(e,t,i,r,a,n,s,o);if(this.curves.length>0){let c=l.getPoint(0);c.equals(this.currentPoint)||this.lineTo(c.x,c.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ch=class extends Xn{constructor(e){super(e),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Xn().fromJSON(r))}return this}},ju=class{static triangulate(e,t,i=2){return og(e,t,i)}},ka=class Nm{static area(t){let i=t.length,r=0;for(let a=i-1,n=0;n<i;a=n++)r+=t[a].x*t[n].y-t[n].x*t[a].y;return r*.5}static isClockWise(t){return Nm.area(t)<0}static triangulateShape(t,i){let r=[],a=[],n=[];Ac(t),Rc(r,t);let s=t.length;i.forEach(Ac);for(let l=0;l<i.length;l++)a.push(s),s+=i[l].length,Rc(r,i[l]);let o=ju.triangulate(r,a);for(let l=0;l<o.length;l+=3)n.push(o.slice(l,l+3));return n}},Yu=class Dm extends Gt{constructor(t=new Ch([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:i},t=Array.isArray(t)?t:[t];let r=this,a=[],n=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];s(h)}this.setAttribute("position",new Mt(a,3)),this.setAttribute("uv",new Mt(n,2)),this.computeVertexNormals();function s(o){let l=[],h=i.curveSegments!==void 0?i.curveSegments:12,c=i.steps!==void 0?i.steps:1,d=i.depth!==void 0?i.depth:1,f=i.bevelEnabled!==void 0?i.bevelEnabled:!0,m=i.bevelThickness!==void 0?i.bevelThickness:.2,u=i.bevelSize!==void 0?i.bevelSize:m-.1,x=i.bevelOffset!==void 0?i.bevelOffset:0,v=i.bevelSegments!==void 0?i.bevelSegments:3,g=i.extrudePath,S=i.UVGenerator!==void 0?i.UVGenerator:Ju,b,M=!1,w,R,p,y;if(g){b=g.getSpacedPoints(c),M=!0,f=!1;let _e=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(c,_e),R=new k,p=new k,y=new k}f||(v=0,m=0,u=0,x=0);let P=o.extractPoints(h),C=P.shape,L=P.holes;!ka.isClockWise(C)&&(C=C.reverse());for(let _e=0,Ae=L.length;_e<Ae;_e++){let Te=L[_e];ka.isClockWise(Te)&&(L[_e]=Te.reverse())}function B(_e){let Ae=10000000000000001e-36,Te=_e[0];for(let De=1;De<=_e.length;De++){let Ke=De%_e.length,tt=_e[Ke],rt=tt.x-Te.x,we=tt.y-Te.y,xt=rt*rt+we*we,yt=Math.max(Math.abs(tt.x),Math.abs(tt.y),Math.abs(Te.x),Math.abs(Te.y)),G=Ae*yt*yt;if(xt<=G){_e.splice(Ke,1),De--;continue}Te=tt}}B(C),L.forEach(B);let z=L.length,O=C;for(let _e=0;_e<z;_e++){let Ae=L[_e];C=C.concat(Ae)}function H(_e,Ae,Te){return Ae||mt("ExtrudeGeometry: vec does not exist"),_e.clone().addScaledVector(Ae,Te)}let J=C.length;function q(_e,Ae,Te){let De,Ke,tt,rt=_e.x-Ae.x,we=_e.y-Ae.y,xt=Te.x-_e.x,yt=Te.y-_e.y,G=rt*rt+we*we,K=rt*yt-we*xt;if(Math.abs(K)>Number.EPSILON){let ne=Math.sqrt(G),Ce=Math.sqrt(xt*xt+yt*yt),te=Ae.x-we/ne,xe=Ae.y+rt/ne,fe=Te.x-yt/Ce,me=Te.y+xt/Ce,ct=((fe-te)*yt-(me-xe)*xt)/(rt*yt-we*xt);De=te+rt*ct-_e.x,Ke=xe+we*ct-_e.y;let I=De*De+Ke*Ke;if(I<=2)return new Ee(De,Ke);tt=Math.sqrt(I/2)}else{let ne=!1;rt>Number.EPSILON?xt>Number.EPSILON&&(ne=!0):rt<-Number.EPSILON?xt<-Number.EPSILON&&(ne=!0):Math.sign(we)===Math.sign(yt)&&(ne=!0),ne?(De=-we,Ke=rt,tt=Math.sqrt(G)):(De=rt,Ke=we,tt=Math.sqrt(G/2))}return new Ee(De/tt,Ke/tt)}let oe=[];for(let _e=0,Ae=O.length,Te=Ae-1,De=_e+1;_e<Ae;_e++,Te++,De++)Te===Ae&&(Te=0),De===Ae&&(De=0),oe[_e]=q(O[_e],O[Te],O[De]);let Q=[],Y,ye=oe.concat();for(let _e=0,Ae=z;_e<Ae;_e++){let Te=L[_e];Y=[];for(let De=0,Ke=Te.length,tt=Ke-1,rt=De+1;De<Ke;De++,tt++,rt++)tt===Ke&&(tt=0),rt===Ke&&(rt=0),Y[De]=q(Te[De],Te[tt],Te[rt]);Q.push(Y),ye=ye.concat(Y)}let ve;if(v===0)ve=ka.triangulateShape(O,L);else{let _e=[],Ae=[];for(let Te=0;Te<v;Te++){let De=Te/v,Ke=m*Math.cos(De*Math.PI/2),tt=u*Math.sin(De*Math.PI/2)+x;for(let rt=0,we=O.length;rt<we;rt++){let xt=H(O[rt],oe[rt],tt);Pe(xt.x,xt.y,-Ke),De===0&&_e.push(xt)}for(let rt=0,we=z;rt<we;rt++){let xt=L[rt];Y=Q[rt];let yt=[];for(let G=0,K=xt.length;G<K;G++){let ne=H(xt[G],Y[G],tt);Pe(ne.x,ne.y,-Ke),De===0&&yt.push(ne)}De===0&&Ae.push(yt)}}ve=ka.triangulateShape(_e,Ae)}let ie=ve.length,ce=u+x;for(let _e=0;_e<J;_e++){let Ae=f?H(C[_e],ye[_e],ce):C[_e];M?(p.copy(w.normals[0]).multiplyScalar(Ae.x),R.copy(w.binormals[0]).multiplyScalar(Ae.y),y.copy(b[0]).add(p).add(R),Pe(y.x,y.y,y.z)):Pe(Ae.x,Ae.y,0)}for(let _e=1;_e<=c;_e++)for(let Ae=0;Ae<J;Ae++){let Te=f?H(C[Ae],ye[Ae],ce):C[Ae];M?(p.copy(w.normals[_e]).multiplyScalar(Te.x),R.copy(w.binormals[_e]).multiplyScalar(Te.y),y.copy(b[_e]).add(p).add(R),Pe(y.x,y.y,y.z)):Pe(Te.x,Te.y,d/c*_e)}for(let _e=v-1;_e>=0;_e--){let Ae=_e/v,Te=m*Math.cos(Ae*Math.PI/2),De=u*Math.sin(Ae*Math.PI/2)+x;for(let Ke=0,tt=O.length;Ke<tt;Ke++){let rt=H(O[Ke],oe[Ke],De);Pe(rt.x,rt.y,d+Te)}for(let Ke=0,tt=L.length;Ke<tt;Ke++){let rt=L[Ke];Y=Q[Ke];for(let we=0,xt=rt.length;we<xt;we++){let yt=H(rt[we],Y[we],De);M?Pe(yt.x,yt.y+b[c-1].y,b[c-1].x+Te):Pe(yt.x,yt.y,d+Te)}}}Be(),Je();function Be(){let _e=a.length/3;if(f){let Ae=0,Te=J*Ae;for(let De=0;De<ie;De++){let Ke=ve[De];pt(Ke[2]+Te,Ke[1]+Te,Ke[0]+Te)}Ae=c+v*2,Te=J*Ae;for(let De=0;De<ie;De++){let Ke=ve[De];pt(Ke[0]+Te,Ke[1]+Te,Ke[2]+Te)}}else{for(let Ae=0;Ae<ie;Ae++){let Te=ve[Ae];pt(Te[2],Te[1],Te[0])}for(let Ae=0;Ae<ie;Ae++){let Te=ve[Ae];pt(Te[0]+J*c,Te[1]+J*c,Te[2]+J*c)}}r.addGroup(_e,a.length/3-_e,0)}function Je(){let _e=a.length/3,Ae=0;$e(O,Ae),Ae+=O.length;for(let Te=0,De=L.length;Te<De;Te++){let Ke=L[Te];$e(Ke,Ae),Ae+=Ke.length}r.addGroup(_e,a.length/3-_e,1)}function $e(_e,Ae){let Te=_e.length;for(;--Te>=0;){let De=Te,Ke=Te-1;Ke<0&&(Ke=_e.length-1);for(let tt=0,rt=c+v*2;tt<rt;tt++){let we=J*tt,xt=J*(tt+1),yt=Ae+De+we,G=Ae+Ke+we,K=Ae+Ke+xt,ne=Ae+De+xt;lt(yt,G,K,ne)}}}function Pe(_e,Ae,Te){l.push(_e),l.push(Ae),l.push(Te)}function pt(_e,Ae,Te){Le(_e),Le(Ae),Le(Te);let De=a.length/3,Ke=S.generateTopUV(r,a,De-3,De-2,De-1);qe(Ke[0]),qe(Ke[1]),qe(Ke[2])}function lt(_e,Ae,Te,De){Le(_e),Le(Ae),Le(De),Le(Ae),Le(Te),Le(De);let Ke=a.length/3,tt=S.generateSideWallUV(r,a,Ke-6,Ke-3,Ke-2,Ke-1);qe(tt[0]),qe(tt[1]),qe(tt[3]),qe(tt[1]),qe(tt[2]),qe(tt[3])}function Le(_e){a.push(l[_e*3+0]),a.push(l[_e*3+1]),a.push(l[_e*3+2])}function qe(_e){n.push(_e.x),n.push(_e.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return Tg(i,r,t)}static fromJSON(t,i){let r=[];for(let n=0,s=t.shapes.length;n<s;n++){let o=i[t.shapes[n]];r.push(o)}let a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Wn[a.type]().fromJSON(a)),new Dm(r,t.options)}},Ju={generateTopUV:function(e,t,i,r,a){let n=t[i*3],s=t[i*3+1],o=t[r*3],l=t[r*3+1],h=t[a*3],c=t[a*3+1];return[new Ee(n,s),new Ee(o,l),new Ee(h,c)]},generateSideWallUV:function(e,t,i,r,a,n){let s=t[i*3],o=t[i*3+1],l=t[i*3+2],h=t[r*3],c=t[r*3+1],d=t[r*3+2],f=t[a*3],m=t[a*3+1],u=t[a*3+2],x=t[n*3],v=t[n*3+1],g=t[n*3+2];return Math.abs(o-c)<Math.abs(s-h)?[new Ee(s,1-l),new Ee(h,1-d),new Ee(f,1-u),new Ee(x,1-g)]:[new Ee(o,1-l),new Ee(c,1-d),new Ee(m,1-u),new Ee(v,1-g)]}},jn=class Um extends qu{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,a=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],n=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,n,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Um(t.radius,t.detail)}},Ph=class Om extends Gt{constructor(t=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],i=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:i,phiStart:r,phiLength:a},i=Math.floor(i),a=Tt(a,0,Math.PI*2);let n=[],s=[],o=[],l=[],h=[],c=1/i,d=new k,f=new Ee,m=new k,u=new k,x=new k,v=0,g=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:v=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,m.x=g*1,m.y=-v,m.z=g*0,x.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:v=t[S+1].x-t[S].x,g=t[S+1].y-t[S].y,m.x=g*1,m.y=-v,m.z=g*0,u.copy(m),m.x+=x.x,m.y+=x.y,m.z+=x.z,m.normalize(),l.push(m.x,m.y,m.z),x.copy(u)}for(let S=0;S<=i;S++){let b=r+S*c*a,M=Math.sin(b),w=Math.cos(b);for(let R=0;R<=t.length-1;R++){d.x=t[R].x*M,d.y=t[R].y,d.z=t[R].x*w,s.push(d.x,d.y,d.z),f.x=S/i,f.y=R/(t.length-1),o.push(f.x,f.y);let p=l[3*R+0]*M,y=l[3*R+1],P=l[3*R+0]*w;h.push(p,y,P)}}for(let S=0;S<i;S++)for(let b=0;b<t.length-1;b++){let M=b+S*t.length,w=M,R=M+t.length,p=M+t.length+1,y=M+1;n.push(w,R,y),n.push(p,y,R)}this.setIndex(n),this.setAttribute("position",new Mt(s,3)),this.setAttribute("uv",new Mt(o,2)),this.setAttribute("normal",new Mt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Om(t.points,t.segments,t.phiStart,t.phiLength)}},ci=class Fm extends Gt{constructor(t=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:a};let n=t/2,s=i/2,o=Math.floor(r),l=Math.floor(a),h=o+1,c=l+1,d=t/o,f=i/l,m=[],u=[],x=[],v=[];for(let g=0;g<c;g++){let S=g*f-s;for(let b=0;b<h;b++){let M=b*d-n;u.push(M,-S,0),x.push(0,0,1),v.push(b/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let b=S+h*g,M=S+h*(g+1),w=S+1+h*(g+1),R=S+1+h*g;m.push(b,M,R),m.push(M,w,R)}this.setIndex(m),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fm(t.width,t.height,t.widthSegments,t.heightSegments)}},$t=class Bm extends Gt{constructor(t=1,i=32,r=16,a=0,n=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:a,phiLength:n,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),h=0,c=[],d=new k,f=new k,m=[],u=[],x=[],v=[];for(let g=0;g<=r;g++){let S=[],b=g/r,M=s+b*o,w=t*Math.cos(M),R=Math.sqrt(t*t-w*w),p=0;g===0&&s===0?p=.5/i:g===r&&l===Math.PI&&(p=-.5/i);for(let y=0;y<=i;y++){let P=y/i,C=a+P*n;d.x=-R*Math.cos(C),d.y=w,d.z=R*Math.sin(C),u.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),v.push(P+p,1-b),S.push(h++)}c.push(S)}for(let g=0;g<r;g++)for(let S=0;S<i;S++){let b=c[g][S+1],M=c[g][S],w=c[g+1][S],R=c[g+1][S+1];(g!==0||s>0)&&m.push(b,M,R),(g!==r-1||l<Math.PI)&&m.push(M,w,R)}this.setIndex(m),this.setAttribute("position",new Mt(u,3)),this.setAttribute("normal",new Mt(x,3)),this.setAttribute("uv",new Mt(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Yn=class zm extends Gt{constructor(t=1,i=.4,r=12,a=48,n=Math.PI*2,s=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:r,tubularSegments:a,arc:n,thetaStart:s,thetaLength:o},r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],d=[],f=new k,m=new k,u=new k;for(let x=0;x<=r;x++){let v=s+x/r*o;for(let g=0;g<=a;g++){let S=g/a*n;m.x=(t+i*Math.cos(v))*Math.cos(S),m.y=(t+i*Math.cos(v))*Math.sin(S),m.z=i*Math.sin(v),h.push(m.x,m.y,m.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),u.subVectors(m,f).normalize(),c.push(u.x,u.y,u.z),d.push(g/a),d.push(x/r)}}for(let x=1;x<=r;x++)for(let v=1;v<=a;v++){let g=(a+1)*x+v-1,S=(a+1)*(x-1)+v-1,b=(a+1)*(x-1)+v,M=(a+1)*x+v;l.push(g,S,M),l.push(S,b,M)}this.setIndex(l),this.setAttribute("position",new Mt(h,3)),this.setAttribute("normal",new Mt(c,3)),this.setAttribute("uv",new Mt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},qr=class Vm extends Gt{constructor(t=new Ah(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),i=64,r=1,a=8,n=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:i,radius:r,radialSegments:a,closed:n};let s=t.computeFrenetFrames(i,n);this.tangents=s.tangents,this.normals=s.normals,this.binormals=s.binormals;let o=new k,l=new k,h=new Ee,c=new k,d=[],f=[],m=[],u=[];x(),this.setIndex(u),this.setAttribute("position",new Mt(d,3)),this.setAttribute("normal",new Mt(f,3)),this.setAttribute("uv",new Mt(m,2));function x(){for(let b=0;b<i;b++)v(b);v(n===!1?i:0),S(),g()}function v(b){c=t.getPointAt(b/i,c);let M=s.normals[b],w=s.binormals[b];for(let R=0;R<=a;R++){let p=R/a*Math.PI*2,y=Math.sin(p),P=-Math.cos(p);l.x=P*M.x+y*w.x,l.y=P*M.y+y*w.y,l.z=P*M.z+y*w.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+r*l.x,o.y=c.y+r*l.y,o.z=c.z+r*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let b=1;b<=i;b++)for(let M=1;M<=a;M++){let w=(a+1)*(b-1)+(M-1),R=(a+1)*b+(M-1),p=(a+1)*b+M,y=(a+1)*(b-1)+M;u.push(w,R,y),u.push(R,p,y)}}function S(){for(let b=0;b<=i;b++)for(let M=0;M<=a;M++)h.x=b/i,h.y=M/a,m.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vm(new Wn[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},qa={clone:Ta,merge:mi},Ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kt=class extends ca{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ku,this.fragmentShader=Zu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ta(e.uniforms),this.uniformsGroups=Eg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ze().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ee().fromArray(r.value);break;case"v3":this.uniforms[i].value=new k().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ft().fromArray(r.value);break;case"m3":this.uniforms[i].value=new _t().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},$u=class extends kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qu=class extends ca{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=so,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ji=class extends Qu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ki('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ed=class extends ca{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},td=class extends ca{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ha=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],a=t[i-1];i:{e:{let n;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<a)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=t[++i],e<r)break e}n=t.length;break t}if(!(e>=a)){let s=t[1];e<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=t[--i-1],e>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;e<t[s]?n=s:i=s+1}if(r=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=e*r;for(let n=0;n!==r;++n)t[n]=i[a+n];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},id=class extends Ha{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(e,t,i){let r=this.parameterPositions,a=e-2,n=e+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case Ul:a=e,s=2*t-i;break;case Ol:a=r.length-2,s=t+r[a]-r[a+1];break;default:a=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ul:n=e,o=2*i-t;break;case Ol:n=1,o=i+r[1]-r[0];break;default:n=e-1,o=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=a*h,this._offsetNext=n*h}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this._offsetPrev,c=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),u=m*m,x=u*m,v=-d*x+2*d*u-d*m,g=(1+d)*x+(-1.5-2*d)*u+(-.5+d)*m+1,S=(-1-f)*x+(1.5+f)*u+.5*m,b=f*x-f*u;for(let M=0;M!==s;++M)a[M]=v*n[h+M]+g*n[l+M]+S*n[o+M]+b*n[c+M];return a}},rd=class extends Ha{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=(i-t)/(r-t),c=1-h;for(let d=0;d!==s;++d)a[d]=n[l+d]*c+n[o+d]*h;return a}},ad=class extends Ha{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},nd=class extends Ha{interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,h=this.inTangents,c=this.outTangents;if(!h||!c){let m=(i-t)/(r-t),u=1-m;for(let x=0;x!==s;++x)a[x]=n[l+x]*u+n[o+x]*m;return a}let d=s*2,f=e-1;for(let m=0;m!==s;++m){let u=n[l+m],x=n[o+m],v=f*d+m*2,g=c[v],S=c[v+1],b=e*d+m*2,M=h[b],w=h[b+1],R=Ag(i,t,g,M,r);a[m]=Lc(R,u,S,w,x)}return a}},Yi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),cs(e.settings)&&(i.settings={inTangents:Ea(e.settings.inTangents,Array),outTangents:Ea(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ad(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new id(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xn:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break;case Nl:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ft("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xn;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;cs(this.settings)&&(Ic(this.settings.inTangents,e),Ic(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;cs(this.settings)&&(Nc(this.settings.inTangents,e),Nc(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<e;)++a;for(;n!==-1&&i[n]>t;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(mt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,a=i.length;a===0&&(mt("KeyframeTrack: Track is empty.",this),e=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){mt("KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(n!==null&&n>o){mt("KeyframeTrack: Out of order keys.",this,s,o,n),e=!1;break}n=o}if(r!==void 0&&Xm(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){mt("KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===no,a=e.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=e[s],h=e[s+1];if(l!==h&&(s!==1||l!==e[0]))if(r)o=!0;else{let c=s*i,d=c-i,f=c+i;for(let m=0;m!==i;++m){let u=t[c+m];if(u!==t[d+m]||u!==t[f+m]){o=!0;break}}}if(o){if(s!==n){e[n]=e[s];let c=s*i,d=n*i;for(let f=0;f!==i;++f)t[d+f]=t[c+f]}++n}}if(a>0){e[n]=e[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)t[o+l]=t[s+l];++n}return n!==e.length?(this.times=e.slice(0,n),this.values=t.slice(0,n*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,cs(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}},Yi.prototype.ValueTypeName="",Yi.prototype.TimeBufferType=Float32Array,Yi.prototype.ValueBufferType=Float32Array,Yi.prototype.DefaultInterpolation=ao,Ga=class extends Yi{constructor(e,t,i){super(e,t,i)}},Ga.prototype.ValueTypeName="bool",Ga.prototype.ValueBufferType=Array,Ga.prototype.DefaultInterpolation=xn,Ga.prototype.InterpolantFactoryMethodLinear=void 0,Ga.prototype.InterpolantFactoryMethodSmooth=void 0,sd=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}},sd.prototype.ValueTypeName="color",od=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}},od.prototype.ValueTypeName="number",ld=class extends Ha{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let h=l+s;l!==h;l+=4)Dr.slerpFlat(a,0,n,l-s,n,l,o);return a}},Lh=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new ld(this.times,this.values,this.getValueSize(),e)}},Lh.prototype.ValueTypeName="quaternion",Lh.prototype.InterpolantFactoryMethodSmooth=void 0,Wa=class extends Yi{constructor(e,t,i){super(e,t,i)}},Wa.prototype.ValueTypeName="string",Wa.prototype.ValueBufferType=Array,Wa.prototype.DefaultInterpolation=xn,Wa.prototype.InterpolantFactoryMethodLinear=void 0,Wa.prototype.InterpolantFactoryMethodSmooth=void 0,hd=class extends Yi{constructor(e,t,i,r){super(e,t,i,r)}},hd.prototype.ValueTypeName="vector",cd=class{constructor(e,t,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){s++,a===!1&&r.onStart!==void 0&&r.onStart(h,n,s),a=!0},this.itemEnd=function(h){n++,r.onProgress!==void 0&&r.onProgress(h,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,c){return l.push(h,c),this},this.removeHandler=function(h){let c=l.indexOf(h);return c!==-1&&l.splice(c,2),this},this.getHandler=function(h){for(let c=0,d=l.length;c<d;c+=2){let f=l[c],m=l[c+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ud=new cd,dd=class{constructor(e){this.manager=e!==void 0?e:ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,a){i.load(e,r,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}},dd.DEFAULT_MATERIAL_NAME="__DEFAULT",Oo=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Fo=new Dt,Ih=new k,Nh=new k,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=_i,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Va,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ih.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ih),Nh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Fo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Fo,e.coordinateSystem,e.reversedDepth);let a=this._frameExtents,n=r?r.z/a.x:1,s=r?r.w/a.y:1,o=r?r.x/a.x:0,l=r?r.y/a.y:0;e.coordinateSystem===Ia||e.reversedDepth?t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,1,0,0,0,0,1):t.set(.5*n,0,0,.5*n+o,0,.5*s,0,.5*s+l,0,0,.5,.5,0,0,0,1),t.multiply(Fo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Jn=new k,Kn=new Dr,Ji=new k,Dh=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jn,Kn,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jn,Kn,Ji.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Jn,Kn,Ji),Ji.x===1&&Ji.y===1&&Ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jn,Kn,Ji.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Er=new k,Uh=new Ee,Oh=new Ee,bi=class extends Dh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yn*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Er.x,Er.y).multiplyScalar(-e/Er.z),Er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Er.x,Er.y).multiplyScalar(-e/Er.z)}getViewSize(e,t){return this.getViewBounds(e,Uh,Oh),t.subVectors(Oh,Uh)}setViewOffset(e,t,i,r,a,n){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(lo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,t-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},pd=class extends Bo{constructor(){super(new bi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=yn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,a=e.distance||t.far;(i!==t.fov||r!==t.aspect||a!==t.far)&&(t.fov=i,t.aspect=r,t.far=a,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},fd=class extends Oo{constructor(e,t,i=0,r=Math.PI/3,a=0,n=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.distance=i,this.angle=r,this.penumbra=a,this.decay=n,this.map=null,this.shadow=new pd}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},md=class extends Bo{constructor(){super(new bi(90,1,.5,500)),this.isPointLightShadow=!0}},Hr=class extends Oo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new md}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zo=class extends Dh{constructor(e=-1,t=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-e,n=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=h*this.view.offsetY,o=s-h*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gd=class extends Bo{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fh=class extends Oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new gd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Vo=class extends Gt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},fa=-90,ma=1,ko=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bi(fa,ma,e,t);r.layers=this.layers,this.add(r);let a=new bi(fa,ma,e,t);a.layers=this.layers,this.add(a);let n=new bi(fa,ma,e,t);n.layers=this.layers,this.add(n);let s=new bi(fa,ma,e,t);s.layers=this.layers,this.add(s);let o=new bi(fa,ma,e,t);o.layers=this.layers,this.add(o);let l=new bi(fa,ma,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,a,n,s,o]=t;for(let l of t)this.remove(l);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ia)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,h]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let u=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,n),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=u,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(c,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},vd=class extends bi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_d=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Rg.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}},qo="\\[\\]\\.:\\/",xd=new RegExp("["+qo+"]","g"),Ho="[^"+qo+"]",Md="[^"+qo.replace("\\.","")+"]",yd=/((?:WC+[\/:])*)/.source.replace("WC",Ho),Sd=/(WCOD+)?/.source.replace("WCOD",Md),bd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ho),Td=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ho),Ed=new RegExp("^"+yd+Sd+bd+Td+"$"),wd=["material","materials","bones","map"],Zn=["__proto__","constructor","prototype"],Ad=class{constructor(e,t,i){let r=i||Wt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Wt=class an{constructor(t,i,r){this.path=i,this.parsedPath=r||an.parseTrackName(i),this.node=an.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new an.Composite(t,i,r):new an(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xd,"")}static parseTrackName(t){let i=Ed.exec(t);if(i===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);wd.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(t.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)t[i++]=r[a]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(t||(t=an.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zn.includes(r)||Zn.includes(i.objectIndex)||Zn.includes(a)||Zn.includes(n)){mt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(r){let h=i.objectIndex;switch(r){case"materials":if(!t.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){mt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){mt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){mt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){mt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){mt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(h!==void 0){if(t[h]===void 0){mt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let s=t[a];if(s===void 0){let h=i.nodeName;mt("PropertyBinding: Trying to update property for track: "+h+"."+a+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!t.geometry){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){mt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[n]!==void 0&&(n=t.morphTargetDictionary[n])}if(s[n]===void 0){mt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}},Wt.Composite=Ad,Wt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Wt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Wt.prototype.GetterByBindingType=[Wt.prototype._getValue_direct,Wt.prototype._getValue_array,Wt.prototype._getValue_arrayElement,Wt.prototype._getValue_toArray],Wt.prototype.SetterByBindingTypeAndVersioning=[[Wt.prototype._setValue_direct,Wt.prototype._setValue_direct_setNeedsUpdate,Wt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_array,Wt.prototype._setValue_array_setNeedsUpdate,Wt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_arrayElement,Wt.prototype._setValue_arrayElement_setNeedsUpdate,Wt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Wt.prototype._setValue_fromArray,Wt.prototype._setValue_fromArray_setNeedsUpdate,Wt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],Pg=new Float32Array(1),Lg=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}},Bh=new Ee,Rd=class{constructor(e=new Ee(1/0,1/0),t=new Ee(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bh.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bh).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cd=class{constructor(){this.type="ShapePath",this.color=new Ze,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(e,t){return this.currentPath=new Xn,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,a,n){return this.currentPath.bezierCurveTo(e,t,i,r,a,n),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(){function e(o,l){let h=!1,c=l.length;for(let d=0,f=c-1;d<c;f=d++){let m=l[d],u=l[f];m.y>o.y!=u.y>o.y&&o.x<(u.x-m.x)*(o.y-m.y)/(u.y-m.y)+m.x&&(h=!h)}return h}function t(o,l){let h=l.getCenter(new Ee);if(e(h,o))return h;let c=h.y,d=[],f=o.length;for(let m=0;m<f;m++){let u=o[m],x=o[(m+1)%f];if(u.y>c!=x.y>c){let v=u.x+(c-u.y)*(x.x-u.x)/(x.y-u.y);d.push(v)}}return d.length>1&&(d.sort((m,u)=>m-u),h.x=(d[0]+d[1])/2),h}let i=this.userData.style&&this.userData.style.fillRule||"nonzero";i!=="nonzero"&&i!=="evenodd"&&(ft('Fill-rule "'+i+'" is not supported, falling back to "nonzero".'),i="nonzero");let r=i==="nonzero"?o=>o!==0:o=>(o&1)!==0,a=[];for(let o of this.subPaths){let l=o.getPoints();if(l.length<3)continue;let h=ka.area(l);if(h===0)continue;let c=new Rd;for(let d=0;d<l.length;d++)c.expandByPoint(l[d]);a.push({subPath:o,points:l,boundingBox:c,interiorPoint:t(l,c),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}a.sort((o,l)=>l.absArea-o.absArea);for(let o=0;o<a.length;o++){let l=a[o],h=0;for(let c=o-1;c>=0;c--){let d=a[c];if(d.boundingBox.containsBox(l.boundingBox)&&e(l.interiorPoint,d.points)){l.container=d.exclude?d.container:d,h=d.winding,l.winding+=h;break}}r(l.winding)===r(h)&&(l.exclude=!0)}for(let o of a)o.exclude||(o.role=o.container===null||o.container.role==="hole"?"outer":"hole");let n=[],s=new Map;for(let o of a){if(o.exclude||o.role!=="outer")continue;let l=new Ch;l.curves=o.subPath.curves,n.push(l),s.set(o,l)}for(let o of a){if(o.exclude||o.role!=="hole")continue;let l=s.get(o.container);if(!l)continue;let h=new Xn;h.curves=o.subPath.curves,l.holes.push(h)}return n}},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}})),typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Ld(){let e=null,t=!1,i=null,r=null;function a(n,s){r=e.requestAnimationFrame(a),i(n,s)}return{start:function(){t!==!0&&i!==null&&e!==null&&(r=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(n){i=n},setContext:function(n){e=n}}}function Ig(e){let t=new WeakMap;function i(l,h){let c=l.array,d=l.usage,f=c.byteLength,m=e.createBuffer();e.bindBuffer(h,m),e.bufferData(h,c,d),l.onUploadCallback();let u;if(c instanceof Float32Array)u=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=e.HALF_FLOAT;else if(c instanceof Uint16Array)u=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=e.SHORT;else if(c instanceof Uint32Array)u=e.UNSIGNED_INT;else if(c instanceof Int32Array)u=e.INT;else if(c instanceof Int8Array)u=e.BYTE;else if(c instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,c){let d=h.array,f=h.updateRanges;if(e.bindBuffer(c,l),f.length===0)e.bufferSubData(c,0,d);else{f.sort(a);let m=0;for(let u=1;u<f.length;u++){let x=f[m],v=f[u];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++m,f[m]=v)}f.length=m+1;for(let u=0,x=f.length;u<x;u++){let v=f[u];e.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(l,h){return l.start-h.start}function n(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(e.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,i(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,l,h),c.version=l.version}}return{get:n,remove:s,update:o}}function Go(e,t,i){return new jo(e,{minFilter:Kr,generateMipmaps:t,type:si,colorSpace:La,depthBuffer:i})}function Xa(e,t,i){return new kt({name:e,uniforms:t,vertexShader:bt.cube_vert,fragmentShader:i,side:di,blending:Pr,depthTest:!1,depthWrite:!1})}function Id(e){return Xa(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Nd(e){return Xa(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Ng(){return Xa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Dg(e,t,i,r,a,n){let s=new Ze(0),o=a===!0?0:1,l,h,c=null,d=0,f=null,m=new WeakMap,u=null;function x(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){let p=R.mapping;(p===Mr||p===Lr||p===un||p===dn)&&w.backgroundBlurriness>0&&R.isPMREMTexture===!1?R=v(w):R=t.get(R)}return R}function v(w){let R=w.background,p=m.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},m.set(w,p));let y=w.backgroundBlurriness;if(p.texture!==R||p.version!==R.pmremVersion||p.blurriness!==y){let P=R.image;if(!(P&&(R.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;u===null&&(u=new w0(e)),p.renderTarget=u.fromTexture(R,y,p.renderTarget),p.texture!==R&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),R.addEventListener("dispose",p.onTextureDispose),p.texture=R),p.version=R.pmremVersion,p.blurriness=y}return p.renderTarget.texture}function g(w){let R=!1,p=x(w);p===null?b(s,o):p&&p.isColor&&(b(p,1),R=!0);let y=e.xr.getEnvironmentBlendMode();y==="additive"?i.buffers.color.setClear(0,0,0,1,n):y==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,n),(e.autoClear||R)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function S(w,R){let p=x(R);p&&p.isCubeTexture?(h===void 0&&(h=new Vt(new Jt(1,1,1),new kt({name:"BackgroundCubeMaterial",uniforms:Ta(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=p,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(A0.makeRotationFromEuler(R.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(qh),h.material.toneMapped=At.getTransfer(p.colorSpace)!==Nt,(c!==p||d!==p.version||f!==e.toneMapping)&&(h.material.needsUpdate=!0,c=p,d=p.version,f=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Vt(new ci(2,2),new kt({name:"BackgroundMaterial",uniforms:Ta(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Cr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,l.material.toneMapped=At.getTransfer(p.colorSpace)!==Nt,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(c!==p||d!==p.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,c=p,d=p.version,f=e.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function b(w,R){w.getRGB(Qn,Pc(e)),i.buffers.color.setClear(Qn.r,Qn.g,Qn.b,R,n)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return s},setClearColor:function(w,R=1){s.set(w),o=R,b(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,b(s,o)},render:g,addToRenderList:S,dispose:M}}function Ug(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},a=f(null),n=a,s=!1;function o(L,B,z,O,H){let J=!1,q=d(L,O,z,B);n!==q&&(n=q,h(n.object)),J=m(L,O,z,H),J&&u(L,O,z,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(J||s)&&(s=!1,M(L,B,z,O),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function h(L){return e.bindVertexArray(L)}function c(L){return e.deleteVertexArray(L)}function d(L,B,z,O){let H=O.wireframe===!0,J=r[B.id];J===void 0&&(J={},r[B.id]=J);let q=L.isInstancedMesh===!0?L.id:0,oe=J[q];oe===void 0&&(oe={},J[q]=oe);let Q=oe[z.id];Q===void 0&&(Q={},oe[z.id]=Q);let Y=Q[H];return Y===void 0&&(Y=f(l()),Q[H]=Y),Y}function f(L){let B=[],z=[],O=[];for(let H=0;H<i;H++)B[H]=0,z[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:z,attributeDivisors:O,object:L,attributes:{},index:null}}function m(L,B,z,O){let H=n.attributes,J=B.attributes,q=0,oe=z.getAttributes();for(let Q in oe)if(oe[Q].location>=0){let Y=H[Q],ye=J[Q];if(ye===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(ye=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(ye=L.instanceColor)),Y===void 0||Y.attribute!==ye||ye&&Y.data!==ye.data)return!0;q++}return n.attributesNum!==q||n.index!==O}function u(L,B,z,O){let H={},J=B.attributes,q=0,oe=z.getAttributes();for(let Q in oe)if(oe[Q].location>=0){let Y=J[Q];Y===void 0&&(Q==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),Q==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));let ye={};ye.attribute=Y,Y&&Y.data&&(ye.data=Y.data),H[Q]=ye,q++}n.attributes=H,n.attributesNum=q,n.index=O}function x(){let L=n.newAttributes;for(let B=0,z=L.length;B<z;B++)L[B]=0}function v(L){g(L,0)}function g(L,B){let z=n.newAttributes,O=n.enabledAttributes,H=n.attributeDivisors;z[L]=1,O[L]===0&&(e.enableVertexAttribArray(L),O[L]=1),H[L]!==B&&(e.vertexAttribDivisor(L,B),H[L]=B)}function S(){let L=n.newAttributes,B=n.enabledAttributes;for(let z=0,O=B.length;z<O;z++)B[z]!==L[z]&&(e.disableVertexAttribArray(z),B[z]=0)}function b(L,B,z,O,H,J,q){q===!0?e.vertexAttribIPointer(L,B,z,H,J):e.vertexAttribPointer(L,B,z,O,H,J)}function M(L,B,z,O){x();let H=O.attributes,J=z.getAttributes(),q=B.defaultAttributeValues;for(let oe in J){let Q=J[oe];if(Q.location>=0){let Y=H[oe];if(Y===void 0&&(oe==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),oe==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor)),Y!==void 0){let ye=Y.normalized,ve=Y.itemSize,ie=t.get(Y);if(ie===void 0)continue;let ce=ie.buffer,Be=ie.type,Je=ie.bytesPerElement,$e=Be===e.INT||Be===e.UNSIGNED_INT||Y.gpuType===ys;if(Y.isInterleavedBufferAttribute){let Pe=Y.data,pt=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,lt=Y.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Le=0;Le<Q.locationSize;Le++)g(Q.location+Le,Pe.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Le=0;Le<Q.locationSize;Le++)v(Q.location+Le);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let Le=0;Le<Q.locationSize;Le++)b(Q.location+Le,ve/Q.locationSize,Be,ye,pt*Je,(lt+ve/Q.locationSize*Le)*Je,$e)}else{if(Y.isInstancedBufferAttribute){for(let Pe=0;Pe<Q.locationSize;Pe++)g(Q.location+Pe,Y.meshPerAttribute);L.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Pe=0;Pe<Q.locationSize;Pe++)v(Q.location+Pe);e.bindBuffer(e.ARRAY_BUFFER,ce);for(let Pe=0;Pe<Q.locationSize;Pe++)b(Q.location+Pe,ve/Q.locationSize,Be,ye,ve*Je,ve/Q.locationSize*Pe*Je,$e)}}else if(q!==void 0){let ye=q[oe];if(ye!==void 0)switch(ye.length){case 2:e.vertexAttrib2fv(Q.location,ye);break;case 3:e.vertexAttrib3fv(Q.location,ye);break;case 4:e.vertexAttrib4fv(Q.location,ye);break;default:e.vertexAttrib1fv(Q.location,ye)}}}}S()}function w(){P();for(let L in r){let B=r[L];for(let z in B){let O=B[z];for(let H in O){let J=O[H];for(let q in J)c(J[q].object),delete J[q];delete O[H]}}delete r[L]}}function R(L){if(r[L.id]===void 0)return;let B=r[L.id];for(let z in B){let O=B[z];for(let H in O){let J=O[H];for(let q in J)c(J[q].object),delete J[q];delete O[H]}}delete r[L.id]}function p(L){for(let B in r){let z=r[B];for(let O in z){let H=z[O];if(H[L.id]===void 0)continue;let J=H[L.id];for(let q in J)c(J[q].object),delete J[q];delete H[L.id]}}}function y(L){for(let B in r){let z=r[B],O=L.isInstancedMesh===!0?L.id:0,H=z[O];if(H!==void 0){for(let J in H){let q=H[J];for(let oe in q)c(q[oe].object),delete q[oe];delete H[J]}delete z[O],Object.keys(z).length===0&&delete r[B]}}}function P(){C(),s=!0,n!==a&&(n=a,h(n.object))}function C(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:R,releaseStatesOfObject:y,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:v,disableUnusedAttributes:S}}function Og(e,t,i){let r;function a(l){r=l}function n(l,h){e.drawArrays(r,l,h),i.update(h,r,1)}function s(l,h,c){c!==0&&(e.drawArraysInstanced(r,l,h,c),i.update(h,r,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];i.update(d,r,1)}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o}function Fg(e,t,i,r){let a;function n(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(p){return!(p!==Gi&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let y=p===si&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==_i&&p!==wi&&!y&&r.convert(p)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=i.precision!==void 0?i.precision:"highp",c=l(h);c!==h&&(ft("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.logarithmicDepthBuffer===!0&&d===!1;i.reversedDepthBuffer===!0&&d===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&d===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),u=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),v=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),g=e.getParameter(e.MAX_VERTEX_ATTRIBS),S=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),b=e.getParameter(e.MAX_VARYING_VECTORS),M=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),w=e.getParameter(e.MAX_SAMPLES),R=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:R}}function Bg(e){let t=this,i=null,r=0,a=!1,n=!1,s=new cr,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||r!==0||a;return a=f,r=d.length,m},this.beginShadows=function(){n=!0,c(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(d,f){i=c(d,f,0)},this.setState=function(d,f,m){let u=d.clippingPlanes,x=d.clipIntersection,v=d.clipShadows,g=e.get(d);if(!a||u===null||u.length===0||n&&!v)n?c(null):h();else{let S=n?0:r,b=S*4,M=g.clippingState||null;l.value=M,M=c(u,f,b,m);for(let w=0;w!==b;++w)M[w]=i[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function c(d,f,m,u){let x=d!==null?d.length:0,v=null;if(x!==0){if(v=l.value,u!==!0||v===null){let g=m+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(v===null||v.length<g)&&(v=new Float32Array(g));for(let b=0,M=m;b!==x;++b,M+=4)s.copy(d[b]).applyMatrix4(S,o),s.normal.toArray(v,M),v[M+3]=s.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,v}}function zg(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gh}u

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
	`)}function Vg(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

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
	`)}function kg(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${C0}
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
	`)}function qg(e){let t=new WeakMap,i=new WeakMap,r=null;function a(f,m=!1){return f==null?null:m?s(f):n(f)}function n(f){if(f&&f.isTexture){let m=f.mapping;if(m===un||m===dn)if(t.has(f)){let u=t.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let x=new jo(u.height);return x.fromEquirectangularTexture(e,f),t.set(f,x),f.addEventListener("dispose",h),o(x.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,u=m===un||m===dn,x=m===Mr||m===Lr;if(u||x){let v=i.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return r===null&&(r=new Yo(e)),v=u?r.fromEquirectangular(f,v):r.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,i.set(f,v),v.texture;if(v!==void 0)return v.texture;{let S=f.image;return u&&S&&S.height>0||x&&S&&l(S)?(r===null&&(r=new Yo(e)),v=u?r.fromEquirectangular(f):r.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,i.set(f,v),f.addEventListener("dispose",c),v.texture):null}}}return f}function o(f,m){return m===un?f.mapping=Mr:m===dn&&(f.mapping=Lr),f}function l(f){let m=0,u=6;for(let x=0;x<u;x++)f[x]!==void 0&&m++;return m===u}function h(f){let m=f.target;m.removeEventListener("dispose",h);let u=t.get(m);u!==void 0&&(t.delete(m),u.dispose())}function c(f){let m=f.target;m.removeEventListener("dispose",c);let u=i.get(m);u!==void 0&&(i.delete(m),u.dispose())}function d(){t=new WeakMap,i=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:a,dispose:d}}function Hg(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let a=e.getExtension(r);return t[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&ki("WebGLRenderer: "+r+" extension not supported."),a}}}function Gg(e,t,i,r){let a={},n=new WeakMap,s=new FinalizationRegistry(u=>delete a[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let v in u.attributes)t.remove(u.attributes[v]);u.removeEventListener("dispose",o),delete a[u.id],s.unregister(u);let x=n.get(u);x&&(t.remove(x),n.delete(u)),r.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,i.memory.geometries--}function h(u,x){return a[x.id]!==void 0||(x.addEventListener("dispose",o),a[x.id]=new WeakRef(x),s.register(x,x.id,x),i.memory.geometries++),x}function c(u){let x=u.attributes;for(let v in x)t.update(x[v],e.ARRAY_BUFFER)}function d(u){let x=u.index,v=u.attributes.position,g=0;if(v===void 0)return;let S=x!==null?x.count:v.count-1,b=v.count>=65535?nh:ah,M=new b(Math.ceil(S/3)*6,1),w=M.array;if(x!==null){let p=x.array;g=x.version;for(let y=0,P=0;y<S;y+=3){let C=p[y+0],L=p[y+1],B=p[y+2];w[P++]=C,w[P++]=L,w[P++]=L,w[P++]=B,w[P++]=B,w[P++]=C}}else{g=v.version;for(let p=0,y=0;p<S;p+=3){let P=p+0,C=p+1,L=p+2;w[y++]=P,w[y++]=C,w[y++]=C,w[y++]=L,w[y++]=L,w[y++]=P}}M.version=g;let R=n.get(u);R&&t.remove(R),n.set(u,M)}function f(u){let x=n.get(u);if(x){let v=u.index;v!==null&&x.version<v.version&&d(u)}else d(u);return n.get(u)}function m(){for(let u in a){let x=a[u].deref();x!==void 0&&l(x)}}return{get:h,update:c,getWireframeAttribute:f,dispose:m}}function Wg(e,t,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,f){e.drawElements(r,f,n,d*s),i.update(f,r,1)}function h(d,f,m){m!==0&&(e.drawElementsInstanced(r,f,n,d*s,m),i.update(f,r,m))}function c(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,f,0,n,d,0,m);let u=0;for(let x=0;x<m;x++)u+=f[x];i.update(u,r,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Xg(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(n/3);break;case e.LINES:i.lines+=o*(n/2);break;case e.LINE_STRIP:i.lines+=o*(n-1);break;case e.LINE_LOOP:i.lines+=o*n;break;case e.POINTS:i.points+=o*n;break;default:mt("WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:a,update:r}}function jg(e,t,i){let r=new WeakMap,a=new Ft;function n(s,o,l){let h=s.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,f=r.get(o);if(f===void 0||f.count!==d){let m=function(){y.dispose(),r.delete(o),o.removeEventListener("dispose",m)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],M=0;u===!0&&(M=1),x===!0&&(M=2),v===!0&&(M=3);let w=o.attributes.position.count*M,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let p=new Float32Array(w*R*4*d),y=new Wl(p,w,R,d);y.type=wi,y.needsUpdate=!0;let P=M*4;for(let C=0;C<d;C++){let L=g[C],B=S[C],z=b[C],O=w*R*4*C;for(let H=0;H<L.count;H++){let J=H*P;u===!0&&(a.fromBufferAttribute(L,H),p[O+J+0]=a.x,p[O+J+1]=a.y,p[O+J+2]=a.z,p[O+J+3]=0),x===!0&&(a.fromBufferAttribute(B,H),p[O+J+4]=a.x,p[O+J+5]=a.y,p[O+J+6]=a.z,p[O+J+7]=0),v===!0&&(a.fromBufferAttribute(z,H),p[O+J+8]=a.x,p[O+J+9]=a.y,p[O+J+10]=a.z,p[O+J+11]=z.itemSize===4?a.w:1)}}f={count:d,texture:y,size:new Ee(w,R)},r.set(o,f),o.addEventListener("dispose",m)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let m=0;for(let x=0;x<h.length;x++)m+=h[x];let u=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(e,"morphTargetBaseInfluence",u),l.getUniforms().setValue(e,"morphTargetInfluences",h)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:n}}function Yg(e,t,i,r,a){let n=new WeakMap;function s(h){let c=a.render.frame,d=h.geometry,f=t.get(h,d);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),n.get(h)!==c&&(i.update(h.instanceMatrix,e.ARRAY_BUFFER),h.instanceColor!==null&&i.update(h.instanceColor,e.ARRAY_BUFFER),n.set(h,c))),h.isSkinnedMesh){let m=h.skeleton;n.get(m)!==c&&(m.update(),n.set(m,c))}return f}function o(){n=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),r.releaseStatesOfObject(c),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:s,dispose:o}}function Jg(e,t,i,r,a,n){let s=new li(t,i,{type:e,depthBuffer:a,stencilBuffer:n,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Gt;c.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Mt([0,2,0,0,2,0],2));let d=new $u({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vt(c,d),m=new zo(-1,1,1,-1,0,1),u=null,x=null,v=!1,g,S=null,b=[],M=!1,w=performance.now();this.setSize=function(R,p){s.setSize(R,p),o!==null&&o.setSize(R,p),l!==null&&l.setSize(R,p);for(let y=0;y<b.length;y++){let P=b[y];P.setSize&&P.setSize(R,p)}},this.setEffects=function(R){b=R,M=b.length>0&&b[0].isRenderPass===!0;let p=s.width,y=s.height;b.length>0&&o===null&&(o=new li(p,y,{type:si,depthBuffer:!1,stencilBuffer:!1}),l=new li(p,y,{type:si,depthBuffer:!1,stencilBuffer:!1}));let P=a===!0&&b.some(C=>C.needsDepthTexture===!0);P!==(s.depthTexture!==null)&&(P===!0&&h===null&&(h=new pa(p,y),n===!0&&(h.format=ar,h.type=Zr)),s.dispose(),s.depthTexture=P?h:null,s.resolveDepthBuffer=P,s.storeMultisampledDepthBuffer=P);for(let C=0;C<b.length;C++){let L=b[C];L.setSize&&L.setSize(p,y),P&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(R,p){if(v||R.toneMapping===qi&&b.length===0)return!1;if(S=p,p!==null){let y=p.width,P=p.height;(s.width!==y||s.height!==P)&&this.setSize(y,P)}return M===!1&&R.setRenderTarget(s),g=R.toneMapping,R.toneMapping=qi,!0},this.hasRenderPass=function(){return M},this.end=function(R){R.toneMapping=g,v=!0;let p=performance.now(),y=(p-w)/1e3;w=p;let P=s,C=o;for(let L=0;L<b.length;L++){let B=b[L];B.enabled!==!1&&(B.render(R,C,P,y),B.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(u!==R.outputColorSpace||x!==R.toneMapping){u=R.outputColorSpace,x=R.toneMapping,d.defines={},At.getTransfer(u)===Nt&&(d.defines.SRGB_TRANSFER="");let L=N0[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,R.setRenderTarget(S),R.render(f,m),S=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),d.dispose()}}function ja(e,t,i){let r=e[0];if(r<=0||r>0)return e;let a=t*i,n=$h[a];if(n===void 0&&(n=new Float32Array(a),$h[a]=n),t!==0){r.toArray(n,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(n,o)}return n}function Qt(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function ei(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Wo(e,t){let i=Qh[t];i===void 0&&(i=new Int32Array(t),Qh[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function Kg(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Zg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Qt(i,t))return;e.uniform2fv(this.addr,t),ei(i,t)}}function $g(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Qt(i,t))return;e.uniform3fv(this.addr,t),ei(i,t)}}function Qg(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Qt(i,t))return;e.uniform4fv(this.addr,t),ei(i,t)}}function e1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Qt(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),ei(i,t)}else{if(Qt(i,r))return;ic.set(r),e.uniformMatrix2fv(this.addr,!1,ic),ei(i,r)}}function t1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Qt(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),ei(i,t)}else{if(Qt(i,r))return;tc.set(r),e.uniformMatrix3fv(this.addr,!1,tc),ei(i,r)}}function i1(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(Qt(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),ei(i,t)}else{if(Qt(i,r))return;ec.set(r),e.uniformMatrix4fv(this.addr,!1,ec),ei(i,r)}}function r1(e,t){let i=this.cache;t=Number(t),i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function a1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Qt(i,t))return;e.uniform2iv(this.addr,t),ei(i,t)}}function n1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Qt(i,t))return;e.uniform3iv(this.addr,t),ei(i,t)}}function s1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Qt(i,t))return;e.uniform4iv(this.addr,t),ei(i,t)}}function o1(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function l1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Qt(i,t))return;e.uniform2uiv(this.addr,t),ei(i,t)}}function h1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Qt(i,t))return;e.uniform3uiv(this.addr,t),ei(i,t)}}function c1(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Qt(i,t))return;e.uniform4uiv(this.addr,t),ei(i,t)}}function Xo(e){return e.version===0&&(e.compareFunction=zl,e.needsUpdate=!0),e}function u1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_2D_SHADOW?n=Xo(jh):n=Xh,i.setTexture2D(t||n,a)}function d1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(t||Kh,a)}function p1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a);let n;this.type===e.SAMPLER_CUBE_SHADOW?n=Xo(Yh):n=Zh,i.setTextureCube(t||n,a)}function f1(e,t,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(e.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(t||Jh,a)}function m1(e){switch(e){case 5126:return Kg;case 35664:return Zg;case 35665:return $g;case 35666:return Qg;case 35674:return e1;case 35675:return t1;case 35676:return i1;case 5124:case 35670:return r1;case 35667:case 35671:return a1;case 35668:case 35672:return n1;case 35669:case 35673:return s1;case 5125:return o1;case 36294:return l1;case 36295:return h1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return f1}}function g1(e,t){e.uniform1fv(this.addr,t)}function v1(e,t){let i=ja(t,this.size,2);e.uniform2fv(this.addr,i)}function _1(e,t){let i=ja(t,this.size,3);e.uniform3fv(this.addr,i)}function x1(e,t){let i=ja(t,this.size,4);e.uniform4fv(this.addr,i)}function M1(e,t){let i=ja(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function y1(e,t){let i=ja(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function S1(e,t){let i=ja(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function b1(e,t){e.uniform1iv(this.addr,t)}function T1(e,t){e.uniform2iv(this.addr,t)}function E1(e,t){e.uniform3iv(this.addr,t)}function w1(e,t){e.uniform4iv(this.addr,t)}function A1(e,t){e.uniform1uiv(this.addr,t)}function R1(e,t){e.uniform2uiv(this.addr,t)}function C1(e,t){e.uniform3uiv(this.addr,t)}function P1(e,t){e.uniform4uiv(this.addr,t)}function L1(e,t,i){let r=this.cache,a=t.length,n=Wo(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));let s;this.type===e.SAMPLER_2D_SHADOW?s=Xo(jh):s=Xh;for(let o=0;o!==a;++o)i.setTexture2D(t[o]||s,n[o])}function I1(e,t,i){let r=this.cache,a=t.length,n=Wo(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));for(let s=0;s!==a;++s)i.setTexture3D(t[s]||Kh,n[s])}function N1(e,t,i){let r=this.cache,a=t.length,n=Wo(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));let s;this.type===e.SAMPLER_CUBE_SHADOW?s=Xo(Yh):s=Zh;for(let o=0;o!==a;++o)i.setTextureCube(t[o]||s,n[o])}function D1(e,t,i){let r=this.cache,a=t.length,n=Wo(i,a);Qt(r,n)||(e.uniform1iv(this.addr,n),ei(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(t[s]||Jh,n[s])}function U1(e){switch(e){case 5126:return g1;case 35664:return v1;case 35665:return _1;case 35666:return x1;case 35674:return M1;case 35675:return y1;case 35676:return S1;case 5124:case 35670:return b1;case 35667:case 35671:return T1;case 35668:case 35672:return E1;case 35669:case 35673:return w1;case 5125:return A1;case 36294:return R1;case 36295:return C1;case 36296:return P1;case 35678:case 36198:case 36298:case 36306:case 35682:return L1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return N1;case 36289:case 36303:case 36311:case 36292:return D1}}function Dd(e,t){e.seq.push(t),e.map[t.id]=t}function O1(e,t,i){let r=e.name,a=r.length;for(Jo.lastIndex=0;;){let n=Jo.exec(r),s=Jo.lastIndex,o=n[1],l=n[2]==="]",h=n[3];if(l&&(o=o|0),h===void 0||h==="["&&s+2===a){Dd(i,h===void 0?new D0(o,e,t):new U0(o,e,t));break}else{let c=i.map[o];c===void 0&&(c=new O0(o),Dd(i,c)),i=c}}}function Ud(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}function F1(e,t){let i=e.split(`
`),r=[],a=Math.max(t-6,0),n=Math.min(t+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}function B1(e){At._getMatrix(rc,At.workingColorSpace,e);let t=`mat3( ${rc.elements.map(i=>i.toFixed(4))} )`;switch(At.getTransfer(e)){case Mn:return[t,"LinearTransferOETF"];case Nt:return[t,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Od(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),a=(e.getShaderInfoLog(t)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+F1(e.getShaderSource(t),s)}else return a}function z1(e,t){let i=B1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function V1(e,t){let i=z0[t];return i===void 0?(ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}function k1(){At.getLuminanceCoefficients(ts);let e=ts.x.toFixed(4),t=ts.y.toFixed(4),i=ts.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($n).join(`
`)}function H1(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function G1(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=e.getActiveAttrib(t,a),s=n.name,o=1;n.type===e.FLOAT_MAT2&&(o=2),n.type===e.FLOAT_MAT3&&(o=3),n.type===e.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function $n(e){return e!==""}function Fd(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bd(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function zh(e){return e.replace(V0,W1)}function W1(e,t){let i=bt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(i)}function zd(e){return e.replace(k0,X1)}function X1(e,t,i,r){let a="";for(let n=parseInt(t);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function Vd(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function j1(e){return q0[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Y1(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":H0[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}function J1(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":G0[e.combine]||"ENVMAP_BLENDING_NONE"}function K1(e,t,i,r){let a=e.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=j1(i),h=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Y1(i),d=J1(i),f=q1(i),m=H1(n),u=a.createProgram(),x,v,g=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter($n).join(`
`),x.length>0&&(x+=`
`),v=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m].filter($n).join(`
`),v.length>0&&(v+=`
`)):(x=[Vd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($n).join(`
`),v=[Vd(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,m,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.envMap?"#define "+c:"",i.envMap?"#define "+d:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==qi?"#define TONE_MAPPING":"",i.toneMapping!==qi?bt.tonemapping_pars_fragment:"",i.toneMapping!==qi?V1("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,z1("linearToOutputTexel",i.outputColorSpace),k1(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter($n).join(`
`)),s=zh(s),s=Fd(s,i),s=Bd(s,i),o=zh(o),o=Fd(o,i),o=Bd(o,i),s=zd(s),o=zd(o),i.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,v=["#define varying in",i.glslVersion===Vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let S=g+x+s,b=g+v+o,M=Ud(a,a.VERTEX_SHADER,S),w=Ud(a,a.FRAGMENT_SHADER,b);a.attachShader(u,M),a.attachShader(u,w),i.index0AttributeName!==void 0?a.bindAttribLocation(u,0,i.index0AttributeName):i.hasPositionAttribute===!0&&a.bindAttribLocation(u,0,"position"),a.linkProgram(u);function R(C){if(e.debug.checkShaderErrors){let L=a.getProgramInfoLog(u)||"",B=a.getShaderInfoLog(M)||"",z=a.getShaderInfoLog(w)||"",O=L.trim(),H=B.trim(),J=z.trim(),q=!0,oe=!0;if(a.getProgramParameter(u,a.LINK_STATUS)===!1)if(q=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,u,M,w);else{let Q=Od(a,M,"vertex"),Y=Od(a,w,"fragment");mt("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(u,a.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Q+`
`+Y)}else O!==""?ft("WebGLProgram: Program Info Log:",O):(H===""||J==="")&&(oe=!1);oe&&(C.diagnostics={runnable:q,programLog:O,vertexShader:{log:H,prefix:x},fragmentShader:{log:J,prefix:v}})}a.deleteShader(M),a.deleteShader(w),p=new es(a,u),y=G1(a,u)}let p;this.getUniforms=function(){return p===void 0&&R(this),p};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let P=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(u,F0)),P},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(u),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=B0++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=M,this.fragmentShader=w,this}function Z1(e){return e===Ir||e===vn||e===_n}function $1(e,t,i,r,a,n){let s=new Yl,o=new X0,l=new Set,h=[],c=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(p){return l.add(p),p===0?"uv":`uv${p}`}function u(p,y,P,C,L,B){let z=C.fog,O=L.geometry,H=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,q=t.get(p.envMap||H,J),oe=f[p.type],Q=r.precision;p.precision!==null&&(Q=r.getMaxPrecision(p.precision),Q!==p.precision&&ft("WebGLProgram.getParameters:",p.precision,"not supported, using",Q,"instead."));let Y=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ye=Y!==void 0?Y.length:0,ve=0;O.morphAttributes.position!==void 0&&(ve=1),O.morphAttributes.normal!==void 0&&(ve=2),O.morphAttributes.color!==void 0&&(ve=3);let ie,ce,Be,Je;if(oe){let Xe=Ki[oe];ie=Xe.vertexShader,ce=Xe.fragmentShader}else{ie=p.vertexShader,ce=p.fragmentShader;let Xe=o.getVertexShaderStage(p),wt=o.getFragmentShaderStage(p);o.update(p,Xe,wt),Be=Xe.id,Je=wt.id}let $e=e.getRenderTarget(),Pe=e.state.buffers.depth.getReversed(),pt=L.isInstancedMesh===!0,lt=L.isBatchedMesh===!0,Le=!!p.map,qe=!!p.matcap,_e=!!q,Ae=_e&&q.isPMREMTexture===!0,Te=!!p.aoMap,De=!!p.lightMap,Ke=!!p.bumpMap&&p.wireframe===!1,tt=!!p.normalMap,rt=!!p.displacementMap,we=!!p.emissiveMap,xt=!!p.metalnessMap,yt=!!p.roughnessMap,G=p.anisotropy>0,K=p.clearcoat>0,ne=p.diffuseRoughness>0,Ce=p.dispersion>0,te=p.retroreflectivity>0,xe=p.iridescence>0,fe=p.sheen>0,me=p.transmission>0,ct=G&&!!p.anisotropyMap,I=K&&!!p.clearcoatMap,T=K&&!!p.clearcoatNormalMap,Z=K&&!!p.clearcoatRoughnessMap,Me=ne&&!!p.diffuseRoughnessMap,de=xe&&!!p.iridescenceMap,Fe=xe&&!!p.iridescenceThicknessMap,Ue=fe&&!!p.sheenColorMap,j=fe&&!!p.sheenRoughnessMap,re=!!p.specularMap,ke=!!p.specularColorMap,st=!!p.specularIntensityMap,U=me&&!!p.transmissionMap,Re=me&&!!p.thicknessMap,be=!!p.gradientMap,Ne=!!p.alphaMap,je=p.alphaTest>0,We=!!p.alphaHash,Se=!!p.extensions,ht=qi;p.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(ht=e.toneMapping);let Et=Ae?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,ot={shaderID:oe,shaderType:p.type,shaderName:p.name,vertexShader:ie,fragmentShader:ce,defines:p.defines,customVertexShaderID:Be,customFragmentShaderID:Je,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:Q,batching:lt,batchingColor:lt&&L._colorsTexture!==null,instancing:pt,instancingColor:pt&&L.instanceColor!==null,instancingMorph:pt&&L.morphTexture!==null,outputColorSpace:$e===null?e.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Le,matcap:qe,envMap:_e,envMapMode:_e&&q.mapping,envMapPMREM:Ae,envMapMaxLod:Ae?Et.length-1:null,envMapSize:Ae?Et[0].width:null,aoMap:Te,lightMap:De,bumpMap:Ke,normalMap:tt,displacementMap:rt,emissiveMap:we,normalMapObjectSpace:tt&&p.normalMapType===su,normalMapTangentSpace:tt&&p.normalMapType===so,packedNormalMap:tt&&p.normalMapType===so&&Z1(p.normalMap.format),metalnessMap:xt,roughnessMap:yt,anisotropy:G,anisotropyMap:ct,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:ne,diffuseRoughnessMap:Me,dispersion:Ce,retroreflection:te,iridescence:xe,iridescenceMap:de,iridescenceThicknessMap:Fe,sheen:fe,sheenColorMap:Ue,sheenRoughnessMap:j,specularMap:re,specularColorMap:ke,specularIntensityMap:st,transmission:me,transmissionMap:U,thicknessMap:Re,gradientMap:be,opaque:p.transparent===!1&&p.blending===Ra&&p.alphaToCoverage===!1,alphaMap:Ne,alphaTest:je,alphaHash:We,combine:p.combine,mapUv:Le&&m(p.map.channel),aoMapUv:Te&&m(p.aoMap.channel),lightMapUv:De&&m(p.lightMap.channel),bumpMapUv:Ke&&m(p.bumpMap.channel),normalMapUv:tt&&m(p.normalMap.channel),displacementMapUv:rt&&m(p.displacementMap.channel),emissiveMapUv:we&&m(p.emissiveMap.channel),metalnessMapUv:xt&&m(p.metalnessMap.channel),roughnessMapUv:yt&&m(p.roughnessMap.channel),anisotropyMapUv:ct&&m(p.anisotropyMap.channel),clearcoatMapUv:I&&m(p.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&m(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&m(p.diffuseRoughnessMap.channel),iridescenceMapUv:de&&m(p.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&m(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&m(p.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(p.sheenRoughnessMap.channel),specularMapUv:re&&m(p.specularMap.channel),specularColorMapUv:ke&&m(p.specularColorMap.channel),specularIntensityMapUv:st&&m(p.specularIntensityMap.channel),transmissionMapUv:U&&m(p.transmissionMap.channel),thicknessMapUv:Re&&m(p.thicknessMap.channel),alphaMapUv:Ne&&m(p.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(tt||G),vertexNormals:!!O.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(Le||Ne),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||O.attributes.normal===void 0&&tt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:ve,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Xe=>Xe.texture!==null).length,numClippingPlanes:n.numPlanes,numClipIntersection:n.numIntersection,dithering:p.dithering,shadowMapEnabled:e.shadowMap.enabled&&P.length>0,shadowMapType:e.shadowMap.type,toneMapping:ht,decodeVideoTexture:Le&&p.map.isVideoTexture===!0&&At.getTransfer(p.map.colorSpace)===Nt,decodeVideoTextureEmissive:we&&p.emissiveMap.isVideoTexture===!0&&At.getTransfer(p.emissiveMap.colorSpace)===Nt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Kt,flipSided:p.side===di,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Se&&p.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&p.extensions.multiDraw===!0||lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return ot.vertexUv1s=l.has(1),ot.vertexUv2s=l.has(2),ot.vertexUv3s=l.has(3),l.clear(),ot}function x(p){let y=[];if(p.shaderID?y.push(p.shaderID):(y.push(p.customVertexShaderID),y.push(p.customFragmentShaderID)),p.defines!==void 0)for(let P in p.defines)y.push(P),y.push(p.defines[P]);return p.isRawShaderMaterial===!1&&(v(y,p),g(y,p)),y.push(p.customProgramCacheKey),y.join()}function v(p,y){p.push(y.precision),p.push(y.outputColorSpace),p.push(y.envMapMode),p.push(y.envMapPMREM),p.push(y.envMapMaxLod),p.push(y.envMapSize),p.push(y.mapUv),p.push(y.alphaMapUv),p.push(y.lightMapUv),p.push(y.aoMapUv),p.push(y.bumpMapUv),p.push(y.normalMapUv),p.push(y.displacementMapUv),p.push(y.emissiveMapUv),p.push(y.metalnessMapUv),p.push(y.roughnessMapUv),p.push(y.anisotropyMapUv),p.push(y.clearcoatMapUv),p.push(y.clearcoatNormalMapUv),p.push(y.clearcoatRoughnessMapUv),p.push(y.diffuseRoughnessMapUv),p.push(y.iridescenceMapUv),p.push(y.iridescenceThicknessMapUv),p.push(y.sheenColorMapUv),p.push(y.sheenRoughnessMapUv),p.push(y.specularMapUv),p.push(y.specularColorMapUv),p.push(y.specularIntensityMapUv),p.push(y.transmissionMapUv),p.push(y.thicknessMapUv),p.push(y.combine),p.push(y.fogExp2),p.push(y.sizeAttenuation),p.push(y.morphTargetsCount),p.push(y.numSunLights),p.push(y.numDirLights),p.push(y.numPointLights),p.push(y.numSpotLights),p.push(y.numSpotLightMaps),p.push(y.numHemiLights),p.push(y.numRectAreaLights),p.push(y.numSunLightShadows),p.push(y.numDirLightShadows),p.push(y.numPointLightShadows),p.push(y.numSpotLightShadows),p.push(y.numSpotLightShadowsWithMaps),p.push(y.numLightProbeGrids),p.push(y.shadowMapType),p.push(y.toneMapping),p.push(y.numClippingPlanes),p.push(y.numClipIntersection),p.push(y.depthPacking)}function g(p,y){s.disableAll(),y.instancing&&s.enable(0),y.instancingColor&&s.enable(1),y.instancingMorph&&s.enable(2),y.matcap&&s.enable(3),y.envMap&&s.enable(4),y.normalMapObjectSpace&&s.enable(5),y.normalMapTangentSpace&&s.enable(6),y.clearcoat&&s.enable(7),y.iridescence&&s.enable(8),y.alphaTest&&s.enable(9),y.vertexColors&&s.enable(10),y.vertexAlphas&&s.enable(11),y.vertexUv1s&&s.enable(12),y.vertexUv2s&&s.enable(13),y.vertexUv3s&&s.enable(14),y.vertexTangents&&s.enable(15),y.anisotropy&&s.enable(16),y.alphaHash&&s.enable(17),y.batching&&s.enable(18),y.dispersion&&s.enable(19),y.retroreflection&&s.enable(24),y.diffuseRoughness&&s.enable(25),y.batchingColor&&s.enable(20),y.gradientMap&&s.enable(21),y.packedNormalMap&&s.enable(22),y.vertexNormals&&s.enable(23),p.push(s.mask),s.disableAll(),y.fog&&s.enable(0),y.useFog&&s.enable(1),y.flatShading&&s.enable(2),y.logarithmicDepthBuffer&&s.enable(3),y.reversedDepthBuffer&&s.enable(4),y.skinning&&s.enable(5),y.morphTargets&&s.enable(6),y.morphNormals&&s.enable(7),y.morphColors&&s.enable(8),y.premultipliedAlpha&&s.enable(9),y.shadowMapEnabled&&s.enable(10),y.doubleSided&&s.enable(11),y.flipSided&&s.enable(12),y.useDepthPacking&&s.enable(13),y.dithering&&s.enable(14),y.transmission&&s.enable(15),y.sheen&&s.enable(16),y.opaque&&s.enable(17),y.pointsUvs&&s.enable(18),y.decodeVideoTexture&&s.enable(19),y.decodeVideoTextureEmissive&&s.enable(20),y.alphaToCoverage&&s.enable(21),y.numLightProbeGrids>0&&s.enable(22),y.hasPositionAttribute&&s.enable(23),p.push(s.mask)}function S(p){let y=f[p.type],P;if(y){let C=Ki[y];P=qa.clone(C.uniforms)}else P=p.uniforms;return P}function b(p,y){let P=c.get(y);return P!==void 0?++P.usedTimes:(P=new K1(e,y,p,a),h.push(P),c.set(y,P)),P}function M(p){if(--p.usedTimes===0){let y=h.indexOf(p);h[y]=h[h.length-1],h.pop(),c.delete(p.cacheKey),p.destroy()}}function w(p){o.remove(p)}function R(){o.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:S,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:R}}function Q1(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function a(s,o,l){e.get(s)[o]=l}function n(){e=new WeakMap}return{has:t,get:i,remove:r,update:a,dispose:n}}function ev(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function kd(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function qd(){let e=[],t=0,i=[],r=[],a=[];function n(){t=0,i.length=0,r.length=0,a.length=0}function s(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,u,x,v,g){let S=e[t];return S===void 0?(S={id:f.id,object:f,geometry:m,material:u,materialVariant:s(f),groupOrder:x,renderOrder:f.renderOrder,z:v,group:g},e[t]=S):(S.id=f.id,S.object=f,S.geometry=m,S.material=u,S.materialVariant=s(f),S.groupOrder=x,S.renderOrder=f.renderOrder,S.z=v,S.group=g),t++,S}function l(f,m,u,x,v,g,S){S.reversedDepth===!0&&(v=-v);let b=o(f,m,u,x,v,g);u.transmission>0?r.push(b):u.transparent===!0?a.push(b):i.push(b)}function h(f,m,u,x,v,g){let S=o(f,m,u,x,v,g);u.transmission>0?r.unshift(S):u.transparent===!0?a.unshift(S):i.unshift(S)}function c(f,m){i.length>1&&i.sort(f||ev),r.length>1&&r.sort(m||kd),a.length>1&&a.sort(m||kd)}function d(){for(let f=t,m=e.length;f<m;f++){let u=e[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:l,unshift:h,finish:d,sort:c}}function tv(){let e=new WeakMap;function t(r,a){let n=e.get(r),s;return n===void 0?(s=new qd,e.set(r,[s])):a>=n.length?(s=new qd,n.push(s)):s=n[a],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function iv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new k,color:new Ze};break;case"SpotLight":i={position:new k,direction:new k,color:new Ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new k,color:new Ze,distance:0,decay:0};break;case"HemisphereLight":i={direction:new k,skyColor:new Ze,groundColor:new Ze};break;case"RectAreaLight":i={color:new Ze,position:new k,halfWidth:new k,halfHeight:new k};break}return e[t.id]=i,i}}}function rv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}function av(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function nv(e){let t=new iv,i=rv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},a=new k,n=new Dt,s=new Dt;function o(h){let c=0,d=0,f=0,m=0,u=0,x=0,v=0,g=0,S=0,b=0,M=0,w=0,R=0,p=0,y=0,P=0;h.sort(av);for(let L=0,B=h.length;L<B;L++){let z=h[L],O=z.color,H=z.intensity,J=z.distance,q=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Ir?q=z.shadow.map.texture:q=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)c+=O.r*H,d+=O.g*H,f+=O.b*H;else if(z.isSunLight){let oe=t.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Q=z.shadow,Y=i.get(z);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),r.sunShadow[u]=Y,r.sunShadowMap[u]=q;let ye=Q.getViewportCount();for(let ve=0;ve<ye;ve++)r.sunShadowMatrix[x+ve]=Q.getMatrix(ve),r.sunShadowCascade[x+ve]=Q._cascadeData[ve];x+=ye,u++}r.sun[m]=oe,m++}else if(z.isDirectionalLight){let oe=t.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let Q=z.shadow,Y=i.get(z);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,r.directionalShadow[v]=Y,r.directionalShadowMap[v]=q,r.directionalShadowMatrix[v]=z.shadow.matrix,w++}r.directional[v]=oe,v++}else if(z.isSpotLight){let oe=t.get(z);oe.position.setFromMatrixPosition(z.matrixWorld),oe.color.copy(O).multiplyScalar(H),oe.distance=J,oe.coneCos=Math.cos(z.angle),oe.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),oe.decay=z.decay,r.spot[S]=oe;let Q=z.shadow;if(z.map&&(r.spotLightMap[y]=z.map,y++,Q.updateMatrices(z),z.castShadow&&P++),r.spotLightMatrix[S]=Q.matrix,z.castShadow){let Y=i.get(z);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,r.spotShadow[S]=Y,r.spotShadowMap[S]=q,p++}S++}else if(z.isRectAreaLight){let oe=t.get(z);oe.color.copy(O).multiplyScalar(H),oe.halfWidth.set(z.width*.5,0,0),oe.halfHeight.set(0,z.height*.5,0),r.rectArea[b]=oe,b++}else if(z.isPointLight){let oe=t.get(z);if(oe.color.copy(z.color).multiplyScalar(z.intensity),oe.distance=z.distance,oe.decay=z.decay,z.castShadow){let Q=z.shadow,Y=i.get(z);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,r.pointShadow[g]=Y,r.pointShadowMap[g]=q,r.pointShadowMatrix[g]=z.shadow.matrix,R++}r.point[g]=oe,g++}else if(z.isHemisphereLight){let oe=t.get(z);oe.skyColor.copy(z.color).multiplyScalar(H),oe.groundColor.copy(z.groundColor).multiplyScalar(H),r.hemi[M]=oe,M++}}b>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=He.LTC_FLOAT_1,r.rectAreaLTC2=He.LTC_FLOAT_2):(r.rectAreaLTC1=He.LTC_HALF_1,r.rectAreaLTC2=He.LTC_HALF_2)),r.ambient[0]=c,r.ambient[1]=d,r.ambient[2]=f;let C=r.hash;(C.sunLength!==m||C.directionalLength!==v||C.pointLength!==g||C.spotLength!==S||C.rectAreaLength!==b||C.hemiLength!==M||C.numSunShadows!==u||C.numDirectionalShadows!==w||C.numPointShadows!==R||C.numSpotShadows!==p||C.numSpotMaps!==y)&&(r.sun.length=m,r.directional.length=v,r.spot.length=S,r.rectArea.length=b,r.point.length=g,r.hemi.length=M,r.sunShadow.length=u,r.sunShadowMap.length=u,r.sunShadowMatrix.length=x,r.sunShadowCascade.length=x,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.directionalShadowMatrix.length=w,r.pointShadow.length=R,r.pointShadowMap.length=R,r.pointShadowMatrix.length=R,r.spotShadow.length=p,r.spotShadowMap.length=p,r.spotLightMatrix.length=p+y-P,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=P,C.sunLength=m,C.directionalLength=v,C.pointLength=g,C.spotLength=S,C.rectAreaLength=b,C.hemiLength=M,C.numSunShadows=u,C.numDirectionalShadows=w,C.numPointShadows=R,C.numSpotShadows=p,C.numSpotMaps=y,r.version=Y0++)}function l(h,c){let d=0,f=0,m=0,u=0,x=0,v=0,g=c.matrixWorldInverse;for(let S=0,b=h.length;S<b;S++){let M=h[S];if(M.isSunLight){let w=r.sun[d];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),d++}else if(M.isDirectionalLight){let w=r.directional[f];w.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(g),f++}else if(M.isSpotLight){let w=r.spot[u];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(a),w.direction.transformDirection(g),u++}else if(M.isRectAreaLight){let w=r.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),s.identity(),n.copy(M.matrixWorld),n.premultiply(g),s.extractRotation(n),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(s),w.halfHeight.applyMatrix4(s),x++}else if(M.isPointLight){let w=r.point[m];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),m++}else if(M.isHemisphereLight){let w=r.hemi[v];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:r}}function Hd(e){let t=new nv(e),i=[],r=[],a=[];function n(d){c.camera=d,i.length=0,r.length=0,a.length=0}function s(d){d.isLightProbeGrid?a.push(d):i.push(d)}function o(d){r.push(d)}function l(){t.setup(i),a.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(i,d)}let c={lightsArray:i,shadowsArray:r,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:n,state:c,setupLights:l,setupLightsView:h,pushLight:s,pushShadow:o}}function sv(e){let t=new WeakMap;function i(a,n=0){let s=t.get(a),o;return s===void 0?(o=new Hd(e),t.set(a,[o])):n>=s.length?(o=new Hd(e),s.push(o)):o=s[n],o}function r(){t=new WeakMap}return{get:i,dispose:r}}function ov(e,t,i){let r=new Va,a=new Ee,n=new Ee,s=new Ft,o=new ed,l=new td,h={},c=i.maxTextureSize,d={[Cr]:di,[di]:Cr,[Kt]:Kt},f=new kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:J0,fragmentShader:K0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let u=new Gt;u.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Vt(u,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;this.render=function(R,p,y){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||R.length===0)return;this.type===Fc&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let P=e.getRenderTarget(),C=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),B=e.state;B.setBlending(Pr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=g!==this.type;z&&p.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=R.length;O<H;O++){let J=R[O],q=J.shadow;if(q===void 0){ft("WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;a.copy(q.mapSize);let oe=q.getFrameExtents();a.multiply(oe),n.copy(q.mapSize),(a.x>c||a.y>c)&&(a.x>c&&(n.x=Math.floor(c/oe.x),a.x=n.x*oe.x,q.mapSize.x=n.x),a.y>c&&(n.y=Math.floor(c/oe.y),a.y=n.y*oe.y,q.mapSize.y=n.y));let Q=e.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Q,q.map===null||z===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Aa){if(J.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new li(a.x,a.y,{format:Ir,type:si,minFilter:gi,magFilter:gi,generateMipmaps:!1}),q.map.texture.name=J.name+".shadowMap",q.map.depthTexture=new pa(a.x,a.y,wi),q.map.depthTexture.name=J.name+".shadowMapDepth",q.map.depthTexture.format=rr,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ht,q.map.depthTexture.magFilter=Ht}else J.isPointLight?(q.map=new jo(a.x),q.map.depthTexture=new xh(a.x,Hi)):(q.map=new li(a.x,a.y),q.map.depthTexture=new pa(a.x,a.y,Hi)),q.map.depthTexture.name=J.name+".shadowMap",q.map.depthTexture.format=rr,this.type===wa?(q.map.depthTexture.compareFunction=Q?Bl:Fl,q.map.depthTexture.minFilter=gi,q.map.depthTexture.magFilter=gi):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Ht,q.map.depthTexture.magFilter=Ht);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==a.x||q.map.height!==a.y)&&q.map.setSize(a.x,a.y);let Y=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();J.isPointLight!==!0&&q.updateMatrices(J,y);let ye=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:y.layers;for(let ve=0;ve<Y;ve++){let ie=q.getCamera(ve);if(J.isPointLight){let ce=q.camera,Be=q.matrix,Je=J.distance||ce.far;Je!==ce.far&&(ce.far=Je,ce.updateProjectionMatrix()),Ya.setFromMatrixPosition(J.matrixWorld),ce.position.copy(Ya),Ko.copy(ce.position),Ko.add(Z0[ve]),ce.up.copy($0[ve]),ce.lookAt(Ko),ce.updateMatrixWorld(),Be.makeTranslation(-Ya.x,-Ya.y,-Ya.z),ac.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),q._frustum.setFromProjectionMatrix(ac,ce.coordinateSystem,ce.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)e.setRenderTarget(q.map,ve),e.clear();else{ve===0&&(e.setRenderTarget(q.map),e.clear());let ce=q.getViewport(ve);s.set(n.x*ce.x,n.y*ce.y,n.x*ce.z,n.y*ce.w),B.viewport(s)}r=q.getFrustum(ve),M(p,y,ie,J,ye,this.type)}q.isPointLightShadow!==!0&&this.type===Aa&&S(q,y),q.needsUpdate=!1}g=this.type,v.needsUpdate=!1,e.setRenderTarget(P,C,L)};function S(R,p){let y=t.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null?R.mapPass=new li(a.x,a.y,{format:Ir,type:si}):(R.mapPass.width!==R.map.width||R.mapPass.height!==R.map.height)&&R.mapPass.setSize(R.map.width,R.map.height),f.uniforms.shadow_pass.value=R.map.depthTexture,f.uniforms.resolution.value.set(R.map.width,R.map.height),f.uniforms.radius.value=R.radius,e.setRenderTarget(R.mapPass),e.clear(),e.renderBufferDirect(p,null,y,f,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value.set(R.map.width,R.map.height),m.uniforms.radius.value=R.radius,e.setRenderTarget(R.map),e.clear(),e.renderBufferDirect(p,null,y,m,x,null)}function b(R,p,y,P){let C=null,L=y.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)C=L;else if(C=y.isPointLight===!0?l:o,e.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let B=C.uuid,z=p.uuid,O=h[B];O===void 0&&(O={},h[B]=O);let H=O[z];H===void 0&&(H=C.clone(),O[z]=H,p.addEventListener("dispose",w)),C=H}if(C.visible=p.visible,C.wireframe=p.wireframe,P===Aa?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:d[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,y.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=e.properties.get(C);B.light=y}return C}function M(R,p,y,P,C,L){if(R.visible===!1)return;if(R.layers.test(C)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&L===Aa)&&(!R.frustumCulled||R.intersectsFrustum(r))){R.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,R.matrixWorld);let z=t.update(R),O=R.material;if(Array.isArray(O)){let H=z.groups;for(let J=0,q=H.length;J<q;J++){let oe=H[J],Q=O[oe.materialIndex];if(Q&&Q.visible){let Y=b(R,Q,P,L);R.onBeforeShadow(e,R,p,y,z,Y,oe),e.renderBufferDirect(y,null,z,Y,R,oe),R.onAfterShadow(e,R,p,y,z,Y,oe)}}}else if(O.visible){let H=b(R,O,P,L);R.onBeforeShadow(e,R,p,y,z,H,null),e.renderBufferDirect(y,null,z,H,R,null),R.onAfterShadow(e,R,p,y,z,H,null)}}let B=R.children;for(let z=0,O=B.length;z<O;z++)M(B[z],p,y,P,C,L)}function w(R){R.target.removeEventListener("dispose",w);for(let p in h){let y=h[p],P=R.target.uuid;P in y&&(y[P].dispose(),delete y[P])}}}function lv(e,t){function i(){let U=!1,Re=new Ft,be=null,Ne=new Ft(0,0,0,0);return{setMask:function(je){be!==je&&!U&&(e.colorMask(je,je,je,je),be=je)},setLocked:function(je){U=je},setClear:function(je,We,Se,ht,Et){Et===!0&&(je*=ht,We*=ht,Se*=ht),Re.set(je,We,Se,ht),Ne.equals(Re)===!1&&(e.clearColor(je,We,Se,ht),Ne.copy(Re))},reset:function(){U=!1,be=null,Ne.set(-1,0,0,0)}}}function r(){let U=!1,Re=!1,be=null,Ne=null,je=null;return{setReversed:function(We){if(Re!==We){let Se=t.get("EXT_clip_control");We?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Re=We;let ht=je;je=null,this.setClear(ht)}},getReversed:function(){return Re},setTest:function(We){We?Pe(e.DEPTH_TEST):pt(e.DEPTH_TEST)},setMask:function(We){be!==We&&!U&&(e.depthMask(We),be=We)},setFunc:function(We){if(Re&&(We=gu[We]),Ne!==We){switch(We){case us:e.depthFunc(e.NEVER);break;case ds:e.depthFunc(e.ALWAYS);break;case ps:e.depthFunc(e.LESS);break;case Ca:e.depthFunc(e.LEQUAL);break;case fs:e.depthFunc(e.EQUAL);break;case ms:e.depthFunc(e.GEQUAL);break;case gs:e.depthFunc(e.GREATER);break;case vs:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ne=We}},setLocked:function(We){U=We},setClear:function(We){je!==We&&(je=We,Re&&(We=1-We),e.clearDepth(We))},reset:function(){U=!1,be=null,Ne=null,je=null,Re=!1}}}function a(){let U=!1,Re=null,be=null,Ne=null,je=null,We=null,Se=null,ht=null,Et=null;return{setTest:function(ot){U||(ot?Pe(e.STENCIL_TEST):pt(e.STENCIL_TEST))},setMask:function(ot){Re!==ot&&!U&&(e.stencilMask(ot),Re=ot)},setFunc:function(ot,Xe,wt){(be!==ot||Ne!==Xe||je!==wt)&&(e.stencilFunc(ot,Xe,wt),be=ot,Ne=Xe,je=wt)},setOp:function(ot,Xe,wt){(We!==ot||Se!==Xe||ht!==wt)&&(e.stencilOp(ot,Xe,wt),We=ot,Se=Xe,ht=wt)},setLocked:function(ot){U=ot},setClear:function(ot){Et!==ot&&(e.clearStencil(ot),Et=ot)},reset:function(){U=!1,Re=null,be=null,Ne=null,je=null,We=null,Se=null,ht=null,Et=null}}}let n=new i,s=new r,o=new a,l={},h=new WeakMap,c={},d={},f={},m=new WeakMap,u=[],x=null,v=!1,g=null,S=null,b=null,M=null,w=null,R=null,p=null,y=new Ze(0,0,0),P=0,C=!1,L=null,B=null,z=null,O=null,H=null,J=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,oe=0,Q=e.getParameter(e.VERSION);Q.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=oe>=1):Q.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=oe>=2);let Y=null,ye={},ve=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ce=new Ft().fromArray(ve),Be=new Ft().fromArray(ie);function Je(U,Re,be,Ne){let je=new Uint8Array(4),We=e.createTexture();e.bindTexture(U,We),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Se=0;Se<be;Se++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(Re,0,e.RGBA,1,1,Ne,0,e.RGBA,e.UNSIGNED_BYTE,je):e.texImage2D(Re+Se,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,je);return We}let $e={};$e[e.TEXTURE_2D]=Je(e.TEXTURE_2D,e.TEXTURE_2D,1),$e[e.TEXTURE_CUBE_MAP]=Je(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[e.TEXTURE_2D_ARRAY]=Je(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),$e[e.TEXTURE_3D]=Je(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Pe(e.DEPTH_TEST),s.setFunc(Ca),tt(!1),rt(dl),Pe(e.CULL_FACE),De(Pr);function Pe(U){c[U]!==!0&&(e.enable(U),c[U]=!0)}function pt(U){c[U]!==!1&&(e.disable(U),c[U]=!1)}function lt(U,Re){return U===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===Re&&f[e.READ_FRAMEBUFFER]===Re?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Re),f[e.DRAW_FRAMEBUFFER]=Re,f[e.READ_FRAMEBUFFER]=Re,!0):f[U]===Re?!1:(e.bindFramebuffer(U,Re),f[U]=Re,!0)}function Le(U){return U===e.FRAMEBUFFER&&(U=e.DRAW_FRAMEBUFFER),f[U]||null}function qe(U,Re){let be=u,Ne=!1;if(U){be=m.get(Re),be===void 0&&(be=[],m.set(Re,be));let je=U.textures;if(be.length!==je.length||be[0]!==e.COLOR_ATTACHMENT0){for(let We=0,Se=je.length;We<Se;We++)be[We]=e.COLOR_ATTACHMENT0+We;be.length=je.length,Ne=!0}}else be[0]!==e.BACK&&(be[0]=e.BACK,Ne=!0);Ne&&e.drawBuffers(be)}function _e(U){return x!==U?(e.useProgram(U),x=U,!0):!1}let Ae={[Jr]:e.FUNC_ADD,[zc]:e.FUNC_SUBTRACT,[Vc]:e.FUNC_REVERSE_SUBTRACT};Ae[kc]=e.MIN,Ae[qc]=e.MAX;let Te={[Hc]:e.ZERO,[Gc]:e.ONE,[Wc]:e.SRC_COLOR,[ml]:e.SRC_ALPHA,[Zc]:e.SRC_ALPHA_SATURATE,[Jc]:e.DST_COLOR,[jc]:e.DST_ALPHA,[Xc]:e.ONE_MINUS_SRC_COLOR,[gl]:e.ONE_MINUS_SRC_ALPHA,[Kc]:e.ONE_MINUS_DST_COLOR,[Yc]:e.ONE_MINUS_DST_ALPHA,[$c]:e.CONSTANT_COLOR,[Qc]:e.ONE_MINUS_CONSTANT_COLOR,[eu]:e.CONSTANT_ALPHA,[tu]:e.ONE_MINUS_CONSTANT_ALPHA};function De(U,Re,be,Ne,je,We,Se,ht,Et,ot){if(U===Pr){v===!0&&(pt(e.BLEND),v=!1);return}if(v===!1&&(Pe(e.BLEND),v=!0),U!==Bc){if(U!==g||ot!==C){if((S!==Jr||w!==Jr)&&(e.blendEquation(e.FUNC_ADD),S=Jr,w=Jr),ot)switch(U){case Ra:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case tr:e.blendFunc(e.ONE,e.ONE);break;case pl:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case fl:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:mt("WebGLState: Invalid blending: ",U);break}else switch(U){case Ra:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case tr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case pl:mt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fl:mt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:mt("WebGLState: Invalid blending: ",U);break}b=null,M=null,R=null,p=null,y.set(0,0,0),P=0,g=U,C=ot}return}je=je||Re,We=We||be,Se=Se||Ne,(Re!==S||je!==w)&&(e.blendEquationSeparate(Ae[Re],Ae[je]),S=Re,w=je),(be!==b||Ne!==M||We!==R||Se!==p)&&(e.blendFuncSeparate(Te[be],Te[Ne],Te[We],Te[Se]),b=be,M=Ne,R=We,p=Se),(ht.equals(y)===!1||Et!==P)&&(e.blendColor(ht.r,ht.g,ht.b,Et),y.copy(ht),P=Et),g=U,C=!1}function Ke(U,Re){U.side===Kt?pt(e.CULL_FACE):Pe(e.CULL_FACE);let be=U.side===di;Re&&(be=!be),tt(be),U.blending===Ra&&U.transparent===!1?De(Pr):De(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),s.setFunc(U.depthFunc),s.setTest(U.depthTest),s.setMask(U.depthWrite),n.setMask(U.colorWrite);let Ne=U.stencilWrite;o.setTest(Ne),Ne&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),xt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Pe(e.SAMPLE_ALPHA_TO_COVERAGE):pt(e.SAMPLE_ALPHA_TO_COVERAGE)}function tt(U){L!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),L=U)}function rt(U){U!==Uc?(Pe(e.CULL_FACE),U!==B&&(U===dl?e.cullFace(e.BACK):U===Oc?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pt(e.CULL_FACE),B=U}function we(U){U!==z&&(q&&e.lineWidth(U),z=U)}function xt(U,Re,be){U?(Pe(e.POLYGON_OFFSET_FILL),(O!==Re||H!==be)&&(O=Re,H=be,s.getReversed()&&(Re=-Re,be=-be),e.polygonOffset(Re,be))):pt(e.POLYGON_OFFSET_FILL)}function yt(U){U?Pe(e.SCISSOR_TEST):pt(e.SCISSOR_TEST)}function G(U){U===void 0&&(U=e.TEXTURE0+J-1),Y!==U&&(e.activeTexture(U),Y=U)}function K(U,Re,be){be===void 0&&(Y===null?be=e.TEXTURE0+J-1:be=Y);let Ne=ye[be];Ne===void 0&&(Ne={type:void 0,texture:void 0},ye[be]=Ne),(Ne.type!==U||Ne.texture!==Re)&&(Y!==be&&(e.activeTexture(be),Y=be),e.bindTexture(U,Re||$e[U]),Ne.type=U,Ne.texture=Re)}function ne(){let U=ye[Y];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function te(){try{e.compressedTexImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function xe(){try{e.texSubImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function fe(){try{e.texSubImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function me(){try{e.compressedTexSubImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function ct(){try{e.compressedTexSubImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function I(){try{e.texStorage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function T(){try{e.texStorage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function Z(){try{e.texImage2D(...arguments)}catch(U){mt("WebGLState:",U)}}function Me(){try{e.texImage3D(...arguments)}catch(U){mt("WebGLState:",U)}}function de(U){return d[U]!==void 0?d[U]:e.getParameter(U)}function Fe(U,Re){d[U]!==Re&&(e.pixelStorei(U,Re),d[U]=Re)}function Ue(U){ce.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),ce.copy(U))}function j(U){Be.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),Be.copy(U))}function re(U,Re){let be=h.get(Re);be===void 0&&(be=new WeakMap,h.set(Re,be));let Ne=be.get(U);Ne===void 0&&(Ne=e.getUniformBlockIndex(Re,U.name),e.uniformBlockBinding(Re,Ne,Ne),be.set(U,Ne))}function ke(U,Re,be){let Ne=h.get(Re).get(U);l[Ne]!==be&&(e.bindBufferBase(e.UNIFORM_BUFFER,Ne,be),l[Ne]=be)}function st(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},Y=null,ye={},f={},l={},m=new WeakMap,u=[],x=null,v=!1,g=null,S=null,b=null,M=null,w=null,R=null,p=null,y=new Ze(0,0,0),P=0,C=!1,L=null,B=null,z=null,O=null,H=null,ce.set(0,0,e.canvas.width,e.canvas.height),Be.set(0,0,e.canvas.width,e.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:Pe,disable:pt,bindFramebuffer:lt,getBoundFramebuffer:Le,drawBuffers:qe,useProgram:_e,setBlending:De,setMaterial:Ke,setFlipSided:tt,setCullFace:rt,setLineWidth:we,setPolygonOffset:xt,setScissorTest:yt,activeTexture:G,bindTexture:K,unbindTexture:ne,compressedTexImage2D:Ce,compressedTexImage3D:te,texImage2D:Z,texImage3D:Me,pixelStorei:Fe,getParameter:de,updateUBOMapping:re,uniformBlockBinding:ke,texStorage2D:I,texStorage3D:T,texSubImage2D:xe,texSubImage3D:fe,compressedTexSubImage2D:me,compressedTexSubImage3D:ct,scissor:Ue,viewport:j,reset:st}}function hv(e,t,i,r,a,n,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ee,c=new WeakMap,d=new Set,f,m=new WeakMap,u=new Set,x=new FinalizationRegistry(I=>u.delete(I)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return v?new OffscreenCanvas(I,T):ss("canvas")}function S(I,T,Z){let Me=1,de=ct(I);if((de.width>Z||de.height>Z)&&(Me=Z/Math.max(de.width,de.height)),Me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Fe=Math.floor(Me*de.width),Ue=Math.floor(Me*de.height);f===void 0&&(f=g(Fe,Ue));let j=T?g(Fe,Ue):f;return j.width=Fe,j.height=Ue,j.getContext("2d").drawImage(I,0,0,Fe,Ue),ft("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Fe+"x"+Ue+")."),j}else return"data"in I&&ft("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function b(I){return I.type===wi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){e.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?e.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function R(I,T,Z,Me,de,Fe=!1){if(I!==null){if(e[I]!==void 0)return e[I];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ue;Me&&(Ue=t.get("EXT_texture_norm16"),Ue||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=T;if(T===e.RED&&(Z===e.FLOAT&&(j=e.R32F),Z===e.HALF_FLOAT&&(j=e.R16F),Z===e.UNSIGNED_BYTE&&(j=e.R8),Z===e.UNSIGNED_SHORT&&Ue&&(j=Ue.R16_EXT),Z===e.SHORT&&Ue&&(j=Ue.R16_SNORM_EXT)),T===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.R8UI),Z===e.UNSIGNED_SHORT&&(j=e.R16UI),Z===e.UNSIGNED_INT&&(j=e.R32UI),Z===e.BYTE&&(j=e.R8I),Z===e.SHORT&&(j=e.R16I),Z===e.INT&&(j=e.R32I)),T===e.RG&&(Z===e.FLOAT&&(j=e.RG32F),Z===e.HALF_FLOAT&&(j=e.RG16F),Z===e.UNSIGNED_BYTE&&(j=e.RG8),Z===e.UNSIGNED_SHORT&&Ue&&(j=Ue.RG16_EXT),Z===e.SHORT&&Ue&&(j=Ue.RG16_SNORM_EXT)),T===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.RG8UI),Z===e.UNSIGNED_SHORT&&(j=e.RG16UI),Z===e.UNSIGNED_INT&&(j=e.RG32UI),Z===e.BYTE&&(j=e.RG8I),Z===e.SHORT&&(j=e.RG16I),Z===e.INT&&(j=e.RG32I)),T===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(j=e.RGB16UI),Z===e.UNSIGNED_INT&&(j=e.RGB32UI),Z===e.BYTE&&(j=e.RGB8I),Z===e.SHORT&&(j=e.RGB16I),Z===e.INT&&(j=e.RGB32I)),T===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(j=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(j=e.RGBA16UI),Z===e.UNSIGNED_INT&&(j=e.RGBA32UI),Z===e.BYTE&&(j=e.RGBA8I),Z===e.SHORT&&(j=e.RGBA16I),Z===e.INT&&(j=e.RGBA32I)),T===e.RGB&&(Z===e.UNSIGNED_SHORT&&Ue&&(j=Ue.RGB16_EXT),Z===e.SHORT&&Ue&&(j=Ue.RGB16_SNORM_EXT),Z===e.UNSIGNED_INT_5_9_9_9_REV&&(j=e.RGB9_E5),Z===e.UNSIGNED_INT_10F_11F_11F_REV&&(j=e.R11F_G11F_B10F)),T===e.RGBA){let re=Fe?Mn:At.getTransfer(de);Z===e.FLOAT&&(j=e.RGBA32F),Z===e.HALF_FLOAT&&(j=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(j=re===Nt?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT&&Ue&&(j=Ue.RGBA16_EXT),Z===e.SHORT&&Ue&&(j=Ue.RGBA16_SNORM_EXT),Z===e.UNSIGNED_SHORT_4_4_4_4&&(j=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(j=e.RGB5_A1)}return(j===e.R16F||j===e.R32F||j===e.RG16F||j===e.RG32F||j===e.RGBA16F||j===e.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function p(I,T){let Z;return I?T===null||T===Hi||T===Zr?Z=e.DEPTH24_STENCIL8:T===wi?Z=e.DEPTH32F_STENCIL8:T===Pa&&(Z=e.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Hi||T===Zr?Z=e.DEPTH_COMPONENT24:T===wi?Z=e.DEPTH_COMPONENT32F:T===Pa&&(Z=e.DEPTH_COMPONENT16),Z}function y(I,T){return b(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ht&&I.minFilter!==gi?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function P(I){let T=new WeakRef(I);r.get(I).__ref=T,u.add(T),x.register(I,T,T)}function C(I){let T=r.get(I).__ref;T!==void 0&&(u.delete(T),x.unregister(T))}function L(I){z(I.target)}function B(I){O(I.target)}function z(I){I.removeEventListener("dispose",L),C(I),J(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&d.delete(I)}function O(I){I.removeEventListener("dispose",B),C(I),oe(I)}function H(){for(let I of u){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):z(T))}u.clear(),d.clear()}function J(I){let T=r.get(I);if(T.__webglInit===void 0)return;let Z=I.source,Me=m.get(Z);if(Me){let de=Me[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&q(I),Object.keys(Me).length===0&&m.delete(Z)}r.remove(I)}function q(I){let T=r.get(I);e.deleteTexture(T.__webglTexture);let Z=I.source,Me=m.get(Z);delete Me[T.__cacheKey],s.memory.textures--}function oe(I){let T=r.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=I.depthTexture;if(Z&&Z.renderTarget===I&&z(Z),I.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(T.__webglFramebuffer[de]))for(let Fe=0;Fe<T.__webglFramebuffer[de].length;Fe++)e.deleteFramebuffer(T.__webglFramebuffer[de][Fe]);else e.deleteFramebuffer(T.__webglFramebuffer[de]);T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer[de])}else{if(Array.isArray(T.__webglFramebuffer))for(let de=0;de<T.__webglFramebuffer.length;de++)e.deleteFramebuffer(T.__webglFramebuffer[de]);else e.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&e.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&e.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let de=0;de<T.__webglColorRenderbuffer.length;de++)T.__webglColorRenderbuffer[de]&&e.deleteRenderbuffer(T.__webglColorRenderbuffer[de]);T.__webglDepthRenderbuffer&&e.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let Me=I.textures;for(let de=0,Fe=Me.length;de<Fe;de++){let Ue=r.get(Me[de]);Ue.__webglTexture&&(e.deleteTexture(Ue.__webglTexture),s.memory.textures--),r.remove(Me[de])}r.remove(I)}let Q=0;function Y(){Q=0}function ye(){return Q}function ve(I){Q=I}function ie(){let I=Q;return I>=a.maxTextures&&ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+a.maxTextures),Q+=1,I}function ce(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function Be(I,T){let Z=r.get(I);if(I.isVideoTexture&&fe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Z.__version!==I.version){let Me=I.image;if(Me===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{De(Z,I,T);return}}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+T)}function Je(I,T){let Z=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){De(Z,I,T);return}else I.isExternalTexture&&(Z.__webglTexture=I.sourceTexture?I.sourceTexture:null);i.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+T)}function $e(I,T){let Z=r.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){De(Z,I,T);return}i.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+T)}function Pe(I,T){let Z=r.get(I);if(I.version>0&&Z.__version!==I.version){Ke(Z,I,T);return}i.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+T)}let pt={[_s]:e.REPEAT,[ir]:e.CLAMP_TO_EDGE,[xs]:e.MIRRORED_REPEAT},lt={[Ht]:e.NEAREST,[Ms]:e.NEAREST_MIPMAP_NEAREST,[wl]:e.NEAREST_MIPMAP_LINEAR,[gi]:e.LINEAR,[au]:e.LINEAR_MIPMAP_NEAREST,[Kr]:e.LINEAR_MIPMAP_LINEAR},Le={[lu]:e.NEVER,[zl]:e.ALWAYS,[hu]:e.LESS,[Fl]:e.LEQUAL,[cu]:e.EQUAL,[Bl]:e.GEQUAL,[uu]:e.GREATER,[du]:e.NOTEQUAL};function qe(I,T){let Z=T.magFilter,Me=T.minFilter;if(T.type===wi&&T.format!==rr&&T.format!==ar&&t.has("OES_texture_float_linear")===!1&&((Z!==Ht||Me!==Ht&&Me!==Ms)&&ki("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ht,Me=Me!==Ht&&Me!==gi&&T.mipmaps.length>0?Ms:Ht),e.texParameteri(I,e.TEXTURE_WRAP_S,pt[T.wrapS]),e.texParameteri(I,e.TEXTURE_WRAP_T,pt[T.wrapT]),(I===e.TEXTURE_3D||I===e.TEXTURE_2D_ARRAY)&&e.texParameteri(I,e.TEXTURE_WRAP_R,pt[T.wrapR]),e.texParameteri(I,e.TEXTURE_MAG_FILTER,lt[Z]),e.texParameteri(I,e.TEXTURE_MIN_FILTER,lt[Me]),T.compareFunction&&(e.texParameteri(I,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(I,e.TEXTURE_COMPARE_FUNC,Le[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ht||T.minFilter!==wl&&T.minFilter!==Kr||T.type===wi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){let de=t.get("EXT_texture_filter_anisotropic");e.texParameterf(I,de.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function _e(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),P(T));let Me=T.source,de=m.get(Me);de===void 0&&(de={},m.set(Me,de));let Fe=ce(T);if(Fe!==I.__cacheKey){de[Fe]===void 0&&(de[Fe]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),de[Fe].usedTimes++;let Ue=de[I.__cacheKey];Ue!==void 0&&(de[I.__cacheKey].usedTimes--,Ue.usedTimes===0&&q(T)),I.__cacheKey=Fe,I.__webglTexture=de[Fe].texture}return Z}function Ae(I,T,Z){return Math.floor(Math.floor(I/Z)/T)}function Te(I,T,Z,Me){let de=I.updateRanges;if(de.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,T.width,T.height,Z,Me,T.data);else{de.sort((ke,st)=>ke.start-st.start);let Fe=0;for(let ke=1;ke<de.length;ke++){let st=de[Fe],U=de[ke],Re=st.start+st.count,be=Ae(U.start,T.width,4),Ne=Ae(st.start,T.width,4);U.start<=Re+1&&be===Ne&&Ae(U.start+U.count-1,T.width,4)===be?st.count=Math.max(st.count,U.start+U.count-st.start):(++Fe,de[Fe]=U)}de.length=Fe+1;let Ue=i.getParameter(e.UNPACK_ROW_LENGTH),j=i.getParameter(e.UNPACK_SKIP_PIXELS),re=i.getParameter(e.UNPACK_SKIP_ROWS);i.pixelStorei(e.UNPACK_ROW_LENGTH,T.width);for(let ke=0,st=de.length;ke<st;ke++){let U=de[ke],Re=Math.floor(U.start/4),be=Math.ceil(U.count/4),Ne=Re%T.width,je=Math.floor(Re/T.width),We=be;i.pixelStorei(e.UNPACK_SKIP_PIXELS,Ne),i.pixelStorei(e.UNPACK_SKIP_ROWS,je),i.texSubImage2D(e.TEXTURE_2D,0,Ne,je,We,1,Z,Me,T.data)}I.clearUpdateRanges(),i.pixelStorei(e.UNPACK_ROW_LENGTH,Ue),i.pixelStorei(e.UNPACK_SKIP_PIXELS,j),i.pixelStorei(e.UNPACK_SKIP_ROWS,re)}}function De(I,T,Z){let Me=e.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(Me=e.TEXTURE_2D_ARRAY),T.isData3DTexture&&(Me=e.TEXTURE_3D);let de=_e(I,T),Fe=T.source;i.bindTexture(Me,I.__webglTexture,e.TEXTURE0+Z);let Ue=r.get(Fe);if(Fe.version!==Ue.__version||de===!0){if(i.activeTexture(e.TEXTURE0+Z),!(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)){let Se=At.getPrimaries(At.workingColorSpace),ht=T.colorSpace===nr?null:At.getPrimaries(T.colorSpace),Et=T.colorSpace===nr||Se===ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment);let j=S(T.image,!1,a.maxTextureSize);j=me(T,j);let re=n.convert(T.format,T.colorSpace),ke=n.convert(T.type),st=R(T.internalFormat,re,ke,T.normalized,T.colorSpace,T.isVideoTexture);qe(Me,T);let U,Re=T.mipmaps,be=T.isVideoTexture!==!0,Ne=Ue.__version===void 0||de===!0,je=Fe.dataReady,We=y(T,j);if(T.isDepthTexture)st=p(T.format===ar,T.type),Ne&&(be?i.texStorage2D(e.TEXTURE_2D,1,st,j.width,j.height):i.texImage2D(e.TEXTURE_2D,0,st,j.width,j.height,0,re,ke,null));else if(T.isDataTexture)if(Re.length>0){be&&Ne&&i.texStorage2D(e.TEXTURE_2D,We,st,Re[0].width,Re[0].height);for(let Se=0,ht=Re.length;Se<ht;Se++)U=Re[Se],be?je&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,U.width,U.height,re,ke,U.data):i.texImage2D(e.TEXTURE_2D,Se,st,U.width,U.height,0,re,ke,U.data);T.generateMipmaps=!1}else be?(Ne&&i.texStorage2D(e.TEXTURE_2D,We,st,j.width,j.height),je&&Te(T,j,re,ke)):i.texImage2D(e.TEXTURE_2D,0,st,j.width,j.height,0,re,ke,j.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){be&&Ne&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,st,Re[0].width,Re[0].height,j.depth);for(let Se=0,ht=Re.length;Se<ht;Se++)if(U=Re[Se],T.format!==Gi)if(re!==null)if(be){if(je)if(T.layerUpdates.size>0){let Et=Dc(U.width,U.height,T.format,T.type);for(let ot of T.layerUpdates){let Xe=U.data.subarray(ot*Et/U.data.BYTES_PER_ELEMENT,(ot+1)*Et/U.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,ot,U.width,U.height,1,re,Xe)}}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,U.width,U.height,j.depth,re,U.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Se,st,U.width,U.height,j.depth,0,U.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?je&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,U.width,U.height,j.depth,re,ke,U.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Se,st,U.width,U.height,j.depth,0,re,ke,U.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{be&&Ne&&i.texStorage2D(e.TEXTURE_2D,We,st,Re[0].width,Re[0].height);for(let Se=0,ht=Re.length;Se<ht;Se++)U=Re[Se],T.format!==Gi?re!==null?be?je&&i.compressedTexSubImage2D(e.TEXTURE_2D,Se,0,0,U.width,U.height,re,U.data):i.compressedTexImage2D(e.TEXTURE_2D,Se,st,U.width,U.height,0,U.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?je&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,U.width,U.height,re,ke,U.data):i.texImage2D(e.TEXTURE_2D,Se,st,U.width,U.height,0,re,ke,U.data)}else if(T.isDataArrayTexture)if(be){if(Ne&&i.texStorage3D(e.TEXTURE_2D_ARRAY,We,st,j.width,j.height,j.depth),je)if(T.layerUpdates.size>0){let Se=Dc(j.width,j.height,T.format,T.type);for(let ht of T.layerUpdates){let Et=j.data.subarray(ht*Se/j.data.BYTES_PER_ELEMENT,(ht+1)*Se/j.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ht,j.width,j.height,1,re,ke,Et)}T.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,re,ke,j.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,st,j.width,j.height,j.depth,0,re,ke,j.data);else if(T.isData3DTexture)be?(Ne&&i.texStorage3D(e.TEXTURE_3D,We,st,j.width,j.height,j.depth),je&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,re,ke,j.data)):i.texImage3D(e.TEXTURE_3D,0,st,j.width,j.height,j.depth,0,re,ke,j.data);else if(T.isFramebufferTexture){if(Ne)if(be)i.texStorage2D(e.TEXTURE_2D,We,st,j.width,j.height);else{let Se=j.width,ht=j.height;for(let Et=0;Et<We;Et++)i.texImage2D(e.TEXTURE_2D,Et,st,Se,ht,0,re,ke,null),Se>>=1,ht>>=1}}else if(T.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let Se=e.canvas;if(Se.getAttribute("content")!=="drawable"&&Se.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==Se){Se.appendChild(j),d.add(T),Se.onpaint=Xe=>{let wt=Xe.changedElements;for(let It of d)wt.includes(It.image)&&(It.needsUpdate=!0)},Se.requestPaint();return}let ht;try{ht=Se.getElementImageDefaultSize(j)}catch(Xe){if(Xe.name!=="InvalidStateError")throw Xe;Se.requestPaint();return}let Et=Math.ceil(ht.width),ot=Math.ceil(ht.height);if(Et===0||ot===0)return;(Ne||I.__width!==Et||I.__height!==ot)&&(i.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Et,ot,0,e.RGBA,e.UNSIGNED_BYTE,null),I.__width=Et,I.__height=ot),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,j,{width:Et,height:ot}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Re.length>0){if(be&&Ne){let Se=ct(Re[0]);i.texStorage2D(e.TEXTURE_2D,We,st,Se.width,Se.height)}for(let Se=0,ht=Re.length;Se<ht;Se++)U=Re[Se],be?je&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,re,ke,U):i.texImage2D(e.TEXTURE_2D,Se,st,re,ke,U);T.generateMipmaps=!1}else if(be){if(Ne){let Se=ct(j);i.texStorage2D(e.TEXTURE_2D,We,st,Se.width,Se.height)}je&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,re,ke,j)}else i.texImage2D(e.TEXTURE_2D,0,st,re,ke,j);b(T)&&T.mipmapsAutoUpdate===!0&&M(Me),Ue.__version=Fe.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function Ke(I,T,Z){if(T.image.length!==6)return;let Me=_e(I,T),de=T.source;i.bindTexture(e.TEXTURE_CUBE_MAP,I.__webglTexture,e.TEXTURE0+Z);let Fe=r.get(de);if(de.version!==Fe.__version||Me===!0){i.activeTexture(e.TEXTURE0+Z);let Ue=At.getPrimaries(At.workingColorSpace),j=T.colorSpace===nr?null:At.getPrimaries(T.colorSpace),re=T.colorSpace===nr||Ue===j?e.NONE:e.BROWSER_DEFAULT_WEBGL;i.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(e.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ke=T.isCompressedTexture||T.image[0].isCompressedTexture,st=T.image[0]&&T.image[0].isDataTexture,U=[];for(let Xe=0;Xe<6;Xe++)!ke&&!st?U[Xe]=S(T.image[Xe],!0,a.maxCubemapSize):U[Xe]=st?T.image[Xe].image:T.image[Xe],U[Xe]=me(T,U[Xe]);let Re=U[0],be=n.convert(T.format,T.colorSpace),Ne=n.convert(T.type),je=R(T.internalFormat,be,Ne,T.normalized,T.colorSpace),We=T.isVideoTexture!==!0,Se=Fe.__version===void 0||Me===!0,ht=de.dataReady,Et=y(T,Re);qe(e.TEXTURE_CUBE_MAP,T);let ot;if(T.isDepthTexture){if(je=p(T.format===ar,T.type),Se)if(We)i.texStorage2D(e.TEXTURE_CUBE_MAP,1,je,Re.width,Re.height);else for(let Xe=0;Xe<6;Xe++)i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,je,Re.width,Re.height,0,be,Ne,null)}else if(ke){We&&Se&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Et,je,Re.width,Re.height);for(let Xe=0;Xe<6;Xe++){ot=U[Xe].mipmaps;for(let wt=0;wt<ot.length;wt++){let It=ot[wt];T.format!==Gi?be!==null?We?ht&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,0,0,It.width,It.height,be,It.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,je,It.width,It.height,0,It.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,0,0,It.width,It.height,be,Ne,It.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt,je,It.width,It.height,0,be,Ne,It.data)}}}else{if(ot=T.mipmaps,We&&Se){ot.length>0&&Et++;let Xe=ct(U[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Et,je,Xe.width,Xe.height)}for(let Xe=0;Xe<6;Xe++)if(st){We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,U[Xe].width,U[Xe].height,be,Ne,U[Xe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,je,U[Xe].width,U[Xe].height,0,be,Ne,U[Xe].data);for(let wt=0;wt<ot.length;wt++){let It=ot[wt].image[Xe].image;We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,0,0,It.width,It.height,be,Ne,It.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,je,It.width,It.height,0,be,Ne,It.data)}}else{We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,0,0,be,Ne,U[Xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,0,je,be,Ne,U[Xe]);for(let wt=0;wt<ot.length;wt++){let It=ot[wt];We?ht&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,0,0,be,Ne,It.image[Xe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Xe,wt+1,je,be,Ne,It.image[Xe])}}}b(T)&&T.mipmapsAutoUpdate===!0&&M(e.TEXTURE_CUBE_MAP),Fe.__version=de.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function tt(I,T,Z,Me,de,Fe){let Ue=n.convert(Z.format,Z.colorSpace),j=n.convert(Z.type),re=R(Z.internalFormat,Ue,j,Z.normalized,Z.colorSpace),ke=r.get(T),st=r.get(Z);if(st.__renderTarget=T,!ke.__hasExternalTextures){let U=Math.max(1,T.width>>Fe),Re=Math.max(1,T.height>>Fe);de===e.TEXTURE_3D||de===e.TEXTURE_2D_ARRAY?i.texImage3D(de,Fe,re,U,Re,T.depth,0,Ue,j,null):i.texImage2D(de,Fe,re,U,Re,0,Ue,j,null)}i.bindFramebuffer(e.FRAMEBUFFER,I),xe(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Me,de,st.__webglTexture,0,te(T)):(de===e.TEXTURE_2D||de>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Me,de,st.__webglTexture,Fe),i.bindFramebuffer(e.FRAMEBUFFER,null)}function rt(I,T,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,I),T.depthBuffer){let Me=T.depthTexture,de=Me&&Me.isDepthTexture?Me.type:null,Fe=p(T.stencilBuffer,de),Ue=T.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;xe(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te(T),Fe,T.width,T.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,te(T),Fe,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,Fe,T.width,T.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Ue,e.RENDERBUFFER,I)}else{let Me=T.textures;for(let de=0;de<Me.length;de++){let Fe=Me[de],Ue=n.convert(Fe.format,Fe.colorSpace),j=n.convert(Fe.type),re=R(Fe.internalFormat,Ue,j,Fe.normalized,Fe.colorSpace);xe(T)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,te(T),re,T.width,T.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,te(T),re,T.width,T.height):e.renderbufferStorage(e.RENDERBUFFER,re,T.width,T.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function we(I,T,Z){let Me=T.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(e.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let de=r.get(T.depthTexture);de.__renderTarget=T;let Fe=Me?T.depthTexture.image[0]:T.depthTexture.image;(!de.__webglTexture||Fe.width!==T.width||Fe.height!==T.height)&&(Fe.width=T.width,Fe.height=T.height,T.depthTexture.needsUpdate=!0),Me?Pe(T.depthTexture,0):Be(T.depthTexture,0);let Ue=de.__webglTexture,j=te(T),re=Me?e.TEXTURE_CUBE_MAP_POSITIVE_X+Z:e.TEXTURE_2D,ke=T.depthTexture.format===ar?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(T.depthTexture.format===rr)xe(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ke,re,Ue,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,ke,re,Ue,0);else if(T.depthTexture.format===ar)xe(T)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ke,re,Ue,0,j):e.framebufferTexture2D(e.FRAMEBUFFER,ke,re,Ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xt(I){let T=r.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let Me=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),Me){let de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,Me.removeEventListener("dispose",de)};Me.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=Me}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let Me=0;Me<6;Me++)we(T.__webglFramebuffer[Me],I,Me);else I.texture.mipmaps.length>0?we(T.__webglFramebuffer[0],I,0):we(T.__webglFramebuffer,I,0);else if(Z){T.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[Me]),T.__webglDepthbuffer[Me]===void 0)T.__webglDepthbuffer[Me]=e.createRenderbuffer(),rt(T.__webglDepthbuffer[Me],I,!1);else{let de=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Fe=T.__webglDepthbuffer[Me];e.bindRenderbuffer(e.RENDERBUFFER,Fe),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,Fe)}}else if(I.texture.mipmaps.length>0?i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=e.createRenderbuffer(),rt(T.__webglDepthbuffer,I,!1);else{let Me=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,de),e.framebufferRenderbuffer(e.FRAMEBUFFER,Me,e.RENDERBUFFER,de)}i.bindFramebuffer(e.FRAMEBUFFER,null)}function yt(I,T,Z){let Me=r.get(I);T!==void 0&&tt(Me.__webglFramebuffer,I,I.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&xt(I)}function G(I){let T=I.texture,Z=r.get(I),Me=r.get(T);I.addEventListener("dispose",B),P(I);let de=I.textures,Fe=I.isWebGLCubeRenderTarget===!0,Ue=de.length>1;if(Ue||(Me.__webglTexture===void 0&&(Me.__webglTexture=e.createTexture()),Me.__version=T.version,s.memory.textures++),Fe){Z.__webglFramebuffer=[];for(let j=0;j<6;j++)if(T.mipmaps.length>0){Z.__webglFramebuffer[j]=[];for(let re=0;re<T.mipmaps.length;re++)Z.__webglFramebuffer[j][re]=e.createFramebuffer()}else Z.__webglFramebuffer[j]=e.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let j=0;j<T.mipmaps.length;j++)Z.__webglFramebuffer[j]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Ue)for(let j=0,re=de.length;j<re;j++){let ke=r.get(de[j]);ke.__webglTexture===void 0&&(ke.__webglTexture=e.createTexture(),s.memory.textures++)}if(I.samples>0&&xe(I)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let j=0;j<de.length;j++){let re=de[j];Z.__webglColorRenderbuffer[j]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[j]);let ke=n.convert(re.format,re.colorSpace),st=n.convert(re.type),U=R(re.internalFormat,ke,st,re.normalized,re.colorSpace,I.isXRRenderTarget===!0),Re=te(I);e.renderbufferStorageMultisample(e.RENDERBUFFER,Re,U,I.width,I.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+j,e.RENDERBUFFER,Z.__webglColorRenderbuffer[j])}e.bindRenderbuffer(e.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),rt(Z.__webglDepthRenderbuffer,I,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(Fe){i.bindTexture(e.TEXTURE_CUBE_MAP,Me.__webglTexture),qe(e.TEXTURE_CUBE_MAP,T);for(let j=0;j<6;j++)if(T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)tt(Z.__webglFramebuffer[j][re],I,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,re);else tt(Z.__webglFramebuffer[j],I,T,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);b(T)?M(e.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}else if(Ue){for(let j=0,re=de.length;j<re;j++){let ke=de[j],st=r.get(ke),U=e.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(U=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(U,st.__webglTexture),qe(U,ke),tt(Z.__webglFramebuffer,I,ke,e.COLOR_ATTACHMENT0+j,U,0),b(ke)&&M(U)}i.unbindTexture()}else{let j=e.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(j,Me.__webglTexture),qe(j,T),T.mipmaps.length>0)for(let re=0;re<T.mipmaps.length;re++)tt(Z.__webglFramebuffer[re],I,T,e.COLOR_ATTACHMENT0,j,re);else tt(Z.__webglFramebuffer,I,T,e.COLOR_ATTACHMENT0,j,0);b(T)?M(j):T.mipmaps.length>0&&e.texParameteri(j,e.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),i.unbindTexture()}I.depthBuffer&&xt(I)}function K(I){let T=I.textures;for(let Z=0,Me=T.length;Z<Me;Z++){let de=T[Z];if(b(de)&&de.mipmapsAutoUpdate===!0){let Fe=w(I),Ue=r.get(de).__webglTexture;i.bindTexture(Fe,Ue),M(Fe),i.unbindTexture()}}}let ne=[];function Ce(I){if(I.samples>0){if(xe(I)===!1){let T=I.textures,Z=I.width,Me=I.height,de=e.COLOR_BUFFER_BIT,Fe=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Ue=r.get(I),j=T.length>1;if(j)for(let re=0;re<T.length;re++)i.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let re=0;re<T.length;re++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=e.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=e.STENCIL_BUFFER_BIT)),j){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Ue.__webglColorRenderbuffer[re]);let ke=r.get(T[re]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ke,0)}e.blitFramebuffer(0,0,Z,Me,0,0,Z,Me,de,e.NEAREST),l===!0&&(ne.length=0,ne.push(e.COLOR_ATTACHMENT0+re),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ne.push(Fe),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ne))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),j)for(let re=0;re<T.length;re++){i.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.RENDERBUFFER,Ue.__webglColorRenderbuffer[re]);let ke=r.get(T[re]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Ue.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+re,e.TEXTURE_2D,ke,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[T])}}}function te(I){return Math.min(a.maxSamples,I.samples)}function xe(I){let T=r.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fe(I){let T=s.render.frame;c.get(I)!==T&&(c.set(I,T),I.update())}function me(I,T){let Z=I.colorSpace,Me=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==La&&Z!==nr&&(At.getTransfer(Z)===Nt?(Me!==Gi||de!==_i)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):mt("WebGLTextures: Unsupported texture color space:",Z)),T}function ct(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=ie,this.resetTextureUnits=Y,this.getTextureUnits=ye,this.setTextureUnits=ve,this.setTexture2D=Be,this.setTexture2DArray=Je,this.setTexture3D=$e,this.setTextureCube=Pe,this.rebindTextures=yt,this.setupRenderTarget=G,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=tt,this.useMultisampledRTT=xe,this.dispose=H}function cv(e,t){function i(r,a=nr){let n,s=At.getTransfer(a);if(r===_i)return e.UNSIGNED_BYTE;if(r===Ss)return e.UNSIGNED_SHORT_4_4_4_4;if(r===bs)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Cl)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Pl)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Al)return e.BYTE;if(r===Rl)return e.SHORT;if(r===Pa)return e.UNSIGNED_SHORT;if(r===ys)return e.INT;if(r===Hi)return e.UNSIGNED_INT;if(r===wi)return e.FLOAT;if(r===si)return e.HALF_FLOAT;if(r===Ll)return e.ALPHA;if(r===Il)return e.RGB;if(r===Gi)return e.RGBA;if(r===rr)return e.DEPTH_COMPONENT;if(r===ar)return e.DEPTH_STENCIL;if(r===Ts)return e.RED;if(r===Es)return e.RED_INTEGER;if(r===Ir)return e.RG;if(r===ws)return e.RG_INTEGER;if(r===As)return e.RGBA_INTEGER;if(r===pn||r===fn||r===mn||r===gn)if(s===Nt)if(n=t.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===pn)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===fn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===mn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===gn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=t.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===pn)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===fn)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===mn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===gn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rs||r===Cs||r===Ps||r===Ls)if(n=t.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Rs)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Cs)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ps)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ls)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Is||r===Ns||r===Ds||r===Us||r===Os||r===vn||r===Fs)if(n=t.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Is||r===Ns)return s===Nt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Ds)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC;if(r===Us)return n.COMPRESSED_R11_EAC;if(r===Os)return n.COMPRESSED_SIGNED_R11_EAC;if(r===vn)return n.COMPRESSED_RG11_EAC;if(r===Fs)return n.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===Bs||r===zs||r===Vs||r===ks||r===qs||r===Hs||r===Gs||r===Ws||r===Xs||r===js||r===Ys||r===Js||r===Ks||r===Zs)if(n=t.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Bs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===zs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ks)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===qs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ws)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===js)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ys)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Js)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ks)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zs)return s===Nt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===$s||r===Qs||r===eo)if(n=t.get("EXT_texture_compression_bptc"),n!==null){if(r===$s)return s===Nt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Qs)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===eo)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===to||r===io||r===_n||r===ro)if(n=t.get("EXT_texture_compression_rgtc"),n!==null){if(r===to)return n.COMPRESSED_RED_RGTC1_EXT;if(r===io)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_n)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ro)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Zr?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}function uv(e,t){function i(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function r(v,g){g.color.getRGB(v.fogColor.value,Pc(e)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function a(v,g,S,b,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?n(v,g):g.isMeshLambertMaterial?(n(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(n(v,g),d(v,g)):g.isMeshPhongMaterial?(n(v,g),c(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(n(v,g),f(v,g),g.isMeshPhysicalMaterial&&m(v,g,M)):g.isMeshMatcapMaterial?(n(v,g),u(v,g)):g.isMeshDepthMaterial?n(v,g):g.isMeshDistanceMaterial?(n(v,g),x(v,g)):g.isMeshNormalMaterial?n(v,g):g.isLineBasicMaterial?(s(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,S,b):g.isSpriteMaterial?h(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function n(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,i(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,i(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===di&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,i(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===di&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,i(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,i(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let S=t.get(g),b=S.envMap,M=S.envMapRotation;b&&(v.envMap.value=b,v.envMapRotation.value.setFromMatrix4(rm.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(nc),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,v.aoMapTransform))}function s(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,i(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,S,b){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*S,v.scale.value=b*.5,g.map&&(v.map.value=g.map,i(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,i(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,i(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function m(v,g,S){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,i(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===di&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=S.texture,v.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,v.specularIntensityMapTransform))}function u(v,g){g.matcap&&(v.matcap.value=g.matcap)}function x(v,g){let S=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(S.matrixWorld),v.nearDistance.value=S.shadow.camera.near,v.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function dv(e,t,i,r){let a={},n={};function s(S,b){let M=b.program;r.uniformBlockBinding(S,M,a[S.id])}function o(S,b){let M=a[S.id];M===void 0&&(u(S),M=l(S),a[S.id]=M,S.addEventListener("dispose",v));let w=b.program;r.updateUBOMapping(S,w);let R=t.render.frame;n[S.id]!==R&&(h(S),n[S.id]=R)}function l(S){let b=e.createBuffer(),M=S.__size,w=S.usage;return e.bindBuffer(e.UNIFORM_BUFFER,b),e.bufferData(e.UNIFORM_BUFFER,M,w),e.bindBuffer(e.UNIFORM_BUFFER,null),b}function h(S){let b=a[S.id],M=S.uniforms,w=S.__cache;e.bindBuffer(e.UNIFORM_BUFFER,b);for(let R=0,p=M.length;R<p;R++){let y=M[R];if(Array.isArray(y))for(let P=0,C=y.length;P<C;P++)c(y[P],R,P,w);else c(y,R,0,w)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(S,b,M,w){if(f(S,b,M,w)===!0){let R=S.__offset,p=S.value;if(Array.isArray(p)){let y=0;for(let P=0;P<p.length;P++){let C=p[P],L=x(C,!0);d(C,S.__data,y),y+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,R,S.__data)}}function d(S,b,M){typeof S=="number"||typeof S=="boolean"?b[M]=S:S.isMatrix3?(b[M]=S.elements[0],b[M+1]=S.elements[1],b[M+2]=S.elements[2],b[M+3]=0,b[M+4]=S.elements[3],b[M+5]=S.elements[4],b[M+6]=S.elements[5],b[M+7]=0,b[M+8]=S.elements[6],b[M+9]=S.elements[7],b[M+10]=S.elements[8],b[M+11]=0):ArrayBuffer.isView(S)?b.set(S.subarray(0,b.length-M),M):S.toArray(b,M)}function f(S,b,M,w){let R=S.value,p=b+"_"+M;if(Array.isArray(R)){w[p]===void 0&&(w[p]=[]);let y=w[p],P=!1;for(let C=0;C<R.length;C++)m(R[C],y,C)===!0&&(P=!0);return P}return m(R,w,p)}function m(S,b,M){if(b[M]===void 0)return typeof S=="number"||typeof S=="boolean"?b[M]=S:ArrayBuffer.isView(S)?b[M]=S.slice():b[M]=S.clone(),!0;{let w=b[M];if(typeof S=="number"||typeof S=="boolean"){if(w!==S)return b[M]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(w.equals(S)===!1)return w.copy(S),!0}}return!1}function u(S){let b=S.uniforms,M=0,w=16;for(let p=0,y=b.length;p<y;p++){let P=Array.isArray(b[p])?b[p]:[b[p]];for(let C=0,L=P.length;C<L;C++){let B=P[C],z=Array.isArray(B.value)?B.value:[B.value],O=Array.isArray(b[p])||Array.isArray(B.value),H=M;for(let q=0,oe=z.length;q<oe;q++){let Q=z[q],Y=x(Q,O),ye=M%w,ve=ye%Y.boundary,ie=ye+ve;M+=ve,ie!==0&&w-ie<Y.storage&&(M+=w-ie),q===0&&(H=M),M+=Y.storage}let J=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new J((M-H)/Float32Array.BYTES_PER_ELEMENT),B.__offset=H}}let R=M%w;return R>0&&(M+=w-R),S.__size=M,S.__cache={},this}function x(S,b){let M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=16,M.storage=48):S.isMatrix4?(M.boundary=16,M.storage=64):S.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(M.boundary=16,M.storage=S.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",S),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function v(S){let b=S.target;b.removeEventListener("dispose",v),e.deleteBuffer(a[b.id]),delete a[b.id],delete n[b.id]}function g(){for(let S in a)e.deleteBuffer(a[S]);a={},n={}}return{bind:s,update:o,dispose:g}}function pv(){return Zi===null&&(Zi=new ph(am,16,16,Ir,si),Zi.name="DFG_LUT",Zi.minFilter=gi,Zi.magFilter=gi,Zi.wrapS=ir,Zi.wrapT=ir,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var Gd,Wd,Xd,jd,Yd,Jd,Kd,Zd,$d,Qd,ep,tp,ip,rp,ap,np,sp,op,lp,hp,cp,up,dp,pp,fp,mp,gp,vp,_p,xp,Mp,yp,Sp,bp,Tp,Ep,wp,Ap,Rp,Cp,Pp,Lp,Ip,Np,Dp,Up,Op,Fp,Bp,zp,Vp,kp,qp,Hp,Gp,Wp,Xp,jp,Yp,Jp,Kp,Zp,$p,Qp,ef,tf,rf,af,nf,sf,of,lf,hf,cf,uf,df,pf,ff,mf,gf,vf,_f,xf,Mf,yf,Sf,bf,Tf,Ef,wf,Af,Rf,Cf,Pf,Lf,If,Nf,Df,Uf,Of,Ff,Bf,zf,Vf,kf,qf,Hf,Gf,Wf,Xf,jf,Yf,Jf,Kf,Zf,$f,Qf,e0,t0,i0,r0,a0,n0,s0,o0,l0,h0,c0,u0,d0,p0,f0,m0,g0,v0,_0,x0,M0,y0,S0,b0,bt,jo,Vh,T0,kh,E0,w0,He,Ki,Qn,A0,qh,Hh,R0,C0,Gh,Wh,P0,L0,I0,Yo,N0,Xh,jh,Yh,Jh,Kh,Zh,$h,Qh,ec,tc,ic,D0,U0,O0,Jo,es,F0,B0,rc,z0,ts,V0,k0,q0,H0,G0,W0,X0,j0,Y0,J0,K0,Z0,$0,ac,Ya,Ko,Q0,em,tm,im,rm,nc,am,Zi,nm,Ci=ri(()=>{Pd(),Pd(),Gd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wd=`#ifdef USE_ALPHAHASH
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
#endif`,Xd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,Qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ip=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rp=`#ifdef USE_IRIDESCENCE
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
#endif`,ap=`#ifdef USE_BUMPMAP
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
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pp=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Up=`#ifdef USE_ANISOTROPY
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
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,ef=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,af=`#if defined( USE_MORPHCOLORS )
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
#endif`,nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`#ifdef USE_MORPHTARGETS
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
#endif`,of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pf=`#ifdef USE_NORMALMAP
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
#endif`,ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_f=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Mf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,yf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cf=`float getShadowMask() {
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lf=`#ifdef USE_SKINNING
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
#endif`,If=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,Df=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Uf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Of=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ff=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bf=`#ifdef USE_TRANSMISSION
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
#endif`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Wf=`uniform sampler2D t2D;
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
}`,Xf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`uniform float backgroundBlurriness;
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
}`,Yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kf=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
}`,$f=`#define DISTANCE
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
}`,Qf=`#define DISTANCE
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
}`,e0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,t0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i0=`uniform float scale;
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
}`,r0=`uniform vec3 diffuse;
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
}`,a0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,s0=`#define LAMBERT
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
}`,o0=`#define LAMBERT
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
}`,l0=`#define MATCAP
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
}`,h0=`#define MATCAP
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
}`,c0=`#define NORMAL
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
}`,u0=`#define NORMAL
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
}`,d0=`#define PHONG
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
}`,p0=`#define PHONG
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
}`,f0=`#define STANDARD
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
}`,m0=`#define STANDARD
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
}`,g0=`#define TOON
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
}`,v0=`#define TOON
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
}`,_0=`uniform float size;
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
}`,x0=`uniform vec3 diffuse;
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
}`,M0=`#include <common>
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
}`,y0=`uniform vec3 color;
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
}`,S0=`uniform float rotation;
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
}`,b0=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:Gd,alphahash_pars_fragment:Wd,alphamap_fragment:Xd,alphamap_pars_fragment:jd,alphatest_fragment:Yd,alphatest_pars_fragment:Jd,aomap_fragment:Kd,aomap_pars_fragment:Zd,batching_pars_vertex:$d,batching_vertex:Qd,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:ip,iridescence_fragment:rp,bumpmap_pars_fragment:ap,clipping_planes_fragment:np,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:cp,color_pars_vertex:up,color_vertex:dp,common:pp,defaultnormal_vertex:fp,displacementmap_pars_vertex:mp,displacementmap_vertex:gp,emissivemap_fragment:vp,emissivemap_pars_fragment:_p,colorspace_fragment:xp,colorspace_pars_fragment:Mp,envmap_fragment:yp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:bp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Up,envmap_vertex:Ep,fog_vertex:wp,fog_pars_vertex:Ap,fog_fragment:Rp,fog_pars_fragment:Cp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Np,lights_pars_begin:Dp,lights_toon_fragment:Op,lights_toon_pars_fragment:Fp,lights_phong_fragment:Bp,lights_phong_pars_fragment:zp,lights_physical_fragment:Vp,lights_physical_pars_fragment:kp,lights_fragment_begin:qp,lights_fragment_maps:Hp,lights_fragment_end:Gp,lightprobes_pars_fragment:Wp,logdepthbuf_fragment:Xp,logdepthbuf_pars_fragment:jp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Jp,map_fragment:Kp,map_pars_fragment:Zp,map_particle_fragment:$p,map_particle_pars_fragment:Qp,metalnessmap_fragment:ef,metalnessmap_pars_fragment:tf,morphinstance_vertex:rf,morphcolor_vertex:af,morphnormal_vertex:nf,morphtarget_pars_vertex:sf,morphtarget_vertex:of,normal_fragment_begin:lf,normal_fragment_maps:hf,normal_pars_fragment:cf,normal_pars_vertex:uf,normal_vertex:df,normalmap_pars_fragment:pf,clearcoat_normal_fragment_begin:ff,clearcoat_normal_fragment_maps:mf,clearcoat_pars_fragment:gf,iridescence_pars_fragment:vf,opaque_fragment:_f,packing:xf,premultiplied_alpha_fragment:Mf,project_vertex:yf,dithering_fragment:Sf,dithering_pars_fragment:bf,roughnessmap_fragment:Tf,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:wf,shadowmap_pars_vertex:Af,shadowmap_vertex:Rf,shadowmask_pars_fragment:Cf,skinbase_vertex:Pf,skinning_pars_vertex:Lf,skinning_vertex:If,skinnormal_vertex:Nf,specularmap_fragment:Df,specularmap_pars_fragment:Uf,tonemapping_fragment:Of,tonemapping_pars_fragment:Ff,transmission_fragment:Bf,transmission_pars_fragment:zf,uv_pars_fragment:Vf,uv_pars_vertex:kf,uv_vertex:qf,worldpos_vertex:Hf,background_vert:Gf,background_frag:Wf,backgroundCube_vert:Xf,backgroundCube_frag:jf,cube_vert:Yf,cube_frag:Jf,depth_vert:Kf,depth_frag:Zf,distance_vert:$f,distance_frag:Qf,equirect_vert:e0,equirect_frag:t0,linedashed_vert:i0,linedashed_frag:r0,meshbasic_vert:a0,meshbasic_frag:n0,meshlambert_vert:s0,meshlambert_frag:o0,meshmatcap_vert:l0,meshmatcap_frag:h0,meshnormal_vert:c0,meshnormal_frag:u0,meshphong_vert:d0,meshphong_frag:p0,meshphysical_vert:f0,meshphysical_frag:m0,meshtoon_vert:g0,meshtoon_frag:v0,points_vert:_0,points_frag:x0,shadow_vert:M0,shadow_frag:y0,sprite_vert:S0,sprite_frag:b0},jo=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new _h(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Jt(5,5,5),a=new kt({name:"CubemapFromEquirect",uniforms:Ta(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:di,blending:Pr});a.uniforms.tEquirect.value=t;let n=new Vt(r,a),s=t.minFilter;return t.minFilter===Kr&&(t.minFilter=gi),new ko(1,10,this).update(e,n),t.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let a=e.getRenderTarget();for(let n=0;n<6;n++)e.setRenderTarget(this,n),e.clear(t,i,r);e.setRenderTarget(a)}},Vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ko(1,10,null),this._boxMesh=new Vt(new Jt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Mr||e.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,a=this._cubeCamera;r.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let n=e.width>>t;e.viewport.set(0,0,n,n),a.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Nd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}},T0=256,kh=256,E0=512,w0=class{constructor(e){this._cubeMapGenerator=new Vh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,a=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,n=Math.min(Math.max(al(6/a),16),T0),s=Math.min(2*n,kh),o=2/s,l=2/n,h=Math.max(Math.sqrt(Math.max(a*a-l*l/3-o*o/6,0)),.25*l);i!==null&&i.width!==n&&(i.dispose(),i=null),i===null&&(i=Go(n,!1,!1),i.texture.minFilter=gi);let c=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ng());let d=this._blurMaterial.uniforms;return d.envMap.value=c.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(c.width/s),d.sourceSize.value=s,d.radius.value=n>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,i=e.mapping===Mr||e.mapping===Lr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(al(i),kh),E0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Go(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},He={common:{diffuse:{value:new Ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new Ze(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Ki={basic:{uniforms:mi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:mi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ze(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:mi([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ze(0)},specular:{value:new Ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:mi([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:mi([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ze(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:mi([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:mi([He.points,He.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:mi([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:mi([He.common,He.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:mi([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:mi([He.sprite,He.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:mi([He.common,He.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:mi([He.lights,He.fog,{color:{value:new Ze(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}},Ki.physical={uniforms:mi([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new Ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new Ze(0)},specularColor:{value:new Ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},Qn={r:0,b:0,g:0},A0=new Dt,qh=new _t,qh.set(-1,0,0,0,1,0,0,0,1),Hh=256,R0=3,C0=20,Gh=256,Wh=16,P0=3,L0=new k,I0=new Ze,Yo=class km{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,r=.1,a=100,n={}){let{size:s=256,position:o=L0}=n,l=this._renderer;this._setSize(s);let h=this._allocateTarget(),c=this._getSourceTarget(!0);i>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,u=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(I0));let v=new ko(r,a,c);return v.position.copy(o),v.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=u,t.background=x,i>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,i)),this._applyPMREM(h),h}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(Hh,al(t))}_fromTexture(t,i){t.mapping===Mr||t.mapping===Lr?this._setSize(t.image.length===0?Hh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let r=i||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){let t=this._cubeSize,i=Go(t,!1,!1),r=Math.log2(t)-R0;for(let a=0;a<=r;a++)i.texture.mipmaps.push({width:t>>a,height:t>>a});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){let i=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==i||t&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=Go(i,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zg(),this._integrationMaterial=Vg());let i=this._cubeSize,r=t.texture.mipmaps.length-1,a=this._ggxMaterial.uniforms;a.envMap.value=this._sourceTarget.texture;let n=this._integrationMaterial.uniforms;n.envMap.value=this._sourceTarget.texture,n.sourceLod.value=Math.log2(i/Wh);for(let s=0;s<=r;s++){let o=km.lodToRoughness(s,r);if(s>r-P0)n.roughness.value=o,this._cubeMapGenerator.render(t,s,this._integrationMaterial);else{let l=o>0?Math.log2(i)+.5*Math.log2(6/(Gh*Math.pow(o,4)))+.5:0;a.roughness.value=o,a.lodBias.value=l,this._cubeMapGenerator.render(t,s,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=kg());let r=this._blurMaterial,a=r.uniforms,n=this._sourceTarget;a.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,a.envMap.value=n.texture,this._cubeMapGenerator.render(t,0,r),a.envMap.value=t.texture,this._cubeMapGenerator.render(n,0,r)}},N0={[_l]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[Ml]:"CINEON_TONE_MAPPING",[yl]:"ACES_FILMIC_TONE_MAPPING",[bl]:"AGX_TONE_MAPPING",[Tl]:"NEUTRAL_TONE_MAPPING",[Sl]:"CUSTOM_TONE_MAPPING"},Xh=new Ai,jh=new pa(1,1),Yh=new xh(1),Jh=new Wl,Kh=new yu,Zh=new _h,$h=[],Qh=[],ec=new Float32Array(16),tc=new Float32Array(9),ic=new Float32Array(4),D0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=m1(t.type)}},U0=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=U1(t.type)}},O0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(e,t[s.id],i)}}},Jo=/(\w+)(\])?(\[|\.)?/g,es=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let s=e.getActiveUniform(t,n),o=e.getUniformLocation(t,s.name);O1(s,o,this)}let r=[],a=[];for(let n of this.seq)n.type===e.SAMPLER_2D_SHADOW||n.type===e.SAMPLER_CUBE_SHADOW||n.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(n):a.push(n);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){let a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,n=t.length;a!==n;++a){let s=t[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,a=e.length;r!==a;++r){let n=e[r];n.id in t&&i.push(n)}return i}},F0=37297,B0=0,rc=new _t,z0={[_l]:"Linear",[xl]:"Reinhard",[Ml]:"Cineon",[yl]:"ACESFilmic",[bl]:"AgX",[Tl]:"Neutral",[Sl]:"Custom"},ts=new k,V0=/^[ \t]*#include +<([\w\d./]+)>/gm,k0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g,q0={[wa]:"SHADOWMAP_TYPE_PCF",[Aa]:"SHADOWMAP_TYPE_VSM"},H0={[Lr]:"ENVMAP_MODE_REFRACTION"},G0={[vl]:"ENVMAP_BLENDING_MULTIPLY",[iu]:"ENVMAP_BLENDING_MIX",[ru]:"ENVMAP_BLENDING_ADD"},W0=0,X0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new j0(e),t.set(e,i)),i}},j0=class{constructor(e){this.id=W0++,this.code=e,this.usedTimes=0}},Y0=0,J0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K0=`uniform sampler2D shadow_pass;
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
}`,Z0=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],$0=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],ac=new Dt,Ya=new k,Ko=new k,Q0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,em=`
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

}`,tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Mh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kt({vertexShader:Q0,fragmentShader:em,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},im=class extends Nr{constructor(e,t){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,h=null,c=null,d=null,f=null,m=null,u=typeof XRWebGLBinding<"u",x=new tm,v={},g=t.getContextAttributes(),S=null,b=null,M=[],w=[],R=new Ee,p=null,y=null,P=new bi;P.viewport=new Ft;let C=new bi;C.viewport=new Ft;let L=[P,C],B=new vd,z=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ie){let ce=M[ie];return ce===void 0&&(ce=new vo,M[ie]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(ie){let ce=M[ie];return ce===void 0&&(ce=new vo,M[ie]=ce),ce.getGripSpace()},this.getHand=function(ie){let ce=M[ie];return ce===void 0&&(ce=new vo,M[ie]=ce),ce.getHandSpace()};function H(ie){let ce=w.indexOf(ie.inputSource);if(ce===-1)return;let Be=M[ce];Be!==void 0&&(Be.update(ie.inputSource,ie.frame,l||n),Be.dispatchEvent({type:ie.type,data:ie.inputSource}))}function J(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",J),r.removeEventListener("inputsourceschange",q);for(let ie=0;ie<M.length;ie++){let ce=w[ie];ce!==null&&(w[ie]=null,M[ie].disconnect(ce))}z=null,O=null,x.reset();for(let ie in v)delete v[ie];if(e.setRenderTarget(S),f=null,d=null,c=null,r=null,b=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(p),e.setSize(R.width,R.height,!1),y!==null){let ie=y.camera;ie.fov=y.fov,ie.zoom=y.zoom,ie.updateProjectionMatrix(),y=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ie){a=ie,i.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ie){s=ie,i.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(ie){l=ie},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return c===null&&u&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(ie){if(r=ie,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",J),r.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),p=e.getPixelRatio(),e.getSize(R),u&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Be=null,Je=null;g.depth&&(Je=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=g.stencil?ar:rr,Be=g.stencil?Zr:Hi);let $e={colorFormat:t.RGBA8,depthFormat:Je,scaleFactor:a};c=this.getBinding(),d=c.createProjectionLayer($e),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new li(d.textureWidth,d.textureHeight,{format:Gi,type:_i,depthTexture:new pa(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new li(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:_i,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(ie){for(let ce=0;ce<ie.removed.length;ce++){let Be=ie.removed[ce],Je=w.indexOf(Be);Je>=0&&(w[Je]=null,M[Je].disconnect(Be))}for(let ce=0;ce<ie.added.length;ce++){let Be=ie.added[ce],Je=w.indexOf(Be);if(Je===-1){for(let Pe=0;Pe<M.length;Pe++)if(Pe>=w.length){w.push(Be),Je=Pe;break}else if(w[Pe]===null){w[Pe]=Be,Je=Pe;break}if(Je===-1)break}let $e=M[Je];$e&&$e.connect(Be)}}function oe(ie,ce){ce===null?ie.matrixWorld.copy(ie.matrix):ie.matrixWorld.multiplyMatrices(ce.matrixWorld,ie.matrix),ie.matrixWorldInverse.copy(ie.matrixWorld).invert()}this.updateCamera=function(ie){if(r===null)return;let ce=ie.near,Be=ie.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(Be=x.depthFar)),B.near=C.near=P.near=ce,B.far=C.far=P.far=Be,(z!==B.near||O!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),z=B.near,O=B.far),B.layers.mask=ie.layers.mask|6,P.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let Je=ie.parent,$e=B.cameras;oe(B,Je);for(let Pe=0;Pe<$e.length;Pe++)oe($e[Pe],Je);B.projectionMatrix.copy(P.projectionMatrix),B.projectionMatrixInverse.copy(P.projectionMatrixInverse),y===null&&ie.isPerspectiveCamera&&(y={camera:ie,fov:ie.fov,zoom:ie.zoom}),Q(ie,B,Je)};function Q(ie,ce,Be){Be===null?ie.matrix.copy(ce.matrixWorld):(ie.matrix.copy(Be.matrixWorld),ie.matrix.invert(),ie.matrix.multiply(ce.matrixWorld)),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.updateMatrixWorld(!0),ie.projectionMatrix.copy(ce.projectionMatrix),ie.projectionMatrixInverse.copy(ce.projectionMatrixInverse),ie.isPerspectiveCamera&&(ie.fov=yn*2*Math.atan(1/ie.projectionMatrix.elements[5]),ie.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(ie){o=ie,d!==null&&(d.fixedFoveation=ie),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ie)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(B)},this.getCameraTexture=function(ie){return v[ie]};let Y=null;function ye(ie,ce){if(h=ce.getViewerPose(l||n),m=ce,h!==null){let Be=h.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Je=!1;Be.length!==B.cameras.length&&(B.cameras.length=0,Je=!0);for(let Pe=0;Pe<Be.length;Pe++){let pt=Be[Pe],lt=null;if(f!==null)lt=f.getViewport(pt);else{let qe=c.getViewSubImage(d,pt);lt=qe.viewport,Pe===0&&(e.setRenderTargetTextures(b,qe.colorTexture,qe.depthStencilTexture),e.setRenderTarget(b))}let Le=L[Pe];Le===void 0&&(Le=new bi,Le.layers.enable(Pe),Le.viewport=new Ft,L[Pe]=Le),Le.matrix.fromArray(pt.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(pt.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(lt.x,lt.y,lt.width,lt.height),Pe===0&&(B.matrix.copy(Le.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Je===!0&&B.cameras.push(Le)}let $e=r.enabledFeatures;if($e&&$e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&u){c=i.getBinding();let Pe=c.getDepthInformation(Be[0]);Pe&&Pe.isValid&&Pe.texture&&x.init(Pe,r.renderState)}if($e&&$e.includes("camera-access")&&u){e.state.unbindTexture(),c=i.getBinding();for(let Pe=0;Pe<Be.length;Pe++){let pt=Be[Pe].camera;if(pt){let lt=v[pt];lt||(lt=new Mh,v[pt]=lt);let Le=c.getCameraImage(pt);lt.sourceTexture=Le}}}}for(let Be=0;Be<M.length;Be++){let Je=w[Be],$e=M[Be];Je!==null&&$e!==void 0&&$e.update(Je,ce,l||n)}Y&&Y(ie,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}let ve=new Ld;ve.setAnimationLoop(ye),this.setAnimationLoop=function(ie){Y=ie},this.dispose=function(){}}},rm=new Dt,nc=new _t,nc.set(-1,0,0,0,1,0,0,0,1),am=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null,nm=class{constructor(e={}){let{canvas:t=jm(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_i}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=n;let u=f,x=new Set([As,ws,Es]),v=new Set([_i,Hi,Pa,Zr,Ss,bs]),g=new Uint32Array(4),S=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,w=null,R=[],p=[],y=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,C=!1,L=null,B=null,z=null,O=null;this._outputColorSpace=jt;let H=0,J=0,q=null,oe=-1,Q=null,Y=new Ft,ye=new Ft,ve=null,ie=new Ze(0),ce=0,Be=t.width,Je=t.height,$e=1,Pe=null,pt=null,lt=new Ft(0,0,Be,Je),Le=new Ft(0,0,Be,Je),qe=!1,_e=new Va,Ae=new zu,Te=!1,De=!1,Ke=new Dt,tt=new k,rt=new Ft,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function yt(){return q===null?$e:1}let G=i;function K(A,W){return t.getContext(A,W)}let ne,Ce,te,xe,fe,me,ct,I,T,Z,Me,de,Fe,Ue,j,re,ke,st,U,Re,be,Ne,je;try{let A={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r188"),t.addEventListener("webglcontextlost",ht,!1),t.addEventListener("webglcontextrestored",Et,!1),t.addEventListener("webglcontextcreationerror",ot,!1),G===null){let W="webgl2";if(G=K(W,A),G===null)throw K(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(A){throw t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),mt("WebGLRenderer: "+A.message),A}function We(){ne=new Hg(G),ne.init(),be=new cv(G,ne),Ce=new Fg(G,ne,e,be),te=new lv(G,ne),Ce.reversedDepthBuffer&&d&&te.buffers.depth.setReversed(!0),B=G.createFramebuffer(),z=G.createFramebuffer(),O=G.createFramebuffer(),xe=new Xg(G),fe=new Q1,me=new hv(G,ne,te,fe,Ce,be,xe),ct=new qg(P),I=new Ig(G),Ne=new Ug(G,I),T=new Gg(G,I,xe,Ne),Z=new Yg(G,T,I,Ne,xe),st=new jg(G,Ce,me),j=new Bg(fe),Me=new $1(P,ct,ne,Ce,Ne,j),de=new uv(P,fe),Fe=new tv,Ue=new sv(ne),ke=new Dg(P,ct,te,Z,m,o),re=new ov(P,Z,Ce),je=new dv(G,xe,Ce,te),U=new Og(G,ne,xe),Re=new Wg(G,ne,xe),xe.programs=Me.programs,P.capabilities=Ce,P.extensions=ne,P.properties=fe,P.renderLists=Fe,P.shadowMap=re,P.state=te,P.info=xe}u!==_i&&(y=new Jg(u,t.width,t.height,s,r,a));let Se=new im(P,G);this.xr=Se,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return $e},this.setPixelRatio=function(A){A===void 0||A===$e||($e=A,this.setSize(Be,Je,!1))},this.getSize=function(A){return A.set(Be,Je)},this.setSize=function(A,W,ae=!0){if(Se.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=A,Je=W,t.width=Math.floor(A*$e),t.height=Math.floor(W*$e),ae===!0&&(t.style.width=A+"px",t.style.height=W+"px"),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Be*$e,Je*$e).floor()},this.setDrawingBufferSize=function(A,W,ae){Be=A,Je=W,$e=ae,t.width=Math.floor(A*ae),t.height=Math.floor(W*ae),y!==null&&y.setSize(t.width,t.height),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(u===_i){mt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(lt)},this.setViewport=function(A,W,ae,ee){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,W,ae,ee),te.viewport(Y.copy(lt).multiplyScalar(yt()).round())},this.getScissor=function(A){return A.copy(Le)},this.setScissor=function(A,W,ae,ee){A.isVector4?Le.set(A.x,A.y,A.z,A.w):Le.set(A,W,ae,ee),te.scissor(ye.copy(Le).multiplyScalar(yt()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){te.setScissorTest(qe=A)},this.setOpaqueSort=function(A){Pe=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,ae=!0){let ee=0;if(A){let $=!1;if(q!==null){let Ie=q.texture.format;$=x.has(Ie)}if($){let Ie=q.texture.type,ze=v.has(Ie),Ve=ke.getClearColor(),Ye=ke.getClearAlpha(),dt=Ve.r,vt=Ve.g,Rt=Ve.b;ze?(g[0]=dt,g[1]=vt,g[2]=Rt,g[3]=Ye,G.clearBufferuiv(G.COLOR,0,g)):(S[0]=dt,S[1]=vt,S[2]=Rt,S[3]=Ye,G.clearBufferiv(G.COLOR,0,S))}else ee|=G.COLOR_BUFFER_BIT}W&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ht,!1),t.removeEventListener("webglcontextrestored",Et,!1),t.removeEventListener("webglcontextcreationerror",ot,!1),y!==null&&y.dispose(),ke.dispose(),Fe.dispose(),Ue.dispose(),me.dispose(),fe.dispose(),ct.dispose(),Z.dispose(),T.dispose(),Ne.dispose(),je.dispose(),Me.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Ar),Se.removeEventListener("sessionend",$i),Li.stop()};function ht(A){A.preventDefault(),_c("WebGLRenderer: Context Lost."),C=!0}function Et(){_c("WebGLRenderer: Context Restored."),C=!1;let A=xe.autoReset,W=re.enabled,ae=re.autoUpdate,ee=re.needsUpdate,$=re.type;We(),xe.autoReset=A,re.enabled=W,re.autoUpdate=ae,re.needsUpdate=ee,re.type=$}function ot(A){mt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xe(A){let W=A.target;W.removeEventListener("dispose",Xe),wt(W)}function wt(A){It(A),fe.remove(A)}function It(A){let W=fe.get(A).programs;W!==void 0&&(W.forEach(function(ae){Me.releaseProgram(ae)}),(A.isShaderMaterial||A.isNodeMaterial)&&Me.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,ae,ee,$,Ie){W===null&&(W=we);let ze=$.isMesh&&$.matrixWorld.determinantAffine()<0,Ve=fi(A,W,ae,ee,$);te.setMaterial(ee,ze);let Ye=ae.index,dt=1;if(ee.wireframe===!0){if(Ye=T.getWireframeAttribute(ae),Ye===void 0)return;dt=2}let vt=ae.drawRange,Rt=ae.attributes.position,et=vt.start*dt,Pt=(vt.start+vt.count)*dt;Ie!==null&&(et=Math.max(et,Ie.start*dt),Pt=Math.min(Pt,(Ie.start+Ie.count)*dt)),Ye!==null?(et=Math.max(et,0),Pt=Math.min(Pt,Ye.count)):Rt!=null&&(et=Math.max(et,0),Pt=Math.min(Pt,Rt.count));let Ut=Pt-et;if(Ut<0||Ut===1/0)return;Ne.setup($,ee,Ve,ae,Ye);let Lt,Ot=U;if(Ye!==null&&(Lt=I.get(Ye),Ot=Re,Ot.setIndex(Lt)),$.isMesh)ee.wireframe===!0?(te.setLineWidth(ee.wireframeLinewidth*yt()),Ot.setMode(G.LINES)):Ot.setMode(G.TRIANGLES);else if($.isLine){let zt=ee.linewidth;zt===void 0&&(zt=1),te.setLineWidth(zt*yt()),$.isLineSegments?Ot.setMode(G.LINES):$.isLineLoop?Ot.setMode(G.LINE_LOOP):Ot.setMode(G.LINE_STRIP)}else $.isPoints?Ot.setMode(G.POINTS):$.isSprite&&Ot.setMode(G.TRIANGLES);if($.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))Ot.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let zt=$._multiDrawStarts,at=$._multiDrawCounts,ii=$._multiDrawCount,Ii=Ye?I.get(Ye).bytesPerElement:1,Rr=fe.get(ee).currentProgram.getUniforms();for(let ni=0;ni<ii;ni++)Rr.setValue(G,"_gl_DrawID",ni),Ot.render(zt[ni]/Ii,at[ni])}else if($.isInstancedMesh)Ot.renderInstances(et,Ut,$.count);else if(ae.isInstancedBufferGeometry){let zt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,at=Math.min(ae.instanceCount,zt);Ot.renderInstances(et,Ut,at)}else Ot.render(et,Ut)};function Qa(A,W,ae,ee){L!==null&&A.isNodeMaterial&&L.setObject(ee,A),Te===!0&&j.setState(A,ae,!1),A.transparent===!0&&A.side===Kt&&A.forceSinglePass===!1?(A.side=di,A.needsUpdate=!0,Ei(A,W,ee),A.side=Cr,A.needsUpdate=!0,Ei(A,W,ee),A.side=Kt):Ei(A,W,ee)}this.compile=function(A,W,ae=null){ae===null&&(ae=A),L!==null&&L.renderStart(A,W,ae),w=Ue.get(ae),w.init(W),p.push(w),ae.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),A!==ae&&A.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),De=this.localClippingEnabled,Te=j.init(this.clippingPlanes,De),Te===!0&&j.setGlobalState(this.clippingPlanes,W),L!==null&&re.render(w.state.shadowsArray,ae,W);let ee=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Ie=$.material;if(Ie)if(Array.isArray(Ie))for(let ze=0;ze<Ie.length;ze++){let Ve=Ie[ze];Qa(Ve,ae,W,$),ee.add(Ve)}else Qa(Ie,ae,W,$),ee.add(Ie)}),w=p.pop(),L!==null&&L.renderEnd(),ee},this.compileAsync=function(A,W,ae=null){let ee=this.compile(A,W,ae);return new Promise($=>{function Ie(){if(ee.forEach(function(ze){let Ve=fe.get(ze).currentProgram;(Ve===void 0||Ve.isReady())&&ee.delete(ze)}),ee.size===0){$(A);return}setTimeout(Ie,10)}ne.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let en=null;function mr(A){en&&en(A)}function Ar(){Li.stop()}function $i(){Li.start()}let Li=new Ld;Li.setAnimationLoop(mr),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(A){en=A,Se.setAnimationLoop(A),A===null?Li.stop():Li.start()},Se.addEventListener("sessionstart",Ar),Se.addEventListener("sessionend",$i),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){mt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(A,W);let ae=Se.enabled===!0&&Se.isPresenting===!0,ee=y!==null&&(q===null||ae)&&y.begin(P,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(y===null||y.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(W),W=Se.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,W,q),w=Ue.get(A,p.length),w.init(W),w.state.textureUnits=me.getTextureUnits(),p.push(w),Ke.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ae.setFromArrayCamera(W):_e.setFromProjectionMatrix(Ke,Ni,W.reversedDepth),De=this.localClippingEnabled,Te=j.init(this.clippingPlanes,De),M=Fe.get(A,R.length),M.init(),R.push(M),this.info.render.frame++,Se.enabled===!0&&Se.isPresenting===!0){let Ie=P.xr.getDepthSensingMesh();Ie!==null&&ga(Ie,W,-1/0,P.sortObjects)}ga(A,W,0,P.sortObjects),M.finish(),L!==null&&L.updateLights(w.state.lightsArray),P.sortObjects===!0&&M.sort(Pe,pt),xt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,xt&&ke.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Te===!0&&j.beginShadows();let $=w.state.shadowsArray;if(re.render($,A,W),Te===!0&&j.endShadows(),(ee&&y.hasRenderPass())===!1){let Ie=M.opaque,ze=M.transmissive;if(w.setupLights(),W.isArrayCamera){let Ve=W.cameras;if(ze.length>0)for(let Ye=0,dt=Ve.length;Ye<dt;Ye++){let vt=Ve[Ye];Ti(Ie,ze,A,vt)}xt&&ke.render(A);for(let Ye=0,dt=Ve.length;Ye<dt;Ye++){let vt=Ve[Ye];Qi(M,A,vt,vt.viewport)}}else ze.length>0&&Ti(Ie,ze,A,W),xt&&ke.render(A),Qi(M,A,W)}q!==null&&J===0&&(me.updateMultisampleRenderTarget(q),me.updateRenderTargetMipmap(q)),ee&&y.end(P),A.isScene===!0&&A.onAfterRender(P,A,W),Ne.resetDefaultState(),oe=-1,Q=null,p.pop(),p.length>0?(w=p[p.length-1],me.setTextureUnits(w.state.textureUnits),Te===!0&&j.setGlobalState(P.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?M=R[R.length-1]:M=null,L!==null&&L.renderEnd()};function ga(A,W,ae,ee){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)ae=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){let Ie=W.isArrayCamera?Ae:_e;if(!A.frustumCulled||A.intersectsFrustum(Ie)){ee&&rt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ke);let ze=Z.update(A),Ve=A.material;Ve.visible&&M.push(A,ze,Ve,ae,rt.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let Ie=W.isArrayCamera?Ae:_e;if(!A.frustumCulled||A.intersectsFrustum(Ie)){let ze=Z.update(A),Ve=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),rt.copy(A.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),rt.copy(ze.boundingSphere.center)),rt.applyMatrix4(A.matrixWorld).applyMatrix4(Ke)),Array.isArray(Ve)){let Ye=ze.groups;for(let dt=0,vt=Ye.length;dt<vt;dt++){let Rt=Ye[dt],et=Ve[Rt.materialIndex];et&&et.visible&&M.push(A,ze,et,ae,rt.z,Rt,W)}}else Ve.visible&&M.push(A,ze,Ve,ae,rt.z,null,W)}}}let $=A.children;for(let Ie=0,ze=$.length;Ie<ze;Ie++)ga($[Ie],W,ae,ee)}function Qi(A,W,ae,ee){let{opaque:$,transmissive:Ie,transparent:ze}=A;w.setupLightsView(ae),Te===!0&&j.setGlobalState(P.clippingPlanes,ae),ee&&te.viewport(Y.copy(ee)),$.length>0&&ui($,W,ae),Ie.length>0&&ui(Ie,W,ae),ze.length>0&&ui(ze,W,ae),te.buffers.depth.setTest(!0),te.buffers.depth.setMask(!0),te.buffers.color.setMask(!0),te.setPolygonOffset(!1)}function Ti(A,W,ae,ee){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ee.id]===void 0){let Rt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ee.id]=new li(1,1,{generateMipmaps:!0,type:Rt?si:_i,minFilter:Kr,samples:Math.max(4,Ce.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let $=w.state.transmissionRenderTarget[ee.id],Ie=ee.viewport||Y;$.setSize(Ie.z*P.transmissionResolutionScale,Ie.w*P.transmissionResolutionScale);let ze=P.getRenderTarget(),Ve=P.getActiveCubeFace(),Ye=P.getActiveMipmapLevel();P.setRenderTarget($),P.getClearColor(ie),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),xt&&ke.render(ae);let dt=P.toneMapping;P.toneMapping=qi;let vt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),w.setupLightsView(ee),Te===!0&&j.setGlobalState(P.clippingPlanes,ee),ui(A,ae,ee),me.updateMultisampleRenderTarget($),me.updateRenderTargetMipmap($),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let et=0,Pt=W.length;et<Pt;et++){let Ut=W[et],{object:Lt,geometry:Ot,material:zt,group:at}=Ut;if(zt.side===Kt&&Lt.layers.test(ee.layers)){let ii=zt.side;zt.side=di,zt.needsUpdate=!0,ns(Lt,ae,ee,Ot,zt,at),zt.side=ii,zt.needsUpdate=!0,Rt=!0}}Rt===!0&&(me.updateMultisampleRenderTarget($),me.updateRenderTargetMipmap($))}P.setRenderTarget(ze,Ve,Ye),P.setClearColor(ie,ce),vt!==void 0&&(ee.viewport=vt),P.toneMapping=dt}function ui(A,W,ae){let ee=W.isScene===!0?W.overrideMaterial:null;for(let $=0,Ie=A.length;$<Ie;$++){let ze=A[$],{object:Ve,geometry:Ye,group:dt}=ze,vt=ze.material;vt.allowOverride===!0&&ee!==null&&(vt=ee),Ve.layers.test(ae.layers)&&ns(Ve,W,ae,Ye,vt,dt)}}function ns(A,W,ae,ee,$,Ie){L!==null&&$.isNodeMaterial&&L.setObject(A,$),A.onBeforeRender(P,W,ae,ee,$,Ie),A.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(P,W,ae,ee,A,Ie),$.transparent===!0&&$.side===Kt&&$.forceSinglePass===!1?($.side=di,$.needsUpdate=!0,P.renderBufferDirect(ae,W,ee,$,A,Ie),$.side=Cr,$.needsUpdate=!0,P.renderBufferDirect(ae,W,ee,$,A,Ie),$.side=Kt):P.renderBufferDirect(ae,W,ee,$,A,Ie),A.onAfterRender(P,W,ae,ee,$,Ie)}function gr(A){let W=0;for(let ae of A)ae.texture!==null&&W++;return W}function Ei(A,W,ae){W.isScene!==!0&&(W=we);let ee=fe.get(A),$=w.state.lights,Ie=w.state.shadowsArray,ze=$.state.version,Ve=Me.getParameters(A,$.state,Ie,W,ae,w.state.lightProbeGridArray),Ye=Me.getProgramCacheKey(Ve),dt=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ee.fog=W.fog;let vt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=ct.get(A.envMap||ee.environment,vt),ee.envMapRotation=ee.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,dt===void 0&&(A.addEventListener("dispose",Xe),dt=new Map,ee.programs=dt,ee.programVariants=new Map);let Rt=dt.get(Ye);if(Rt!==void 0){if(ee.currentProgram===Rt&&ee.lightsStateVersion===ze)return _a(A,Ve),Rt}else Ve.uniforms=Me.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,ae,Ve),A.onBeforeCompile(Ve,P),Rt=Me.acquireProgram(Ve,Ye),dt.set(Ye,Rt),ee.uniforms=Ve.uniforms;let et=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(et.clippingPlanes=j.uniform),_a(A,Ve),ee.needsLights=tn(A),ee.lightsStateVersion=ze,ee.needsLights&&(et.ambientLightColor.value=$.state.ambient,et.sunLights.value=$.state.sun,et.sunLightShadows.value=$.state.sunShadow,et.directionalLights.value=$.state.directional,et.directionalLightShadows.value=$.state.directionalShadow,et.spotLights.value=$.state.spot,et.spotLightShadows.value=$.state.spotShadow,et.rectAreaLights.value=$.state.rectArea,et.ltc_1.value=$.state.rectAreaLTC1,et.ltc_2.value=$.state.rectAreaLTC2,et.pointLights.value=$.state.point,et.pointLightShadows.value=$.state.pointShadow,et.hemisphereLights.value=$.state.hemi,et.sunShadowMatrix.value=$.state.sunShadowMatrix,et.sunShadowCascade.value=$.state.sunShadowCascade,et.directionalShadowMatrix.value=$.state.directionalShadowMatrix,et.spotLightMatrix.value=$.state.spotLightMatrix,et.spotLightMap.value=$.state.spotLightMap,et.pointShadowMatrix.value=$.state.pointShadowMatrix),ee.numLightProbeGrids=gr(w.state.lightProbeGridArray),ee.currentProgram=Rt,ee.uniformsList=null,Rt}function va(A,W,ae,ee,$){let Ie=fe.get(A),ze=Ie.currentProgram.id+","+ee+","+$,Ve=Ie.programVariants.get(ze);return Ve===void 0?(Ve=Ei(A,W,ae),Ie.programVariants.set(ze,Ve)):(Ie.currentProgram=Ve,Ie.uniformsList=null,Ie.outputColorSpace=ee,Ie.toneMapping=$),Ve}function Xr(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=es.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function _a(A,W){let ae=fe.get(A);ae.outputColorSpace=W.outputColorSpace,ae.batching=W.batching,ae.batchingColor=W.batchingColor,ae.instancing=W.instancing,ae.instancingColor=W.instancingColor,ae.instancingMorph=W.instancingMorph,ae.skinning=W.skinning,ae.morphTargets=W.morphTargets,ae.morphNormals=W.morphNormals,ae.morphColors=W.morphColors,ae.morphTargetsCount=W.morphTargetsCount,ae.numClippingPlanes=W.numClippingPlanes,ae.numIntersection=W.numClipIntersection,ae.vertexAlphas=W.vertexAlphas,ae.vertexTangents=W.vertexTangents,ae.toneMapping=W.toneMapping}function fi(A,W,ae,ee,$){W.isScene!==!0&&(W=we),me.resetTextureUnits();let Ie=W.fog,ze=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?W.environment:null,Ve=q===null?P.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:At.workingColorSpace,Ye=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,dt=ct.get(ee.envMap||ze,Ye),vt=ee.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,Rt=!!ae.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),et=!!ae.morphAttributes.position,Pt=!!ae.morphAttributes.normal,Ut=!!ae.morphAttributes.color,Lt=qi;ee.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Lt=P.toneMapping);let Ot=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,zt=Ot!==void 0?Ot.length:0,at=fe.get(ee),ii=w.state.lights;if(Te===!0&&(De===!0||A!==Q)){let V=A===Q&&ee.id===oe;j.setState(ee,A,V)}let Ii=!1,Rr=!1;ee.version===at.__version?at.needsLights&&at.lightsStateVersion!==ii.state.version||$.isBatchedMesh&&at.batching===!1||!$.isBatchedMesh&&at.batching===!0||$.isBatchedMesh&&at.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&at.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&at.instancing===!1||!$.isInstancedMesh&&at.instancing===!0||$.isSkinnedMesh&&at.skinning===!1||!$.isSkinnedMesh&&at.skinning===!0||$.isInstancedMesh&&at.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&at.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&at.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&at.instancingMorph===!1&&$.morphTexture!==null||at.envMap!==dt||ee.fog===!0&&at.fog!==Ie||at.numClippingPlanes!==void 0&&(at.numClippingPlanes!==j.numPlanes||at.numIntersection!==j.numIntersection)||at.vertexAlphas!==vt||at.vertexTangents!==Rt||at.morphTargets!==et||at.morphNormals!==Pt||at.morphColors!==Ut||at.morphTargetsCount!==zt||at.numLightProbeGrids!==gr(w.state.lightProbeGridArray)?Ii=!0:(at.outputColorSpace!==Ve||at.toneMapping!==Lt)&&(Rr=!0):(Ii=!0,at.__version=ee.version);let ni=at.currentProgram;(Ii===!0||Rr===!0)&&(ni=Rr===!0?va(ee,W,$,Ve,Lt):Ei(ee,W,$),L&&ee.isNodeMaterial&&L.onUpdateProgram(ee,ni,at));let Ma=!1,_=!1,N=!1,E=ni.getUniforms(),D=at.uniforms;if(te.useProgram(ni.program)&&(Ma=!0,_=!0,N=!0),ee.id!==oe&&(oe=ee.id,_=!0),Ma||Q!==A){te.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),E.setValue(G,"projectionMatrix",A.projectionMatrix),E.setValue(G,"viewMatrix",A.matrixWorldInverse);let V=E.map.cameraPosition;V!==void 0&&V.setValue(G,tt.setFromMatrixPosition(A.matrixWorld)),Ce.logarithmicDepthBuffer&&E.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&E.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,_=!0,N=!0)}if(at.needsLights&&(ii.state.sunShadowMap.length>0&&E.setValue(G,"sunShadowMap",ii.state.sunShadowMap,me),ii.state.directionalShadowMap.length>0&&E.setValue(G,"directionalShadowMap",ii.state.directionalShadowMap,me),ii.state.spotShadowMap.length>0&&E.setValue(G,"spotShadowMap",ii.state.spotShadowMap,me),ii.state.pointShadowMap.length>0&&E.setValue(G,"pointShadowMap",ii.state.pointShadowMap,me)),$.isSkinnedMesh){E.setOptional(G,$,"bindMatrix"),E.setOptional(G,$,"bindMatrixInverse");let V=$.skeleton;V&&(V.boneTexture===null&&V.computeBoneTexture(),E.setValue(G,"boneTexture",V.boneTexture,me))}$.isBatchedMesh&&(E.setOptional(G,$,"batchingTexture"),E.setValue(G,"batchingTexture",$._matricesTexture,me),E.setOptional(G,$,"batchingIdTexture"),E.setValue(G,"batchingIdTexture",$._indirectTexture,me),E.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&E.setValue(G,"batchingColorTexture",$._colorsTexture,me));let F=ae.morphAttributes;if((F.position!==void 0||F.normal!==void 0||F.color!==void 0)&&st.update($,ae,ni),(_||at.receiveShadow!==$.receiveShadow)&&(at.receiveShadow=$.receiveShadow,E.setValue(G,"receiveShadow",$.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&W.environment!==null&&(D.envMapIntensity.value=W.environmentIntensity),D.dfgLUT!==void 0&&(D.dfgLUT.value=pv()),_){if(E.setValue(G,"toneMappingExposure",P.toneMappingExposure),at.needsLights&&zi(D,N),Ie&&ee.fog===!0&&de.refreshFogUniforms(D,Ie),de.refreshMaterialUniforms(D,ee,$e,Je,w.state.transmissionRenderTarget[A.id]),at.needsLights&&at.numLightProbeGrids>0){let V=b,le=0;for(let he of w.state.lightProbeGridArray)he.texture!==null&&(V.textures[le]=he.texture,V.min[le]=he.boundingBox.min,V.max[le]=he.boundingBox.max,V.resolution[le]=he.resolution,V.intensity[le]=he.intensity,le++);for(let he in V)V[he].length=le;D.probesSH.value=V.textures,D.probesMin.value=V.min,D.probesMax.value=V.max,D.probesResolution.value=V.resolution,D.probesIntensity.value=V.intensity}es.upload(G,Xr(at),D,me)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(es.upload(G,Xr(at),D,me),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&E.setValue(G,"center",$.center),E.setValue(G,"modelViewMatrix",$.modelViewMatrix),E.setValue(G,"normalMatrix",$.normalMatrix),E.setValue(G,"modelMatrix",$.matrixWorld),ee.uniformsGroups!==void 0){let V=ee.uniformsGroups;for(let le=0,he=V.length;le<he;le++){let ue=V[le];je.update(ue,ni),je.bind(ue,ni)}}return ni}function zi(A,W){A.ambientLightColor.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function tn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return J},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,W,ae){let ee=fe.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),fe.get(A.texture).__webglTexture=W,fe.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ae,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let ae=fe.get(A);ae.__webglFramebuffer=W,ae.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,ae=0){q=A,H=W,J=ae;let ee=null,$=!1,Ie=!1;if(A){let ze=fe.get(A);if(ze.__useDefaultFramebuffer!==void 0){te.bindFramebuffer(G.FRAMEBUFFER,ze.__webglFramebuffer),Y.copy(A.viewport),ye.copy(A.scissor),ve=A.scissorTest,te.viewport(Y),te.scissor(ye),te.setScissorTest(ve),oe=-1;return}else if(ze.__webglFramebuffer===void 0)me.setupRenderTarget(A);else if(ze.__hasExternalTextures)me.rebindTextures(A,fe.get(A.texture).__webglTexture,fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let dt=A.depthTexture;if(ze.__boundDepthTexture!==dt){if(dt!==null&&fe.has(dt)&&(A.width!==dt.image.width||A.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(A)}}let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ie=!0);let Ye=fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[W])?ee=Ye[W][ae]:ee=Ye[W],$=!0):A.samples>0&&me.useMultisampledRTT(A)===!1?ee=fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?ee=Ye[ae]:ee=Ye,Y.copy(A.viewport),ye.copy(A.scissor),ve=A.scissorTest}else Y.copy(lt).multiplyScalar($e).round(),ye.copy(Le).multiplyScalar($e).round(),ve=qe;if(ae!==0&&(ee=B),te.bindFramebuffer(G.FRAMEBUFFER,ee)&&te.drawBuffers(A,ee),te.viewport(Y),te.scissor(ye),te.setScissorTest(ve),$){let ze=fe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,ze.__webglTexture,ae)}else if(Ie){let ze=W;for(let Ve=0;Ve<A.textures.length;Ve++){let Ye=fe.get(A.textures[Ve]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ve,Ye.__webglTexture,ae,ze)}}else if(A!==null&&ae!==0){let ze=fe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ze.__webglTexture,ae)}oe=-1};function xa(A){let W=fe.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Ce.textureFormatReadable(A.format),W.__typeReadable=Ce.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,ae,ee,$,Ie,ze,Ve=0){if(!(A&&A.isWebGLRenderTarget)){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye){let dt=te.getBoundFramebuffer(G.READ_FRAMEBUFFER);te.bindFramebuffer(G.READ_FRAMEBUFFER,Ye);try{let vt=A.textures[Ve],Rt=vt.format,et=vt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ve);let Pt=xa(vt);if(Pt.__formatReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){mt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ee&&ae>=0&&ae<=A.height-$&&G.readPixels(W,ae,ee,$,be.convert(Rt),be.convert(et),Ie)}finally{te.bindFramebuffer(G.READ_FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(A,W,ae,ee,$,Ie,ze,Ve=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Array.isArray(Ye)&&(Ye=Ye[0]),Ye)if(W>=0&&W<=A.width-ee&&ae>=0&&ae<=A.height-$){let dt=te.getBoundFramebuffer(G.READ_FRAMEBUFFER);te.bindFramebuffer(G.READ_FRAMEBUFFER,Ye);let vt=A.textures[Ve],Rt=vt.format,et=vt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ve);let Pt=xa(vt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ut=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.bufferData(G.PIXEL_PACK_BUFFER,Ie.byteLength,G.STREAM_READ),G.readPixels(W,ae,ee,$,be.convert(Rt),be.convert(et),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),te.bindFramebuffer(G.READ_FRAMEBUFFER,dt);let Lt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ym(G,Lt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ut),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ie),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ut),G.deleteSync(Lt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,ae=0){let ee=Math.pow(2,-ae),$=Math.floor(A.image.width*ee),Ie=Math.floor(A.image.height*ee),ze=W!==null?W.x:0,Ve=W!==null?W.y:0;me.setTexture2D(A,0),te.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ae,0,0,ze,Ve,$,Ie),te.unbindTexture()},this.copyTextureToTexture=function(A,W,ae=null,ee=null,$=0,Ie=0){let ze,Ve,Ye,dt,vt,Rt,et,Pt,Ut,Lt=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(ae!==null)ze=ae.max.x-ae.min.x,Ve=ae.max.y-ae.min.y,Ye=ae.isBox3?ae.max.z-ae.min.z:1,dt=ae.min.x,vt=ae.min.y,Rt=ae.isBox3?ae.min.z:0;else{let E=Math.pow(2,-$);ze=Math.floor(A.width*E),Ve=Math.floor(A.height*E),A.isDataArrayTexture?Ye=Lt.depth:A.isData3DTexture?Ye=Math.floor(Lt.depth*E):Ye=1,dt=0,vt=0,Rt=0}ee!==null?(et=ee.x,Pt=ee.y,Ut=ee.z):(et=0,Pt=0,Ut=0);let Ot=be.convert(W.format),zt=be.convert(W.type),at;W.isData3DTexture?(me.setTexture3D(W,0),at=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(me.setTexture2DArray(W,0),at=G.TEXTURE_2D_ARRAY):(me.setTexture2D(W,0),at=G.TEXTURE_2D),te.activeTexture(G.TEXTURE0),te.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),te.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),te.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let ii=te.getParameter(G.UNPACK_ROW_LENGTH),Ii=te.getParameter(G.UNPACK_IMAGE_HEIGHT),Rr=te.getParameter(G.UNPACK_SKIP_PIXELS),ni=te.getParameter(G.UNPACK_SKIP_ROWS),Ma=te.getParameter(G.UNPACK_SKIP_IMAGES);te.pixelStorei(G.UNPACK_ROW_LENGTH,Lt.width),te.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt.height),te.pixelStorei(G.UNPACK_SKIP_PIXELS,dt),te.pixelStorei(G.UNPACK_SKIP_ROWS,vt),te.pixelStorei(G.UNPACK_SKIP_IMAGES,Rt);let _=A.isDataArrayTexture||A.isData3DTexture,N=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let E=fe.get(A),D=fe.get(W),F=fe.get(E.__renderTarget),V=fe.get(D.__renderTarget);te.bindFramebuffer(G.READ_FRAMEBUFFER,F.__webglFramebuffer),te.bindFramebuffer(G.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let le=0;le<Ye;le++)_&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fe.get(A).__webglTexture,$,Rt+le),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fe.get(W).__webglTexture,Ie,Ut+le)),G.blitFramebuffer(dt,vt,dt+ze,vt+Ve,et,Pt,et+ze,Pt+Ve,G.DEPTH_BUFFER_BIT,G.NEAREST);te.bindFramebuffer(G.READ_FRAMEBUFFER,null),te.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||fe.has(A)){let E=fe.get(A),D=fe.get(W);te.bindFramebuffer(G.READ_FRAMEBUFFER,z),te.bindFramebuffer(G.DRAW_FRAMEBUFFER,O);for(let F=0;F<Ye;F++)_?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,E.__webglTexture,$,Rt+F):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,E.__webglTexture,$),N?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,D.__webglTexture,Ie,Ut+F):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,D.__webglTexture,Ie),$!==0?G.blitFramebuffer(dt,vt,dt+ze,vt+Ve,et,Pt,et+ze,Pt+Ve,G.COLOR_BUFFER_BIT,G.NEAREST):N?G.copyTexSubImage3D(at,Ie,et,Pt,Ut+F,dt,vt,ze,Ve):G.copyTexSubImage2D(at,Ie,et,Pt,dt,vt,ze,Ve);te.bindFramebuffer(G.READ_FRAMEBUFFER,null),te.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else N?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(at,Ie,et,Pt,Ut,ze,Ve,Ye,Ot,zt,Lt.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(at,Ie,et,Pt,Ut,Lt.width,Lt.height,Ye,Ot,Lt.data):G.texSubImage3D(at,Ie,et,Pt,Ut,ze,Ve,Ye,Ot,zt,Lt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ie,et,Pt,ze,Ve,Ot,zt,Lt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ie,et,Pt,Lt.width,Lt.height,Ot,Lt.data):G.texSubImage2D(G.TEXTURE_2D,Ie,et,Pt,ze,Ve,Ot,zt,Lt);te.pixelStorei(G.UNPACK_ROW_LENGTH,ii),te.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ii),te.pixelStorei(G.UNPACK_SKIP_PIXELS,Rr),te.pixelStorei(G.UNPACK_SKIP_ROWS,ni),te.pixelStorei(G.UNPACK_SKIP_IMAGES,Ma),Ie===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(at),te.unbindTexture()},this.initRenderTarget=function(A){fe.get(A).__webglFramebuffer===void 0&&me.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?me.setTextureCube(A,0):A.isData3DTexture?me.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?me.setTexture2DArray(A,0):me.setTexture2D(A,0),te.unbindTexture()},this.resetState=function(){H=0,J=0,q=null,te.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}}),is,sm=ri(()=>{is={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}}),Ja,om,lm,hm,sc,Zo=ri(()=>{Ci(),Ja=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},om=new zo(-1,1,1,-1,0,1),lm=class extends Gt{constructor(){super(),this.setAttribute("position",new Mt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Mt([0,2,0,0,2,0],2))}},hm=new lm,sc=class{constructor(e){this._mesh=new Vt(hm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,om)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}}),oc,cm=ri(()=>{Ci(),Zo(),oc=class extends Ja{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof kt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qa.clone(e.uniforms),this.material=new kt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new sc(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}}),lc,um,fv=ri(()=>{Zo(),lc=class extends Ja{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let r=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,s;this.inverse?(n=0,s=1):(n=1,s=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.buffers.stencil.setFunc(r.ALWAYS,n,4294967295),a.buffers.stencil.setClear(s),a.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(r.EQUAL,1,4294967295),a.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.buffers.stencil.setLocked(!0)}},um=class extends Ja{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}}),dm,mv=ri(()=>{Ci(),sm(),cm(),fv(),dm=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Ee);this._width=i.width,this._height=i.height,t=new li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:si}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oc(is),this.copyPass.material.blending=Pr,this.timer=new _d}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let r=0,a=this.passes.length;r<a;r++){let n=this.passes[r];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),n.needsSwap){if(i){let s=this.renderer.getContext(),o=this.renderer.state.buffers.stencil;o.setFunc(s.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),o.setFunc(s.EQUAL,1,4294967295)}this.swapBuffers()}lc!==void 0&&(n instanceof lc?i=!0:n instanceof um&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}}),pm,gv=ri(()=>{Ci(),Zo(),pm=class extends Ja{constructor(e,t,i=null,r=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ze}render(e,t,i){let r=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=r}}}),fm,vv=ri(()=>{Ci(),fm={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ze(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}}),$o,_v=ri(()=>{Ci(),Zo(),sm(),vv(),$o=class vc extends Ja{constructor(t,i=1,r,a){super(),this.strength=i,this.radius=r,this.threshold=a,this.resolution=t!==void 0?new Ee(t.x,t.y):new Ee(256,256),this.clearColor=new Ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);this.renderTargetBright=new li(n,s,{type:si,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let d=new li(n,s,{type:si,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+c,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new li(n,s,{type:si,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),n=Math.round(n/2),s=Math.round(s/2)}let o=fm;this.highPassUniforms=qa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new kt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];n=Math.round(this.resolution.x/2),s=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qa.clone(is.uniforms),this.blendMaterial=new kt({uniforms:this.copyUniforms,vertexShader:is.vertexShader,fragmentShader:is.fragmentShader,premultipliedAlpha:!0,blending:tr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ze,this._oldClearAlpha=1,this._basic=new Si,this._fsQuad=new sc(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,i){let r=Math.round(t/2),a=Math.round(i/2);this.renderTargetBright.setSize(r,a);for(let n=0;n<this.nMips;n++)this.renderTargetsHorizontal[n].setSize(r,a),this.renderTargetsVertical[n].setSize(r,a),this.separableBlurMaterials[n].uniforms.invSize.value=new Ee(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(t,i,r,a,n){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let s=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),n&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=vc.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=vc.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,n&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=s}_getSeparableBlurMaterial(t){let i=[],r=t/3;for(let s=0;s<t;s++)i.push(.39894*Math.exp(-.5*s*s/(r*r))/r);let a=[],n=[];for(let s=1;s<t;s+=2){let o=i[s],l=s+1<t?i[s+1]:0,h=o+l;a.push((s*o+(s+1)*l)/h),n.push(h)}return new kt({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:i[0]},gaussianOffsets:{value:a},gaussianWeights:{value:n}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new kt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}},$o.BlurDirectionX=new Ee(1,0),$o.BlurDirectionY=new Ee(0,1)}),hc,xv=ri(()=>{Ci(),hc=class qm extends Vt{constructor(t,i={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,a=i.color!==void 0?new Ze(i.color):new Ze(8355711),n=i.textureWidth||512,s=i.textureHeight||512,o=i.clipBias||0,l=i.shader||qm.ReflectorShader,h=i.multisample!==void 0?i.multisample:4,c=new cr,d=new k,f=new k,m=new k,u=new Dt,x=new k(0,0,-1),v=new Ft,g=new k,S=new k,b=new Ft,M=new Dt,w=new li(n,s,{samples:h,type:si}),R=new kt({name:l.name!==void 0?l.name:"unspecified",uniforms:qa.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=a,R.uniforms.textureMatrix.value=M,this.material=R,this.onBeforeRender=function(p,y,P){let C=this.getReflectionCamera(P);if(f.setFromMatrixPosition(r.matrixWorld),m.setFromMatrixPosition(P.matrixWorld),u.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(u),g.subVectors(f,m),g.dot(d)>0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(f),u.extractRotation(P.matrixWorld),x.set(0,0,-1),x.applyMatrix4(u),x.add(m),S.subVectors(f,x),S.reflect(d).negate(),S.add(f),C.position.copy(g),C.up.set(0,1,0),C.up.applyMatrix4(u),C.up.reflect(d),C.lookAt(S),C.far=P.far,C.updateMatrixWorld(),C.projectionMatrix.copy(P.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(C.projectionMatrix),M.multiply(C.matrixWorldInverse),M.multiply(r.matrixWorld),c.setFromNormalAndCoplanarPoint(d,f),c.applyMatrix4(C.matrixWorldInverse),v.set(c.normal.x,c.normal.y,c.normal.z,c.constant);let L=C.projectionMatrix;C.isOrthographicCamera?(b.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],b.z=-P.far,b.w=1):(b.x=(Math.sign(v.x)+L.elements[8])/L.elements[0],b.y=(Math.sign(v.y)+L.elements[9])/L.elements[5],b.z=-1,b.w=(1+L.elements[10])/L.elements[14]),v.multiplyScalar(2/v.dot(b)),L.elements[2]=v.x,L.elements[6]=v.y,C.isOrthographicCamera?(L.elements[10]=v.z-o,L.elements[14]=v.w-1):(L.elements[10]=v.z+1-o,L.elements[14]=v.w),r.visible=!1;let B=p.getRenderTarget(),z=p.xr.enabled,O=p.shadowMap.autoUpdate;p.xr.enabled=!1,p.shadowMap.autoUpdate=!1,p.setRenderTarget(w),p.state.buffers.depth.setMask(!0),p.autoClear===!1&&p.clear(),p.render(y,C),p.xr.enabled=z,p.shadowMap.autoUpdate=O,p.setRenderTarget(B);let H=P.viewport;H!==void 0&&p.state.viewport(H),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return w},this.dispose=()=>{super.dispose(),w.dispose(),r.material.dispose()},this.getReflectionCamera=function(p){let y=this._reflectionCameras.get(p);return y===void 0&&(y=p.clone(),this._reflectionCameras.set(p,y)),y}}},hc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`}});function Bi(e,t,i,r,a,n){let s=2*Math.PI*a/4,o=Math.max(n-2*a,0),l=Math.PI/4;Ka.copy(t),Ka[r]=0,Ka.normalize();let h=.5*s/(s+o),c=1-Ka.angleTo(e)/l;return Math.sign(Ka[i])===1?c*h:o/(s+o)+h+h*(1-c)}var Ka,rs,Mv=ri(()=>{Ci(),Ka=new k,rs=class Hm extends Jt{constructor(t=1,i=1,r=1,a=2,n=.1){let s=a*2+1;if(n=Math.min(t/2,i/2,r/2,n),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:t,height:i,depth:r,segments:a,radius:n},s===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,h=new k,c=new k(t,i,r).divideScalar(2).subScalar(n),d=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,u=d.length/6,x=new k,v=.5/s;for(let g=0,S=0;g<d.length;g+=3,S+=2)switch(l.fromArray(d,g),h.copy(l),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),d[g+0]=c.x*Math.sign(l.x)+h.x*n,d[g+1]=c.y*Math.sign(l.y)+h.y*n,d[g+2]=c.z*Math.sign(l.z)+h.z*n,f[g+0]=h.x,f[g+1]=h.y,f[g+2]=h.z,Math.floor(g/u)){case 0:x.set(1,0,0),m[S+0]=Bi(x,h,"z","y",n,r),m[S+1]=1-Bi(x,h,"y","z",n,i);break;case 1:x.set(-1,0,0),m[S+0]=1-Bi(x,h,"z","y",n,r),m[S+1]=1-Bi(x,h,"y","z",n,i);break;case 2:x.set(0,1,0),m[S+0]=1-Bi(x,h,"x","z",n,t),m[S+1]=Bi(x,h,"z","x",n,r);break;case 3:x.set(0,-1,0),m[S+0]=1-Bi(x,h,"x","z",n,t),m[S+1]=1-Bi(x,h,"z","x",n,r);break;case 4:x.set(0,0,1),m[S+0]=1-Bi(x,h,"x","y",n,t),m[S+1]=1-Bi(x,h,"y","x",n,i);break;case 5:x.set(0,0,-1),m[S+0]=Bi(x,h,"x","y",n,t),m[S+1]=1-Bi(x,h,"y","x",n,i);break}}static fromJSON(t){return new Hm(t.width,t.height,t.depth,t.segments,t.radius)}}});function yv(e,t,i,r){let a=Array.from(e),n=t/i.resolution,s=(i.boundingBox.yMax-i.boundingBox.yMin+i.underlineThickness)*n,o=[],l=0,h=0;(r=="rtl"||r=="tb")&&a.reverse();for(let c=0;c<a.length;c++){let d=a[c];if(d===`
`)l=0,h-=s;else{let f=Sv(d,n,l,h,i);r=="tb"?(l=0,h+=i.ascender*n):l+=f.offsetX,o.push(f.path)}}return o}function Sv(e,t,i,r,a){let n=a.glyphs[e]||a.glyphs["?"];if(!n){console.error('THREE.Font: character "'+e+'" does not exists in font family '+a.familyName+".");return}let s=new Cd,o,l,h,c,d,f,m,u;if(n.o){let x=n._cachedOutline||(n._cachedOutline=n.o.split(" "));for(let v=0,g=x.length;v<g;)switch(x[v++]){case"m":o=x[v++]*t+i,l=x[v++]*t+r,s.moveTo(o,l);break;case"l":o=x[v++]*t+i,l=x[v++]*t+r,s.lineTo(o,l);break;case"q":h=x[v++]*t+i,c=x[v++]*t+r,d=x[v++]*t+i,f=x[v++]*t+r,s.quadraticCurveTo(d,f,h,c);break;case"b":h=x[v++]*t+i,c=x[v++]*t+r,d=x[v++]*t+i,f=x[v++]*t+r,m=x[v++]*t+i,u=x[v++]*t+r,s.bezierCurveTo(d,f,m,u,h,c);break}}return{offsetX:n.ha*t,path:s}}var mm,bv=ri(()=>{Ci(),mm=class{constructor(e){this.isFont=!0,this.type="Font",this.data=e}generateShapes(e,t=100,i="ltr"){let r=[],a=yv(e,t,this.data,i);for(let n=0,s=a.length;n<s;n++)r.push(...a[n].toShapes());return r}}}),cc,Tv=ri(()=>{cc={glyphs:{0:{ha:714,o:"m 424 575 q 400 596 415 589 q 365 604 385 604 q 329 595 345 604 q 302 574 313 587 q 285 540 292 562 l 285 540 q 265 376 265 481 l 265 376 q 271 247 265 275 l 271 247 q 301 159 282 186 q 355 132 320 132 l 355 132 q 432 188 410 132 l 432 188 q 450 335 450 237 l 450 335 l 450 344 q 452 416 452 374 q 451 472 452 457 q 447 509 450 488 q 439 545 445 529 q 424 575 433 561 m 668 170 l 668 170 q 455 -17 613 22 l 455 -17 q 348 -29 406 -29 q 240 -14 290 -29 l 240 -14 q 94 82 147 13 q 24 246 41 152 l 24 246 q 15 331 20 267 l 15 331 l 13 363 q 154 695 13 593 l 154 695 q 360 767 237 755 l 360 767 l 367 767 q 619 662 535 767 q 703 355 703 557 l 703 355 q 668 170 703 261"},1:{ha:771,o:"m 546 716 l 546 688 l 545 545 q 548 298 545 401 l 548 298 l 552 -5 q 489 -17 540 -17 l 489 -17 l 447 -16 l 439 -16 l 419 -16 l 399 -16 l 368 -17 q 271 -15 319 -17 l 271 -15 l 263 -3 q 258 28 258 4 q 262 345 258 52 l 262 345 l 264 479 q 107 400 184 424 l 107 400 q 104 404 104 400 l 104 404 l 104 456 l 103 478 q 105 607 103 606 q 119 615 107 608 q 148 628 132 622 q 167 637 164 634 q 175 641 170 639 l 175 641 q 328 745 300 701 l 328 745 l 479 742 q 545 744 523 742 l 545 744 q 546 716 546 741 l 546 716"},2:{ha:712,o:"m 701 107 l 701 107 l 699 11 l 699 1 q 688 -12 699 -11 l 688 -12 l 487 -7 q 48 -17 277 -7 l 48 -17 l 42 -9 q 33 35 33 -3 q 34 117 33 73 l 34 117 l 34 120 q 35 181 35 160 l 35 181 q 113 240 35 189 l 113 240 l 197 296 q 331 398 285 357 l 331 398 q 411 529 411 471 l 411 529 q 396 570 411 555 q 356 584 380 584 q 320 573 333 584 q 304 547 307 562 l 304 547 q 287 502 294 506 l 287 502 q 241 501 271 501 l 241 501 l 93 501 l 71 502 l 52 502 q 33 506 36 502 l 33 506 q 46 593 37 565 l 46 593 q 92 674 59 640 q 169 728 124 708 l 169 728 q 365 764 256 764 l 365 764 q 626 687 537 764 l 626 687 q 693 537 693 630 l 693 537 q 586 320 693 418 l 586 320 q 446 215 533 272 l 446 215 l 412 185 l 650 189 q 691 168 680 189 q 701 107 701 148"},3:{ha:710,o:"m 311 297 l 311 297 l 272 296 q 252 306 257 296 q 246 356 246 316 q 249 418 246 396 q 264 439 252 439 l 264 439 l 283 439 l 293 439 l 303 439 q 375 459 349 439 q 400 529 400 479 l 400 529 q 385 573 400 556 q 340 590 369 590 q 300 576 311 590 l 300 576 q 293 567 295 570 l 293 567 q 282 533 288 562 l 282 533 l 283 534 l 281 528 q 270 504 276 509 l 270 504 q 79 507 176 504 l 79 507 l 61 507 l 53 507 q 24 516 27 507 l 24 516 q 27 551 25 524 q 36 600 28 579 l 36 600 q 124 717 65 680 l 124 717 l 124 717 q 361 765 208 765 l 361 765 q 450 759 418 765 q 514 742 481 753 l 514 742 q 625 672 579 720 q 671 553 671 625 q 627 447 671 482 q 518 390 583 411 l 518 390 q 649 320 611 361 q 688 213 688 279 l 688 213 q 528 -2 688 54 l 528 -2 q 321 -29 449 -29 l 321 -29 q 65 59 155 -29 l 65 59 q 12 218 16 101 l 12 218 q 17 224 12 224 l 17 224 l 259 228 q 267 222 266 228 l 267 222 q 340 145 277 145 l 340 145 q 390 164 372 145 q 408 208 408 182 q 400 251 408 234 l 400 251 q 359 288 387 280 q 311 297 331 297"},4:{ha:700,o:"m 651 302 l 683 302 l 694 302 q 706 299 703 302 q 710 285 709 295 l 710 285 l 708 283 l 711 160 q 704 108 711 108 l 704 108 l 676 108 l 665 107 l 623 107 q 625 6 625 62 l 625 6 q 615 -15 625 -14 l 615 -15 q 516 -14 549 -14 l 516 -14 l 498 -14 q 356 -17 405 -14 l 356 -17 l 355 -17 l 355 -17 l 344 -1 l 345 86 l 345 104 q 308 125 345 125 q 234 109 271 125 l 234 109 l 94 108 l 36 106 q -1 119 7 106 l -1 119 q 1 295 -1 228 l 1 295 q 61 421 29 364 q 146 557 94 478 l 146 557 l 146 556 q 159 577 153 566 l 159 577 q 259 734 235 695 l 259 734 q 289 739 264 739 q 318 739 313 739 l 318 739 l 362 741 q 524 744 459 744 l 524 744 l 615 744 l 623 742 q 623 741 623 741 l 623 741 l 623 718 l 620 436 l 620 389 l 620 377 l 619 350 q 651 302 619 302 l 651 302 m 710 284 l 710 285 l 714 290 l 717 284 l 710 284 m 718 281 l 718 281 l 717 284 l 720 284 q 718 281 720 281 m 380 323 l 380 347 l 381 413 q 348 579 381 577 l 348 579 q 331 565 336 573 l 331 565 l 306 521 q 288 487 301 511 q 267 450 274 463 l 267 450 l 240 402 q 188 310 211 353 l 188 310 l 194 296 l 194 284 l 205 273 l 221 273 l 357 275 q 380 302 378 285 l 380 302 l 380 312 l 380 323"},5:{ha:717,o:"m 90 201 l 171 201 l 306 198 q 315 177 310 195 l 315 177 q 352 145 331 151 l 352 145 q 413 240 413 145 l 413 240 q 398 318 413 296 q 350 340 384 340 q 308 305 316 340 l 308 305 l 308 304 q 307 295 307 301 q 305 285 306 290 q 295 280 304 281 l 295 280 q 194 281 261 281 l 194 281 l 82 281 q 64 329 64 281 l 64 329 l 64 349 l 64 356 l 63 463 q 62 560 62 529 l 62 560 l 62 654 q 63 694 62 680 l 63 694 l 63 712 q 72 752 63 739 l 72 752 q 138 751 96 751 l 138 751 l 619 747 l 626 747 q 648 740 644 747 l 648 740 l 648 614 q 646 577 648 587 q 636 568 645 568 l 636 568 l 626 568 q 306 566 446 568 l 306 566 q 302 532 302 550 q 301 510 302 514 l 301 510 l 298 463 q 298 453 298 461 q 297 443 297 445 l 297 443 q 451 492 371 492 l 451 492 q 624 426 559 492 q 689 256 689 360 l 689 256 q 670 145 689 194 l 670 145 q 543 10 635 55 l 543 10 q 352 -29 463 -29 q 156 13 240 -29 l 156 13 q 76 76 106 37 l 76 76 q 37 193 49 116 l 37 193 q 79 201 41 201 l 79 201 l 90 201 m 309 305 l 309 305 l 317 301 l 308 304 q 308 305 308 305 q 309 305 309 305"},6:{ha:711,o:"m 380 352 l 380 352 q 285 227 285 352 l 285 227 q 333 127 285 157 l 333 127 l 338 135 q 343 134 340 134 l 343 134 l 341 125 l 349 122 l 348 123 q 386 115 373 115 q 417 122 399 115 l 417 122 q 473 240 473 146 l 473 240 q 452 322 473 293 q 380 352 431 351 m 294 411 l 294 411 q 456 482 355 482 q 629 416 558 482 q 701 250 701 350 l 701 250 q 598 43 701 121 l 598 43 q 392 -26 517 -18 l 392 -26 q 238 -6 298 -25 q 151 36 177 13 l 151 36 l 151 35 q 41 220 69 118 l 41 220 q 26 365 26 285 l 26 365 q 70 570 26 480 q 195 712 113 660 q 385 771 277 765 l 385 771 q 621 673 550 767 l 621 673 q 667 557 658 624 l 667 557 q 431 546 625 546 l 431 546 q 420 544 421 546 l 420 544 l 419 574 q 382 590 409 590 l 382 590 q 310 541 329 590 l 310 541 q 294 448 294 499 l 294 448 l 294 426 q 294 411 294 420"},7:{ha:714,o:"m 37 557 l 37 694 l 35 725 q 48 755 35 755 l 48 755 q 568 749 224 755 l 568 749 l 669 747 q 681 675 681 746 l 681 675 l 681 652 q 658 494 681 541 q 607 398 636 447 l 607 398 q 393 -8 513 239 l 393 -8 q 379 -16 390 -16 l 379 -16 l 335 -15 l 312 -15 l 287 -15 l 244 -15 l 212 -15 q 94 -5 94 -15 l 94 -5 q 100 10 94 0 q 107 25 105 21 l 107 25 l 313 437 q 368 543 357 524 l 368 543 l 334 543 q 178 542 287 543 l 178 542 l 61 542 q 49 544 53 542 q 37 557 44 547 l 37 557"},8:{ha:708,o:"m 677 531 l 677 531 q 557 379 677 421 l 557 379 q 657 313 637 339 l 657 313 q 699 192 699 261 l 699 192 q 615 30 699 90 l 615 30 q 513 -15 571 -1 q 363 -29 456 -29 q 214 -16 271 -29 l 214 -16 q 66 67 113 7 l 66 67 q 18 191 27 116 l 18 191 q 150 373 29 313 l 150 373 q 41 533 41 423 l 41 533 q 61 624 41 583 l 61 624 q 177 731 95 697 q 353 766 260 766 l 353 766 q 608 688 517 766 l 608 688 q 677 531 677 631 m 447 209 l 447 209 q 357 315 447 315 l 357 315 q 292 286 317 315 q 267 213 267 256 l 267 213 q 295 144 271 169 q 359 118 318 118 q 424 143 400 118 q 447 209 447 168 m 355 616 l 355 616 q 299 586 319 616 q 280 523 280 556 l 280 523 q 359 430 280 430 l 359 430 q 418 457 399 430 q 437 524 437 484 l 437 524 q 355 616 437 616"},9:{ha:711,o:"m 55 185 l 55 185 q 69 200 63 195 l 69 200 l 294 197 q 304 178 298 195 q 319 153 310 161 q 346 146 328 146 q 375 150 363 146 q 395 162 387 155 q 409 181 403 169 l 409 181 q 430 278 426 211 l 430 278 l 430 289 q 430 299 430 291 q 431 307 431 306 l 431 307 q 293 266 372 269 l 293 266 q 143 303 213 266 q 43 409 74 340 l 43 409 q 24 489 26 446 l 24 489 q 177 718 36 641 l 177 718 q 354 762 258 762 l 354 762 q 611 664 528 762 l 611 664 l 611 665 q 678 538 659 605 q 698 387 698 471 l 698 387 q 622 93 698 205 l 622 93 q 303 -34 536 -34 l 303 -34 q 125 24 196 -34 l 125 24 q 55 185 60 72 m 247 491 l 247 491 q 344 384 253 384 q 436 500 436 384 q 345 616 436 616 l 345 616 q 260 560 284 616 l 260 560 q 247 491 247 530"},G:{ha:821,o:"m 788 35 l 788 28 q 788 26 788 28 l 788 26 l 787 22 l 787 22 l 787 21 q 787 20 787 21 l 787 20 q 675 -12 764 2 q 552 -27 585 -27 q 515 -26 519 -27 l 515 -26 l 490 -28 q 445 -30 451 -30 l 445 -30 q 133 73 240 -30 q 25 365 25 176 q 141 653 25 555 q 454 751 256 751 l 454 751 q 543 745 490 751 q 636 725 596 738 l 636 725 q 719 667 685 705 q 765 583 754 629 l 765 583 q 770 543 767 570 q 774 503 772 516 l 774 503 q 753 496 771 496 l 753 496 l 505 500 q 500 514 503 501 l 500 514 l 500 512 q 466 561 492 552 l 466 561 q 435 565 454 565 q 399 559 416 565 q 371 541 382 552 q 351 515 360 530 q 338 483 342 500 q 330 448 333 466 q 326 412 327 430 q 324 378 325 395 q 324 352 324 362 q 325 338 325 341 l 325 338 l 325 304 q 328 260 325 272 q 334 233 331 248 q 344 210 338 218 l 344 210 q 385 173 363 183 q 454 162 407 162 q 544 176 501 162 l 544 176 l 546 253 l 511 256 l 506 254 l 456 254 l 450 253 l 438 266 q 437 292 437 274 l 437 292 l 437 402 q 448 418 437 410 l 448 418 l 481 418 q 576 417 523 418 l 576 417 l 581 417 q 654 417 629 417 l 654 417 l 683 417 l 694 417 q 793 406 781 417 l 793 406 l 788 35"},O:{ha:803,o:"m 300 396 l 298 371 q 297 369 298 371 l 297 369 l 297 367 q 295 321 295 347 q 300 268 295 296 q 313 211 304 239 q 343 165 323 183 l 343 165 q 391 146 364 146 q 436 154 417 146 q 467 173 454 162 q 488 205 479 185 l 488 205 q 512 370 512 258 l 512 370 q 486 530 512 484 q 407 575 459 575 l 407 575 q 361 563 380 575 q 331 536 341 550 q 310 478 321 522 q 300 396 300 434 l 300 396 m 17 367 l 17 367 l 18 378 q 34 486 24 439 q 65 574 43 533 l 65 574 q 211 711 118 665 q 413 758 305 758 q 609 714 521 758 l 609 714 q 692 649 662 688 l 692 649 q 767 518 749 578 q 785 379 785 458 l 785 379 q 713 112 785 204 l 713 112 l 690 83 q 562 1 645 30 q 397 -28 479 -27 l 397 -28 q 168 30 258 -28 l 168 30 q 17 367 17 128"},D:{ha:805,o:"m 195 738 l 251 738 l 342 740 q 678 661 581 740 l 678 661 q 723 610 698 646 l 723 610 q 793 382 793 507 l 793 382 q 641 54 793 160 l 641 54 q 431 -11 549 -10 l 431 -11 l 429 -13 l 417 -13 l 287 -12 q 65 -16 198 -12 l 65 -16 q 56 25 56 1 l 56 25 l 57 43 l 57 119 l 58 228 l 58 406 q 57 498 57 468 l 57 498 l 57 578 l 57 589 l 57 729 q 110 736 57 733 q 195 738 164 738 l 195 738 m 458 569 l 458 569 q 396 592 430 589 l 396 592 q 365 593 385 592 q 335 594 344 593 l 335 594 q 323 574 326 581 l 323 574 l 314 556 l 314 529 q 318 300 314 444 l 318 300 l 321 159 q 341 141 324 144 l 341 141 q 418 147 391 142 l 418 147 q 515 381 515 182 l 515 381 q 458 569 515 529"},B:{ha:767,o:"m 53 545 l 53 545 l 53 555 l 53 585 q 55 729 53 648 l 55 729 l 54 730 l 81 732 q 246 739 208 739 l 246 739 l 474 739 q 667 690 590 739 l 667 690 q 712 627 695 667 q 729 538 729 588 l 729 538 q 600 375 729 442 l 600 375 q 712 310 673 354 q 750 202 750 266 l 750 202 q 649 30 750 89 l 649 30 q 460 -14 574 -14 l 460 -14 l 314 -12 q 64 -16 220 -12 l 64 -16 q 51 212 51 13 q 53 545 51 411 m 339 136 l 357 136 q 483 225 483 136 l 483 225 q 449 300 483 281 l 449 300 q 355 318 418 316 l 355 318 l 341 318 l 332 291 q 329 192 329 241 q 339 136 329 144 l 339 136 m 462 463 l 462 463 q 472 508 472 481 l 472 508 q 435 577 472 559 q 358 594 398 594 q 318 565 318 594 l 318 565 q 321 458 318 513 l 321 458 l 322 432 q 343 410 323 414 l 343 410 l 367 413 q 462 463 441 422"},Y:{ha:744,o:"m 663 736 l 747 736 l 763 736 q 771 724 768 734 l 771 724 l 756 695 l 756 696 l 724 635 q 631 458 652 502 l 631 458 l 615 426 q 523 243 588 374 l 523 243 q 522 193 522 227 l 522 193 l 522 -8 q 513 -16 520 -16 l 513 -16 l 233 -18 q 222 13 222 -4 l 222 13 l 223 74 l 223 88 l 224 103 l 224 139 q 172 357 224 241 l 172 357 q 139 426 161 382 l 139 426 l 66 572 q 51 602 63 577 q 23 654 38 626 l 23 654 l 23 654 q -16 733 -16 713 l -16 733 q 0 735 -16 735 l 0 735 l 125 735 q 282 734 229 735 l 282 734 q 363 499 297 731 l 363 499 l 385 421 q 490 733 435 554 l 490 733 q 563 737 491 737 l 563 737 l 625 737 q 663 736 647 737 l 663 736"},E:{ha:638,o:"m 55 534 l 56 604 l 53 733 q 57 731 54 733 l 57 731 q 616 738 428 738 l 616 738 q 619 735 618 737 l 619 735 l 619 598 q 618 565 619 578 l 618 565 q 589 557 615 557 l 589 557 l 585 557 q 339 561 467 557 l 339 561 q 338 545 339 557 q 336 529 337 534 l 336 529 l 334 511 q 331 446 332 492 l 331 446 l 482 450 q 539 451 521 451 l 539 451 l 546 451 q 585 449 576 451 q 595 439 595 447 l 595 439 l 594 435 l 594 423 l 597 298 l 596 297 l 596 298 q 359 291 448 291 l 359 291 l 336 291 l 336 172 l 601 181 q 629 174 623 181 l 629 174 q 628 138 628 162 l 628 138 l 632 5 q 621 -9 632 -7 l 621 -9 l 459 -7 q 269 -11 411 -7 l 269 -11 l 188 -13 q 63 -16 104 -16 l 63 -16 l 61 -15 l 62 -15 q 52 -5 57 -10 l 52 -5 l 52 12 l 55 534"},P:{ha:746,o:"m 57 59 l 57 323 l 58 523 l 58 727 q 67 728 59 728 l 67 728 l 85 728 q 101 729 96 728 l 101 729 l 162 731 q 198 732 185 732 l 198 732 l 275 732 l 419 735 q 483 733 448 735 l 483 733 l 487 733 q 508 734 503 734 l 508 734 q 675 672 605 734 l 675 672 q 728 595 708 642 q 748 498 748 548 q 737 413 748 448 q 711 354 727 378 l 711 354 q 461 238 646 255 l 461 238 l 356 234 q 351 52 351 117 l 351 52 l 352 37 l 352 -3 q 344 -12 350 -10 l 344 -12 l 65 -17 q 57 59 57 7 l 57 59 m 484 532 l 484 532 q 381 587 465 583 l 381 587 q 347 587 369 587 l 347 587 q 340 443 341 587 l 340 443 l 339 407 l 340 377 q 446 403 400 378 q 492 492 492 427 l 492 492 q 484 532 492 519"},R:{ha:762,o:"m 206 733 l 273 734 l 430 736 q 520 734 479 736 l 520 734 q 686 683 629 731 q 743 546 743 634 l 743 546 q 707 442 743 485 q 603 366 671 399 l 603 366 q 734 200 711 332 l 734 200 q 743 134 740 171 q 748 84 746 97 l 748 84 l 753 60 q 767 -4 761 16 l 767 -4 l 765 -5 q 613 -11 682 -11 q 492 -8 544 -11 l 492 -8 l 489 -8 q 457 136 474 -8 l 457 136 l 454 157 q 435 229 452 210 q 377 248 418 248 l 377 248 l 371 247 l 345 247 l 345 99 l 345 83 l 345 -6 q 338 -12 344 -11 l 338 -12 q 186 -14 284 -14 q 57 -15 88 -14 l 57 -15 l 54 -14 l 53 -14 q 50 -13 52 -14 l 50 -13 l 51 31 l 51 46 l 53 249 l 53 284 l 53 321 l 54 447 l 54 464 l 53 575 q 55 730 53 575 l 55 730 q 83 734 55 734 l 83 734 l 114 734 l 144 734 l 206 733 m 770 -2 l 770 -2 l 767 -4 l 767 -3 q 770 -2 767 -2 m 767 -4 l 767 -4 l 767 -4 q 767 -4 767 -4 l 767 -4 m 454 575 l 454 575 q 375 588 424 588 l 375 588 l 347 588 q 342 506 342 580 q 344 406 342 431 l 344 406 q 497 511 497 409 l 497 511 q 454 575 497 555"},U:{ha:789,o:"m 754 407 l 755 378 l 753 241 q 733 130 753 178 q 680 52 713 82 l 680 52 q 413 -30 589 -30 q 138 56 236 -30 l 138 56 q 79 133 103 85 q 51 241 56 181 l 51 241 q 53 618 53 445 l 53 618 q 51 669 51 618 q 55 733 51 721 l 55 733 l 65 733 q 261 737 137 737 l 261 737 q 293 734 270 735 q 325 733 316 734 l 325 733 l 340 731 q 345 465 344 634 l 345 465 l 342 269 q 398 171 342 171 l 398 171 q 439 192 422 171 q 456 239 455 213 l 456 239 l 458 244 l 459 409 l 460 423 q 457 642 460 537 l 457 642 l 456 678 q 455 716 455 699 q 460 740 455 733 l 460 740 q 745 738 649 740 l 745 738 q 753 732 748 735 l 753 732 l 753 732 l 758 729 q 754 491 754 636 l 754 491 l 754 407"},C:{ha:760,o:"m 24 389 l 24 389 q 63 557 36 500 l 63 557 q 219 710 115 665 l 219 710 q 419 751 311 751 l 419 751 q 685 651 601 751 l 685 651 q 743 504 735 592 l 743 504 l 747 458 q 642 451 739 451 l 642 451 l 564 452 l 558 452 l 516 453 l 504 452 l 494 452 q 473 492 480 452 q 452 545 466 532 q 418 558 438 558 q 385 551 399 558 q 361 535 371 544 q 346 508 352 525 l 346 508 q 332 444 334 478 q 329 368 329 410 l 329 368 l 329 356 l 327 307 q 403 169 327 172 l 403 169 q 431 176 423 169 l 431 176 q 467 250 452 194 l 467 250 q 476 270 471 262 l 476 270 l 494 270 l 517 269 l 596 269 l 620 270 l 666 269 l 694 269 l 723 269 l 743 269 q 751 258 749 268 l 751 258 l 750 242 q 723 138 745 185 l 723 138 q 592 10 681 52 q 396 -32 503 -32 l 396 -32 q 117 78 210 -32 q 24 389 24 188"},T:{ha:644,o:"m 652 593 l 653 554 q 649 538 653 538 l 649 538 q 473 540 649 538 l 473 540 q 472 392 472 492 q 472 252 472 291 l 472 252 l 474 -7 q 464 -14 472 -14 l 464 -14 l 361 -13 l 361 -13 l 329 -13 l 239 -13 q 185 -13 203 -13 l 185 -13 l 177 -6 q 170 2 176 -5 l 170 2 q 174 193 170 45 l 174 193 l 179 453 l 178 465 q 172 522 175 513 q 159 532 168 531 q 146 533 150 533 l 146 533 l 126 532 l 5 534 q -1 591 -1 546 l -1 591 l 0 634 l 0 647 q -2 730 -1 725 l -2 730 q 2 729 -1 730 l 2 729 l 624 735 q 647 732 643 735 q 652 722 652 729 l 652 722 l 652 593"},I:{ha:411,o:"m 49 -1 l 50 52 q 56 190 50 151 l 56 190 q 62 618 56 402 l 62 618 q 60 680 60 649 l 60 680 l 60 696 q 58 723 58 711 q 61 738 58 735 l 61 738 q 244 732 165 732 q 352 735 322 732 l 352 735 q 353 727 353 733 l 353 727 l 350 727 l 350 550 l 353 152 q 354 145 353 148 l 354 145 l 354 144 q 356 138 356 141 l 356 138 l 360 -4 q 351 -13 357 -10 l 351 -13 l 334 -13 l 61 -17 q 48 -10 56 -15 l 48 -10 l 49 -1"},N:{ha:843,o:"m 794 342 l 794 342 l 794 309 l 794 128 l 795 42 l 795 18 l 795 -5 q 771 -9 792 -9 l 771 -9 l 759 -9 l 605 -11 q 460 -10 508 -11 l 460 -10 q 407 132 453 -2 l 407 132 l 313 379 l 296 377 l 295 327 l 295 195 l 297 63 l 297 8 q 288 -15 297 -14 l 288 -15 q 195 -14 239 -14 l 195 -14 l 180 -14 l 106 -16 l 97 -16 l 62 -17 l 60 -16 q 44 6 44 0 l 44 6 l 44 15 l 44 25 l 47 215 q 53 689 47 529 l 53 689 l 54 730 q 390 738 54 734 l 390 738 q 399 716 393 736 l 399 716 l 399 718 l 402 708 q 490 470 438 604 q 542 333 542 336 l 542 333 l 559 334 l 561 732 q 632 736 561 736 l 632 736 l 755 734 l 791 734 q 794 342 794 572"},a:{ha:769,o:"m 253 321 l 275 324 l 280 324 l 292 324 q 318 326 309 324 l 318 326 l 344 330 q 425 366 412 334 l 425 366 q 432 405 432 381 l 432 405 q 429 424 429 410 q 415 453 429 438 q 382 468 401 468 l 382 468 l 380 468 q 333 388 333 468 l 333 388 q 325 385 331 384 q 298 386 319 386 l 298 386 l 46 386 q 63 459 48 420 l 63 459 q 175 567 92 534 q 339 603 258 600 l 339 603 l 369 604 l 384 606 q 390 604 387 606 l 390 604 l 396 604 l 418 605 q 449 602 425 605 l 449 602 l 463 600 q 474 600 467 600 q 505 596 481 600 q 563 580 528 593 l 563 580 q 708 400 683 533 l 708 400 q 719 275 719 344 l 719 275 q 722 255 722 264 l 722 255 l 720 221 l 720 165 q 720 156 720 164 l 720 156 l 719 123 l 719 119 q 721 112 721 116 l 721 112 l 720 107 l 720 97 q 734 9 720 51 l 734 9 l 739 -1 l 519 -1 l 501 -1 q 471 -1 481 -1 l 471 -1 q 441 79 456 28 l 441 79 q 420 49 435 65 q 397 32 404 32 l 397 32 q 287 -8 325 -3 l 287 -8 q 227 -18 231 -18 q 223 -18 223 -18 l 223 -18 q 47 63 106 -18 l 47 63 q 17 160 17 105 l 17 160 q 127 305 17 278 l 127 305 q 237 319 156 312 l 237 319 l 253 321 m 436 196 l 436 211 l 436 227 q 432 273 436 251 l 432 273 q 401 260 421 268 q 368 248 380 253 q 346 230 356 243 q 336 194 336 217 q 350 153 336 172 q 382 135 365 135 l 382 135 q 434 161 418 135 l 434 161 l 435 166 l 436 196"},u:{ha:751,o:"m 337 584 l 337 537 l 336 227 q 372 177 336 177 l 372 177 q 402 230 402 177 l 402 230 l 402 583 l 563 584 l 722 584 l 722 0 l 449 0 l 426 80 q 254 -18 363 -18 l 254 -18 q 97 36 161 -18 l 97 36 l 97 40 q 77 57 89 42 q 58 84 64 73 l 58 84 q 26 253 26 142 l 26 253 l 27 269 l 27 583 l 182 583 l 337 584"},l:{ha:376,o:"m 31 0 l 30 767 l 154 767 q 330 766 211 767 l 330 766 l 330 0 l 31 0"}," ":{ha:350,o:""}},resolution:1e3,familyName:"Bowlby",ascender:1111,descender:-455,underlinePosition:0,underlineThickness:0,boundingBox:{yMin:-300,yMax:1e3,xMin:0,xMax:1e3}}});function uc(e,t,i,r,a){let n=[0,1,2].map(M=>Math.ceil((i[M]-t[M])/r)+1),[s,o,l]=n,h=new Float32Array(s*o*l).fill(9),c=(M,w,R)=>M+s*(w+o*R),d=4;for(let M=0;M<l;M+=d)for(let w=0;w<o;w+=d)for(let R=0;R<s;R+=d){let p=e(t[0]+(R+1.5)*r,t[1]+(w+1.5)*r,t[2]+(M+1.5)*r),y=Math.abs(p)>r*4.6;for(let P=M;P<Math.min(l,M+d);P++)for(let C=w;C<Math.min(o,w+d);C++)for(let L=R;L<Math.min(s,R+d);L++)h[c(L,C,P)]=y?p:e(t[0]+L*r,t[1]+C*r,t[2]+P*r)}let f=new Int32Array(s*o*l).fill(-1),m=[],u=[],x=[],v=[],g=r*.6;for(let M=0;M<l-1;M++)for(let w=0;w<o-1;w++)for(let R=0;R<s-1;R++){let p=0,y=0,P=0,C=0,L=Y=>h[c(R+(Y&1),w+(Y>>1&1),M+(Y>>2&1))];for(let Y=0;Y<8;Y++)for(let ye of[1,2,4])if(!(Y&ye)){let ve=L(Y),ie=L(Y|ye);if(ve<0!=ie<0){let ce=ve/(ve-ie);y+=(Y&1)+(ye===1?ce:0),P+=(Y>>1&1)+(ye===2?ce:0),C+=(Y>>2&1)+(ye===4?ce:0),p++}}if(!p)continue;let B=t[0]+(R+y/p)*r,z=t[1]+(w+P/p)*r,O=t[2]+(M+C/p)*r,H=e(B+g,z,O)-e(B-g,z,O),J=e(B,z+g,O)-e(B,z-g,O),q=e(B,z,O+g)-e(B,z,O-g),oe=Math.hypot(H,J,q)||1;H/=oe,J/=oe,q/=oe;let Q=Math.min(1,Math.max(0,e(B+H*.16,z+J*.16,O+q*.16)/.16*.75+.25));f[c(R,w,M)]=m.length/3,m.push(B,z,O),u.push(H,J,q),x.push(...a(B,z,O,H,J,q,Q))}let S=(M,w,R,p,y)=>{M<0||w<0||R<0||p<0||(y?v.push(M,w,R,M,R,p):v.push(M,R,w,M,p,R))};for(let M=1;M<l-1;M++)for(let w=1;w<o-1;w++)for(let R=1;R<s-1;R++){let p=h[c(R,w,M)]<0;p!==h[c(R+1,w,M)]<0&&S(f[c(R,w-1,M-1)],f[c(R,w,M-1)],f[c(R,w,M)],f[c(R,w-1,M)],p),p!==h[c(R,w+1,M)]<0&&S(f[c(R-1,w,M-1)],f[c(R-1,w,M)],f[c(R,w,M)],f[c(R,w,M-1)],p),p!==h[c(R,w,M+1)]<0&&S(f[c(R-1,w-1,M)],f[c(R,w-1,M)],f[c(R,w,M)],f[c(R-1,w,M)],p)}let b=new Gt;return b.setAttribute("position",new Mt(m,3)),b.setAttribute("normal",new Mt(u,3)),b.setAttribute("color",new Mt(x,3)),b.setIndex(v),b}function as(e={}){let t=new ji({vertexColors:!e.color,color:e.color||"#fff",roughness:.56,metalness:0,clearcoat:.55,clearcoatRoughness:.38,envMapIntensity:1.05,emissive:"#ff5a10",emissiveIntensity:0}),i=(e.freq||9).toFixed(2),r=(e.amp||.5).toFixed(2);return t.customProgramCacheKey=()=>"crispy"+i+"_"+r,t.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vOb;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vOb=position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vOb; uniform mat3 normalMatrix;
float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float bl(vec3 p){float a=n3(p*${i});float b=n3(p*${i}*2.7+4.);return smoothstep(.35,.95,a)*.7+b*.35;}`).replace("#include <color_fragment>",`#include <color_fragment>
{float q=n3(vOb*3.1+2.),r=bl(vOb);diffuseColor.rgb*=mix(vec3(.62,.46,.38),vec3(1.22,1.16,1.05),smoothstep(.25,.75,q));diffuseColor.rgb*=.78+.42*r;}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float e=.012;float b0=bl(vOb);vec3 g=vec3(bl(vOb+vec3(e,0,0))-b0,bl(vOb+vec3(0,e,0))-b0,bl(vOb+vec3(0,0,e))-b0)/e;g=normalMatrix*g*.09*${r};normal=normalize(normal-(g-dot(g,normal)*normal));}`).replace("#include <clearcoat_normal_fragment_maps>",`#include <clearcoat_normal_fragment_maps>
clearcoatNormal=normalize(mix(clearcoatNormal,normal,.55));`)},t}function Ev(e=1.05){let t=new Ct,i=[ti(nt(-.15,0,0),nt(.95,.5,.49)),ti(nt(-.6,.04,.06),nt(.5,.47,.43),.2),ti(nt(.36,.06,.03),nt(.52,.47,.43),.2),ti(nt(-.1,-.14,0),nt(.72,.42,.44),.2),ti(nt(.99,.13,0),nt(.38,.345,.32),.22),ti(nt(.97,-.02,.15),nt(.25,.23,.19),.14),Gr(nt(1.1,.07,0),nt(1.44,.015,0),.2,.16,.14),ti(nt(1.49,.015,0),nt(.055,.175,.185),.035),Gr(nt(1.02,-.17,0),nt(1.27,-.2,0),.14,.09,.1),ti(nt(1.12,.3,.15),nt(.12,.06,.1),.08),ti(nt(.47,-.18,.3),nt(.28,.3,.2),.16),Gr(nt(.5,-.3,.33),nt(.76,-.63,.37),.16,.1,.12),Gr(nt(.76,-.63,.37),nt(1.06,-.66,.36),.1,.078,.06),ti(nt(-.68,-.1,.29),nt(.36,.37,.23),.16),Gr(nt(-.78,-.25,.33),nt(-1.03,-.56,.39),.2,.115,.12),Gr(nt(-1.03,-.56,.39),nt(-1.36,-.6,.38),.11,.08,.06),vm(nt(.79,.55,.27),nt(-.3,.85,.33),nt(1,.3,.25),nt(.27,.165,.058),.07)],r=Qo(i),a=(C,L,B)=>r(C,L,Math.abs(B)),n=wr("#E8842A"),s=wr("#B53C0E"),o=wr("#6A1A06"),l=wr("#2A0A04"),h=as({freq:7.5,amp:e}),c=uc(a,nt(-1.56,-.86,-.68),nt(1.66,.92,.68),.031,(C,L,B,z,O,H,J)=>{let q=Wr(s,n,pr(-.35,.8,O*.75+.25+.12*Math.sin(C*4)));return q=Wr(q,o,(1-J)*.95),q=Wr(q,o,pr(.62,.86,L)*.8),q=Wr(q,l,Math.max(pr(1.02,1.1,C)*pr(-.5,-.56,L),pr(-1.27,-1.36,C)*pr(-.42,-.5,L))),q=Wr(q,wr("#F0A05A"),pr(1.46,1.5,C)*.55),q}),d=pe(c,h);t.add(d);let f=Ge("#2A0A06",.35,{clearcoat:1}),m=new $t(1,28,20);for(let C of[1,-1])t.add(pe(m,f,[1.537,.03,.068*C],[0,0,0],[.018,.05,.03]));let u=new Tr(Array.from({length:30},(C,L)=>{let B=L/29,z=B*Math.PI*3.6;return new k(-1.02-B*.3,.2+Math.sin(z)*.1+B*.1,Math.cos(z)*.1*(B<.1?B*10:1))})),x=as({color:"#A8380F"});t.add(pe(new qr(u,70,.034,10),x));let v=Ge("#D9BE62",.38,{clearcoat:.5}),g=Ge("#9A7A2C",.5);t.add(pe(new ut(.062,.066,4.05,20),v,[.06,.02,0],[0,0,Math.PI/2]));for(let C of[-1.86,-1.5,1.74,2.02])t.add(pe(new Yn(.065,.014,8,24),g,[C,.02,0],[0,Math.PI/2,0]));let S=new $t(.15,32,24),b=S.attributes.position;for(let C=0;C<b.count;C++){let L=b.getY(C)/.15,B=Math.hypot(b.getX(C),b.getZ(C))/.15;b.setY(C,b.getY(C)-Math.sign(L)*.045*Math.exp(-B*B*9))}S.computeVertexNormals();let M=new Ct;M.add(pe(S,Ge("#C40C1C",.22,{clearcoat:1,clearcoatRoughness:.05})),pe(new ut(.009,.012,.09,8),Ge("#4A2A12"),[.01,.15,0],[0,0,-.25]),pe(m,Ge("#2E9A3C",.4,{clearcoat:.6}),[.07,.17,.02],[.3,.2,.4],[.065,.01,.032])),M.position.set(1.42,-.255,0),M.rotation.set(.35,0,-.25),t.add(M);let w=new Ct,R=new Ct,p=Ge("#fff",.12,{clearcoat:1}),y=Ge("#120405",.08,{clearcoat:1}),P=[];for(let C of[1,-1]){w.add(pe(new Yn(.066,.015,10,24,Math.PI),f,[1.2,.235,.243*C],[-.12*C,.72*C,Math.PI],[1,.7,1])),R.add(pe(m,p,[1.17,.25,.205*C],[0,0,0],[.105,.115,.1]));let L=pe(m,y,[1.232,.255,.262*C],[0,0,0],[.043,.048,.043]);P.push(L),R.add(L),R.add(pe(new ku(.018,.13,6,10),f,[1.2,.4,.22*C],[.9*C,.4*C,-.95]))}for(let C of[1,-1])t.add(pe(m,new ji({color:"#ff5c7a",roughness:.7,transparent:!0,opacity:.5,emissive:"#ff3b5c",emissiveIntensity:.08}),[1.22,.085,.292*C],[0,.45*C,0],[.085,.055,.02]));return R.visible=!1,t.add(w,R),{G:t,skin:h,tail:x,sleep:w,wake:R,pupils:P}}function wv(){let e=new th,t=(i,r,a,n)=>{let s=new Vt(new ci(...n),new Si({color:new Ze(i).multiplyScalar(r),side:Kt}));s.position.set(...a),s.lookAt(0,0,0),e.add(s)};return e.background=new Ze("#2b1512"),t("#fff2dc",9,[-2,6,4],[5,2.4]),t("#ffffff",5,[5,3,3],[1.2,4]),t("#ff7a2a",3.2,[0,-5,2],[8,3]),t("#7aa8ff",5,[-5,2,-5],[3,5]),t("#ffd9a0",2,[-6,0,4],[2,5]),e}function Av(){let e=(()=>{let o=7;return(l,h)=>(o=o*16807%2147483647,l+o/2147483647*(h-l))})(),t=(o,l,h=64)=>pe(new Ph(o.map(c=>new Ee(...c)),h),l),i=new $t(1,32,24),r=()=>t([[0,0],[1.15,0],[1.5,.12],[1.62,.2],[1.6,.235],[1.45,.17],[1.1,.06],[0,.06]],Ge("#fff",.18,{clearcoat:1,side:Kt})),a=new Ct;{let o=Qo([ti(nt(-.25,.5,0),nt(.72,.52,.56)),ti(nt(.15,.5,.05),nt(.62,.42,.46),.2),Gr(nt(.4,.5,0),nt(1.12,.66,0),.33,.17,.22),ti(nt(-.7,.42,.1),nt(.35,.36,.38),.2)]);a.add(r(),pe(uc(o,nt(-1.3,-.2,-.8),nt(1.5,1.2,.8),.035,(h,c,d,f,m,u,x)=>Wr(Wr(wr("#A83A0C"),wr("#E58A2C"),pr(-.3,.9,m)),wr("#5A1705"),1-x+pr(.85,1.15,h)*.5)),as({freq:10,amp:.7})));let l=Ge("#F2E2C4",.4,{clearcoat:.4});a.add(pe(new ut(.075,.09,.5,18),l,[1.36,.72,0],[0,0,-1.36]),pe(i,l,[1.6,.82,.06],[0,0,0],[.12,.1,.1]),pe(i,l,[1.62,.72,-.06],[0,0,0],[.11,.1,.1]));for(let h=0;h<9;h++)a.add(pe(i,Ge("#3FA046",.5),[e(-1.2,1.1),.1,e(.75,1.15)],[e(0,3),e(0,3),0],[.1,.03,.06]))}let n=new Ct;{let o=document.createElement("canvas");o.width=o.height=512;let l=o.getContext("2d");l.fillStyle="#E9B587",l.fillRect(0,0,512,512),l.translate(256,256);for(let u=0;u<1500;u++){let x=u/1500,v=x*21,g=x*236;l.fillStyle=`hsl(${18+Math.sin(v*5)*5},${52+Math.sin(u)*8}%,${(Math.floor(v/Math.PI)%2?58:80)+Math.sin(u*1.7)*4}%)`,l.beginPath(),l.arc(Math.cos(v)*g,Math.sin(v)*g,13,0,7),l.fill()}l.fillStyle="#4FA04A";for(let u=0;u<46;u++){let x=e(0,6.3),v=e(0,60);l.beginPath(),l.ellipse(Math.cos(x)*v,Math.sin(x)*v,9,4,x,0,7),l.fill()}l.lineWidth=20,l.strokeStyle="#7A2408",l.beginPath(),l.arc(0,0,246,0,7),l.stroke();let h=new dr(o);h.colorSpace=jt,h.anisotropy=8;let c=new ji({map:h,roughness:.45,clearcoat:.7,clearcoatRoughness:.3}),d=as({color:"#B4440F",freq:8,amp:.8}),f=new ci(4.6,2.3,60,24),m=f.attributes.position;for(let u=0;u<m.count;u++){let x=m.getX(u),v=m.getY(u);m.setZ(u,.07*Math.cos(v*2.4)+.015*Math.sin(x*26)),m.setY(u,v*Math.sqrt(Math.max(.02,1-(x/2.4)**2)))}f.computeVertexNormals(),n.add(pe(f,Ge("#1F7A34",.4,{clearcoat:.5,side:Kt}),[0,-.05,.1],[-Math.PI/2,0,.1])),[[-.95,.62,-.2,.62],[-.1,.6,.1,.6],[.78,.56,.38,.56]].forEach(([u,x,v,g])=>{let S=new Ct;S.add(pe(new ut(g,g,.3,72,1,!0),d,[0,0,0],[Math.PI/2,0,0]),pe(new yh(g*.985,72),c,[0,0,.15]),pe(new Yn(g*.97,.045,12,72),d,[0,0,.15])),S.position.set(u,x,v),S.rotation.set(-.32,.3,u),n.add(S)})}let s=new Ct;{let o=Ge("#1b1718",.42,{metalness:.5,clearcoat:.4,side:Kt}),l=Ge("#6A3A1A",.6),h=t([[0,0],[1.3,0],[1.62,.22],[1.7,.22],[1.7,.28],[1.58,.28],[1.26,.08],[0,.08]],o);h.scale.set(1,1,.78),s.add(h,pe(new ut(1.75,1.75,.14,60),l,[0,-.09,0],[0,0,0],[1.12,1,.86]));let c=new jn(1,1),d=c.attributes.position;for(let S=0;S<d.count;S++){let b=1+.22*Math.sin(d.getX(S)*9+d.getY(S)*7+d.getZ(S)*5);d.setXYZ(S,d.getX(S)*b,d.getY(S)*b,d.getZ(S)*b)}c.computeVertexNormals();let f=420,m=new da(c,Ge("#ffffff",.4,{clearcoat:.7}),f),u=new Zt,x=["#8E3F12","#B5601E","#6B2A0C","#CF8A3C","#A24A14","#C41E1E","#4F9E3A","#F0E2C8"];for(let S=0;S<f;S++){let b=e(0,6.283),M=Math.sqrt(e(0,1))*1.24,w=e(.055,.115),R=S<f*.86?Math.floor(e(0,5)):5+Math.floor(e(0,3));u.position.set(Math.cos(b)*M,.1+(1-(M/1.3)**2)*e(.1,.42),Math.sin(b)*M*.76),u.rotation.set(e(0,6),e(0,6),e(0,6)),u.scale.set(w,w*e(.5,.9),w*e(.7,1.2)),R>5&&u.scale.multiplyScalar(.7),u.updateMatrix(),m.setMatrixAt(S,u.matrix),m.setColorAt(S,new Ze(x[R]))}s.add(m);let v=Qo([ti(nt(0,0,0),nt(.5,.09,.42)),ti(nt(.34,-.01,.16),nt(.26,.07,.22),.12),ti(nt(-.34,-.01,.1),nt(.25,.07,.26),.12),ti(nt(.05,-.01,-.3),nt(.3,.07,.2),.12)]);s.add(pe(uc(v,nt(-.75,-.2,-.7),nt(.75,.25,.7),.035,()=>[1,.98,.94]),new ji({vertexColors:!0,roughness:.3,clearcoat:.8}),[.05,.53,.12],[.18,.2,0]),pe(i,Ge("#FF9D00",.12,{clearcoat:1}),[.05,.62,.14],[0,0,0],[.2,.15,.2]));let g=Ge("#4C9A2A",.35,{clearcoat:.8});s.add(pe(new $t(.2,28,18,0,6.3,0,Math.PI/2),g,[1.05,.36,.55],[2.5,0,-.3]),pe(new yh(.185,28),Ge("#D9E27A",.25,{clearcoat:1}),[1.05,.37,.555],[-.62,0,-.3]))}return{pata:[a,"#F2B705",[0,.42,0],3.5],belly:[n,"#0B5B32",[0,.42,.1],3.75],sisig:[s,"#B80E22",[0,.16,0],3.75]}}var nt,gm,ti,Gr,vm,Qo,wr,Wr,pr,Ge,pe,Rv=ri(()=>{Ci(),nt=(e,t,i)=>[e,t,i],gm=(e,t,i)=>{let r=Math.max(i-Math.abs(e-t),0)/i;return Math.min(e,t)-r*r*i*.25},ti=(e,t,i=.12)=>({k:i,f:(r,a,n)=>{r-=e[0],a-=e[1],n-=e[2];let s=Math.hypot(r/t[0],a/t[1],n/t[2]),o=Math.hypot(r/(t[0]*t[0]),a/(t[1]*t[1]),n/(t[2]*t[2]));return o<1e-6?-Math.min(...t):s*(s-1)/o}}),Gr=(e,t,i,r,a=.12)=>{let n=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],s=n[0]*n[0]+n[1]*n[1]+n[2]*n[2];return{k:a,f:(o,l,h)=>{o-=e[0],l-=e[1],h-=e[2];let c=Math.min(1,Math.max(0,(o*n[0]+l*n[1]+h*n[2])/s));return Math.hypot(o-n[0]*c,l-n[1]*c,h-n[2]*c)-(i+(r-i)*c)}}},vm=(e,t,i,r,a)=>{let n=d=>{let f=Math.hypot(...d);return d.map(m=>m/f)},s=n(t),o=n(i),l=s[0]*o[0]+s[1]*o[1]+s[2]*o[2];o=n(o.map((d,f)=>d-s[f]*l));let h=[s[1]*o[2]-s[2]*o[1],s[2]*o[0]-s[0]*o[2],s[0]*o[1]-s[1]*o[0]],c=ti([0,0,0],r,a);return{k:a,f:(d,f,m)=>(d-=e[0],f-=e[1],m-=e[2],c.f(d*s[0]+f*s[1]+m*s[2],d*h[0]+f*h[1]+m*h[2],d*o[0]+f*o[1]+m*o[2]))}},Qo=e=>(t,i,r)=>{let a=e[0].f(t,i,r);for(let n=1;n<e.length;n++)a=gm(a,e[n].f(t,i,r),e[n].k);return a},wr=e=>{let t=new Ze(e);return[t.r,t.g,t.b]},Wr=(e,t,i)=>(i=Math.min(1,Math.max(0,i)),e.map((r,a)=>r+(t[a]-r)*i)),pr=(e,t,i)=>(i=Math.min(1,Math.max(0,(i-e)/(t-e))),i*i*(3-2*i)),Ge=(e,t=.5,i={})=>new ji({color:e,roughness:t,...i}),pe=(e,t,i=[0,0,0],r=[0,0,0],a=[1,1,1])=>{let n=new Vt(e,t);return n.position.set(...i),n.rotation.set(...r),n.scale.set(...a),n}});function vi(e,t,i,{n:r=260,v:a=60,c1:n=Xt(tl),c2:s=n,trail:o=10,life:l=2.4,g:h=9,drag:c=1.15,size:d=1.6,core:f=!0,gain:m=1.6,tw:u=.8,delay:x=0,flat:v=0,gap:g=.035}={}){let S=Bt(n,m),b=Bt(s,m),M=X(0,6);for(let w=0;w<r;w++){let R=1-2*(w+.5)/r,p=Math.sqrt(1-R*R),y=w*2.399963+M,P=f&&w%4===0,C=a*(P?.5:1)*X(.92,1.06),L=l*X(.75,1.15),B=P?b:S,z=Math.cos(y)*p*C,O=R*C*(1-v)+a*.06,H=Math.sin(y)*p*C;for(let J=0;J<o;J++)e.put(i.x,i.y,i.z,z,O,H,B,t+x,L,c,d*(J?.8:1.25),h,J*g,J?u:u*.5,2.6)}}function Cv(e,t,i='400 200px "Bowlby One", Impact, sans-serif'){let r=document.createElement("canvas"),a=r.getContext("2d",{willReadFrequently:!0});a.font=i;let n=Math.ceil(a.measureText(e).width)+10;r.width=n,r.height=230,a.font=i,a.textBaseline="middle",a.fillStyle="#fff",a.fillText(e,5,115);let s=a.getImageData(0,0,n,230).data,o=[];for(let l=0;l<230;l+=t)for(let h=0;h<n;h+=t)s[(l*n+h)*4+3]>128&&o.push([(h-n/2)/n,(115-l)/n,1-l/230]);return o}function el(e,t,i,r,a,{c:n,step:s=7,life:o=2.6,g:l=3,size:h=1.8,drag:c=2.3,gain:d=1.8,trail:f=4,cols:m,z:u=0,tw:x=.6}={}){let v=Bt(n||Xt(tl),d),g=m&&m.map(S=>Bt(S,d));for(let[S,b,M]of Cv(r,s)){let w=g?g[Math.min(g.length-1,Math.max(0,Math.floor((1-M-.16)*g.length*1.4+X(-.3,.3))))]:v,R=o*X(.85,1.15);for(let p=0;p<f;p++)e.put(i.x,i.y,i.z,S*a*c,b*a*c,X(-u,u)*c,w,t+(u?X(0,.1):0),R,c,h*X(.8,1.2),l,p*.05,x,p?6:0)}}function Pv(e=256){let t=document.createElement("canvas");t.width=t.height=e;let i=t.getContext("2d"),r=i.createImageData(e,e),a=(o,l)=>{let h=Math.sin(o*127.1+l*311.7)*43758.5453;return h-Math.floor(h)},n=(o,l)=>{let h=Math.floor(o),c=Math.floor(l),d=o-h,f=l-c,m=d*d*(3-2*d),u=f*f*(3-2*f);return(a(h,c)*(1-m)+a(h+1,c)*m)*(1-u)+(a(h,c+1)*(1-m)+a(h+1,c+1)*m)*u};for(let o=0;o<e;o++)for(let l=0;l<e;l++){let h=l/e*2-1,c=o/e*2-1,d=Math.hypot(h,c*1.12),f=0,m=.5,u=3.2;for(let g=0;g<6;g++)f+=m*n(h*u+9,c*u+5),m*=.52,u*=2.05;let x=Math.max(0,Math.min(1,(1-d)*1.5+(f-.52)*1.9))*Math.max(0,Math.min(1,(1-d)*3.2)),v=(o*e+l)*4;r.data[v]=r.data[v+1]=Math.min(255,f*300),r.data[v+2]=Math.max(0,Math.min(255,(1-(c*.5+.5))*200+(f-.4)*260)),r.data[v+3]=255*x}i.putImageData(r,0,0);let s=new dr(t);return s.colorSpace=nr,s.premultiplyAlpha=!1,s}var X,Xt,ai,Za,dc,Bt,tl,pc,_m=ri(()=>{Ci(),X=(e,t)=>e+Math.random()*(t-e),Xt=e=>e[Math.random()*e.length|0],ai=Math.PI*2,Za=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.03+17.1;a*=.5;}return s;}`,dc=class{constructor(e,t){this.n=e,this.i=0;let i=this.g=new Gt,r=(a,n)=>{let s=new Mi(new Float32Array(e*n),n);return s.setUsage(fu),i.setAttribute(a,s),s};this.P=r("position",3),this.V=r("aV",3),this.C=r("aC",3),this.A=r("aA",4),this.B=r("aB",4);for(let a=0;a<e;a++)this.A.array[a*4]=-999;this.m=new kt({transparent:!0,depthWrite:!1,blending:tr,uniforms:{t:{value:0},px:{value:t},mx:{value:60},gain:{value:1}},vertexShader:`attribute vec3 aV,aC;attribute vec4 aA,aB;uniform float t,px,mx;varying vec3 c;varying float a;
      float h(float x){return fract(sin(x*78.233)*43758.5453);}
      void main(){float u=t-aA.x-aB.y,L=aA.y,k=aA.z;c=aC;a=0.;gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;if(u<0.||u>L)return;
      float e=1.-exp(-k*u);vec3 p=position+aV*e/k-vec3(0.,aB.x,0.)*(u/k-e/(k*k));vec4 mv=viewMatrix*vec4(p,1.);float q=u/L;
      a=(1.-q*q)*exp(-aB.y*aB.w);float tw=aB.z;if(tw>0.){float f=h(floor(t*22.)+aA.x*91.+position.x+aV.x*7.+aV.y*3.);a*=mix(1.,f*1.7,tw*smoothstep(.25,.6,q+step(50.,L)));}
      c*=1.+2.5*exp(-u*9.);a*=mix(1.,smoothstep(3.,75.,-mv.z),step(.3,aA.w));gl_Position=projectionMatrix*mv;float s=aA.w*px/-mv.z*(1.-.5*q)*(1.-.55*clamp(aB.y*2.,0.,1.));if(s<1.5){a*=max(s/1.5,.12);s=1.5;}gl_PointSize=min(s,mx);}`,fragmentShader:"uniform float gain;varying vec3 c;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.||a<=0.)discard;float k=exp(-d*d*5.);gl_FragColor=vec4((c*k+vec3(1.)*pow(k,7.)*.7*dot(c,vec3(.4)))*a*gain,1.);}"}),this.o=new Lo(i,this.m),this.o.frustumCulled=!1,this.lo=1/0,this.hi=-1}put(e,t,i,r,a,n,s,o,l,h,c,d=0,f=0,m=0,u=2.6){let x=this.i;this.i=(x+1)%this.n;let v=x*3,g=x*4;this.P.array[v]=e,this.P.array[v+1]=t,this.P.array[v+2]=i,this.V.array[v]=r,this.V.array[v+1]=a,this.V.array[v+2]=n,this.C.array[v]=s.r,this.C.array[v+1]=s.g,this.C.array[v+2]=s.b,this.A.array[g]=o,this.A.array[g+1]=l,this.A.array[g+2]=h,this.A.array[g+3]=c,this.B.array[g]=d,this.B.array[g+1]=f,this.B.array[g+2]=m,this.B.array[g+3]=u,this.lo=Math.min(this.lo,x),this.hi=Math.max(this.hi,x)}tick(e){this.m.uniforms.t.value=e;for(let[t,i]of[[this.P,3],[this.V,3],[this.C,3],[this.A,4],[this.B,4]])t.clearUpdateRanges(),this.hi>=0&&(t.addUpdateRange(this.lo*i,(this.hi-this.lo+1)*i),t.needsUpdate=!0);this.lo=1/0,this.hi=-1}wipe(){for(let e=0;e<this.n;e++)this.A.array[e*4]=-1e9;this.lo=0,this.hi=this.n-1}},Bt=(e,t=1)=>new Ze(e).multiplyScalar(t),tl=["#ffb429","#ff3b3b","#46ff7a","#ffe9c0","#ff5ec4","#ff7a1a","#4fc3ff","#b98cff"],pc=class{constructor(e,t,i){this.n=e,this.i=0;let r=new ci(1,1),a=this.g=new Vo;a.index=r.index,a.setAttribute("position",r.attributes.position),a.setAttribute("uv",r.attributes.uv);let n=(s,o)=>{let l=new Vr(new Float32Array(e*o),o);return a.setAttribute(s,l),l};this.P=n("aP",4),this.V=n("aV",4),this.L=n("aL",4),a.instanceCount=e;for(let s=0;s<e;s++)this.L.array[s*4]=-999;this.m=new kt({transparent:!0,depthWrite:!1,uniforms:{t:{value:0},map:{value:t},lp:{value:new k(0,-9999,0)},lc:{value:new Ze(0,0,0)},lr:{value:60},base:{value:new Ze("#0d0c1c")},top:{value:new Ze("#39446e")},hz:{value:new Ze(.03,.02,.045)},op:{value:1},near:{value:i?1.2:70}},vertexShader:"attribute vec4 aP,aV,aL;uniform float t,near;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){u=uv;float q=t-aL.x;a=0.;gl_Position=vec4(2.);if(q<0.||q>aL.y)return;float f=q/aL.y,s=aP.w*(1.+aL.z*sqrt(f));vec3 c=aP.xyz+aV.xyz*(1.-exp(-q*.9))/.9;vec4 mv=viewMatrix*vec4(c,1.);float r=aV.w+q*.05*sign(aV.w-3.);vec2 p=position.xy*s;p=vec2(p.x*cos(r)-p.y*sin(r),p.x*sin(r)+p.y*cos(r));mv.xy+=p;w=c;vD=-mv.z;a=aL.w*min(1.,q*5.+step(500.,aL.y))*pow(1.-f,1.4)*smoothstep(near*.25,near*1.6,-mv.z);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform sampler2D map;uniform vec3 lp,lc,base,top;uniform vec3 hz;uniform float lr,op;varying float vD;varying vec2 u;varying float a;varying vec3 w;void main(){vec4 m=texture2D(map,u);float al=m.a*a*op;if(al<.004)discard;float d=distance(w,lp)/lr;vec3 c=mix(base,top,smoothstep(.15,1.,m.b))*(.72+m.r*.4);c=mix(c,hz,1.-exp(-vD*.0011));c+=lc*(.45+m.r*.6)/(1.+d*d*4.);gl_FragColor=vec4(c,al);}"}),this.o=new Vt(a,this.m),this.o.frustumCulled=!1}put(e,t,i,r,a,n=[0,0,0],s=this.m.uniforms.t.value){let o=this.i*4;this.i=(this.i+1)%this.n,this.P.array.set([e.x,e.y,e.z,t],o),this.V.array.set([...n,X(0,ai)],o),this.L.array.set([s,i,r,a],o),this.dirty=!0}tick(e){this.m.uniforms.t.value=e,this.dirty&&(this.P.needsUpdate=this.V.needsUpdate=this.L.needsUpdate=!0,this.dirty=!1)}wipe(){for(let e=0;e<this.n;e++)this.L.array[e*4]=-999;this.dirty=!0}}});function Lv(e,t,i){let r=new th,a={S:r,u:{t:{value:0}}};r.fog=new Cu("#0d0a1c",9e-4);let n=new Yo(e);a.env=n.fromScene(wv(),.04).texture,r.environment=a.env,r.environmentIntensity=.16,a.sky=new kt({side:di,depthWrite:!1,fog:!1,uniforms:{t:a.u.t,lit:{value:new Ze(0,0,0)},glow:{value:1},md:{value:new k(.42,.36,-.83).normalize()}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform float t,glow;uniform vec3 lit,md;varying vec3 d;${Za}
    float star(vec3 q,float s){vec3 p=q*s;vec3 a=abs(q);vec2 v=a.x>a.y&&a.x>a.z?p.yz/a.x:a.y>a.z?p.xz/a.y:p.xy/a.z;vec2 i=floor(v),f=fract(v)-.5;float h=h2(i+s);vec2 o=vec2(h2(i+3.1),h2(i+7.7))-.5;return step(.86,h)*smoothstep(.12,.0,length(f-o*.7))*max(0.,.55+.45*sin(t*(1.+h*3.)+h*60.))*(h-.8)*6.;}
    void main(){vec3 q=normalize(d);float y=q.y;vec3 c=mix(vec3(.035,.022,.06),vec3(.004,.006,.022),smoothstep(0.,.5,y));c+=vec3(.34,.12,.05)*exp(-max(y,0.)*9.)*glow*.75+vec3(.055,.032,.11)*exp(-max(y,0.)*3.2)*(.35+.65*glow);c=mix(c,vec3(.006,.006,.015),smoothstep(0.,-.12,y));
    float st=star(q,70.)+star(q,130.)*.6+star(q,34.)*1.5;float band=exp(-pow(dot(q,normalize(vec3(.5,.55,.6))),2.)*14.);vec2 sp=q.xz/(abs(y)+.35);c+=band*vec3(.05,.05,.11)*fbm(sp*4.+3.)*smoothstep(.0,.3,y);c+=st*smoothstep(-.02,.25,y)*vec3(.8,.88,1.)*(1.25-.75*glow);
    float m=dot(q,md);float disc=smoothstep(.99945,.9996,m);vec2 mu=(q-md*m).xy*90.;c+=disc*vec3(1.5,1.42,1.2)*(.62+.6*fbm(mu*1.6+4.))+vec3(.16,.17,.26)*pow(max(m,0.),900.)+vec3(.035,.04,.075)*pow(max(m,0.),40.);
    float cl=smoothstep(.5,.95,fbm(sp*vec2(1.3,2.2)+t*.006));c+=cl*(vec3(.02,.016,.035)+vec3(.12,.05,.03)*exp(-y*6.)*glow+lit*.09)*smoothstep(.02,.2,y);c+=lit*.02*exp(-max(y,0.)*2.);gl_FragColor=vec4(c*vec3(.34,.36,.44)+lit*.02,1.);}`});let s=new Vt(new $t(10,48,32),a.sky);s.frustumCulled=!1,s.renderOrder=-10,r.add(s);let o=t?900:1500,l=new Vo().copy(new Jt(1,1,1)),h=new Float32Array(o*4),c=new Float32Array(o*4);a.pow={value:new k(1,1,1)};let d=0,f=(K,ne,Ce,te,xe,fe)=>{d>=o||(h.set([K,Pi+te/2,ne,fe],d*4),c.set([Ce,te,xe,Math.random()],d*4),d++)};for(let K=0;K<270;K++){let ne=K%2,Ce=ne?230:-230,te=Ce+(Math.random()+Math.random()+Math.random()-1.5)*430,xe=-X(470,860),fe=Math.exp(-Math.pow((te-Ce)/130,2));f(te,xe,X(16,34),26+Math.pow(Math.random(),1.5)*90+fe*X(40,190),X(16,34),te>0?0:1)}for(let K=0;K<150;K++){let ne=X(-900,900);f(ne,-X(440,475),X(14,40),X(8,34),20,ne>0?0:1)}for(;d<o;){let K=X(0,ai),ne=34+Math.pow(Math.random(),.75)*620,Ce=Math.cos(K)*ne,te=Math.sin(K)*ne;if(te<-14-Math.abs(Ce)*.06)continue;let xe=15;f(Math.round(Ce/xe)*xe+X(-2,2),Math.round(te/xe)*xe+X(-2,2),X(8,12),ne<80?X(6,20):X(6,26)+(Math.random()<.05?X(20,60):0),X(8,12),2)}l.setAttribute("o",new Vr(h,4)),l.setAttribute("z",new Vr(c,4)),l.instanceCount=o,a.city=new kt({uniforms:{t:a.u.t,pow:a.pow,lit:a.sky.uniforms.lit},vertexShader:"attribute vec4 o,z;uniform vec3 pow;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;void main(){n=normal;wp=o.xyz+position*z.xyz;r=z.w;u=abs(normal.x)>.5?vec2(wp.z,wp.y):vec2(wp.x,wp.y);float s=o.w<.5?pow.x:o.w<1.5?pow.y:pow.z;p=clamp((s*1.3-r)*6.,0.,1.);ht=position.y+.5;vec4 mv=viewMatrix*vec4(wp,1.);dist=-mv.z;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform float t;uniform vec3 lit;varying vec3 n,wp;varying vec2 u;varying float r,p,dist,ht;${Za}
    void main(){vec3 c=vec3(.007,.008,.016)*(1.+ht);c+=max(n.y,0.)*vec3(.012,.013,.024);c+=lit*(max(n.y,0.)*.03+max(-n.z,0.)*.0+.006);
    if(abs(n.y)<.5){float fy=3.4,fx=mix(2.2,4.2,fract(r*7.3));vec2 g=vec2(u.x/fx,(wp.y+${(-Pi).toFixed(1)})/fy),i=floor(g),f=fract(g);float h=h2(i+floor(r*999.));float on=step(mix(.62,.93,fract(r*13.7)),h);float w=smoothstep(.12,.2,f.x)*smoothstep(.88,.8,f.x)*smoothstep(.2,.28,f.y)*smoothstep(.85,.76,f.y);float aa=clamp(dist*.0011,0.,1.);w=mix(w,.3,aa);vec3 wc=mix(vec3(1.,.62,.26),mix(vec3(.72,.86,1.),vec3(1.,.82,.6),fract(r*5.1)),step(.55,fract(h*17.)));float fl=step(.985,h)*step(.5,fract(t*.7+h*9.));c+=wc*on*w*(.1+.55*fract(h*43.)*fract(h*43.))*p*(1.-fl);if(fract(r*31.)>.9&&ht>.975)c+=mix(vec3(1.,.15,.3),vec3(.2,.6,1.),step(.5,fract(r*57.)))*.4*p;}
    float hz=1.-exp(-dist*.00085);c=mix(c,vec3(.011,.0065,.015)*(.4+.6*p)+lit*.012,hz*.75);gl_FragColor=vec4(c,1.);}`});let m=new Vt(l,a.city);m.frustumCulled=!1,r.add(m);let u=t?2600:6e3,x=new Float32Array(u*3),v=new Float32Array(u*4);for(let K=0;K<u;K++){let ne=30+Math.pow(Math.random(),.8)*800,Ce=X(0,ai),te=Math.cos(Ce)*ne,xe=Math.sin(Ce)*ne,fe=2;if(Math.random()<.5?te=(Math.round(te/15)+.5)*15:xe=(Math.round(xe/15)+.5)*15,xe<-14){if(Math.random()<.75){K--;continue}xe=-X(436,442),te=X(-900,900),fe=te>0?0:1}x.set([te,Pi+X(3,5),xe],K*3);let me=Math.random();v.set(me<.7?[1,.55,.2,fe]:me<.9?[1,.85,.6,fe]:[.4,.7,1,fe],K*4)}let g=new Gt;g.setAttribute("position",new Mi(x,3)),g.setAttribute("c",new Mi(v,4)),a.lamp=new kt({transparent:!0,depthWrite:!1,blending:tr,uniforms:{pow:a.pow,px:{value:700}},vertexShader:"attribute vec4 c;uniform vec3 pow;uniform float px;varying vec3 k;void main(){float s=c.w<.5?pow.x:c.w<1.5?pow.y:pow.z;float r=fract(sin(position.x*12.9+position.z*78.2)*43758.5);k=c.rgb*clamp((s*1.3-r)*6.,0.,1.)*2.6;vec4 mv=viewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp(3.6*px/-mv.z,1.7,16.);}",fragmentShader:"varying vec3 k;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(k*exp(-d*d*4.)*step(d,1.),1.);}"});let S=new Lo(g,a.lamp);S.frustumCulled=!1,r.add(S);let b=t?512:1024;a.sea=new hc(new ci(4200,2600),{textureWidth:b,textureHeight:b,clipBias:.02,multisample:0,shader:{name:"dagat",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},t:{value:0},lit:{value:new Ze}},vertexShader:"uniform mat4 textureMatrix;varying vec4 q;varying vec3 w;void main(){q=textureMatrix*vec4(position,1.);w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t;uniform vec3 lit;varying vec4 q;varying vec3 w;${Za}
    void main(){vec3 V=cameraPosition-w;float D=length(V);V/=D;float fr=.03+.97*pow(1.-max(V.y,0.),4.);vec2 p=w.xz;float a=n2(p*.16+vec2(t*.35,t*.22))+.5*n2(p*.43-vec2(t*.5,-t*.3))+.25*n2(p*1.3+t*.8)-.87,b=n2(p*.16+vec2(-t*.3,t*.27)+40.)+.5*n2(p*.43+vec2(t*.4,t*.35)+9.)+.25*n2(p*1.3-t*.7)-.87;vec2 uv=q.xy/q.w,k=vec2(a*.012,b*.055)*(.45+.55*clamp(60./D,0.,1.));vec3 c=vec3(0.);for(int i=0;i<6;i++){float f=float(i)/5.-.5;c+=texture2D(tDiffuse,uv+k+vec2(a*.004*f,f*.05)).rgb;}c/=6.;c=min(c,vec3(5.));float sp=smoothstep(.5,.8,a+b);c=c*fr*1.9+vec3(.003,.005,.012)+sp*vec3(.02,.025,.04)*fr+lit*.012*fr;c=mix(c,vec3(.03,.016,.032),(1.-exp(-D*.0006))*.35);gl_FragColor=vec4(c,1.);}`}}),a.sea.rotation.x=-Math.PI/2,a.sea.position.set(0,Pi,-1322),r.add(a.sea);let M=pe(new ci(4200,2400),new Si({color:"#050509"}),[0,Pi-.1,1188],[-Math.PI/2,0,0]);r.add(M);let w=new Ct;a.roof=w;let R=Ge("#5a5250",.82,{envMapIntensity:.6});R.onBeforeCompile=K=>{K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vW=(modelMatrix*vec4(position,1.)).xyz;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;${Za}`).replace("#include <color_fragment>",`#include <color_fragment>
float q=fbm(vW.xz*1.3+vW.y),w=fbm(vW.xz*7.+vW.y*5.);diffuseColor.rgb*=.45+.75*q+.35*(w-.5);vec2 tl=abs(fract(vW.xz/1.4)-.5);diffuseColor.rgb*=mix(1.,.45,smoothstep(.485,.496,max(tl.x,tl.y)));`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(.22,.9,smoothstep(.38,.6,q));`)},w.add(pe(new Jt(17,26,15),R,[0,-13,.5]));let p=Ge("#6d4a3c",.85);for(let[K,ne,Ce,te]of[[0,-6.8,17,.3],[-8.4,.5,.3,15],[8.4,.5,.3,15]])w.add(pe(new Jt(Ce,.85,te),p,[K,.42,ne]),pe(new Jt(Ce+.12,.08,te+.12),R,[K,.88,ne]));let y=document.createElement("canvas");y.width=1024,y.height=512;{let K=y.getContext("2d");for(let ne=0;ne<5;ne++){let Ce=30+ne*3%11;K.fillStyle=`hsl(${20+ne*2},48%,${Ce*.62}%)`,K.fillRect(0,ne*103,1024,101);for(let te=0;te<90;te++){K.strokeStyle=`rgba(${Math.random()<.5?"20,8,2":"190,120,60"},${X(.04,.16)})`,K.lineWidth=X(.5,2.5);let xe=ne*103+X(2,99);K.beginPath(),K.moveTo(0,xe),K.bezierCurveTo(340,xe+X(-9,9),680,xe+X(-9,9),1024,xe+X(-6,6)),K.stroke()}}}let P=new dr(y);P.colorSpace=jt,P.anisotropy=8;let C=new ji({map:P,roughness:.42,clearcoat:.45,clearcoatRoughness:.35});w.add(pe(new rs(3.1,.07,1.15,4,.02),C,[.15,.74,0]));let L=Ge("#3a2010",.6);for(let K of[-1.25,1.55])for(let ne of[-.45,.45])w.add(pe(new Jt(.08,.72,.08),L,[K,.36,ne]));let B=new ci(2,.62,90,16),z=B.attributes.position;for(let K=0;K<z.count;K++){let ne=z.getX(K),Ce=z.getY(K);z.setZ(K,.012*Math.cos(Ce*9)+.003*Math.sin(ne*95)),z.setY(K,Ce*Math.pow(Math.max(.02,1-Math.pow(Math.abs(ne)/1.02,3)),.5))}B.computeVertexNormals(),w.add(pe(B,Ge("#1c7a35",.32,{clearcoat:.8,side:Kt}),[.72,.785,.06],[-Math.PI/2,0,0]));{let K=110,ne=new Float32Array(K*4),Ce=new Float32Array(K*4),te=new Vo().copy(new Jt(1,1,1));for(let fe=0;fe<K;fe++){let me=X(-85,85),ct=-X(24,150),I=X(-15,-3)-(Math.abs(me)<14?5:0),T=I-Pi;ne.set([me,Pi+T/2,ct,me>0?0:1],fe*4),Ce.set([X(4,10),T,X(4,9),Math.random()],fe*4)}te.setAttribute("o",new Vr(ne,4)),te.setAttribute("z",new Vr(Ce,4)),te.instanceCount=K;let xe=new Vt(te,a.city);xe.frustumCulled=!1,w.add(xe)}{let K=(te,xe,fe)=>{let me=document.createElement("canvas");me.width=te,me.height=xe;let ct=me.getContext("2d"),I=ct.createRadialGradient(te/2,xe/2,0,te/2,xe/2,te/2);fe.forEach(([Z,Me])=>I.addColorStop(Z,Me)),ct.fillStyle=I,ct.fillRect(0,0,te,xe);let T=new dr(me);return T.colorSpace=jt,T},ne=K(256,256,[[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,.55)"],[1,"rgba(255,255,255,0)"]]);for(let[te,xe,fe,me,ct,I,T]of[[0,-9,-38,150,20,"#5a3a9a",.09],[-20,-10,-85,230,34,"#27509a",.11],[30,-6,-190,520,80,"#b0472e",.09],[0,6,-380,1100,150,"#3a2c78",.12]])w.add(pe(new ci(me,ct),new Si({map:ne,color:I,transparent:!0,opacity:T,depthWrite:!1,blending:tr,fog:!1}),[te,xe,fe]));let Ce=K(128,128,[[0,"rgba(255,255,255,.95)"],[.55,"rgba(255,255,255,.6)"],[.72,"rgba(255,255,255,.75)"],[1,"rgba(255,255,255,0)"]]);for(let[te,xe,fe,me,ct,I]of[[-2.05,2.86,2.2,.2,"#ffb04a",.5],[-1.74,2.62,2,.11,"#ff7a3a",.55],[-2.3,2.45,1.8,.15,"#ffd98a",.35],[2,2.9,2.1,.22,"#ffc04a",.45],[1.72,2.66,2.3,.1,"#ff5a3a",.55],[2.32,2.38,1.7,.14,"#ffe0a0",.35],[-.78,3.6,2.2,.14,"#ffb04a",.45],[.82,3.66,2,.17,"#ffd98a",.4]])w.add(pe(new ci(me,me),new Si({map:Ce,color:ct,transparent:!0,opacity:I,depthWrite:!1,blending:tr,fog:!1}),[te,xe,fe]))}let O=Av(),H=(K,ne,Ce,te,xe=0)=>{let fe=O[K][0];fe.scale.setScalar(te),fe.position.set(ne,.8,Ce),fe.rotation.y=xe,w.add(fe)};H("sisig",.38,.16,.125,.2),H("pata",.98,.08,.13,.5),O.belly[0].children[0].visible=!1,H("belly",1.44,.12,.115,-.25);{let K=new $t(1,28,20),ne=[["#ff7a10",.055,9],["#4a1030",.024,26],["#9ac43a",.05,5],["#e8b820",.06,4]];for(let[Ce,te,xe]of ne){let fe=new da(K,Ge(Ce,.35,{clearcoat:.8}),xe),me=new Zt;for(let ct=0;ct<xe;ct++){let I=X(0,ai),T=Math.sqrt(Math.random())*.15;me.position.set(-.98+Math.cos(I)*T,.84+te+X(0,.09)*(1-T*5),.12+Math.sin(I)*T),me.scale.setScalar(te),me.updateMatrix(),fe.setMatrixAt(ct,me.matrix)}w.add(fe)}w.add(pe(new Ph([[0,0],[.1,0],[.19,.06],[.215,.1],[.205,.1],[.18,.065],[.09,.015],[0,.015]].map(Ce=>new Ee(...Ce)),48),Ge("#d8c8a8",.3,{clearcoat:1,side:Kt}),[-.98,.78,.12]))}let J=new Ct;a.lap=J;let q=Ge("#8d9099",.28,{metalness:.9,envMapIntensity:2.2}),oe=Ge("#08080a",.3,{clearcoat:.6});J.add(pe(new rs(.92,.026,.6,4,.012),q,[0,.013,0]));{let K=document.createElement("canvas");K.width=900,K.height=380;let ne=K.getContext("2d");ne.fillStyle="#101014",ne.fillRect(0,0,900,380);for(let te=0;te<5;te++)for(let xe=0;xe<14;xe++)ne.fillStyle="#24242b",ne.beginPath(),ne.roundRect(12+xe*62.8,12+te*73,56,64,9),ne.fill(),ne.fillStyle="rgba(255,190,120,.8)",ne.fillRect(35+xe*62.8,38+te*73,10,10);let Ce=new dr(K);Ce.colorSpace=jt,J.add(pe(new ci(.82,.31),new ji({map:Ce,roughness:.5,emissiveMap:Ce,emissive:"#fff",emissiveIntensity:.3}),[0,.0275,-.09],[-Math.PI/2,0,0])),J.add(pe(new ci(.3,.17),Ge("#7b7e87",.25,{metalness:.8}),[0,.0272,.18],[-Math.PI/2,0,0]))}let Q=new Ct;Q.position.set(0,.024,-.29),Q.rotation.x=-.2,Q.add(pe(new rs(.92,.62,.018,4,.009),q,[0,.31,-.01]),pe(new rs(.905,.605,.004,2,.002),oe,[0,.31,0])),a.cv=document.createElement("canvas"),a.cv.width=1024,a.cv.height=660,a.ct=new dr(a.cv),a.ct.colorSpace=jt,a.ct.anisotropy=8,a.screen=pe(new ci(.875,.564),new Si({map:a.ct,color:new Ze(1.15,1.15,1.15)}),[0,.312,.004]),Q.add(a.screen),(()=>{{let K=new Ct,ne=Ge("#ffd21f",.4,{clearcoat:.5}),Ce=Ge("#ff7a1a",.45),te=Ge("#101010",.2),xe=pe(new $t(.085,24,18),ne,[0,.07,0]);xe.scale.set(1.15,.85,1);let fe=pe(new $t(.024,16,12),Ce,[.105,.155,0]);fe.scale.set(1.3,.5,1),K.add(xe,fe,pe(new $t(.035,16,12),ne,[-.095,.1,0]),pe(new $t(.056,24,18),ne,[.045,.165,0]),pe(new $t(.011,8,8),te,[.085,.185,.033]),pe(new $t(.011,8,8),te,[.085,.185,-.033]),pe(new ut(0,.033,.085,20),Ge("#d3122c",.45),[.035,.25,0],[0,0,.18]),pe(new $t(.012,10,8),Ge("#ffc81e",.3),[.027,.294,0])),K.position.set(-.74,.776,.43),K.rotation.y=-.9,w.add(K)}{let K=document.createElement("canvas");K.width=300,K.height=240;let ne=K.getContext("2d");ne.fillStyle="#ffd84a",ne.fillRect(0,0,300,240),ne.fillStyle="#3a0710",ne.textAlign="center",ne.font='800 62px "Baloo 2", sans-serif',ne.fillText("HUWAG",150,100),ne.fillText("I-DEPLOY",150,175);let Ce=new dr(K);Ce.colorSpace=jt,Q.add(pe(new ci(.17,.136),new ji({map:Ce,roughness:.7,emissiveMap:Ce,emissive:"#fff",emissiveIntensity:.22}),[.39,.57,.016],[0,0,-.13]))}{let K=new Ct,ne=new jn(1,2),Ce=ne.attributes.position;for(let xe=0;xe<Ce.count;xe++){let fe=Ce.getX(xe),me=Ce.getY(xe),ct=Ce.getZ(xe),I=1+.3*Math.sin(fe*8+me*5)*Math.sin(ct*7+fe*3);Ce.setXYZ(xe,fe*I,me*I,ct*I)}ne.computeVertexNormals();let te=Ge("#e59b3a",.55,{clearcoat:.4,emissive:"#5a2405",emissiveIntensity:.5});for(let xe=0;xe<22;xe++){let fe=pe(ne,te,[-.62+xe*.062+X(-.015,.015),1.57+X(-.05,.05),-1.75+X(-.05,.05)],[X(0,6),X(0,6),X(0,6)],[X(.07,.11),X(.035,.06),X(.055,.085)]);K.add(fe)}K.visible=!1,a.chich=K,w.add(K)}})(),J.add(Q),J.position.set(-.33,.776,.14),J.rotation.y=.06,w.add(J);let Y=Ge("#26201e",.55,{metalness:.7,side:Kt});w.add(pe(new ut(.42,.42,2.3,40,1,!0,Math.PI*.5,Math.PI),Y,[.15,.72,-1.75],[0,0,Math.PI/2]));for(let K of[-.9,1.2])w.add(pe(new ut(.025,.025,.5,8),Y,[K,.2,-1.55]),pe(new ut(.025,.025,.5,8),Y,[K,.2,-1.95]));a.coal=new kt({uniforms:{t:a.u.t,k:{value:1}},vertexShader:"varying vec3 w,n;void main(){vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`uniform float t,k;varying vec3 w,n;${Za} void main(){float h=fbm(w.xz*17.+vec2(t*.1,w.y*14.-t*.22));float e=smoothstep(.44,.74,h)*(1.1-.75*max(n.y,0.));gl_FragColor=vec4(vec3(.018,.014,.013)*(1.+n.y)+vec3(1.5,.24,.025)*e*e*k+vec3(.7,.4,.1)*pow(e,6.)*k,1.);}`});{let K=new da(new jn(1,1),a.coal,260),ne=new Zt;for(let Ce=0;Ce<260;Ce++){let te=X(-.33,.33);ne.position.set(X(-.95,1.25),.47+Math.abs(te)*.5+X(0,.1),-1.75+te),ne.scale.set(X(.04,.085),X(.035,.06),X(.04,.08)),ne.rotation.set(X(0,6),X(0,6),0),ne.updateMatrix(),K.setMatrixAt(Ce,ne.matrix)}w.add(K)}let ye=Ge("#b99a4a",.5);for(let K of[-1.02,1.32]){w.add(pe(new ut(.04,.05,1.5,12),ye,[K,.74,-1.75]));for(let ne of[1,-1])w.add(pe(new ut(.026,.03,.34,10),ye,[K,1.56,-1.75+.09*ne],[.55*ne,0,0]))}a.pig=Ev(.28),a.rig=new Ct,a.rig.rotation.order="YZX",a.rig.add(a.pig.G),a.rig.scale.setScalar(.6),a.home=new k(.12,1.57,-1.75),a.rig.position.copy(a.home),a.rig.traverse(K=>{K.castShadow=!0}),r.add(a.rig),a.pig.G.traverse(K=>{K.isMesh&&K.layers.set(1)});let ve=Ge("#3b3f46",.4,{metalness:.7}),ie=i?2.5:5.6;for(let K of[-ie,ie])w.add(pe(new ut(.05,.06,3.6,12),ve,[K,1.8,-4.4]),pe(new ut(.05,.06,3.6,12),ve,[K*1.02,1.8,2.2]));let ce=[[[-ie,3.5,-4.4],[ie,3.5,-4.4],1.15],[[-ie,3.5,-4.4],[-ie*1.02,3.5,2.2],.7],[[ie,3.5,-4.4],[ie*1.02,3.5,2.2],.7]],Be=[],Je=Ge("#0a0a0a",.7);for(let[K,ne,Ce]of ce){let te=me=>new k(K[0]+(ne[0]-K[0])*me,K[1]-Ce*4*me*(1-me),K[2]+(ne[2]-K[2])*me),xe=Array.from({length:30},(me,ct)=>te(ct/29));w.add(pe(new qr(new Tr(xe),60,.009,5),Je));let fe=i?11:19;for(let me=1;me<fe;me++){let ct=te(me/fe);ct.y-=.09,Be.push(ct)}}Be.sort((K,ne)=>K.x-ne.x),a.bulbs=new da(new $t(.052,14,12),new Si({color:"#fff"}),Be.length),a.bulbs.pos=Be;{let K=new Zt;Be.forEach((ne,Ce)=>{K.position.copy(ne),K.updateMatrix(),a.bulbs.setMatrixAt(Ce,K.matrix),a.bulbs.setColorAt(Ce,new Ze(3.6,1.75,.6))})}w.add(a.bulbs);{let K=a.sea.onBeforeRender;a.sea.onBeforeRender=(...ne)=>{a.seaOn!==!1&&K.apply(a.sea,ne)}}a.parols=[];let $e=(()=>{let K=[],ne=[];for(let te=0;te<5;te++){let xe=Math.PI/2+te/5*ai,fe=ai/5/2,me=[Math.cos(xe)*1,Math.sin(xe)*1,0];for(let ct of[1,-1]){let I=[Math.cos(xe+fe*ct)*.42,Math.sin(xe+fe*ct)*.42,0];for(let T of[.3,-.3])K.push(...ct*T>0?[0,0,T,...me,...I]:[0,0,T,...I,...me]),ne.push(...ct*T>0?[0,.5,1,.5,.42,ct>0?1:0]:[0,.5,.42,ct>0?1:0,1,.5])}}let Ce=new Gt;return Ce.setAttribute("position",new Mt(K,3)),Ce.setAttribute("uv",new Mt(ne,2)),Ce.computeVertexNormals(),Ce})(),Pe=i?[[-1.35,2.28,-4.3,.36],[1.35,2.28,-4.3,.36],[-2.4,2,-1.6,.3],[2.4,2,-1.6,.3]]:[[-3.1,2.18,-4.3,.42],[3.1,2.18,-4.3,.42],[-4.6,2.35,-2.2,.4],[4.6,2.35,-2.2,.4],[-1.25,1.98,-4.35,.28],[1.45,1.98,-4.35,.28]],pt=[["#ff2a3a","#ffd23a"],["#18b85a","#ffe9a0"],["#ff4fa8","#ffd23a"],["#2a7bff","#fff0b0"],["#ffb020","#ff3030"],["#a044ff","#ffd0f0"]];Pe.forEach(([K,ne,Ce,te],xe)=>{let fe=new Ct,me=new kt({side:Kt,uniforms:{t:a.u.t,on:{value:1},a:{value:new Ze(pt[xe][0])},b:{value:new Ze(pt[xe][1])}},vertexShader:"varying vec2 u;varying vec3 n;void main(){u=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t,on;uniform vec3 a,b;varying vec2 u;varying vec3 n;void main(){float r=u.x,w=.5+.5*sin(r*13.-t*3.2);vec3 c=mix(a,b,smoothstep(.35,.65,w));float rib=smoothstep(.02,.05,abs(fract(r*5.)-.5)*.2+.02)*smoothstep(0.,.05,abs(u.y-.5)+.01);c*=mix(1.0,.42,r)*(.72+.35*normalize(n).z)*mix(.4,1.,rib);gl_FragColor=vec4(c*on+a*.02,1.);}"});fe.add(new Vt($e,me));let ct=new Si({color:new Ze(pt[xe][1]).multiplyScalar(.8)});fe.add(new Vt(new Yn(1.06,.025,8,60),ct));for(let I of[-1,1])for(let T=0;T<7;T++)fe.add(pe(new ci(.035,.75),me,[I*.62+(T-3)*.035,-1.18,0],[0,0,I*.06+(T-3)*.03]));fe.position.set(K,ne,Ce),fe.scale.setScalar(te),w.add(fe),a.parols.push({g:fe,m:me,ring:ct,rc:ct.color.clone()}),w.add(pe(new ut(.005,.005,.9,4),Je,[K,ne+te*1.05+.4,Ce]))});let lt=new mm(cc),Le=new Ct,qe=i?.56:1,_e=1.4*qe;a.letters=[];let Ae=new $t(.034*Math.sqrt(qe),10,8),Te=(K,ne)=>{let Ce=[...K].map(fe=>{let me=lt.generateShapes(fe,_e);return{c:fe,sh:me,w:cc.glyphs[fe].ha/1e3*_e}}),te=Ce.reduce((fe,me)=>fe+me.w*1.02,0),xe=-te/2;return Ce.forEach(fe=>{let me=new Ct,ct=new Yu(fe.sh,{depth:.2*qe,bevelEnabled:!0,bevelSize:.018*qe,bevelThickness:.03*qe,bevelSegments:3,curveSegments:10}),I=new ji({color:"#8a0614",roughness:.75,emissive:"#ff1c1c",emissiveIntensity:.85,envMapIntensity:2}),T=Ge("#d79a3a",.24,{metalness:1,envMapIntensity:5});me.add(new Vt(ct,[I,T]));let Z=[];fe.sh.forEach(j=>[j,...j.holes].forEach(re=>{let ke=re.getLength(),st=Math.max(6,Math.round(ke/(.125*qe)));re.getSpacedPoints(st).slice(0,-1).forEach(U=>Z.push(U))}));let Me=fe.w/2,de=_e*.36,Fe=new da(Ae,new Si,Z.length),Ue=new Zt;Z.forEach((j,re)=>{Ue.position.set(j.x+(Me-j.x)*.055,j.y+(de-j.y)*.055,.25*qe),Ue.updateMatrix(),Fe.setMatrixAt(re,Ue.matrix),Fe.setColorAt(re,new Ze(3,1.65,.6))}),me.add(Fe),me.position.set(xe,ne,0),xe+=fe.w*1.02,Le.add(me),a.letters.push({g:me,fm:I,I:Fe,n:Z.length,on:1,row:K,w:fe.w,h:_e*.72})}),te};Te("GOODBYE",1.17*qe);let De=Te("PRODUCTION",0);for(let K=0;K<=8;K++)Le.add(pe(new Jt(.05*qe,2.5*qe+2.2,.05*qe),ve,[-De/2+De*K/8,qe*1.1-1.1,-.12]));for(let K of[-.12,1.06,2.25])Le.add(pe(new Jt(De+.2,.05*qe,.05*qe),ve,[0,K*qe,-.1]));Le.position.set(0,i?2.95:2.62,-5.9),a.sign=Le,w.add(Le),w.traverse(K=>{K.isMesh&&(K.receiveShadow=!0,!K.material.isShaderMaterial&&!K.material.isMeshBasicMaterial&&(K.castShadow=!0))}),r.add(w),Le.traverse(K=>{K.castShadow=!1}),xm(w),a.parols.forEach(K=>K.g.traverse(ne=>ne.layers.enable(0)));let Ke=new k;a.lap.updateWorldMatrix(!0,!0);let tt=[[.13,.792,.02],[.3,.784,-.12],[.2,.784,-.34],[-.2,.784,-.4],[-.62,.784,-.44],[-.9,.79,-.52],[-1.05,.72,-.68],[-1.18,.75,-1.05],[-1.2,1.2,-1.5],[-1.12,1.53,-1.72],[-.98,1.58,-1.75]].map(K=>new k(...K));a.cord=new Tr(tt,!1,"centripetal"),a.cordM=Ge("#c9a878",.85),a.cordM.onBeforeCompile=K=>{K.uniforms.cut=a.cut,K.vertexShader=K.vertexShader.replace("#include <common>",`#include <common>
varying float vC;varying float vR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vC=uv.x;vR=uv.y;`),K.fragmentShader=K.fragmentShader.replace("#include <common>",`#include <common>
uniform float cut;varying float vC;varying float vR;`).replace("#include <color_fragment>",`#include <color_fragment>
if(vC<cut)discard;diffuseColor.rgb*=.55+.6*step(.5,fract(vC*150.+vR*2.));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vec3(9.,2.4,.3)*exp(-(vC-cut)*90.)*step(.0001,cut);`)},a.cut={value:0};let rt=new Vt(new qr(a.cord,260,.011,8),a.cordM);rt.castShadow=!0,rt.layers.set(1),r.add(rt);let we=a.L={};we.moon=new Fh("#8ea6ff",.55),we.moon.position.set(12,16,-14),we.key=new fd("#ffc078",90,22,.75,.7,2),we.key.position.set(-2.6,5.2,3.4),we.key.target.position.set(.2,.9,-1),we.key.castShadow=!0,we.key.shadow.mapSize.set(t?1024:2048,t?1024:2048),we.key.shadow.bias=-6e-4,we.key.shadow.normalBias=.02,we.key.shadow.radius=6,we.key.shadow.camera.near=1,we.key.shadow.camera.far=16,we.coal=new Hr("#ff5a18",5,7,2),we.coal.position.set(.15,.85,-1.55),we.sign=new Hr("#ff8a3a",26,16,1.7),we.sign.position.set(0,3.2,-4.3),we.fire=new Hr("#ff8a30",0,60,1.8),we.boom=new Fh("#ffd9a0",0),we.boom.position.set(0,80,-30),we.spark=new Hr("#ffb050",0,3,2),we.rim=new Hr("#4f7dff",7,8,2),we.rim.position.set(-2.5,2.3,-2.9),we.rim2=new Hr("#7a5cff",5,7,2),we.rim2.position.set(2.8,1.9,-2.4),we.fill=new Hr("#ffb87a",3.2,6,2),we.fill.position.set(1.7,1.9,1.7),r.add(we.rim,we.rim2,we.fill),r.add(we.moon,we.key,we.key.target,we.coal,we.sign,we.fire,we.boom,we.spark),Object.values(we).forEach(K=>K.layers.enable(1)),a.tex=Pv(t?128:256),a.clouds=new pc(t?110:210,a.tex,!1);let xt=a.clouds.n;for(let K=0;K<xt;K++){let ne=K*2.39996,Ce=40+Math.sqrt(K/xt)*1150;a.clouds.put(new k(Math.cos(ne)*Ce,330+X(-16,16)-Ce*.02,Math.sin(ne)*Ce-60),X(230,420)*(1+Ce/1300),1e6,0,X(.5,.85),[0,0,0],-10)}a.clouds.m.uniforms.lr.value=260,a.clouds.o.layers.set(1),a.clouds.o.renderOrder=2,r.add(a.clouds.o),a.smoke=new pc(t?220:420,a.tex,!0),a.smoke.m.uniforms.base.value.set("#15121c"),a.smoke.m.uniforms.top.value.set("#4b4a66"),a.smoke.o.layers.set(1),a.smoke.o.renderOrder=3,r.add(a.smoke.o);let yt=new jn(1,4),G=yt.attributes.position;for(let K=0;K<G.count;K++){let ne=G.getX(K),Ce=G.getY(K),te=G.getZ(K),xe=1+.16*Math.sin(ne*5+Ce*3)+.1*Math.sin(te*8+ne*4);G.setXYZ(K,ne*xe,(Ce*.3+.38*(ne*ne+te*te*.6))*xe,te*.72*xe)}return yt.computeVertexNormals(),a.chm=as({color:"#D9762A",freq:3.2,amp:1.1}),a.ch=new da(yt,a.chm,90),a.ch.frustumCulled=!1,a.ch.visible=!1,a.ch.layers.set(1),r.add(a.ch),a}var Pi,xm,Iv=ri(()=>{Ci(),xv(),Mv(),bv(),Tv(),Rv(),_m(),Pi=-26,xm=e=>(e.traverse(t=>t.layers.set(1)),e)}),fr,$a,fc,ge,pi,Nv=ri(()=>{fr=(e,t)=>e+Math.random()*(t-e),$a=e=>e[Math.random()*e.length|0],fc=Math.PI*2,RAW=Promise.all([0,1,2].map(e=>fetch("sounds/explosion"+e+".mp3").then(t=>t.ok?t.arrayBuffer():null).catch(()=>null))),ge=(()=>{let e,t,i,r,a,n,s,o,l=!1,h,c,d={};function f(p,{body:y,decay:P,lp:C,rate:L,sub:B,drive:z,echo:O=[],tail:H=0,debris:J=0}){let q=e.sampleRate,oe=p*q|0,Q=e.createBuffer(2,oe,q);for(let Y=0;Y<2;Y++){let ye=Q.getChannelData(Y),ve=0,ie=0,ce=0,Be=0,Je=0,$e=0;for(let lt=0;lt<oe;lt++){let Le=lt/q,qe=Math.random()*2-1,_e=110+C*Math.exp(-Le*L),Ae=1-Math.exp(-fc*_e/q);ve+=Ae*(qe-ve),ie+=Ae*(ve-ie);let Te=Math.min(9,Math.sqrt(q/2/_e)*.95);ce+=.02*(qe-ce),Be+=fc*(B+190*Math.exp(-Le*26))/q,J&&Le>.12&&Math.random()<J*Math.exp(-Le*1.5)/q*90&&($e=.5+Math.random()*.5),$e*=.9965,Je=qe-Je*.5;let De=(Le<.0035?qe*1.6:0)+qe*Math.exp(-Le*85)*1.1+ie*Te*y*Math.exp(-Le/P)+Math.sin(Be)*1.25*Math.exp(-Le/(P*.75))+ce*5*H*Math.exp(-Le/1.5)*Math.min(1,Le*8);ye[lt]=Math.tanh(De*z)+Je*$e*.32}for(let[lt,Le]of O){let qe=(lt+Y*.013)*q|0,_e=0;for(let Te=oe-1;Te>=qe;Te--);let Ae=ye.slice(0,oe-qe);for(let Te=0;Te<Ae.length;Te++)_e+=.22*(Ae[Te]-_e),ye[Te+qe]+=_e*Le}let Pe=0;for(let lt=0;lt<oe;lt++)Pe=Math.max(Pe,Math.abs(ye[lt]));let pt=Math.min(1,oe);for(let lt=0;lt<oe;lt++)ye[lt]=ye[lt]/Pe*Math.min(pt,(oe-lt)/(q*.25))}return Q}function m(){if(e){e.resume();return}let p=window.AudioContext||window.webkitAudioContext;if(!p)return;e=new p,RAW.then(H=>H.forEach(J=>J&&e.decodeAudioData(J.slice(0)).then(q=>{let oe=0;for(let Q=0;Q<q.numberOfChannels;Q++)for(let Y of q.getChannelData(Q))oe=Math.max(oe,Math.abs(Y));if(oe>0)for(let Q=0;Q<q.numberOfChannels;Q++){let Y=q.getChannelData(Q);for(let ye=0;ye<Y.length;ye++)Y[ye]/=oe}(d.r=d.r||[]).push(q)}).catch(()=>{})));let y=H=>{let J=e.createGain();return J.gain.value=H,J};o=y(l?0:1),s=e.createWaveShaper();let P=new Float32Array(4097);for(let H=0;H<4097;H++){let J=(H/2048-1)*2;P[H]=Math.tanh(J*1.35)*.985}s.curve=P;let C=y(.5);C.connect(s).connect(o).connect(e.destination),r=y(1.5),r.connect(C);let L=e.createDynamicsCompressor();L.threshold.value=-20,L.ratio.value=5,t=y(1),i=y(.62),t.connect(L).connect(i).connect(C),n=e.createBuffer(1,e.sampleRate*2,e.sampleRate);let B=n.getChannelData(0);for(let H=0;H<B.length;H++)B[H]=Math.random()*2-1;let z=e.createBuffer(2,e.sampleRate*1.8,e.sampleRate);for(let H=0;H<2;H++){let J=z.getChannelData(H);for(let q=0;q<J.length;q++)J[q]=(Math.random()*2-1)*Math.pow(1-q/J.length,3.5)}let O=e.createConvolver();O.buffer=z,a=y(.25),a.connect(O).connect(t),d.s=[0,1,2].map(()=>f(.75,{body:1.1,decay:.075,lp:7500,rate:26,sub:72,drive:2.6,echo:[[.09,.3],[.21,.16]]})),setTimeout(()=>{d.m=f(1.9,{body:1.25,decay:.24,lp:5200,rate:9,sub:58,drive:3,tail:.3,echo:[[.13,.4],[.31,.26],[.55,.14]]}),setTimeout(()=>{d.xl=f(4.6,{body:1.5,decay:.62,lp:6500,rate:4.2,sub:46,drive:3.8,tail:.85,debris:1.6,echo:[[.17,.5],[.42,.36],[.8,.24],[1.3,.14]]})},60)},60)}let u=()=>e&&e.state!=="closed";function x(p){let y=ge.ear&&p?ge.ear():null;if(!y)return{d:0,delay:0,gain:1,lp:0,pan:null,wet:0};let P=p.x-y.p.x,C=p.y-y.p.y,L=p.z-y.p.z,B=Math.hypot(P,C,L);return{d:B,delay:Math.min(1.8,Math.max(0,B-4)/340),gain:1/(1+Math.max(0,B-6)/210),lp:B<12?0:Math.max(800,17e3*Math.exp(-B/300)),pan:Math.max(-.9,Math.min(.9,(P*y.r.x+C*y.r.y+L*y.r.z)/(B||1))),wet:Math.min(.85,B/450)}}function v(p,y,P,C){let L=x(C);g(p,y*L.gain*(globalThis.AMB??1),P,L.pan===null?fr(-.3,.3):L.pan,L.lp,L.delay,L.wet)}function g(p,y,P=1,C=0,L,B=0,z=0){if(!u()||!p)return;let O=e.createBufferSource(),H=e.createGain();O.buffer=p,O.playbackRate.value=P,H.gain.value=y;let J=O;if(L){let oe=e.createBiquadFilter();oe.type="lowpass",oe.frequency.value=L,J=J.connect(oe)}if(e.createStereoPanner){let oe=e.createStereoPanner();oe.pan.value=C,J=J.connect(oe)}if(J.connect(H).connect(r),z){let oe=e.createGain();oe.gain.value=z,H.connect(oe).connect(a)}O.start(e.currentTime+B);let q=e.currentTime+B;z<.45&&(i.gain.cancelScheduledValues(q),i.gain.setTargetAtTime(.62-Math.min(.5,y*.4),q,.005),i.gain.setTargetAtTime(.62,q+.2+y*.3,.25))}function S(p,y,P,C,L=.002){p.gain.setValueAtTime(1e-4,y),p.gain.exponentialRampToValueAtTime(P,y+L),p.gain.exponentialRampToValueAtTime(1e-4,y+C)}function b(p,y,P,C,L,B,z){let O=e.createBufferSource();O.buffer=n,O.loop=!0;let H=e.createBiquadFilter();H.type=P,H.frequency.setValueAtTime(C,p),H.frequency.exponentialRampToValueAtTime(L,p+y);let J=e.createGain();S(J,p,B,y),O.connect(H).connect(J),z.forEach(q=>J.connect(q)),O.start(p,Math.random()),O.stop(p+y+.05)}function M(p,y,P,C,L,B,z,O){let H=e.createOscillator();H.type=y,H.frequency.setValueAtTime(P,p),H.frequency.exponentialRampToValueAtTime(C,p+L);let J=e.createGain();return S(J,p,B,L,O),H.connect(J),z.forEach(q=>J.connect(q)),H.start(p),H.stop(p+L+.05),H}function w(p,y,P,C,L=.05){let B=e.createBufferSource();B.buffer=n,B.loop=!0;let z=e.createBiquadFilter();z.type=p,z.frequency.value=y,z.Q.value=P;let O=e.createGain();return O.gain.value=0,O.gain.setTargetAtTime(C,e.currentTime,L),B.connect(z).connect(O).connect(t),B.start(),{g:O,b:z,s:B}}let R=(p,y=.04)=>{p.g.gain.setTargetAtTime(0,e.currentTime,y),p.s.stop(e.currentTime+y*8)};return{get ac(){return e},get bus(){return t},get wet(){return a},nz:b,osc:M,init:m,mute(p){l=p,o&&o.gain.setTargetAtTime(p?0:1,e.currentTime,.02)},pop(p=1,y){d.r?.length?v($a(d.r),.4+.3*p,fr(1.5,2),y):v($a(d.s||[null]),Math.min(1,.5+.42*p),fr(.92,1.2),y)},boom(p=1,y){if(!d.r?.length)return v(d.xl||d.m||d.s&&d.s[0],.65+p*.4,fr(.92,1.1),y);let P=p>=1.2;v($a(d.r),P?1.3:.6+p*.5,P?.72:fr(.85,1.05),y),p>=.75&&v($a(d.r),P?1.1:.55,P?.45:.55,y)},far(p){d.r?.length?v($a(d.r),.8,fr(.7,.95),p):v(d.m,.8,fr(.85,1.15),p)},crackle(p=24,y=1.1,P){if(u()){let C=x(P);for(let L=0;L<p;L++)b(e.currentTime+C.delay+.15+Math.random()*y,.035,"highpass",2200*(C.lp?.6:1),C.lp?Math.min(5200,C.lp):5200,fr(.15,.6)*C.gain*(globalThis.AMB??1),[t,a])}},tick(){u()&&b(e.currentTime,.018,"highpass",3500,6500,fr(.06,.25),[t])},hiss(p){u()&&(p&&!h?h=w("bandpass",5200,.6,.15):!p&&h&&(R(h),h=null))},roar(p){u()&&(p&&!c?c=[w("lowpass",700,.8,.9,.08),w("bandpass",1600,.5,.5,.15)]:!p&&c&&(c.forEach(y=>R(y,.05)),c=null))},whistle(p=1.2){if(!u())return;let y=e.currentTime,P=M(y,"sine",620,3300,p,.34,[t,a],.1),C=e.createOscillator(),L=e.createGain();C.frequency.value=17,L.gain.value=70,C.connect(L).connect(P.frequency),C.start(y),C.stop(y+p)},ping(){if(!u())return;let p=e.currentTime;M(p,"sine",780,800,.09,.2,[t]),M(p+.08,"sine",1170,1180,.16,.2,[t])},fizzle(){u()&&b(e.currentTime,.7,"highpass",5e3,900,.3,[t])},torotot(){if(!u())return;let p=e.currentTime;[[0,.13],[.18,.13],[.36,.75]].forEach(([y,P],C)=>{let L=p+y;[233,236,349].forEach((B,z)=>{let O=e.createOscillator();O.type="sawtooth",O.frequency.setValueAtTime(B*.9,L),O.frequency.linearRampToValueAtTime(B*(C===2?1.12:1),L+P*.5),O.frequency.linearRampToValueAtTime(B*.94,L+P);let H=e.createBiquadFilter();H.type="bandpass",H.frequency.value=950,H.Q.value=1.4;let J=e.createGain();S(J,L,z===2?.2:.42,P,.02),O.connect(H).connect(J),J.connect(t),J.connect(a),O.start(L),O.stop(L+P+.05)})})}}})(),pi=e=>{try{navigator.vibrate&&navigator.vibrate(e)}catch{}}}),Dv=Gm(()=>{Ci(),mv(),gv(),_v(),cm(),Iv(),_m(),Nv();var e=_=>(_||"").replace(/[\u0000-\u001f<>]/g,"").replace(/\s+/g," ").trim().slice(0,32),t=e(new URLSearchParams(location.search).get("to")),i="BUGS",r=_=>document.querySelector(_),a=document.body,n=(_,N,E)=>new k(_,N,E),s=_=>_*_*(3-2*_),o=_=>1-Math.pow(1-_,3),l=_=>Math.min(1,Math.max(0,_)),h=(_,N,E)=>_+(N-_)*E,c=innerHeight>innerWidth,d=Math.min(innerWidth,innerHeight)<600||/Android|iPhone|iPad/i.test(navigator.userAgent),f=matchMedia("(prefers-reduced-motion: reduce)").matches,m,u,x,v,g,S,b,M,w=0,R=0,p=Math.min(devicePixelRatio||1,d?1.6:1.5);function y(){m=new nm({canvas:r("#c"),antialias:!1,powerPreference:"high-performance"}),m.shadowMap.enabled=!0,m.shadowMap.type=wa,m.toneMapping=qi,m.outputColorSpace=La,m.info.autoReset=!0,u=Lv(m,d,c),x=new bi(40,1,.05,6e3),x.layers.enable(1),u.roof.traverse(F=>{[].concat(F.material||[]).forEach(V=>{V.isMeshPhysicalMaterial&&V.metalness<.3&&!V.userData.soft&&(V.userData.soft=1,V.clearcoat*=.45,V.roughness=Math.max(V.roughness,.46))})}),u.mats=new Map,u.S.traverse(F=>{[].concat(F.material||[]).forEach(V=>{V.isMeshStandardMaterial&&!u.mats.has(V)&&(u.mats.set(V,V.envMapIntensity||1),V.envMap=u.env)})}),b=new dc(d?42e3:9e4,700),M=new dc(d?12e3:26e3,700),u.S.add(b.o,M.o),b.o.renderOrder=M.o.renderOrder=5;let _=90,N=new Gt,E=new Float32Array(_*3),D=new Float32Array(_*4);for(let F=0;F<_;F++)E.set([X(-.9,1.2),.55,-1.75+X(-.3,.3)],F*3),D.set([X(0,9),X(2.2,5),X(-.3,.3),X(.35,.8)],F*4);N.setAttribute("position",new Mi(E,3)),N.setAttribute("b",new Mi(D,4)),u.baga=new Lo(N,new kt({transparent:!0,depthWrite:!1,blending:tr,uniforms:{t:u.u.t,px:{value:700}},vertexShader:"attribute vec4 b;uniform float t,px;varying float a;void main(){float u=mod(t+b.x,b.y)/b.y;vec3 p=position;p.y+=u*b.w*3.6;p.x+=sin(u*7.+b.x*9.)*.12*(1.+u*2.)+b.z*u;p.z+=cos(u*6.+b.x*5.)*.12;vec4 mv=viewMatrix*vec4(p,1.);a=(1.-u)*smoothstep(0.,.1,u)*(.6+.4*sin(t*20.+b.x*40.));gl_Position=projectionMatrix*mv;gl_PointSize=clamp(.022*px/-mv.z,1.4,14.);}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(5.,1.5,.25)*exp(-d*d*5.)*a,1.);}"})),u.baga.frustumCulled=!1,u.baga.layers.set(1),u.S.add(u.baga),u.flame=new Vt(new ut(.02,.16,1,28,24,!0).translate(0,-.5,0),new kt({transparent:!0,depthWrite:!1,side:Kt,blending:tr,uniforms:{t:u.u.t,k:{value:0}},vertexShader:"varying vec2 u;varying vec3 n,e;uniform float t;void main(){u=uv;vec3 p=position;float q=1.-uv.y;p.xz*=1.+.35*sin(q*16.-t*60.)*q;n=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(p,1.);e=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}",fragmentShader:"uniform float t,k;varying vec2 u;varying vec3 n,e;void main(){float q=clamp(1.-u.y,0.,.999);float f=pow(abs(dot(n,e))+.0001,1.6)*pow(1.-q,1.5)*(.75+.25*sin(q*40.-t*90.));gl_FragColor=vec4(mix(vec3(1.,.9,.65)*3.2,vec3(2.6,.6,.06),smoothstep(0.,.5,q))*f*k,1.);}"})),u.flame.layers.enable(1),u.S.add(u.flame),v=new dm(m,new li(4,4,{type:si,samples:2})),v.addPass(new pm(u.S,x)),g=new $o(new Ee(256,256),.34,.6,1);{let F=g.materialHighPassFilter,V="texture2D( tDiffuse, vUv )";F.fragmentShader.includes(V)||console.error("bloom guard"),F.fragmentShader=F.fragmentShader.replace(V,"min(max("+V+",vec4(0.)),vec4(40.))")}v.addPass(g),S=new oc({uniforms:{tDiffuse:{value:null},t:{value:0},ex:{value:1.2},fl:{value:0},ca:{value:.0011},asp:{value:1},fade:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tDiffuse;uniform float t,ex,fl,ca,asp,fade;varying vec2 u;vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
    void main(){vec2 d=u-.5;float r2=dot(d,d);vec2 o=d*r2*ca*14.;vec3 c=vec3(texture2D(tDiffuse,u+o).r,texture2D(tDiffuse,u).g,texture2D(tDiffuse,u-o).b);c=min(max(c,vec3(0.)),vec3(60.))*ex+vec3(1.,.86,.62)*fl;c=aces(c);c=pow(c,vec3(1./2.2));c=mix(c,c*c*(3.-2.*c),.28);float l=dot(c,vec3(.3,.6,.1));c=mix(vec3(l),c,1.1);c+=vec3(-.006,.0,.014)*(1.-l);c*=1.-smoothstep(.16,.78,r2*mix(1.,1.25,step(1.,asp)))*.62;float g=fract(sin(dot(u*vec2(913.,717.)+t,vec2(12.9898,78.233)))*43758.5453)-.5;c+=g*.028*(1.-l*.6);gl_FragColor=vec4(c*fade,1.);}`}),v.addPass(S),P()}function P(){w=innerWidth,R=innerHeight,m.setPixelRatio(p),m.setSize(w,R,!1),v.setPixelRatio(p),v.setSize(w,R),g.setSize(w*p/2,R*p/2),x.aspect=w/R,S.uniforms.asp.value=w/R,x.updateProjectionMatrix()}var C=0,L=0,B=0,z=1,O=0,H=[],J=new Set,q=0,oe=1,Q=n(0,0,0),Y=0,ye="idle",ve=_=>new Promise(N=>H.push([L+_,N,O])),ie=(_,N)=>new Promise(E=>{let D=0,F=O,V=le=>{if(F!==O)return J.delete(V);D=Math.min(_,D+le),N(D/_,le),D>=_&&(J.delete(V),E())};J.add(V)}),ce={p:n(0,2,6),l:n(0,2,0),f:40,r:0},Be={p:n(0,0,0),l:n(0,0,0),f:40,r:0},Je={p:n(0,0,0),l:n(0,0,0),f:40,r:0},$e=null,Pe=1,pt=1,lt=0,Le=(_,N=0)=>{Be.p.copy(ce.p),Be.l.copy(ce.l),Be.f=ce.f,Be.r=ce.r,$e=_,Pe=N?0:1,pt=N||1,lt=0},qe={x:0,y:0,sx:0,sy:0},_e={idle:(_,N)=>{let E=Math.sin(N*.21)*.85,D=1-s(Math.min(1,N/7));c?(_.p.set(E*.6+qe.sx*.35,1.95+qe.sy*.15,5.7+Math.sin(N*.11)*.2+D*2.2),_.l.set(0,2.12,-2.2),_.f=57):(_.p.set(E+qe.sx*.6,1.78+qe.sy*.22+Math.sin(N*.13)*.06+D*1.3,5.15+D*3),_.l.set(0,1.9,-2.4),_.f=42);let F=s(l(Math.min((L-at)/.6,(ii-L)/.8)));_.l.y+=(c?.9:1.9)*F},home:(_,N)=>{let E=Math.sin(N*.17)*.55,D=1-s(Math.min(1,N/5));c?(_.p.set(E*.5+qe.sx*.3,2.25+D*1.6,6.5+D*3),_.l.set(0,2.25,-2.2),_.f=60):(_.p.set(E+qe.sx*.5,2.15+D*1.5+qe.sy*.2,6.1+D*3.2),_.l.set(0,1.95,-2.4),_.f=46)},code:(_,N)=>{let E=Math.min(1,N/9);c?(_.p.set(-.3+qe.sx*.04,1.42-E*.05,2.05-E*.22),_.l.set(-.33,1.36,-.4),_.f=48):(_.p.set(-.3+qe.sx*.05,1.27,1.62-E*.2),_.l.set(-.3,1.27,-.6),_.f=45)},sign:(_,N)=>{c?(_.p.set(0,1.75,3.7),_.l.set(0,2.9,-5),_.f=56):(_.p.set(.2,1.6,1.9+N*.1),_.l.set(0,3.1,-5),_.f=56)},face:(_,N)=>{let E=u.rig.position;_.p.set(E.x+(c?1.7:1.42)-N*.03,E.y+.16,E.z+(c?2.1:1.12)),_.l.set(E.x+(c?.74:.56),E.y+.06,E.z),_.f=38},low:(_,N)=>{let E=u.rig.position;_.p.set(-2.5,.42,c?.9:.1),_.l.set(E.x*.7,Math.max(1.6,E.y),E.z),_.f=c?62:56},bay:(_,N)=>{_.p.set(Math.sin(N*.05)*6+qe.sx*5,Pi+7+Math.sin(N*.4)*.25+qe.sy*2,-22-Math.min(N,40)*.25),_.l.set(qe.sx*-6,c?62:56,-330),_.f=c?64:54,_.r=Math.sin(N*.3)*.004}},Ae={th:.9,ph:.7,R:3.4,f:48,lx:0};_e.orbit=_=>{let N=u.rig.position;_.p.set(N.x+Ae.R*Math.cos(Ae.ph)*Math.sin(Ae.th),N.y+Ae.R*Math.sin(Ae.ph),N.z+Ae.R*Math.cos(Ae.ph)*Math.cos(Ae.th)),_.l.set(N.x,N.y+Ae.lx,N.z),_.f=Ae.f+(c?10:0)};var Te=[],De={pad(_,N=.1,E=700,D=2){let F=ge.ac;if(!F)return;let V=F.currentTime,le=F.createBiquadFilter(),he=F.createGain();le.type="lowpass",le.frequency.setValueAtTime(E*.4,V),le.frequency.linearRampToValueAtTime(E,V+D*1.5),he.gain.setValueAtTime(0,V),he.gain.linearRampToValueAtTime(N*Lt(),V+D),le.connect(he),he.connect(ge.bus),he.connect(ge.wet);let ue=[];_.forEach(Oe=>[-7,0,6].forEach(it=>{let gt=F.createOscillator();gt.type="sawtooth",gt.frequency.value=440*Math.pow(2,(Oe-69)/12),gt.detune.value=it+X(-2,2),gt.connect(le),gt.start(),ue.push(gt)}));let se={G:he,f:le,os:ue,e:N};return Te.push(se),se},stop(_=.6){let N=ge.ac;N&&(Te.forEach(E=>{E.G.gain.cancelScheduledValues(N.currentTime),E.G.gain.setTargetAtTime(0,N.currentTime,_/3),E.os.forEach(D=>D.stop(N.currentTime+_*3))}),Te=[])},rise(_){let N=this.pad([38,45,50,57,62],.16,900,_*.8),E=ge.ac;N&&(N.f.frequency.cancelScheduledValues(E.currentTime),N.f.frequency.setValueAtTime(200,E.currentTime),N.f.frequency.exponentialRampToValueAtTime(5200,E.currentTime+_),N.os.forEach(D=>D.detune.linearRampToValueAtTime(D.detune.value+200,E.currentTime+_)))},bell(_,N=.12,E=0){let D=ge.ac;if(!D||(N*=Lt(),N<=0))return;let F=440*Math.pow(2,(_-69)/12),V=D.currentTime+E;ge.osc(V,"sine",F,F,2.4,N,[ge.bus,ge.wet],.004),ge.osc(V,"sine",F*2.76,F*2.76,.8,N*.3,[ge.bus,ge.wet],.003)},async finale(_){let N=[[38,50,57,62,66],[43,50,55,59,67],[45,52,57,61,64],[38,50,57,62,69]],E=[[74,78,81,86],[74,79,83,86],[73,76,81,85],[74,78,81,90]];for(let D=0;D<24&&_===O;D++){this.stop(1.6),this.pad(N[D%4],D<8?.15:.09,1700,.7);for(let F=0;F<8;F++)this.bell(E[D%4][F%4]+(F>3?12:0)*(F%2),.075,F*.42);await ve(3.4)}}},Ke=()=>{let _=ge.ac;if(!_)return;let N=_.currentTime;ge.osc(N,"sawtooth",190,26,1.1,.5,[ge.bus,ge.wet],.01),ge.osc(N,"square",95,14,.9,.22,[ge.bus],.01),ge.nz(N,.12,"lowpass",2500,300,.9,[ge.bus,ge.wet])},tt=7,rt=()=>[`// final_v${tt}_FINAL_totoo_na`,"parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// huwag galawin, gumagana to","lechon.sleep()"],we={li:-1,c:0,off:0,lines:rt()},xt=45,yt=xt*.6,G=74,K=_=>118+_*59;function ne(){let _=u.cv.getContext("2d");if(we.off>=1){_.fillStyle="#000",_.fillRect(0,0,1024,660),u.ct.needsUpdate=!0;return}let N=_.createLinearGradient(0,0,0,660);if(N.addColorStop(0,"#2b0d18"),N.addColorStop(1,"#170710"),_.fillStyle=N,_.fillRect(0,0,1024,660),_.fillStyle="#3b1623",_.fillRect(0,0,1024,58),["#ff5f57","#febc2e","#28c840"].forEach((E,D)=>{_.fillStyle=E,_.beginPath(),_.arc(32+D*32,29,9,0,7),_.fill()}),_.font='500 23px "JetBrains Mono", monospace',_.fillStyle="#d9a8b4",_.textBaseline="middle",_.fillText("production.js",142,30),_.font=`500 ${xt}px "JetBrains Mono", monospace`,we.lines.forEach((E,D)=>{let F=E.startsWith("//");for(let V=0;V<E.length;V++){let le=D<we.li||D===we.li&&V<we.c,he=D===we.li?we.c-V:99;if(le&&he>7)_.globalAlpha=.1,_.fillStyle="#ff7a3a";else if(le)_.globalAlpha=1-he/8,_.fillStyle="#ffb14a";else{_.globalAlpha=1;let ue=E.indexOf(".");_.fillStyle=F?"#b98693":V<ue?"#ffd05a":V===ue||E[V]==="("||E[V]===")"?"#fff":"#ff8ca0"}_.fillText(E[V],G+V*yt,K(D)+(le?Math.min(6,he):0))}}),_.globalAlpha=1,we.li>=0&&we.lit){let E=G+we.c*yt,D=K(we.li),F=X(70,105),V=_.createRadialGradient(E,D,0,E,D,F);V.addColorStop(0,"#fffbe8"),V.addColorStop(.16,"rgba(255,214,110,.95)"),V.addColorStop(.45,"rgba(255,120,30,.38)"),V.addColorStop(1,"rgba(255,60,0,0)"),_.fillStyle=V,_.fillRect(E-F,D-F,F*2,F*2)}if(we.off>0){_.fillStyle="#000";let E=we.off*330;_.fillRect(0,0,1024,E),_.fillRect(0,660-E,1024,E)}u.ct.needsUpdate=!0}var Ce=(_,N)=>u.screen.localToWorld(n((_/1024-.5)*.875,(.5-N/660)*.564,.012)),te=["#ffc04a","#ff8a2a","#fff0c8","#ff5a2a"];function xe(_,N,E=1,D=.012,F=.6){for(let V=0;V<N;V++){let le=X(0,ai),he=X(-1,1),ue=Math.sqrt(1-he*he),se=E*X(.2,1.2);for(let Oe=0;Oe<3;Oe++)b.put(_.x,_.y,_.z,Math.cos(le)*ue*se,he*se+E*.25,Math.sin(le)*ue*se+E*.15,Bt(Xt(te),2.4),C,F*X(.5,1.2),1.6,D,4.5,Oe*.012,0,14)}}async function fe(_,N){we.li=_,we.c=0,we.lit=!0;let E=we.lines[_].length;await ie(E/N,D=>{we.c=D*E;let F=Ce(G+we.c*yt,K(_));xe(F,d?2:4,.9,.009,.45),u.L.spark.position.copy(F).add(n(0,0,.12)),u.L.spark.intensity=X(.1,.22),Math.random()<.5&&ge.tick()})}var me=_=>{let N=r("#chat");if(N.innerHTML="",!_)return;let E=document.createElement("div");E.innerHTML="<b>Mang Boy</b>",E.append(_),N.append(E),ge.ping()},ct=(_,N)=>u.letters.filter(E=>E.row===_).forEach(N);function I(_,N){let E=document.createElement("canvas"),D=E.getContext("2d",{willReadFrequently:!0}),F='400 200px "Bowlby One", Impact, sans-serif';D.font=F;let V=Math.ceil(D.measureText(_).width)+10;E.width=V,E.height=260,D.font=F,D.textBaseline="middle",D.fillStyle="#fff",D.fillText(_,5,130);let le=D.getImageData(0,0,V,260).data,he=[];for(let ue=0;ue<260;ue+=N)for(let se=0;se<V;se+=N)le[(ue*V+se)*4+3]>128&&he.push([se-V/2,130-ue]);return{o:he,w:V}}function T(_){if(_.length<=11||!_.includes(" "))return[_];let N=_.length/2,E=-1;for(let D=0;D<_.length;D++)_[D]===" "&&(E<0||Math.abs(D-N)<Math.abs(E-N))&&(E=D);return[_.slice(0,E),_.slice(E+1)]}function Z(_,N,E,D,F,V,{cols:le=["#fff6d0","#ffc81e"],life:he=2.6,size:ue=1.8,step:se=7,min:Oe=800,gain:it=2.1,drag:gt=2.8,tag:jr}={}){let Qe=I(N,se),St=D/Math.max(Qe.w,Oe),vr=[],_r=le.map(er=>Bt(er,it));for(let[er,Vi]of Qe.o){let mc=F.x*er*St+V.x*Vi*St,gc=F.y*er*St+V.y*Vi*St,Mm=F.z*er*St+V.z*Vi*St,ym=_r[Vi>0?0:_r.length-1];_.put(E.x,E.y,E.z,mc*gt,gc*gt,Mm*gt,ym,C,he,gt,ue*X(.85,1.15),0,X(0,.05),.45,0),vr.push([E.x+mc,E.y+gc,E.z+Mm,mc,gc,ym])}return vr}function Me(_,N,E,D=1){for(let[F,V,le,he,ue,se]of _){let Oe=Math.hypot(he,ue)||1,it=X(3,13)*D;b.put(F,V,le,he/Oe*it+X(-3,3)*D,ue/Oe*it+X(-1,6)*D,X(-4,4),se,C,X(.7,1.7),1.1,E,9,0,1,6)}}function de(){let _=u.tag,N=Math.max(1.5,x.position.distanceTo(u.rig.position)*(c?.14:.16)),E=n(0,0,0).setFromMatrixColumn(x.matrixWorld,1);_.scale.set(N,N,1),_.quaternion.copy(x.quaternion),_.position.copy(u.rig.position).addScaledVector(E,-N*.4-u.rig.scale.x*.9)}function Fe(){let _=document.createElement("canvas");_.width=768,_.height=256;let N=_.getContext("2d");N.fillStyle="#ffd84a",N.beginPath(),N.roundRect(6,6,756,244,34),N.fill(),N.lineWidth=12,N.strokeStyle="#c40c1c",N.stroke(),N.fillStyle="#3a0710",N.textAlign="center",N.textBaseline="middle";let E=T(i),D=E.length>1?104:132,F=he=>`800 ${he}px "Baloo 2", sans-serif`;N.font=F(D);let V=Math.max(...E.map(he=>N.measureText(he).width));V>700&&(D*=700/V,N.font=F(D)),E.forEach((he,ue)=>N.fillText(he,384,132+(ue-(E.length-1)/2)*D*1.02));let le=new dr(_);le.colorSpace=jt,u.tag&&(u.S.remove(u.tag),u.tag.material.map.dispose()),u.tag=new Vt(new ci(1,1/3),new Si({map:le,transparent:!0,depthWrite:!1,color:new Ze(.85,.85,.85)})),u.tag.visible=!1,u.tag.renderOrder=6,u.S.add(u.tag)}async function Ue(){if(ye!=="idle")return;i=(e(r("#bug").value)||"bugs").toUpperCase(),Fe(),ye="on",O++,H=[],J.clear(),me(""),S.uniforms.fade.value=1,ge.init(),pi(20),a.classList.add("play"),document.activeElement?.blur?.(),De.pad([26,38,45],.13,380,3),Le(_e.code,1.9),await ve(1.25),ge.hiss(!0),await fe(0,40),ge.pop(.5,Ce(G+24*yt,K(0))),xe(Ce(G+24*yt,K(0)),40,1.6),await fe(1,20),u.parols.forEach((E,D)=>setTimeout(()=>{ye==="on"&&(E.off=1,ge.pop(.7,E.g.position),xe(E.g.position,70,2.6,.03,.9),q=.02)},D*95)),pi(40),await fe(2,22),j(),me("Boss, nawala yung ilaw??"),await fe(3,20),Ke(),ge.boom(.7,n(230,0,-520)),q=.03,ie(1.3,E=>{u.pow.value.x=1-E}),await fe(4,18),Ke(),ge.boom(.7,n(-230,0,-520)),q=.03,ie(1.3,E=>{u.pow.value.y=1-E}),me("pati BGC boss"),await fe(5,22),Ke(),ge.boom(.8,n(0,0,-90)),q=.04,ie(1.5,E=>{u.pow.value.z=1-E,oe=1-E}),await fe(6,24),ge.hiss(!1),u.L.spark.intensity=0,we.lit=!1,Le(_e.sign,.55),await ve(.5);let _=u.letters.filter(E=>E.row==="PRODUCTION");for(let E=0;E<_.length;E++){let D=_[E];D.on=0;let F=D.g.localToWorld(n(D.w/2,D.h/2,.3));xe(F,d?60:110,4.2,.045,1.1),ge.pop(.75+E*.03,F),pi(25),q=.03,await ve(.115)}ge.boom(.8,n(0,2,-4.3)),q=.07,await ve(1.15),me("BOSS YUNG PRODUCTION"),await ve(.75),Le(_e.code,.8),await ve(.7),ge.hiss(!0),await fe(7,40),ge.pop(.6),ct("GOODBYE",E=>{E.fl=1}),await fe(8,20),we.lit=!1,await ie(.22,E=>{we.off=E}),ge.pop(.4);let N=u.cord.getPointAt(0);Le(E=>{let D=u.cut.value,F=u.cord.getPointAt(l(D+.03)),V=s(l((D-.35)/.5));E.p.set(F.x+h(.62,1.05,V),F.y+h(.78,.4,V),Math.max(.66,F.z+h(.5,1.15,V)+(c?.25:0))),E.l.copy(F),E.f=c?52:44},.9),await ie(3.3,E=>{let D=E<.5?1.7*E*E+.15*E:E;u.cut.value=Math.max(5e-4,D),u.cordM.userData.k=D,N=u.cord.getPointAt(Math.min(1,D)),xe(N,d?4:8,1.3,.011,.5),u.L.spark.position.copy(N).add(n(.03,.1,.06)),u.L.spark.intensity=X(.25,.55),Math.random()<.7&&ge.tick(),Math.random()<.3&&u.smoke.put(N,.08,1.4,3,.3,[0,.25,0])}),ge.hiss(!1),ge.fizzle(),De.stop(.4),u.L.spark.intensity=0;for(let E=0;E<8;E++)u.smoke.put(N,.14,2,3,.4,[X(-.1,.1),.3,X(-.1,.1)]);await ve(.7),Le(_e.face,1.1),await ve(.75),me("hay salamat, tumigil din"),await ve(1.7),me(""),await st()}async function j(){let _=u.bulbs.count,N=O;for(let E=0;E<_&&N===O;E++)u.bulbs.off=E+1,E%2===0&&xe(u.bulbs.pos[E],d?14:26,1.9,.022,.8),E%4===0&&(ge.pop(.45,u.bulbs.pos[E]),q=.015),await ve(.028)}var re={rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,look:0,s:.6},ke=()=>u.rig.localToWorld(n(-1.9,0,0));async function st(){re.awake=!0,ge.pop(1),pi([20,30,20]),xe(ke(),160,3,.02,.9),q=.03,await ve(.75),me("BOSS YUNG BABOY"),ge.roar(!0),ge.crackle(40,1.2),await ie(.75,se=>{re.roll=Math.sin(L*60)*.12,re.flame=.35*se,q=.02+se*.02}),Le(_e.low,.5),await ie(.7,se=>{re.roll=Math.sin(L*60)*.14,re.flame=.35+se*.4,q=.035}),De.rise(6.2),ge.boom(.95),pi(400),me("");for(let se=0;se<(d?40:90);se++){let Oe=X(0,ai),it=X(2,7);u.smoke.put(n(.1,.5,-1.75),X(.5,1.1),X(2.5,5),3.2,.5,[Math.cos(Oe)*it,X(.1,1),Math.sin(Oe)*it])}xe(n(.1,1.2,-1.75),300,8,.035,1.4);let _=u.rig.position,N=_.x,E=_.z;re.roll=0,ie(2.8,se=>{u.pow.value.z=l(se*1.5)*(Math.random()<.15&&se<.6?.5:1),oe=se*.7}),Le(se=>{se.p.set(c?.3:1.15,1.25,c?7.2:6.2),se.l.copy(u.rig.position),se.f=c?54:44},.9),ge.whistle(4.8),u.tag.visible=!0,me("BOSS DALA NIYA ANG "+i),await ie(1.5,se=>{let Oe=s(l(se*1.7));re.rz=Math.PI/2*Oe,re.flame=1,_.y=u.home.y+.5*Oe+15*Math.pow(se,3.2),re.roll=se*se*3,q=.09*(1-se*.5)});let D=_.y,F=_.x,V=_.z,le=re.roll,he=re.s,ue=ce.p.clone();Le((se,Oe)=>{_e.bay(se,0);let it=se.p,gt=se.l.clone(),jr=s(l(Oe/1.1)),Qe=s(l((Oe-.25)/1.9)),St=s(l((Oe-2.15)/1.1));it.set(ue.x+(it.x-ue.x)*Qe,ue.y+(15-ue.y)*jr+(it.y-15)*St,ue.z+(-30-ue.z)*Qe+(it.z+30)*St),se.l.copy(u.rig.position).lerp(gt,.2*St),se.f=54},.35),await ie(3.4,se=>{let Oe=1-Math.pow(1-se,1.8),it=Math.pow(se,1.5);_.y=D+(116-D)*Oe,_.x=F*(1-it)+Math.sin(se*11)*.6*(1-se),_.z=V+(-330-V)*it,re.yaw=Math.PI/2*s(l(se*1.6)),re.rz=Math.PI/2+(.42-Math.PI/2)*s(se),re.roll=le+se*20,re.s=he+(15-he)*se*se,re.flame=1-s(l((se-.9)/.1)),q=.03*(1-se)}),ge.roar(!1),De.stop(.15),De.bell(86,.1),await Re()}var U=[];async function Re(){let _=u.rig.position.clone();a.classList.add("boom"),re.glow=0,u.rig.visible=!1,re.flame=0,ge.boom(1.5,_.clone().multiplyScalar(.4)),ge.crackle(90,3,_.clone().multiplyScalar(.4)),pi([600]),S.uniforms.fl.value=1.3,q=.25,z=.3,Y=1,Q.set(1,.62,.3),u.clouds.m.uniforms.lp.value.copy(_).y-=60;let N={gain:2},E=d?.42:1,D=ue=>({...ue,v:ue.v*1.5,size:ue.size*2.6});vi(b,C,_,D({n:430*E,v:78,c1:"#ffb030",c2:"#fff0c8",trail:14,life:2.4,g:8,drag:.95,size:1.5,gain:2.1,gap:.05})),vi(b,C,_,D({n:240*E,v:44,c1:"#ff3a2a",c2:"#ff9a3a",trail:10,life:2.1,g:6,size:1.5,delay:.06})),vi(b,C,_,D({n:180*E,v:112,c1:"#fff2d8",trail:9,life:2.6,g:5,drag:1.3,size:1.1,flat:.93,core:!1})),vi(b,C,_,D({n:360*E,v:22,c1:"#ffd27a",trail:2,life:3,g:5,drag:1,size:.5,tw:1}));for(let ue=0;ue<(d?36:80);ue++){let se=X(0,ai),Oe=X(-1,1),it=Math.sqrt(1-Oe*Oe),gt=X(6,26);u.smoke.put(_,X(5,11),X(3,6),2.6,.2,[Math.cos(se)*it*gt,Oe*gt,Math.sin(se)*it*gt])}U=[],u.smoke.m.uniforms.near.value=16,u.ch.visible=!0;let F=ce.p.clone().sub(_).normalize();for(let ue=0;ue<u.ch.count;ue++){let se=n(X(-1,1),X(-1,1),X(-1,1)).normalize();ue<26&&se.multiplyScalar(.42).add(F).normalize(),U.push({p:_.clone(),v:se.multiplyScalar(X(7,30)),a:X(0,6),b:X(0,6),va:X(-6,6),vb:X(-6,6),s:X(.16,.55)})}Le(_e.bay,.8),z=1,u.tag.visible=!1,me(""),await ve(.35),e(r("#bug").value)&&await(async()=>{let ue=n(0,0,0).setFromMatrixColumn(x.matrixWorld,0),se=n(0,0,0).setFromMatrixColumn(x.matrixWorld,1),Oe=T(i),it=c?125:215,gt=[];Oe.forEach((jr,Qe)=>{let St=_.clone().addScaledVector(se,((Oe.length-1)/2-Qe)*it*.2+10);gt.push(...Z(b,jr,St,it,ue,se,{size:c?1.7:2.3,step:8,min:760,life:2.35,gain:1,cols:["#ffd23a","#ff5a1a"]}))}),ge.boom(.9,_),ge.crackle(30,1.2,_),Y=Math.max(Y,.5),await ve(1.5),Me(gt,_,2.5,6),ge.boom(1.3,_),ge.crackle(70,1.8,_),q=.12,S.uniforms.fl.value=.12,me("Paalam, "+i+"!"),await ve(.5)})(),[[-52,12,-20],[50,20,-10],[-18,44,-40],[26,-20,6]].forEach(([ue,se,Oe],it)=>setTimeout(()=>{ye==="on"&&(vi(b,C,_.clone().add(n(ue*2.4,se*1.2,Oe)),{n:220*E,v:60,trail:10,life:2.6,size:3}),ge.boom(.6,_.clone().add(n(ue,se,Oe))),Y=Math.max(Y,.6),pi(40))},it*210)),await ve(.2),me(""),De.pad([38,45,50],.1,500,2),z=1,u.ch.visible=!1,oe=.25;let V=c?.5:1,le=n(0,c?118:116,-330),he=c?168:290;ge.boom(1.4,le),ge.crackle(70,3,le),pi([400,60,200]),S.uniforms.fl.value=.8,Q.set(1,.7,.35),Y=1.3,q=.12,el(M,C,le,"2027",he,{step:d?6:4,life:1e5,g:0,size:c?2:2.5,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),el(b,C,le,"2027",he*1.02,{step:d?12:8,life:3.4,g:7,size:1.6,cols:["#fff4dc","#ffc04a","#ff8a2a"],trail:6,z:14}),vi(b,C,le,{n:420*E,v:120,c1:"#ffb030",c2:"#ffe9c0",trail:12,life:4.6,g:9,size:1.7,gap:.06}),ie(1.6,ue=>{u.pow.value.set(ue,ue,1),oe=h(.25,1,ue)}),u.parols.forEach(ue=>{ue.off=0}),De.finale(O);{let ue=n(1,0,0),se=n(0,1,0),Oe=(t||"ka-dev").toUpperCase()+"!";Z(M,"HAPPY NEW YEAR",n(0,c?196:216,-330),c?150:200,ue,se,{life:1e5,size:c?1.5:2,step:9,min:800,gain:1.1,cols:["#fff6e0"]}),Z(M,Oe,n(0,c?166:181,-330),c?160:225,ue,se,{life:1e5,size:c?1.8:2.3,step:8,min:1300,gain:1.35,cols:["#ffe27a","#ff6a3a"]})}t&&(r("#end h2").textContent="Manigong Bagong Taon, "+t+"!");for(let ue=0;ue<11;ue++)setTimeout(()=>{if(ye!=="on"&&ye!=="end")return;let se=ue%2?1:-1,Oe=n(se*X(120,250)*V,X(70,200),-X(330,420));Ot(()=>ht(Oe,ue))},350+ue*260);await ve(.35),ge.torotot(),r("#end").hidden=!1,a.classList.add("tapos"),ye="end",r("#revert").focus({preventScroll:!0}),Ne(O),et(O)}async function be(_){await ve(5.5),_===O&&(await ie(.6,N=>{S.uniforms.fade.value=1-N}),u.smoke.wipe(),u.smoke.m.uniforms.near.value=1.2,u.ch.visible=!1,u.rig.visible=!1,u.chich.visible=!0,u.pow.value.set(1,1,1),oe=1,u.bulbs.off=0,u.parols.forEach(N=>{N.off=0}),u.letters.forEach(N=>{N.on=1,N.fl=0}),we={li:-1,c:0,off:0,lines:["// 2027: walang deploy","parol.on()","bumbilya.on()","makati.on()","bgc.on()","maynila.on()","production.on()","// gumagana ulit. wag galawin","lechon.eat()"]},ne(),M.wipe(),el(M,C,n(0,c?92:66,-330),"2027",c?130:185,{step:d?6:4,life:1e5,g:0,size:2.2,gain:2.1,trail:1,cols:["#fff0c8","#ffcf50","#ff9a20","#ff5a18"],z:1.2,tw:.35}),a.classList.add("home"),Le(_e.home),me("Happy New Year boss! Chicharon tayo"),await ie(.9,N=>{S.uniforms.fade.value=N}),await ve(2.6),_===O&&me(""))}async function Ne(_){let N=c?.42:1;for(let E=0;_===O;E++){let D=n(Xt([-1,1])*X(120,250)*N,X(60,190),-X(300,420)),F=E%5;if(!document.hidden&&!($i&&r("#sindi").getAttribute("aria-pressed")==="true")&&(je(D,F),E%6===5&&!$i))for(let V=-3;V<=3;V++)setTimeout(()=>_===O&&vi(b,C,n(V*62*N,34,-400),{n:d?60:130,v:55,c1:"#ffc860",trail:14,life:3.6,g:10,drag:1.4,size:1.1,gap:.06}),(V+3)*90);await ve($i?X(2.4,4.5):X(.35,1))}}function je(_,N=Xt([0,1,2,3])){let E=O,D=.9;for(let F=0;F<46;F++)b.put(_.x+X(-1,1),Pi+4,_.z,0,(_.y-Pi)*1.35,0,Bt("#ffd9a0",1.4),C,D,.75,.9,9,F*.012,.4,7);setTimeout(()=>{if(E===O){if(globalThis.AMB=Lt(),N===4){let F=Xt(tl);el(b,C,_,Xt(["404","500","NaN","502","null","418"]),70,{c:F,step:d?10:8}),Q.set(...Bt(F).toArray()),Y=Math.max(Y,.55),ge.far(_)}else ht(_,N===1?2:N);globalThis.AMB=1}},D*1e3)}function We(){Pt(),O++,H=[],J.clear(),tt++,ye="idle",z=1,De.stop(.4),ge.roar(!1),ge.hiss(!1),b.wipe(),M.wipe(),u.smoke.wipe(),u.smoke.m.uniforms.near.value=1.2,u.rig.visible=!0,u.chich.visible=!1,u.tag&&(u.tag.visible=!1),r("#para").hidden=!0,r("#share").textContent="I-share",u.ch.visible=!1,u.rig.position.copy(u.home),Object.assign(re,{rz:0,roll:0,yaw:0,glow:0,awake:!1,flame:0,s:.6}),u.pow.value.set(1,1,1),oe=1,u.cut.value=0,we={li:-1,c:0,off:0,lines:rt()},u.bulbs.off=0,u.parols.forEach(_=>{_.off=0}),u.letters.forEach(_=>{_.on=1,_.fl=0}),Y=0,r("#end").hidden=!0,a.className="handa",Le(_e.idle),S.uniforms.fade.value=0,ie(.8,_=>{S.uniforms.fade.value=_}),ne(),Se(),setTimeout(()=>ye==="idle"&&me("Boss ok na? Wag nyo na galawin ha"),1200),r("#light").focus({preventScroll:!0})}async function Se(){let _=O,N=0;for(await ve(.6);_===O&&ye==="idle";){let E=N%3!==2,D=n(Xt([-1,1])*X(60,E?330:190)*(c?.45:1),X(55,E?150:105),-X(E?470:300,E?660:420));ht(D,N++,E?.85:1),await ve(X(.6,1.5))}}function ht(_,N=0,E=1){let D=d?.5:1,[F,V]=Xt([["#ffc04a","#fff0c8"],["#ff3a2a","#ffb030"],["#3aff86","#eafff0"],["#4aa8ff","#f0f8ff"],["#ff4fb0","#ffd0ec"],["#b070ff","#ffe6a0"]]),le=N%4,he=le===0?{n:300*D,v:80,c1:F,trail:5,life:2.3,g:8,drag:1.5,size:2,gain:2.2,gap:.025}:le===1?{n:230*D,v:86,c1:F,c2:V,trail:16,life:3,g:8,drag:1.25,size:1.6,gain:1.9,gap:.045}:le===2?{n:190*D,v:62,c1:"#ffb040",c2:"#ffd890",trail:24,life:4.8,g:13,drag:1.75,size:1.4,gain:1.7,gap:.075,core:!1}:{n:150*D,v:92,c1:F,trail:9,life:2.4,g:6,drag:1.3,size:2.1,gain:2.2,flat:.9,core:!1};he.v*=E,vi(b,C,_,he),le===3&&vi(b,C,_,{n:90*D,v:34*E,c1:V,trail:4,life:1.8,size:1.5,gain:2}),b.put(_.x,_.y,_.z,0,0,0,Bt("#fff6e0",2.2),C,.16,0,26*E,0,0,0,0);for(let ue=0;ue<(d?4:8);ue++)u.smoke.put(_,X(7,15)*E,X(3.5,6),2.4,.17,[X(-9,9),X(-5,8),X(-5,5)]);Q.set(...Bt(F).toArray()),Y=Math.max(Y,.75),ge.boom(.6,_),(le===1||le===2)&&ge.crackle(le===2?30:16,1.6,_)}var Et=n(0,0,0),ot=new Zt,Xe=new Ze,wt=0,It=0,Qa=0;function en(_){requestAnimationFrame(en);let N=(_-B)/1e3||0;B=_;let E=Math.min(.05,N),D=E*z;L+=E,C+=D,u.u.t.value=C,N<.2&&(wt+=N,++It===70&&(wt/It>.027&&p>.75&&!window.__lock&&(p=Math.max(.75,p*.82),P()),wt=It=0));for(let Qe of[...J])Qe(E);if(H.length){let Qe=H.filter(St=>St[0]<=L);H=H.filter(St=>St[0]>L),Qe.forEach(St=>St[2]===O&&St[1]())}qe.sx+=(qe.x-qe.sx)*E*2.5,qe.sy+=(qe.y-qe.sy)*E*2.5;let F=u.rig;if((ye==="idle"||ye==="on"&&!re.awake)&&(re.roll=Math.sin(L*.55)*.38),re.look+=E*30,F.rotation.set(0,re.yaw,re.rz),u.pig.G.rotation.x=re.roll,F.scale.setScalar(re.s),u.pig.skin.emissiveIntensity=re.glow,u.pig.tail.emissiveIntensity=re.glow,u.pig.sleep.visible=!re.awake,u.pig.wake.visible=re.awake,re.awake&&u.pig.pupils.forEach(Qe=>{Qe.position.y=.255+Math.sin(re.look)*.012}),F.updateMatrixWorld(!0),u.tag&&u.tag.visible&&de(),u.flame.material.uniforms.k.value=re.flame,u.flame.visible=re.flame>.01,u.flame.visible){let Qe=ke(),St=F.localToWorld(n(1,0,0)).sub(F.localToWorld(n(0,0,0))).normalize();u.flame.position.copy(Qe),u.flame.quaternion.setFromUnitVectors(n(0,1,0),St),u.flame.scale.set(1+re.flame*.5,.5+re.flame*1.5+X(0,.3),1+re.flame*.5);let vr=(F.position.y-(F.ly??F.position.y))/Math.max(E,.001)*.45;for(let _r=0;_r<(d?7:16)*re.flame;_r++){let er=X(4,11);for(let Vi=0;Vi<3;Vi++)b.put(Qe.x+X(-.03,.03),Qe.y-X(0,.1),Qe.z+X(-.03,.03),-St.x*er+X(-1,1),-St.y*er+vr+X(-1,1),-St.z*er+X(-1,1),Bt(Xt(te),2.6),C,X(.25,1.1),.9,.045,5,Vi*.012,.3,10)}Math.random()<.8*re.flame&&u.smoke.put(Qe.clone().addScaledVector(St,-.7),X(.3,.6),X(2,4.5),4+Math.min(4,F.position.y*.03),.42,[-St.x*2+X(-.4,.4),-St.y*3,X(-.4,.4)])}F.ly=F.position.y,u.L.fire.position.copy(ke()).add(n(.1,-.1,.3)),u.L.fire.intensity=re.flame*X(5,8),u.smoke.m.uniforms.lp.value.copy(u.L.fire.position),u.smoke.m.uniforms.lc.value.setRGB(.9,.34,.09).multiplyScalar(re.flame),u.smoke.m.uniforms.lr.value=3.5,Y>.02&&!u.rig.visible&&(u.smoke.m.uniforms.lp.value.copy(F.position),u.smoke.m.uniforms.lc.value.setRGB(.8,.36,.13).multiplyScalar(Y),u.smoke.m.uniforms.lr.value=60);let V=u.bulbs,le=V.off||0,he=1-le/V.count;for(let Qe=0;Qe<V.count;Qe++){let St=Qe<le?0:.8+.2*Math.sin(L*2+Qe*1.7);V.setColorAt(Qe,Xe.setRGB(.02+2*St,.02+.96*St,.02+.31*St))}V.instanceColor.needsUpdate=!0,u.parols.forEach((Qe,St)=>{let vr=Qe.off?0:1;Qe.m.uniforms.on.value+=(vr-Qe.m.uniforms.on.value)*Math.min(1,E*14),Qe.ring.color.copy(Qe.rc).multiplyScalar(.03+.97*Qe.m.uniforms.on.value),Qe.g.rotation.y=Math.sin(L*.5+St)*.22});let ue=0;u.letters.forEach((Qe,St)=>{let vr=Qe.on*(Qe.fl?Math.sin(L*47+St)+Math.sin(L*31)>-.9?.8:.1:1);ue+=vr,Qe.fm.emissiveIntensity=.3*vr;for(let _r=0;_r<Qe.n;_r++){let er=(Math.floor(L*7)-_r)%4===0?1:.42,Vi=vr*er;Qe.I.setColorAt(_r,Xe.setRGB(.03+2*Vi,.025+1.04*Vi,.02+.32*Vi))}Qe.I.instanceColor.needsUpdate=!0});let se=.85+.15*Math.sin(L*9)*Math.sin(L*5.3);u.L.coal.intensity=2.6*se,u.L.sign.intensity=5*ue/17,u.L.key.intensity=9+40*he;let Oe=.05+.13*he+Y*.08+(F.position.y>60?.42:0);Math.abs(Oe-(u.ek||0))>.002&&(u.ek=Oe,u.mats.forEach((Qe,St)=>{St.envMapIntensity=Qe*Oe})),Y*=Math.pow(.3,D);let it=u.sky.uniforms.lit.value.setRGB(Q.x,Q.y,Q.z).multiplyScalar(Y*.8);if(u.sea.material.uniforms.lit.value.copy(it),u.sea.material.uniforms.t.value=C,u.sky.uniforms.glow.value=oe,u.L.boom.intensity=Y*5,u.clouds.m.uniforms.lc.value.setRGB(1.5*Q.x,1.5*Q.y,1.5*Q.z).multiplyScalar(Y),re.flame>.3&&F.position.y>200?(u.clouds.m.uniforms.lp.value.copy(F.position),u.clouds.m.uniforms.lc.value.setRGB(.9,.4,.14),u.clouds.m.uniforms.lr.value=60):u.clouds.m.uniforms.lr.value=230,u.clouds.o.visible=ce.p.y>40,u.roof.visible=ce.p.y<260&&ce.p.z>-15,u.baga.visible=u.roof.visible,u.sea.visible=ce.p.y<300,Qa++,u.seaOn=!u.roof.visible||ce.p.y>6||Qa%5===0,m.shadowMap.autoUpdate=!1,m.shadowMap.needsUpdate=u.roof.visible&&ce.p.y<60&&(Qa%3===0||re.awake),u.ch.visible&&(U.forEach((Qe,St)=>{Qe.v.y-=7*D,Qe.v.multiplyScalar(Math.exp(-.25*D)),Qe.p.addScaledVector(Qe.v,D),Qe.a+=Qe.va*D,Qe.b+=Qe.vb*D,ot.position.copy(Qe.p),ot.rotation.set(Qe.a,Qe.b,0),ot.scale.setScalar(Qe.s),ot.updateMatrix(),u.ch.setMatrixAt(St,ot.matrix)}),u.ch.instanceMatrix.needsUpdate=!0),we.li>=0&&ye==="on"&&!u.codeDone&&(ne(),u.codeDone=we.off>=1),ye!=="on"&&(u.codeDone=!1),lt+=E,$e){Je.r=0,Je.p.copy(ce.p),Je.l.copy(ce.l),$e(Je,lt),Pe=Math.min(1,Pe+E/pt);let Qe=s(Pe);ce.p.lerpVectors(Be.p,Je.p,Qe),ce.l.lerpVectors(Be.l,Je.l,Qe),ce.f=h(Be.f,Je.f,Qe),ce.r=h(Be.r,Je.r,Qe)}let gt=f?0:q;x.position.copy(ce.p).add(Et.set(Math.sin(L*.9)*.006+X(-gt,gt),Math.sin(L*1.3)*.006+X(-gt,gt),0)),x.lookAt(Et.copy(ce.l)),x.rotateZ(ce.r+X(-gt,gt)*.12),Math.abs(x.fov-ce.f)>.01&&(x.fov=ce.f,x.updateProjectionMatrix()),q*=Math.pow(.02,E),x.near=ce.p.y>60?.3:.05,x.updateProjectionMatrix();let jr=R*p/2/Math.tan(x.fov*Math.PI/360);[b.m,M.m,u.lamp,u.baga.material].forEach(Qe=>{Qe.uniforms.px.value=jr}),b.tick(C),M.tick(C),u.clouds.tick(C),u.smoke.tick(C),S.uniforms.t.value=L%10,S.uniforms.fl.value*=Math.pow(f?1e-6:8e-4,E),S.uniforms.ex.value=h(1.5,1.15,he*.5+oe*.5),g.strength=.29,v.render(E)}addEventListener("pointermove",_=>{qe.x=_.clientX/innerWidth*2-1,qe.y=1-_.clientY/innerHeight*2}),r("#light").addEventListener("click",Ue),r("#revert").addEventListener("click",We),r("#mute").addEventListener("click",_=>{let N=_.currentTarget,E=N.getAttribute("aria-pressed")!=="true";N.setAttribute("aria-pressed",E),N.setAttribute("aria-label",E?"Buksan ang tunog":"Patayin ang tunog"),ge.mute(E)}),r("#share").addEventListener("click",async _=>{let N=_.currentTarget,E=r("#para");if(E.hidden){E.hidden=!1,E.focus(),N.textContent="Ipadala";return}let D=e(E.value),F=location.origin+location.pathname+(D?"?to="+encodeURIComponent(D):""),V={title:"GOODBYE PRODUCTION",text:D?"May paputok para kay "+D+"!":"Huwag mag-deploy ng December 31.",url:F};try{navigator.share?await navigator.share(V):(await navigator.clipboard.writeText(F),N.textContent="Nakopya ang link",setTimeout(()=>{N.textContent="Ipadala"},1800))}catch{}}),r("#bug").addEventListener("keydown",_=>{_.key==="Enter"&&(_.preventDefault(),Ue())}),t&&(r("#go p").textContent="Para kay "+t+". Huwag mag-deploy ng December 31.");var mr=0,Ar=-1,$i=!1,Li=0,ga=null,Qi=null,Ti={x:0,y:-24.7,z:-67};function ui(_,N,E,{stripe:D,w:F=512,h:V=256,size:le=92,news:he}={}){let ue=document.createElement("canvas");ue.width=F,ue.height=V;let se=ue.getContext("2d");if(se.fillStyle=_,se.fillRect(0,0,F,V),he){se.fillStyle="rgba(40,30,25,.55)";for(let it=10;it<V;it+=11)for(let gt=6;gt<F;gt+=X(14,46))se.fillRect(gt,it,X(8,34),3)}if(D){se.fillStyle=D;for(let it=-V;it<F+V;it+=64)se.beginPath(),se.moveTo(it,0),se.lineTo(it+30,0),se.lineTo(it+30+V*.5,V),se.lineTo(it+V*.5,V),se.fill()}if(E){se.fillStyle=N,se.fillRect(0,14,F,8),se.fillRect(0,V-22,F,8),se.font=le+'px "Bowlby One",Impact,sans-serif',se.textAlign="center",se.textBaseline="middle",se.lineWidth=14,se.strokeStyle=_;for(let it of[.25,.75])se.strokeText(E,F*it,V/2,F*.46),se.fillText(E,F*it,V/2,F*.46)}let Oe=new dr(ue);return Oe.colorSpace=jt,Oe.anisotropy=4,new ji({map:Oe,roughness:.5,clearcoat:.35})}var ns=(_,N)=>new qr(new Tr(Array.from({length:33},(E,D)=>new k(Math.cos(D/32*ai)*_,Math.sin(D/32*ai)*_,0))),64,N,8),gr=(_,N,E,D=.5,F=1.5)=>{let V=[new k(_,N,E),new k(_+D*.2,N+F*.5,E),new k(_+D,N+F,E+.1)];return{m:pe(new qr(new Tr(V),16,.07,6),Ge("#4f8a4a",.8)),tip:[_+D,N+F,E+.1]}};function Ei(..._){let N=new Ct;return _.forEach(E=>N.add(E)),N}var va=()=>Ge("#c9a36a",.75),Xr=[{id:"lusis",n:"Lusis",make(){let _=new Ct,N=[];_.add(pe(new ut(1.9,1.35,2.3,32),Ge("#a8482a",.7),[0,1.15,0]),pe(new ut(2.05,2.05,.35,32),Ge("#8a3820",.7),[0,2.25,0]));for(let E=0;E<5;E++){let D=(E-2)*.24,F=new Ct;F.position.set((E-2)*.45,2.2,E%2*.5-.2),F.rotation.z=-D;let V=new ut(.15,.15,6,10);V.translate(0,3,0);let le=pe(V,Ge("#8d8f98",.55,{metalness:.5}),[0,2.4,0]);F.add(pe(new ut(.05,.05,8.2,8),Ge("#b9bcc6",.35,{metalness:.8}),[0,4.1,0]),le),_.add(F),N.push({r:F,coat:le})}return{g:_,rods:N,tip:[0,10.6,0]}},async run(_,N){ge.hiss(!0),await ze(6.5,d?200:420,N,(E,D)=>{for(let F=0;F<D;F++){let V=Math.random()*5|0,{r:le,coat:he}=_.rods[V];he.scale.y=Math.max(.02,1-E);let ue=le.localToWorld(new k(0,2.4+6*(1-E),0)),se=X(0,ai),Oe=X(4,13);zi(ue,Math.cos(se)*Oe,Math.sin(se)*Oe,X(-5,5),Xt(["#fff3c8","#ffd77a","#ffb648"]),X(.25,.6),X(.5,.95),5,2.6,4,.02)}A("#ffd890",1.1),Math.random()<.35&&ge.tick()}),ge.hiss(!1)},say:"Lusis muna, pang good boy"},{id:"fountain",n:"Fountain",make(){let _=gr(0,7.6,0,.4,1);return{g:Ei(pe(new ut(.55,2.9,7.4,40),ui("#c3122b","#ffd24a","FOUNTAIN",{size:70}),[0,3.9,0]),pe(new ut(3.1,3.3,.5,40),Ge("#ffc81e",.35,{metalness:.4}),[0,.25,0]),pe(new ut(.5,.6,.5,24),Ge("#ffc81e",.35,{metalness:.4}),[0,7.6,0]),_.m),fuse:_.m,tip:_.tip}},async run(_,N){ge.hiss(!0),ge.roar(!0);let E=[["#ffd060","#ffb030"],["#ff5a3a","#ffd0a0"],["#5affa0","#eafff0"],["#ffffff","#ffe27a"]];await ze(7,d?230:460,N,(D,F)=>{let V=s(l(D*7))*s(l((1-D)*7)),le=E[Math.min(3,D*4|0)];for(let he=0;he<F;he++)zi(fi(0,8,0),X(-5.5,5.5),X(17,33)*(.3+.7*V),X(-4,4),Xt(le),X(.9,1.7),X(.4,.75),15,.45,4,.035);A(le[0],1.3*V),Math.random()<.12&&tn(fi(0,9,0),3,.1)}),ge.roar(!1),ge.hiss(!1),N()&&ge.crackle(24,1,fi(0,8,0))},say:"Ganda! Parang demo na walang bug"},{id:"trompillo",n:"Trompillo",make(){let _=new Ct;_.position.set(0,7.6,.9),_.add(pe(ns(3,.16),Ge("#ffc81e",.35,{metalness:.5})),pe(new ut(.5,.5,.6,24),Ge("#c3122b",.4),[0,0,0],[Math.PI/2,0,0]));let N=ui("#1f7a4a","#ffe27a","",{stripe:"#ffd24a"});for(let E=0;E<4;E++){let D=E/4*ai;_.add(pe(new ut(.08,.08,3,8),va(),[Math.cos(D)*1.5,Math.sin(D)*1.5,0],[0,0,D-Math.PI/2]),pe(new ut(.42,.42,2.5,20),N,[Math.cos(D)*3,Math.sin(D)*3,0],[0,0,D]))}return{g:Ei(pe(new Jt(.55,8.6,.55),Ge("#6b4426",.8),[0,4.3,0]),pe(new Jt(4,.5,2.2),Ge("#6b4426",.8),[0,.25,0]),_),w:_,tip:[3,7.6,1.4]}},async run(_,N){ge.hiss(!0);let E=0;ae("sine",500,1500,6.8,.05),await ze(7,d?240:480,N,(D,F,V)=>{E=17*s(l(D*5))*(.25+.75*s(l((1-D)*5))),_.w.rotation.z-=E*V;for(let le=0;le<F;le++){let he=_.w.rotation.z+(Math.random()*4|0)/4*ai+X(0,E*V),ue=Math.cos(he),se=Math.sin(he),Oe=6+E*X(.8,1.5);zi(fi(ue*3.3,7.6+se*3.3,1.4),se*Oe+ue*6,-ue*Oe+se*6,X(-1.5,1.5),Xt(D<.5?["#ffd060","#ffb030","#fff0c8"]:["#ff5ac8","#ffd060","#7ad0ff"]),X(.5,1.1),X(.4,.7),7,1.3,4,.025)}A(D<.5?"#ffc060":"#ff8ad0",1.2)}),ge.hiss(!1)},say:"Umiikot parang spinner ng CI"},{id:"kwitis",n:"Kwitis",make(){let _=new Ct,N=gr(0,4.6,.3,.7,-1);_.add(pe(new ut(.62,.62,3.8,28),ui("#c3122b","#ffd24a","KWITIS",{size:80}),[0,6.6,0]),pe(new ut(0,.85,1.7,28),Ge("#ffc81e",.35,{metalness:.4}),[0,9.35,0]),pe(new ut(.11,.11,9.4,8),va(),[.6,4.2,-.2]),N.m);let E=Ge("#1f6b3a",.12,{transparent:!0,opacity:.75,clearcoat:1});return{g:Ei(pe(new ut(1.15,1.15,2.8,28),E,[.6,1.4,-.2]),pe(new ut(.45,1.15,1,28),E,[.6,3.3,-.2]),_),fly:_,fuse:N.m,tip:N.tip}},async run(_,N){for(let E=0;E<3&&N();E++){let D=n(X(-1,1)*(c?24:85),X(48,82),-210),F=fi(0,2,0);if(_.g.visible=!0,_.fly.visible=!0,E&&await Ve(_,N,.5),!N()||(ee(1.3),await ie(1.25,V=>{if(!N())return;let le=Math.pow(V,1.7),he=F.clone().lerp(D,le);he.x+=Math.sin(V*20)*.5,_.fly.position.copy(he).sub(F),_.fly.rotation.x=-.75*V,_.fly.rotation.z=-(D.x-F.x)/140*V,_.fly.scale.setScalar(1+le);for(let ue=0;ue<(d?6:12);ue++)zi(he,X(-3,3),X(-16,-5),X(-3,3),Xt(["#ffe0a0","#ffb040"]),X(.4,.9),X(.5,.9)*(1+le*2),6,1.4,3,.03);V<.35&&A("#ffc070",1.2)}),_.fly.visible=!1,_.fly.position.set(0,0,0),_.fly.rotation.set(0,0,0),_.fly.scale.setScalar(1),!N()))return;ht(D,E,.62),ge.boom(1,D.clone().multiplyScalar(.4)),pi(60),await ve(1.1)}},say:"Yan ang deploy na umaangat"},{id:"roman",n:"Roman Candle",make(){let _=gr(0,9.9,0,.4,.9);return{g:Ei(pe(new ut(.85,.85,9.6,32),ui("#23368f","#ffe27a","ROMAN CANDLE",{stripe:"#c3122b",size:56,h:512}),[0,5,0]),pe(new ut(.9,.9,.4,32),Ge("#ffc81e",.35),[0,9.7,0]),pe(new Jt(1.5,2.1,2.4),Ge("#8b8680",.95),[-1.65,1.05,0]),pe(new Jt(1.5,2.1,2.4),Ge("#8b8680",.95),[1.65,1.05,0]),_.m),fuse:_.m,tip:_.tip}},async run(_,N){let E=["#ff4a3a","#5affa0","#5ab4ff","#ffd24a","#ff6ad0","#b98cff","#ffffff","#ff8a2a"];for(let D=0;D<10&&N();D++){let F=E[D%8],V=fi(0,10,0),le=[X(-7,7),46,-X(8,16)];$(),_.g.position.y=.05;for(let ue=0;ue<16;ue++)b.put(V.x,V.y,V.z,...le,Bt(F,2.4),C,1.05,.45,ue?1:1.9,13,ue*.022,.3,6);for(let ue=0;ue<24;ue++)zi(V,X(-5,5),X(8,24),X(-4,4),"#ffc060",X(.2,.5),.45,10,1.5,2,.03);A(F,1.6);let he=O;setTimeout(()=>{if(he!==O)return;let ue=1,se=(1-Math.exp(-.45*ue))/.45,Oe=V.clone().add(n(le[0]*se,le[1]*se-13*(ue/.45-se/.45),le[2]*se));vi(b,C,Oe,{n:d?45:90,v:20,c1:F,c2:"#fff6e0",trail:5,life:1.1,g:7,drag:1.7,size:.9,gain:2.1}),ge.pop(.8,Oe)},1e3),await ve(D<8?.55:.2)}await ve(1)},say:"Sampung commit, sunod-sunod"},{id:"sinturon",n:"Sinturon ni Hudas",make(){let _=new Ct,N=[],E=va(),D=Ge("#d3122c",.5,{clearcoat:.4}),F=Ge("#ffc81e",.45),V=new ut(.24,.24,1.05,12),le=[];_.add(pe(new ut(.26,.3,11,14),E,[-6,5.5,0]),pe(new ut(.26,.3,11,14),E,[6,5.5,0]),pe(new ut(.24,.24,13.4,14),E,[0,10.7,0],[0,0,Math.PI/2]));for(let ue=0;ue<52;ue++){let se=ue/51,Oe=-5.2+se*10.4,it=9.9-4.6*Math.pow(Math.abs(Math.sin(se*Math.PI*2)),.8);le.push(new k(Oe,it,.1));for(let gt of[-1,1])N.push(pe(V,ue%6===5?F:D,[Oe+gt*.17,it-.35,.1+gt*.18],[0,0,gt*.5]))}_.add(pe(new qr(new Tr(le),150,.07,6),Ge("#3d6b3a",.8))),N.forEach(ue=>_.add(ue));let he=pe(new ut(.85,.85,2.6,24),ui("#c3122b","#ffd24a","2026",{size:90}),[5.2,8.2,.1]);return _.add(he),{g:_,b:N,big:he,tip:[-5.2,10,.4]}},async run(_,N){for(let E=0;E<52&&N();E++){let D=_.b[E*2],F=_.b[E*2+1],V=D.getWorldPosition(n(0,0,0));D.visible=F.visible=!1;for(let le=0;le<(d?10:18);le++)zi(V,X(-15,15),X(-10,16),X(-9,9),Xt(["#fff0c8","#ffc050","#ff4a30"]),X(.15,.45),X(.35,.7),12,2,2,.02);b.put(V.x,V.y,V.z,0,0,0,Bt("#fff0d0",2.2),C,.09,0,5,0,0,0,0),xa(V,3,["#ff2a3a","#ff5a4a"]),ge.pop(X(.35,.7),V),E%4===0&&tn(V,3,.16),A("#ffc070",X(.8,1.8)),W(.03),E%3===0&&pi(15),await ve(Math.max(.035,.11-E*.0016))}N()&&(await ve(.35),N()&&(_.big.visible=!1,Ie(_.big.getWorldPosition(n(0,0,0)),1.2,["#ffd060","#ff4a30"]),xa(fi(5,8,0),60,["#ff2a3a","#ffd24a"])))},say:"Ubos ang 2026. Next!"},{id:"bawang",n:"Bawang",make(){let _=ui("#d9bd8b","#8a2a1a","",{news:!0}),N=new Ct,E=new $t(3,40,28),D=E.attributes.position;for(let V=0;V<D.count;V++){let le=D.getX(V),he=D.getY(V),ue=D.getZ(V),se=Math.atan2(ue,le),Oe=1+.07*Math.cos(se*6)*(1-Math.abs(he)/3.2),it=he>1.6?1-(he-1.6)*.28:1;D.setXYZ(V,le*Oe*it,he*.86+(he>1.6?(he-1.6)*.9:0),ue*Oe*it)}E.computeVertexNormals();let F=gr(0,5.6,0,.9,1.8);return N.add(pe(E,_,[0,2.6,0]),pe(new ut(.75,.5,1.5,16),_,[0,5.8,0]),pe(new ut(.62,.62,.35,20),Ge("#c3122b",.6),[0,5.35,0]),F.m),{g:N,fuse:F.m,tip:F.tip,wait:1.7}},async run(_,N){_.g.visible=!1,Ie(fi(0,3,0),1.5,["#fff0c8","#ffb040"]),xa(fi(0,3,0),90,["#e8d0a0","#fff0d0"]),S.uniforms.fl.value=.55,W(.3),pi([250]),await ve(1.6)},say:"Aray ko! Bilang daliri... sampu pa!"},{id:"triangulo",n:"Triangulo",make(){let _=gr(0,6,0,.7,1.6);return{g:Ei(pe(new ut(3.7,3.7,1.7,3),ui("#e6dcc6","#c3122b","",{news:!0}),[0,2.1,0],[Math.PI/2,Math.PI,0]),pe(new ut(1.3,1.3,1.8,3),Ge("#c3122b",.55),[0,2.1,.03],[Math.PI/2,Math.PI,0]),_.m),fuse:_.m,tip:_.tip,wait:1.3}},async run(_,N){for(let E=0;E<3&&N();E++){let D=(E-1)*5;E===0&&(_.g.visible=!1),Ie(fi(D,3,0),1,E===1?["#ff6a4a","#ffd060"]:["#fff0c8","#ffd060"]),xa(fi(D,3,0),40,["#fff6e0","#e8dcc0"]),W(.14),pi(90),await ve(.42)}await ve(.8)},say:"Tatlong sulok, tatlong putok"},{id:"whistle",n:"Whistle Bomb",make(){let _=new Ct,N=gr(0,.9,1,.6,-.5);_.add(pe(new ut(1,1,5,30),ui("#5b2a9a","#ffe27a","WHISTLE",{size:78}),[0,3.8,0]),pe(new ut(0,1.15,2,30),Ge("#ffc81e",.35,{metalness:.4}),[0,7.3,0]),N.m);for(let E=0;E<3;E++){let D=E/3*ai+.5;_.add(pe(new Jt(1.5,1.9,.14),Ge("#d3122c",.45),[Math.cos(D)*1.5,1.6,Math.sin(D)*1.5],[0,-D,0]))}return{g:Ei(pe(new ut(1.8,2.1,.6,30),Ge("#444a55",.5,{metalness:.6}),[0,.3,0]),_),fly:_,fuse:N.m,tip:N.tip}},async run(_,N){ge.whistle(1.7);let E=n(0,0,0);await ie(1.75,D=>{if(!N())return;let F=D*D,V=5*Math.sin(D*Math.PI);_.fly.position.set(Math.cos(D*22)*V-V*.2,F*38,Math.sin(D*22)*V),_.fly.rotation.y=D*40,_.fly.rotation.z=Math.sin(D*22)*.25,E.copy(_a()).add(_.fly.position);for(let le=0;le<(d?7:14);le++)zi(E,X(-4,4),X(-14,-4),X(-4,4),Xt(["#d0a0ff","#ffe0ff","#ffd060"]),X(.4,1),X(.4,.8),6,1.2,4,.03);A("#c090ff",1.3*(1-D))}),_.fly.visible=!1,N()&&(E.y+=4,vi(b,C,E,{n:d?110:220,v:36,c1:"#b070ff",c2:"#fff0ff",trail:9,life:1.7,g:8,drag:1.6,size:1.3,gain:2.2}),Ie(E,1.3,["#ffffff","#d0a0ff"]),ge.crackle(40,1.6,E),pi([160]),await ve(1.6))},say:"Narinig yan hanggang kabilang barangay"},{id:"paru",n:"Paru-paro",make(){let _=new Ct,N=ui("#e0338a","#ffe27a","",{stripe:"#ffd24a"}),E=ui("#2a8ad0","#ffe27a","",{stripe:"#ffffff"}),D=new $t(1,28,16);for(let F of[-1,1])_.add(pe(D,N,[F*2.5,.3,-.8],[0,F*.45,F*.22],[2.5,.16,1.5]),pe(D,E,[F*1.9,.2,1.3],[0,-F*.5,F*.18],[1.8,.14,1.1]));return _.add(pe(new ut(.42,.42,4.4,22),Ge("#c3122b",.45),[0,.4,0],[Math.PI/2,0,0]),pe(new $t(.5,18,14),Ge("#ffc81e",.4),[0,.4,-2.3])),_.position.y=3.6,_.rotation.x=.75,{g:Ei(pe(new ut(1.5,1.8,2.6,28),Ge("#444a55",.5,{metalness:.6}),[0,1.3,0]),_),fly:_,home:[0,3.6,0],tip:[0,2.6,2]}},async run(_,N){ae("sawtooth",160,620,2.7,.07),ge.hiss(!0);let E=n(0,0,0);if(await ie(2.8,V=>{if(!N())return;_.fly.position.set(Math.sin(V*15)*(3+V*7),3.6+V*V*34,Math.cos(V*11)*4*V),_.fly.rotation.set(.2,V*60,Math.sin(V*18)*.4),E.copy(_a()).add(_.fly.position);let le=V*60;for(let he=0;he<(d?8:16);he++){let ue=le+Xt([0,Math.PI])+X(-.3,.3),se=X(8,17);zi(E,Math.cos(ue)*se,X(-3,3),Math.sin(ue)*se,Xt(V<.5?["#5affa0","#eafff0"]:["#ff6ad0","#ffe0f4"]),X(.4,.9),X(.4,.8),7,1.5,4,.028)}A(V<.5?"#7affb0":"#ff8ad0",1.2*(1-V*.6))}),ge.hiss(!1),_.fly.visible=!1,!N())return;let D=[],F=d?170:320;for(let V=0;V<F;V++){let le=V/F*Math.PI*4,he=Math.exp(Math.sin(le))-2*Math.cos(4*le)+Math.pow(Math.sin((2*le-Math.PI)/24),5);D.push([Math.sin(le)*he*5.2,Math.cos(le)*he*5.2])}Ii(E,D,"#ff6ad0","#7ad0ff",1.1),ge.boom(.8,E),ge.crackle(24,1.4,E),A("#ff8ad0",2),Y=Math.max(Y,.5),Q.set(1,.4,.8),await ve(2)},say:"Lumipad na parang intern sa Friday"},{id:"cake",n:"25 Shots",make(){let _=new Ct,N=Ge("#1a1214",.9),E=Ge("#c3122b",.5),D=new ut(.5,.5,.9,18),F=new ut(.38,.38,.06,18),V=gr(3.3,3.4,2.4,.8,.9);_.add(pe(new Jt(7,4.4,7),ui("#c3122b","#ffd24a","25 SHOTS",{size:74}),[0,2.2,0]));for(let le=0;le<5;le++)for(let he=0;he<5;he++)_.add(pe(D,E,[(le-2)*1.25,4.75,(he-2)*1.25]),pe(F,N,[(le-2)*1.25,5.2,(he-2)*1.25]));return _.add(V.m),_.rotation.y=-.35,{g:_,fuse:V.m,tip:[3.6,4.4,3.4]}},async run(_,N){let E=["#ff4a3a","#ffd24a","#5affa0","#5ab4ff","#ff6ad0"];for(let D=0;D<25&&N();D++){let F=D/5|0,V=(F%2?4-D%5:D%5)-2,le=E[F],he=fi(V*1.2,5.4,0),ue=[V*(c?5.5:11),D>19?56:49,-14];$(),W(.03);for(let Oe=0;Oe<14;Oe++)b.put(he.x,he.y,he.z,...ue,Bt("#ffd890",2),C,.95,.5,Oe?.8:1.3,13,Oe*.026,.6,5);A("#ffc070",1.5);let se=O;setTimeout(()=>{if(se!==O)return;let Oe=(1-Math.exp(-.45))/.5,it=he.clone().add(n(ue[0]*Oe,ue[1]*Oe-13*(.9/.5-Oe/.5),ue[2]*Oe));vi(b,C,it,{n:d?55:120,v:D>19?34:26,c1:le,c2:"#fff6e0",trail:d?5:7,life:D>19?2:1.4,g:7,drag:1.6,size:1.05,gain:2.1}),ge.boom(D>19?.7:.35,it),D%5===4&&ge.crackle(18,1,it),Y=Math.max(Y,.25),Q.set(...Bt(le).toArray())},900),await ve(D>19?.08:D%5===4?.42:.17)}await ve(1.9)},say:"25 shots, zero rollback"},{id:"torotot",n:"Torotot",make(){let _=new Ct;_.add(pe(new ut(2.5,.3,8.4,40,1,!0),(()=>{let E=ui("#ff5ac8","#ffe27a","2027",{stripe:"#ffd24a",size:80});return E.side=Kt,E})(),[0,0,0]),pe(new ut(.34,.3,1.1,20),Ge("#ffc81e",.3,{metalness:.5}),[0,-4.6,0]));let N=pe(ns(2.5,.16),Ge("#ffc81e",.3,{metalness:.5}),[0,4.2,0],[Math.PI/2,0,0]);return _.add(N),_.position.set(0,5.4,0),_.rotation.z=-.75,{g:Ei(pe(new ut(.22,.22,4,12),va(),[-1.4,2,0]),pe(new ut(1.7,1.9,.5,30),Ge("#6b4426",.8),[-1.4,.25,0]),_),h:_,tip:null}},async run(_,N){for(let E=0;E<2&&N();E++)ge.torotot(),await ze(1.15,d?90:200,N,(D,F)=>{let V=1+.09*Math.sin(D*46);_.h.scale.setScalar(V);for(let le=0;le<F;le++)zi(fi(3,8.6,0),X(8,26),X(6,24),X(-7,7),Xt(["#ff4a5a","#ffd24a","#5affa0","#5ab4ff","#ff6ad0"]),X(1.2,2.4),X(.5,.9),11,1.6,1,0)}),_.h.scale.setScalar(1),await ve(.5)},say:"Yan ang ligtas boss, 10/10 daliri!"}],_a=()=>new k(Ti.x,u.st?u.st.position.y:Ti.y,Ti.z),fi=(_,N,E)=>_a().add(n(_,N,E));function zi(_,N,E,D,F,V,le,he=8,ue=1.2,se=3,Oe=.03){let it=Bt(F,2);for(let gt=0;gt<se;gt++)b.put(_.x,_.y,_.z,N,E,D,it,C,V,ue,le,he,gt*Oe,.45,7)}function tn(_,N,E=.14){for(let D=0;D<(d?Math.ceil(N/2):N);D++)u.smoke.put(_,X(1.5,3.2),X(1.8,3.6),2.4,E,[X(-4,4),X(1,6),X(-3,3)])}function xa(_,N,E){for(let D=0;D<N;D++)b.put(_.x,_.y,_.z,X(-22,22),X(2,30),X(-14,14),Bt(Xt(E),1.1),C,X(1.4,3),2.2,X(.5,.9),9,0,.9,4)}function A(_,N){Li=Math.max(Li,N),ga=_}function W(_){q=Math.max(q,_),clearTimeout(W.t),W.t=setTimeout(()=>{q=0},130)}function ae(_,N,E,D,F){ge.ac&&ge.osc(ge.ac.currentTime,_,N,E,D,F,[ge.bus],.15)}function ee(_){ge.ac&&ge.nz(ge.ac.currentTime,_,"bandpass",900,4600,.55,[ge.bus,ge.wet])}function $(){ge.ac&&(ge.nz(ge.ac.currentTime,.16,"lowpass",1100,160,.9,[ge.bus,ge.wet]),ge.osc(ge.ac.currentTime,"sine",150,48,.18,.5,[ge.bus]))}function Ie(_,N,E){b.put(_.x,_.y,_.z,0,0,0,Bt("#fff6e0",2.6),C,.13,0,26*N,0,0,0,0),vi(b,C,_,{n:Math.round((d?90:190)*N),v:34*N,c1:E[0],c2:E[1],trail:5,life:.9,g:11,drag:2.4,size:.85,gain:2.2,gap:.02}),tn(_,Math.round(9*N),.3),A(E[0],3.2*N),Y=Math.max(Y,.45*N),Q.set(1,.7,.4),ge.boom(N,_)}async function ze(_,N,E,D){let F=0;await ie(_,(V,le)=>{if(!E())return;F+=N*Math.min(le,.05);let he=F|0;F-=he,D(V,he,le)})}async function Ve(_,N,E=1){ge.hiss(!0),_.fuse&&(_.fuse.visible=!0),await ie(E,()=>{if(!N()||!_.tip)return;let D=_.g.localToWorld(new k(..._.tip));for(let F=0;F<(d?3:6);F++)zi(D,X(-6,6),X(-2,9),X(-5,5),Xt(["#fff0c8","#ffb648"]),X(.12,.35),X(.28,.5),8,2.5,2,.02);A("#ffc070",.55)}),N()&&ge.hiss(!1),_.fuse&&(_.fuse.visible=!1)}function Ye(){if(u.st)return u.st;Ti.z=c?-67:-58;let _=new Ct,N=va(),E=Ge("#5a3c22",.9);_.position.set(Ti.x,Ti.y,Ti.z);for(let he=0;he<5;he++)_.add(pe(new ut(.72,.72,25,16),N,[0,-1.15,-4.2+he*2.1],[0,0,Math.PI/2]));for(let he=0;he<12;he++)_.add(pe(new Jt(1.92,.34,10.4),Ge(Xt(["#7a4f2c","#6d4526","#875a34"]),.82),[-11+he*2,-.18,0]));for(let he of[-9,0,9])_.add(pe(new Jt(.35,.4,10.6),E,[he,-.55,0]));let D=[[-11.4,-4.6],[11.4,-4.6]],F=["#ff5a3a","#ffd24a","#5affa0","#5ab4ff","#ff6ad0"];for(let[he,ue]of D)_.add(pe(new ut(.16,.2,12.5,10),N,[he,6,ue]));let V=new $t(.24,12,10),le=[];for(let he=0;he<=22;he++){let ue=he/22,se=-11.4+ue*22.8,Oe=12-3.2*4*ue*(1-ue)*.5;le.push(new k(se,Oe,-4.6)),he&&he<22&&_.add(pe(V,new Si({color:Bt(F[he%5],2.1)}),[se,Oe-.3,-4.6]))}_.add(pe(new qr(new Tr(le),60,.05,5),Ge("#101010",.7)));for(let he=0;he<13;he++)_.add(pe(V,new Si({color:Bt("#ffb648",2)}),[-11.7+he*1.95,.12,5]));return _.visible=!1,u.st=_,u.S.add(_),_}function dt(_){mr++,ge.hiss(!1),ge.roar(!1),vt(!1);let N=Ye();Qi&&(N.remove(Qi.g),Qi.g.traverse(F=>{F.geometry&&F.geometry.dispose()})),Ar=_,Qi=Xr[_].make(),N.add(Qi.g);let E=Qi.g,D=mr;ie(.45,F=>{if(mr===D){let V=1-Math.pow(1-F,3);E.scale.setScalar(Math.max(.01,V*(1+.25*Math.sin(F*Math.PI))))}}),r("#mga").querySelectorAll("button").forEach((F,V)=>{F.setAttribute("aria-checked",V===_),F.tabIndex=V===_?0:-1,V===_&&F.parentNode.scrollTo({left:F.offsetLeft-(F.parentNode.clientWidth-F.offsetWidth)/2,behavior:"smooth"})})}function vt(_){let N=r("#sindi");N.setAttribute("aria-pressed",_),N.textContent=_?"patayin":"sindihan"}async function Rt(){if(!$i)return;if(ge.init(),r("#sindi").getAttribute("aria-pressed")==="true"){dt(Ar),ge.fizzle(),tn(fi(0,6,0),4,.2);return}let _=++mr,N=O,E=Xr[Ar],D=Qi,F=()=>mr===_&&O===N;if(vt(!0),me(""),Qi.g.scale.setScalar(1),D.tip&&await Ve(D,F,D.wait||.9),!F()||(await E.run(D,F),!F())||(me(E.say),await ve(.7),!F()))return;dt(Ar);let V=mr;await ve(2.4),O===N&&mr===V&&me("")}async function et(_,N=0){if(await ve(N),_!==O||$i)return;let E=Ye(),D=u.L,F=["fill","rim","rim2"];$i=!0,E.visible=!0,zt(),u.lo||(u.lo=F.map(se=>[D[se].position.clone(),D[se].intensity,D[se].distance,D[se].color.clone()]));let V=(se,Oe,it,gt)=>{se.position.set(Ti.x+Oe[0],Ti.y+Oe[1],Ti.z+Oe[2]),se.intensity=it,se.distance=90,se.color.set(gt)};V(D.fill,[-9,15,17],980,"#ffd0a0"),V(D.rim,[11,13,-9],520,"#8a7aff"),V(D.rim2,[0,9,6],0,"#ffc070");let le=0;J.add(se=>{le+=se,E.position.y=Ti.y+Math.sin(le*.8)*.18,E.rotation.z=Math.sin(le*.6)*.012,E.rotation.x=Math.sin(le*.7+1)*.008,Li*=Math.pow(.004,se),D.rim2.intensity=Li*900*(.8+.4*Math.random()),ga&&D.rim2.color.set(ga)}),u.rig.position.copy(_a()).y+=6,Le(_e.show,1.8),r("#end").classList.add("tinda"),r("#tinda").hidden=!1,a.classList.add("tinda"),dt(0),r("#sindi").focus({preventScroll:!0}),me("Boss, pili ka ng paputok!");let ue=O;await ve(3),ue===O&&r("#sindi").getAttribute("aria-pressed")!=="true"&&me("")}function Pt(){mr++,$i=!1,Li=0,q=0,r("#end").classList.remove("tinda"),r("#tinda").hidden=!0,u.st&&(u.st.visible=!1),u.lo&&["fill","rim","rim2"].forEach((_,N)=>{let E=u.L[_],[D,F,V,le]=u.lo[N];E.position.copy(D),E.intensity=F,E.distance=V,E.color.copy(le)})}_e.show=(_,N)=>{_.p.set(Math.sin(N*.16)*1.6+qe.sx*2.2,Pi+(c?8.5:6.6)+Math.sin(N*.4)*.2+qe.sy*.8,-22),_.l.set(qe.sx*-4,Pi+(innerHeight<=480?18:c?51:50),-330),_.f=innerHeight<=480?74:c?67:65,_.r=Math.sin(N*.3)*.003},Xr.forEach((_,N)=>{let E=document.createElement("button");E.type="button",E.setAttribute("role","radio"),E.setAttribute("aria-checked","false"),E.tabIndex=N?-1:0,E.textContent=_.n,E.addEventListener("click",()=>{ge.init(),dt(N),me("")}),r("#mga").append(E)}),r("#mga").addEventListener("keydown",_=>{let N={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[_.key];N&&(_.preventDefault(),dt((Ar+N+Xr.length)%Xr.length),r("#mga").children[Ar].focus({preventScroll:!0}))}),r("#sindi").addEventListener("click",Rt),r("#mga").addEventListener("wheel",_=>{let N=_.currentTarget;N.scrollWidth>N.clientWidth&&Math.abs(_.deltaY)>Math.abs(_.deltaX)&&(_.preventDefault(),N.scrollLeft+=_.deltaY)},{passive:!1});var Ut=.2,Lt=()=>$i?Ut:1;function Ot(_){globalThis.AMB=Lt();try{_()}finally{globalThis.AMB=1}}function zt(){let _=ge.ac;_&&Te.forEach(N=>{N.G.gain.cancelScheduledValues(_.currentTime),N.G.gain.setTargetAtTime((N.e||0)*Lt(),_.currentTime,.15)})}r("#bg").addEventListener("click",_=>{Ut=Ut===.2?0:Ut===0?1:.2;let N=Ut===.2?"Mahina":Ut===0?"Wala":"Malakas";_.currentTarget.textContent="Ingay sa likod: "+N,zt()});var at=-9,ii=-9;function Ii(_,N,E,D,F=2.6){let V=[Bt(E,2.1),Bt(D,2.1)];N.forEach(([le,he],ue)=>{for(let se of[1,.93])b.put(_.x,_.y,_.z,le*se*2.6,he*se*2.6,X(-2,2),V[ue%2],C,X(2,2.5),2.6,F*(se<1?.7:1),3,0,.7,4)})}function Rr(_,N){let E=[];if(N===1){for(let D=0;D<150;D++){let F=D/150*ai,V=16*Math.pow(Math.sin(F),3),le=13*Math.cos(F)-5*Math.cos(2*F)-2*Math.cos(3*F)-Math.cos(4*F);E.push([V*1.9,le*1.9])}Ii(_,E,"#ff3a6a","#ffb0d0")}else if(N===4){let D=[];for(let F=0;F<10;F++){let V=Math.PI/2+F*Math.PI/5,le=F%2?14:34;D.push([Math.cos(V)*le,Math.sin(V)*le])}D.forEach((F,V)=>{let le=D[(V+1)%10];for(let he=0;he<16;he++)E.push([F[0]+(le[0]-F[0])*he/16,F[1]+(le[1]-F[1])*he/16])}),Ii(_,E,"#ffe27a","#ffffff")}else if(N===3){for(let D=0;D<110;D++){let F=D/110*ai;E.push([Math.cos(F)*32,Math.sin(F)*32]),E.push([Math.cos(F)*17,Math.sin(F)*17])}Ii(_,E,"#3affc0","#b070ff")}else if(N===5){for(let D=0;D<200;D++){let F=D*.19,V=D/200*36;E.push([Math.cos(F)*V,Math.sin(F)*V]),E.push([-Math.cos(F)*V,-Math.sin(F)*V])}Ii(_,E,"#b070ff","#8ff5ff"),ge.crackle(50,2,_)}else N===2?(vi(b,C,_,{n:d?90:170,v:52,c1:"#ffb040",c2:"#ffd890",trail:26,life:4.6,g:12,drag:1.75,size:2.2,gain:1.9,gap:.075,core:!1}),ge.crackle(30,2,_)):vi(b,C,_,{n:d?170:300,v:66,c1:"#ff3a2a",c2:"#ffd23a",trail:8,life:2.4,g:7,drag:1.5,size:2.5,gain:2.2,gap:.03})}function ni(_,N){let E=null,D=1e9;if(u.parols.forEach((Oe,it)=>{let gt=Oe.g.getWorldPosition(n(0,0,0)).project(x),jr=(gt.x+1)/2*innerWidth,Qe=(1-gt.y)/2*innerHeight,St=Math.hypot(jr-_,Qe-N);gt.z<1&&St<D&&(D=St,E={p:Oe,k:it,v:gt})}),!E||D>Math.max(44,innerWidth*.05))return!1;let{p:F,k:V}=E,le=performance.now();if(le-(F.t||0)<900)return!0;F.t=le,at=L-ii>0?L:at,ii=L+3.4,ge.init(),pi(25);let he=F.g.getWorldPosition(n(0,0,0)),ue=n(Math.max(-1,Math.min(1,he.x/4.6))*(c?24:80),c?78:74,-200),se=O;xe(he,60,2.2,.035,.8),F.off=1,setTimeout(()=>{se===O&&(F.off=0)},450);for(let Oe=0;Oe<40;Oe++){let it=.8;b.put(he.x,he.y,he.z,(ue.x-he.x)/it*1,(ue.y-he.y)/it,(ue.z-he.z)/it,Bt("#ffd9a0",1.5),C,it,.01,1.1,0,Oe*.008,.4,5)}return ge.pop(.5,he),setTimeout(()=>{se===O&&ye==="idle"&&(Rr(ue,V),b.put(ue.x,ue.y,ue.z,0,0,0,Bt("#fff6e0",2),C,.14,0,14,0,0,0,0),Q.set(...Bt(["#ff5a3a","#ff3a6a","#ffb040","#3affc0","#ffe27a","#b070ff"][V]).toArray()),Y=Math.max(Y,.8),ge.boom(.9,ue.clone().multiplyScalar(.5)))},800),!0}r("#c").addEventListener("pointermove",_=>{let N=r("#c");if(ye!=="idle"||!u)return void(N.style.cursor="");let E=u.parols.some(D=>{let F=D.g.getWorldPosition(n(0,0,0)).project(x);return Math.hypot((F.x+1)/2*innerWidth-_.clientX,(1-F.y)/2*innerHeight-_.clientY)<Math.max(44,innerWidth*.05)});N.style.cursor=E?"pointer":""}),r("#c").addEventListener("pointerdown",_=>{if(ye==="idle")return void ni(_.clientX,_.clientY);if(ye!=="end")return;let N=n(_.clientX/innerWidth*2-1,1-_.clientY/innerHeight*2,.5).unproject(x).sub(x.position).normalize(),E=(-330-x.position.z)/N.z;if(E>0){let D=x.position.clone().addScaledVector(N,E);D.y=Math.max(10,D.y),je(D),pi(20)}});var Ma;addEventListener("resize",()=>{clearTimeout(Ma),Ma=setTimeout(P,100)}),(async()=>{try{await Promise.race([Promise.all([document.fonts.load('40px "Bowlby One"'),document.fonts.load('500 40px "JetBrains Mono"')]),new Promise(_=>setTimeout(_,2500))]),await new Promise(_=>setTimeout(_,30)),y()}catch(_){console.error(_),a.classList.add("wala");return}ge.ear=()=>({p:x.position,r:new k().setFromMatrixColumn(x.matrixWorld,0)}),ne(),Le(_e.idle),u.ch.visible=!0,v.render(0),u.ch.visible=!1,requestAnimationFrame(en),Se(),await ve(.25),a.classList.add("handa"),await ie(1.6,_=>{S.uniforms.fade.value=s(_)}),await ve(1),ye==="idle"&&me("Boss, live na! Wag nyo na galawin ha")})(),location.hash==="#test"&&(window.__f={demo(){O++,J.clear(),H=[],ye="end",a.className="tapos",r("#end").hidden=!1,u.rig.visible=!1,S.uniforms.fade.value=1,Le(_e.bay);{let _=[...document.querySelectorAll("body *")].find(N=>!N.children.length&&N.textContent.includes("Media Noche"));_&&(_.style.display="none")}et(O,.1)},get job(){return r("#sindi").getAttribute("aria-pressed")==="true"},get W(){return u},get fade(){return S.uniforms.fade.value},get phase(){return ye},get pr(){return p},get R(){return m},get bloom(){return g},set pr(_){p=_,P()},get C(){return ce},pig:re,shot:Le,SH:_e})});Dv()})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
