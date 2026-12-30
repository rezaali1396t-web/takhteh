(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function N(e){"@babel/helpers - typeof";return N=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},N(e)}function W(e,t,n){return(t=function(e){var t=function(e,t){if(N(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t);if(N(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return N(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var vt={noHitRun:!1},wt=e=>1-e;function i(){let e=new Int8Array(52);for(let t of[0,26])e[t+24]=2,e[t+13]=5,e[t+8]=3,e[t+6]=5;return e}function a(e,t){let n=0;for(let r=1;r<=25;r++)n+=r*e[t*26+r];return n}function o(e,t){let n=t*26;for(let t=25;t>0;t--)if(e[n+t]>0)return t;return 0}function s(e,t,n,r,i=0){let a=t*26;if(e[a+n]<=0||n!==25&&e[a+25]>0||i>>n&1&&e[a+n]<2)return-1;let s=n-r;if(s>=1)return e[(1-t)*26+25-s]>=2?-1:s;let c=o(e,t);return c>6?-1:s===0||c===n?0:-1}function c(e,t,n,r){let i=t*26,a=(1-t)*26;return e[i+n]--,e[i+r]++,r!==0&&e[a+25-r]===1&&(e[a+25-r]=0,e[a+25]++,!0)}function l(e,t,n,r){return r.noHitRun&&n&&t>=1&&t<=6?e|1<<t:e}function u(e,t,n,r=0){let i=[];for(let a=25;a>=1;a--){let o=s(e,t,a,n,r);o>=0&&i.push({from:a,to:o,die:n,hit:o!==0&&e[(1-t)*26+25-o]===1})}return i}function d(e,t,n,r,i){let a=0,o=new Set;for(let s=0;s<n.length;s++){if(o.has(n[s]))continue;o.add(n[s]);let f=n.filter((e,t)=>t!==s);for(let o of u(e,t,n[s],i)){let s=e.slice(),u=c(s,t,o.from,o.to);if((a=Math.max(a,1+d(s,t,f,r,l(i,o.to,u,r))))===n.length)return a}}return a}var f=class e{constructor(e,t,n,r=vt){W(this,`start`,void 0),W(this,`side`,void 0),W(this,`dice`,void 0),W(this,`rules`,void 0),W(this,`steps`,[]),W(this,`pos`,void 0),W(this,`left`,void 0),W(this,`locks`,[0]),W(this,`must`,void 0),W(this,`only`,void 0),this.start=e,this.side=t,this.dice=n,this.rules=r,this.pos=e.slice();let[i,a]=n;this.left=i===a?[i,i,i,i]:[i,a],this.must=d(e,t,this.left,r,0);let o=Math.max(i,a);this.only=this.must===1&&i!==a&&u(e,t,o).length>0?o:0}get done(){return this.steps.length>=this.must}get locked(){return this.locks[this.locks.length-1]}options(){if(this.done)return[];let e=[];for(let t of new Set(this.left)){if(this.only&&t!==this.only)continue;let n=this.left.slice();n.splice(n.indexOf(t),1);for(let r of u(this.pos,this.side,t,this.locked)){let t=this.pos.slice(),i=c(t,this.side,r.from,r.to),a=d(t,this.side,n,this.rules,l(this.locked,r.to,i,this.rules));this.steps.length+1+a>=this.must&&e.push(r)}}return e}targets(e){let t=new Map,n=(e,r,i)=>{for(let a of e.options()){if(a.from!==r)continue;let o=[...i,a],s=t.get(a.to);if((!s||o.length<s.length||o.length===s.length&&o.filter(e=>e.hit).length>s.filter(e=>e.hit).length)&&t.set(a.to,o),a.to!==0){let t=e.clone();t.play(a.from,a.die),n(t,a.to,o)}}};return n(this,e,[]),t}clone(){let t=Object.create(e.prototype);return Object.assign(t,this,{steps:this.steps.slice(),pos:this.pos.slice(),left:this.left.slice(),locks:this.locks.slice()}),t}play(e,t){let n=this.options().find(n=>n.from===e&&n.die===t);return n?(c(this.pos,this.side,n.from,n.to),this.left.splice(this.left.indexOf(t),1),this.steps.push(n),this.locks.push(l(this.locked,n.to,n.hit,this.rules)),n):null}undo(){let e=this.steps.pop();if(!e)return null;let t=this.side*26,n=(1-this.side)*26;return this.pos[t+e.to]--,this.pos[t+e.from]++,e.hit&&(this.pos[n+25]--,this.pos[n+25-e.to]++),this.left.push(e.die),this.dice[0]!==this.dice[1]&&this.left.sort((e,t)=>this.dice.indexOf(e)-this.dice.indexOf(t)),this.locks.pop(),e}},p=class extends Error{};function m(e){return{cfg:e,score:[0,0],games:0,pos:i(),turn:0,phase:`open`,dice:null,cube:1,cubeOwner:null,crawford:!1,crawfordDone:!1,result:null,winner:null,rolls:0}}function h(e){return e.cfg.cube&&e.phase===`roll`&&!e.crawford&&e.cube<64&&(e.cubeOwner===null||e.cubeOwner===e.turn)&&e.score[e.turn]+e.cube<e.cfg.target}function g(e,t,n){let r=wt(t)*26;if(e[r+0]>0)return{kind:`single`,points:1};if(n){let t=e[r+25];for(let n=19;n<=24;n++)t+=e[r+n];if(t>0)return{kind:`triple`,points:3}}return{kind:`mars`,points:2}}function _(e,t,n,r){let i=[e.score[0],e.score[1]];i[t]+=r;let a=i[t]>=e.cfg.target;return{...e,score:i,games:e.games+1,phase:a?`end`:`over`,result:{winner:t,kind:n,points:r},winner:a?t:null}}var v=e=>typeof e==`number`&&Number.isInteger(e)&&e>=1&&e<=6;function y(e,t){let n=n=>{throw new p(`${t.t} in ${e.phase}: ${n}`)};switch(t.t){case`open`:return e.phase===`open`?!v(t.d[0])||!v(t.d[1])?n(`not a roll`):t.d[0]===t.d[1]?{...e,dice:t.d,rolls:e.rolls+1}:b({...e,turn:t.d[0]>t.d[1]?0:1,rolls:e.rolls+1},t.d):n(`the game has begun`);case`roll`:return e.phase===`roll`?!v(t.d[0])||!v(t.d[1])?n(`not a roll`):b({...e,rolls:e.rolls+1},t.d):n(`not the time to roll`);case`play`:{if(e.phase!==`move`||!e.dice)return n(`no dice`);let r=new f(e.pos,e.turn,e.dice,e.cfg);for(let[e,i]of t.s)if(!r.play(e,i))return n(`step ${e}/${i}`);if(!r.done)return n(`unplayed dice`);let i={...e,pos:r.pos};if(r.pos[e.turn*26+0]===15){let t=g(r.pos,e.turn,e.cfg.tripleMars);return _(i,e.turn,t.kind,t.points*e.cube)}return{...i,turn:wt(e.turn),phase:`roll`}}case`double`:return h(e)?{...e,phase:`offer`}:n(`no cube`);case`take`:return e.phase===`offer`?{...e,phase:`roll`,cube:e.cube*2,cubeOwner:wt(e.turn)}:n(`nothing offered`);case`drop`:return e.phase===`offer`?_(e,e.turn,`drop`,e.cube):n(`nothing offered`);case`resign`:return e.phase===`over`||e.phase===`end`?n(`the game is over`):_(e,wt(t.side),`resign`,e.cube);case`next`:{if(e.phase!==`over`)return n(`the game is not over`);let t=e.score.some(t=>t===e.cfg.target-1),r=e.cfg.cube&&t&&!e.crawfordDone;return{...m(e.cfg),score:e.score,games:e.games,rolls:e.rolls,crawford:r,crawfordDone:e.crawfordDone||r}}}}function b(e,t){return{...e,dice:t,phase:`move`}}function x(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}var S=e=>e?`"${e}" `:``;function C(e,t=``){if(typeof e!=`boolean`)throw TypeError(S(t)+`expected boolean, got type=`+typeof e);return e}function w(e,t=``){if(typeof e!=`number`)throw TypeError(S(t)+`expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(S(t)+`expected integer >= 0, got `+e);return e}function T(e,t,n=``){if(x(e)&&(t===void 0||e.length===t))return e;t!==void 0&&w(t,`length`);let r=x(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=S(n)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)}function E(e){return new Uint32Array(e.buffer,e.byteOffset,Math.floor(e.byteLength/4))}var D=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function O(e){return e<<24&0xff000000|e<<8&0xff0000|e>>>8&65280|e>>>24&255}var k=D?e=>e:function(e){for(let t=0;t<e.length;t++)e[t]=O(e[t]);return e};function A(e,t){return!e.byteLength||!t.byteLength?!1:e.buffer===t.buffer&&e.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<e.byteOffset+e.byteLength}function j(e,t){if(e=T(e),t=T(t),e.length!==t.length)return!1;let n=0;for(let r=0;r<e.length;r++)n|=e[r]^t[r];return n===0}function M(e,t,n=0){for(let r=n;r<e.length;r++)if(x(e[r]))throw TypeError(t?`AAD expected as a single argument`:`AAD not supported`)}var e=(e,t)=>{function n(n,...r){if(T(n,void 0,`key`),e.nonceLength!==void 0){let t=r[0];T(t,e.varSizeNonce?void 0:e.nonceLength,`nonce`),r[0]=function(e){T(e);let t=new Uint8Array(e.length);return t.set(e),t}(t)}let i=e.tagLength,a=e.nonceLength===void 0?0:1;e.withAAD||M(r,!1,a),e.withAAD&&r[a]!==void 0&&T(r[a],void 0,`AAD`);let o=t(n,...r),s=(e,t)=>{if(t!==void 0){if(e!==2)throw TypeError(`cipher output not supported`);T(t,void 0,`output`)}},c=!1;return{encrypt(e,t){return c=function(e){if(!e)return!0;let t=Error(`cannot encrypt() twice with same key + nonce`);throw Object.defineProperty(t,"code",{value:`ERR_CIPHER_ENCRYPT_TWICE`}),t}(c),T(e,void 0,`data`),s(o.encrypt.length,t),o.encrypt(e,t)},decrypt(e,t){if(T(e,void 0,`data`),i&&e.length<i)throw Error(`"ciphertext" expected length >= tagLength=`+i);return s(o.decrypt.length,t),o.decrypt(e,t)}}}return Object.assign(n,e),n};function P(e,t,n=!0){if(w(e,`expectedLength`),C(n,`onlyAligned`),t===void 0)return new Uint8Array(e);if(T(t,e,`output`),n&&t.byteOffset%4!=0)throw Error(`invalid output, must be aligned`);return t}function F(e,t){return e<<t|e>>>32-t}function I(e,t,n,r,i){let a=P(e,t,!1);if(t&&(A(a,n)||A(a,r)))throw RangeError(`output overlapping key or nonce is not supported`);if(t&&i&&A(a,i))throw RangeError(`output overlapping AAD is not supported`);return a}var L=1/4194304;function R(e,t){let n=0;for(let r=0;r<5;r++){let i=e[t+r]+n;n=Math.floor(i*L),e[t+r]=i-n*4194304}let r=e[t+5]+n;n=Math.floor(r/1048576),e[t+5]=r-n*1048576;let i=e[t]+n*5;n=Math.floor(i*L),e[t]=i-n*4194304;for(let r=1;r<5;r++){let i=e[t+r]+n;n=i>>>22,e[t+r]=i&4194303}r=e[t+5]+n,n=r>>>20,e[t+5]=r&0xfffff,i=e[t]+n*5,n=i>>>22,e[t]=i&4194303,e[t+1]+=n}function ee(e,t,n){let r=e[0],i=e[1],a=e[2],o=e[3],s=e[4],c=e[5],l=e[6],u=e[7],d=e[8],f=e[9],p=e[10],m=e[11],h=e[12],g=e[13],_=e[14],v=e[15],y=e[16],b=e[17],x=20*u,S=20*d,C=20*f,w=20*p,T=20*m,E=20*g,D=20*_,O=20*v,k=20*y,A=20*b;for(let e=0;e<n;e+=8){let n=t[e],j=t[e+1],M=t[e+2],N=t[e+3],P=t[e+4],F=t[e+5],I=t[e+6],R=t[e+7];r+=n&4194303,i+=(n>>>22|j<<10)&4194303,a+=(j>>>12|M<<20)&4194303,o+=M>>>2&4194303,s+=(M>>>24|N<<8)&4194303,c+=N>>>14|262144;let ee=P&4194303,te=(P>>>22|F<<10)&4194303,ne=(F>>>12|I<<20)&4194303,z=I>>>2&4194303,B=(I>>>24|R<<8)&4194303,re=R>>>14|262144,ie=r*h+i*A+a*k+o*O+s*D+c*E+ee*l+te*T+ne*w+z*C+B*S+re*x,ae=r*g+i*h+a*A+o*k+s*O+c*D+ee*u+te*l+ne*T+z*w+B*C+re*S,oe=r*_+i*g+a*h+o*A+s*k+c*O+ee*d+te*u+ne*l+z*T+B*w+re*C,se=r*v+i*_+a*g+o*h+s*A+c*k+ee*f+te*d+ne*u+z*l+B*T+re*w,ce=r*y+i*v+a*_+o*g+s*h+c*A+ee*p+te*f+ne*d+z*u+B*l+re*T,le=r*b+i*y+a*v+o*_+s*g+c*h+ee*m+te*p+ne*f+z*d+B*u+re*l,ue=ie*L|0,de=ae*L|0,fe=oe*L|0,pe=se*L|0,me=ce*L|0,he=le*L|0,ge=(ie&4194303)+he*20,_e=(ae&4194303)+ue,V=(oe&4194303)+de,ve=(se&4194303)+fe,ye=(ce&4194303)+pe,be=(le&4194303)+me;r=(ge&4194303)+(be>>>22)*20,i=(_e&4194303)+(ge>>>22),a=(V&4194303)+(_e>>>22),o=(ve&4194303)+(V>>>22),s=(ye&4194303)+(ve>>>22),c=(be&4194303)+(ye>>>22)}e[0]=r,e[1]=i,e[2]=a,e[3]=o,e[4]=s,e[5]=c}function te(e,t,n,r,i,a=262144){let o=e[6],s=e[7],c=e[8],l=e[9],u=e[10],d=e[11],f=20*s,p=20*c,m=20*l,h=20*u,g=20*d,_=e[0]+(t&4194303),v=e[1]+((t>>>22|n<<10)&4194303),y=e[2]+((n>>>12|r<<20)&4194303),b=e[3]+(r>>>2&4194303),x=e[4]+((r>>>24|i<<8)&4194303),S=e[5]+(i>>>14|a),C=_*o+v*g+y*h+b*m+x*p+S*f,w=_*s+v*o+y*g+b*h+x*m+S*p,T=_*c+v*s+y*o+b*g+x*h+S*m,E=_*l+v*c+y*s+b*o+x*g+S*h,D=_*u+v*l+y*c+b*s+x*o+S*g,O=_*d+v*u+y*l+b*c+x*s+S*o,k=C*L|0,A=w*L|0,j=T*L|0,M=E*L|0,N=D*L|0,P=O*L|0,F=(C&4194303)+P*20,I=(w&4194303)+k,R=(T&4194303)+A,ee=(E&4194303)+j,te=(D&4194303)+M,ne=(O&4194303)+N;e[0]=(F&4194303)+(ne>>>22)*20,e[1]=(I&4194303)+(F>>>22),e[2]=(R&4194303)+(I>>>22),e[3]=(ee&4194303)+(R>>>22),e[4]=(te&4194303)+(ee>>>22),e[5]=(ne&4194303)+(te>>>22)}function ne(e,t,n,r,i,a){t&=0xfffffff,n&=0xffffffc,r&=0xffffffc,i&=0xffffffc,e.fill(0,0,6),e[6]=t&4194303,e[7]=(t>>>22|n<<10)&4194303,e[8]=(n>>>12|r<<20)&4194303,e[9]=r>>>2&4194303,e[10]=(r>>>24|i<<8)&4194303,e[11]=i>>>14,a&&function(e){let t=e[6],n=e[7],r=e[8],i=e[9],a=e[10],o=e[11],s=20*n,c=20*r,l=20*i,u=20*a,d=20*o;e[12]=t*t+n*d+r*u+i*l+a*c+o*s,e[13]=t*n+n*t+r*d+i*u+a*l+o*c,e[14]=t*r+n*n+r*t+i*d+a*u+o*l,e[15]=t*i+n*r+r*n+i*t+a*d+o*u,e[16]=t*a+n*i+r*r+i*n+a*t+o*d,e[17]=t*o+n*a+r*i+i*r+a*n+o*t,R(e,12)}(e)}function z(e,t,n,r,i,a=20){let o=e[0],s=e[1],c=e[2],l=e[3],u=t[0],d=t[1],f=t[2],p=t[3],m=t[4],h=t[5],g=t[6],_=t[7],v=n[0],y=n[1],b=n[2],x=o,S=s,C=c,w=l,T=u,E=d,D=f,O=p,k=m,A=h,j=g,M=_,N=i,P=v,I=y,L=b;for(let e=0;e<a;e+=2)x=x+T|0,N=F(N^x,16),k=k+N|0,T=F(T^k,12),x=x+T|0,N=F(N^x,8),k=k+N|0,T=F(T^k,7),S=S+E|0,P=F(P^S,16),A=A+P|0,E=F(E^A,12),S=S+E|0,P=F(P^S,8),A=A+P|0,E=F(E^A,7),C=C+D|0,I=F(I^C,16),j=j+I|0,D=F(D^j,12),C=C+D|0,I=F(I^C,8),j=j+I|0,D=F(D^j,7),w=w+O|0,L=F(L^w,16),M=M+L|0,O=F(O^M,12),w=w+O|0,L=F(L^w,8),M=M+L|0,O=F(O^M,7),x=x+E|0,L=F(L^x,16),j=j+L|0,E=F(E^j,12),x=x+E|0,L=F(L^x,8),j=j+L|0,E=F(E^j,7),S=S+D|0,N=F(N^S,16),M=M+N|0,D=F(D^M,12),S=S+D|0,N=F(N^S,8),M=M+N|0,D=F(D^M,7),C=C+O|0,P=F(P^C,16),k=k+P|0,O=F(O^k,12),C=C+O|0,P=F(P^C,8),k=k+P|0,O=F(O^k,7),w=w+T|0,I=F(I^w,16),A=A+I|0,T=F(T^A,12),w=w+T|0,I=F(I^w,8),A=A+I|0,T=F(T^A,7);let R=0;r[R++]=o+x|0,r[R++]=s+S|0,r[R++]=c+C|0,r[R++]=l+w|0,r[R++]=u+T|0,r[R++]=d+E|0,r[R++]=f+D|0,r[R++]=p+O|0,r[R++]=m+k|0,r[R++]=h+A|0,r[R++]=g+j|0,r[R++]=_+M|0,r[R++]=i+N|0,r[R++]=v+P|0,r[R++]=y+I|0,r[R++]=b+L|0}var B=Uint32Array.of(0x61707865,857760878,0x79622d32,0x6b206574),re=new Uint32Array(8),ie=new Uint32Array(3),ae=new Uint32Array(4),oe=ae.subarray(1),se=new Uint8Array(64),ce=new Uint32Array(se.buffer),le=new Uint8Array(4096),ue=new Int32Array(le.buffer),de=new Float64Array(18),fe=new Uint32Array(4),pe=new Uint8Array(16);function me(e,t){return e[t]|e[t+1]<<8|e[t+2]<<16|e[t+3]<<24}function he(e){if(e>0x3fffffff80)throw Error(`arx: counter overflow`)}function ge(e,t,n){e.length!==32&&T(e,32,`arx key`);for(let t=0;t<8;t++)re[t]=me(e,t*4);if(n){if(t.length!==24)throw Error(`arx: extended nonce must be 24 bytes`);for(let e=0;e<4;e++)ae[e]=me(t,e*4);z(B,re,oe,ce,ae[0]),re[0]=ce[0]-B[0]|0,re[1]=ce[1]-B[1]|0,re[2]=ce[2]-B[2]|0,re[3]=ce[3]-B[3]|0,re[4]=ce[12]-ae[0]|0,re[5]=ce[13]-ae[1]|0,re[6]=ce[14]-ae[2]|0,re[7]=ce[15]-ae[3]|0,ie[0]=0,ie[1]=me(t,16),ie[2]=me(t,20)}else{if(t.length!==12)throw Error(`arx: nonce must be 12 or 16 bytes`);ie[0]=me(t,0),ie[1]=me(t,4),ie[2]=me(t,8)}}function _e(e,t){let n=e.length,r=n-n%64,i=1;if(r>0){if(D&&!((e.byteOffset|t.byteOffset)&3)){let n=E(e),a=E(t),o=r/4;for(let e=0;e<o;e+=16,i++){z(B,re,ie,ce,i);for(let t=0;t<16;t++)a[e+t]=n[e+t]^ce[t]}}else for(let n=0;n<r;n+=64,i++){z(B,re,ie,ce,i),D||k(ce);for(let r=0;r<64;r++)t[n+r]=e[n+r]^se[r]}}let a=n-r;if(a>0){z(B,re,ie,ce,i),D||k(ce);for(let n=0;n<a;n++)t[r+n]=e[r+n]^se[n]}}function V(e){let t=e.length,n=0;if(t>=128&&D){let r=t-t%32;if(!(e.byteOffset&3))ee(de,new Int32Array(e.buffer,e.byteOffset,r/4),r/4),n=r;else{for(;n<r;){let t=Math.min(4096,r-n);le.set(e.subarray(n,n+t)),ee(de,ue,t>>>2),n+=t}ue.fill(0)}}let r=t-t%16;for(;n<r;n+=16)te(de,me(e,n),me(e,n+4),me(e,n+8),me(e,n+12));let i=t-r;if(i>0){ce.fill(0,0,4);for(let t=0;t<i;t++)se[t]=e[r+t];te(de,me(se,0),me(se,4),me(se,8),me(se,12))}}function ve(e,t,n,r,i){let a=t?t.length:0,o=D&&(e.length>=128||a>=128);if(i){for(let e=0;e<4;e++)fe[e]=me(i,16+e*4)>>>0;ne(de,me(i,0),me(i,4),me(i,8),me(i,12),o)}else z(B,re,ie,ce,0),fe[0]=ce[4],fe[1]=ce[5],fe[2]=ce[6],fe[3]=ce[7],ne(de,ce[0]|0,ce[1]|0,ce[2]|0,ce[3]|0,o);a>0&&V(t),e.length>0&&V(e),te(de,a|0,Math.floor(a/4294967296)|0,e.length|0,Math.floor(e.length/4294967296)|0),function(e,t,n,r){R(e,0);let i=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=e[5],u=i+5,d=u>>>22;u&=4194303;let f=a+d;d=f>>>22,f&=4194303;let p=o+d;d=p>>>22,p&=4194303;let m=s+d;d=m>>>22,m&=4194303;let h=c+d;d=h>>>22,h&=4194303;let g=l+d;d=g>>>20,g&=0xfffff;let _=-d,v=~_;i=i&v|u&_,a=a&v|f&_,o=o&v|p&_,s=s&v|m&_,c=c&v|h&_,l=l&v|g&_;let y=0;for(let e=0;e<4;e++){y=(e===0?(i|a<<22)>>>0:e===1?(a>>>10|o<<12)>>>0:e===2?(o>>>20|s<<2|c<<24)>>>0:(c>>>8|l<<14)>>>0)+t[e]+Math.floor(y*23283064365386963e-26);let u=y|0;n[r+e*4]=u,n[r+e*4+1]=u>>>8,n[r+e*4+2]=u>>>16,n[r+e*4+3]=u>>>24}}(de,fe,n,r)}function ye(e){re.fill(0),ie.fill(0),ae.fill(0),ce.fill(0),de.fill(0),fe.fill(0),e&&pe.fill(0)}function be(e){return e===void 0?void 0:T(e,void 0,`AAD`).subarray(0,e.length)}var H=e({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},function(e){return(t,n,r,...i)=>(M(i,!0),{encrypt(i,a){let o=be(r),s=i.length;he(s);let c=I(s+16,a,t,n,o),l=c.subarray(0,s);try{ge(t,n,e);let r=i;return a&&A(i,l)&&i.byteOffset<l.byteOffset&&(l.set(i),r=l),_e(r,l),ve(l,o,c,s),c}finally{ye(!1)}},decrypt(i,a){let o=be(r),s=i.length-16;he(s);let c=I(s,a,t,n),l=i.subarray(0,s),u=i.subarray(s);try{if(ge(t,n,e),ve(l,o,pe,0),!j(u,pe))throw Error(`invalid tag`);let r=l;return a&&A(l,c)&&l.byteOffset<c.byteOffset&&(c.set(l),r=c),_e(r,c),c}finally{ye(!0)}}})}(!0));function xe(e){return e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&`BYTES_PER_ELEMENT`in e&&e.BYTES_PER_ELEMENT===1}var U=e=>e?`"${e}" `:``,Se=(e,t)=>Object.prototype.hasOwnProperty.call(e,t);function Ce(e,t=``){if(typeof e!=`number`)throw TypeError(U(t)+`expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(U(t)+`expected integer >= 0, got `+e);return e}function we(e,t=`outputLen`){if(Ce(e,t),e>=2**29)throw RangeError(U(t)+`expected fewer than 2^29 bytes`);return e}function Te(e,t=``){if(typeof e!=`boolean`)throw TypeError(U(t)+`expected boolean, got type=`+typeof e);return e}function Ee(e,t,n=``){if(xe(e)&&(t===void 0||e.length===t))return e;t!==void 0&&Ce(t,`length`);let r=xe(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=U(n)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)}var et=(e,t)=>{if(typeof e!=`object`||!e||Array.isArray(e)||Object.prototype.toString.call(e)!==`[object Object]`)throw TypeError(U(t===`object`?``:t)+`expected object, got type=`+typeof e)},tt=(e,t)=>{if(et(e,t),ArrayBuffer.isView(e))throw TypeError(`"${t}" expected object, got ArrayBuffer view`);if(Se(e,`__proto__`))throw TypeError(`"${t}.__proto__" is not allowed`)};function nt(e,t=!0){if(t!==!0&&t!==!1)throw TypeError(`"checkFinished" expected boolean, got type=`+typeof t);if(e.destroyed)throw Error(`hash was destroyed`);if(t&&e.finished)throw Error(`digest() was already called`)}function rt(e,t){Ee(e,void 0,`output`);let n=t.outputLen;if(!(e.length>=n))throw RangeError(`"output" expected length >= `+n)}function it(...e){for(let t=0;t<e.length;t++)e[t].fill(0)}function at(e){return new DataView(e.buffer,e.byteOffset,e.byteLength)}function ot(e){return e<<24&0xff000000|e<<8&0xff0000|e>>>8&65280|e>>>24&255}var t=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68?e=>e:function(e){for(let t=0;t<e.length;t++)e[t]=ot(e[t]);return e},st=typeof Uint8Array.from([]).toHex==`function`&&typeof Uint8Array.fromHex==`function`,ct=Array.from({length:256},(e,t)=>t.toString(16).padStart(2,`0`));function lt(e){if(Ee(e),st)return e.toHex();let t=[],n=``;for(let r of e)t.push(ct[r]),t.length===4096&&(n+=t.join(``),t.length=0);return n+t.join(``)}function ut(e){return e>=48&&e<=57?e-48:e>=65&&e<=70?e-55:e>=97&&e<=102?e-87:void 0}function dt(e){if(typeof e!=`string`)throw TypeError(`hex string expected, got `+typeof e);if(st)try{return Uint8Array.fromHex(e)}catch(e){throw e instanceof SyntaxError?RangeError(e.message):e}let t=e.length,n=t/2;if(t%2)throw RangeError(`hex string expected, got unpadded hex of length `+t);let r=new Uint8Array(n);for(let t=0,i=0;t<n;t++,i+=2){let n=ut(e.charCodeAt(i)),a=ut(e.charCodeAt(i+1));if(n===void 0||a===void 0){let t=e[i]+e[i+1];throw RangeError(`hex string expected, got non-hex character "`+t+`" at index `+i)}r[t]=n*16+a}return r}function ft(e){var t;let n=globalThis;if(typeof((t=n.scheduler)==null?void 0:t.yield)==`function`){let t=n.scheduler.yield();return e&&t.catch(e),t}return new Promise(e=>n.setTimeout(e,0))}async function pt(e,t,n,r){if(Ce(e,`iters`),Ce(t,`tick`),typeof n!=`function`)throw TypeError(`callback must be a function`);let i=Date.now();for(let a=0;a<e;a++){n(a);let e=Date.now()-i;e>=0&&e<t||(await ft(r),i=Date.now())}}function mt(e,t=``){return typeof e==`string`?function(e){if(typeof e!=`string`)throw TypeError(`string expected`);let t=new TextEncoder().encode(e);try{return new Uint8Array(t)}finally{it(t)}}(e):Ee(e,void 0,t)}function ht(...e){let t=0;for(let n=0;n<e.length;n++){let r=e[n];Ee(r),t+=r.length}let n=new Uint8Array(t);for(let t=0,r=0;t<e.length;t++){let i=e[t];n.set(i,r),r+=i.length}return n}function gt(e,t,n=`opts`,r=[]){tt(e,`defaults`),t!==void 0&&tt(t,n);let i=Object.assign(Object.create(null),e,t);if(t===void 0)return i;let a=Object.getPrototypeOf(t);if((a===Object.prototype||a===null)&&Object.getOwnPropertyNames(t).length===Object.keys(t).length)return i;for(let n of r.concat(Object.keys(e)))if(Se(t,n))Object.prototype.propertyIsEnumerable.call(t,n)||(i[n]=t[n]);else if(n in t){for(let e=a;e!==null;e=Object.getPrototypeOf(e))if(Se(e,n)){if(e===Object.prototype)break;throw TypeError(`"${n}" option must be an own property`)}}return i}function _t(e,t,n,r=!1){let i=Uint8Array.prototype,a=Object.getPrototypeOf,o=ArrayBuffer.isView,s=Object.prototype.hasOwnProperty,c=Object.getOwnPropertyDescriptor(a(i),Symbol.toStringTag).get;return Object.freeze(Object.assign((l,u)=>r&&u!==void 0||!o(l)||a(l)!==i||c.call(l)!==`Uint8Array`||s.call(l,`length`)||s.call(l,`buffer`)||s.call(l,`byteOffset`)||s.call(l,`byteLength`)||l.length>t?e(l,u):n(l,l.length),e))}function n(e,t){return function(e,t,n){let r=t(void 0);return e.outputLen=r.outputLen,e.blockLen=r.blockLen,e.canXOF=r.canXOF,e.create=e=>t(e),n&&Object.assign(e,n),Object.freeze(e)}((t,n)=>{let r=e(n);try{return r.update(t).digest()}catch(e){throw r.destroy(),e}},e,t)}var yt=class{constructor(e,t){if(W(this,`oHash`,void 0),W(this,`iHash`,void 0),W(this,`blockLen`,void 0),W(this,`outputLen`,void 0),W(this,`canXOF`,!1),W(this,`finished`,!1),W(this,`destroyed`,!1),function(e){if(typeof e!=`function`||typeof e.create!=`function`)throw TypeError(`expected hash wrapped by utils.createHasher`);if(Object.prototype.hasOwnProperty.call(e,`tupleMode`)&&e.tupleMode)throw TypeError(`expected a byte-stream hash`);if(Ce(e.outputLen),Ce(e.blockLen),e.outputLen<1||e.blockLen<1)throw Error(`hash blockLen / outputLen must be >= 1`)}(e),Ee(t,void 0,`key`),this.iHash=e.create(),typeof this.iHash.update!=`function`)throw Error(`expected Hash instance`);this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let n=this.blockLen,r=new Uint8Array(n),i,a;try{if(t.length>n){let n=e.create();try{i=new Uint8Array(we(n.outputLen)),n.update(t).digestInto(i)}finally{n.destroy()}}r.set(i??t);for(let e=0;e<r.length;e++)r[e]^=54;this.iHash.update(r),this.oHash=a=e.create();for(let e=0;e<r.length;e++)r[e]^=106;a.update(r)}catch(e){throw this.iHash.destroy(),a==null||a.destroy(),e}finally{it(r),i&&it(i)}}update(e){return nt(this),this.iHash.update(e),this}digestInto(e){nt(this),rt(e,this),this.finished=!0;let t=e.subarray(0,this.outputLen);this.iHash.digestInto(t),this.oHash.update(t),this.oHash.digestInto(t),this.destroy()}digest(){return nt(this),function(e){let t;try{return t=new Uint8Array(we(e.outputLen)),e.digestInto(t),t}catch(n){throw t&&it(t),e.destroy(),n}}(this)}_cloneInto(e){let t=e;e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:n,iHash:r,finished:i,destroyed:a,blockLen:o,outputLen:s,canXOF:c}=this;return e=e,e.finished=i,e.destroyed=a,e.blockLen=o,e.outputLen=s,e.canXOF=c,e.oHash=n._cloneInto(t==null?void 0:t.oHash),e.iHash=r._cloneInto(t==null?void 0:t.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},bt=(()=>{let e=((e,t,n)=>function(e,t){try{return we(e.outputLen),e.update(t).digest()}catch(t){throw e.destroy(),t}}(new yt(e,t),n));return e.create=(e,t)=>new yt(e,t),e})(),xt=e=>e/2**32|0,St=e=>e>>>0,Ct=class{constructor(e,t,n,r){W(this,`blockLen`,void 0),W(this,`outputLen`,void 0),W(this,`canXOF`,!1),W(this,`padOffset`,void 0),W(this,`isLE`,void 0),W(this,`buffer`,void 0),W(this,`view`,void 0),W(this,`finished`,!1),W(this,`length`,0),W(this,`pos`,0),W(this,`destroyed`,!1),Ce(e,`blockLen`),Ce(t,`outputLen`),Ce(n,`padOffset`),Te(r,`isLE`),this.blockLen=e,this.outputLen=t,this.padOffset=n,this.isLE=r,this.buffer=new Uint8Array(e),this.view=at(this.buffer)}update(e){nt(this),Ee(e);let{view:t,buffer:n,blockLen:r}=this,i=e.length,a=!1;for(let o=0;o<i;){let s=Math.min(r-this.pos,i-o);if(s===r){if(i-o<2*r&&e.byteLength-o>=r){n.set(i===r?e:e.subarray(o,o+r)),this.process(t,0),n.fill(0),o+=r,a=!0;continue}let s=at(e);for(;r<=i-o;o+=r)this.process(s,o);a=!0}else n.set(o===0&&s===i?e:e.subarray(o,o+s),this.pos),this.pos+=s,o+=s,this.pos===r&&(this.process(t,0),this.pos=0,a=!0)}return this.length+=e.length,a&&this.roundClean(),this}digestInto(e){nt(this),rt(e,this),this.finished=!0;let{buffer:t,view:n,blockLen:r,isLE:i}=this,{pos:a}=this;t[a++]=128,t.fill(0,a),this.padOffset>r-a&&(this.process(n,0),t.fill(0)),function(e,t,n,r){let i=xt(n),a=St(n);e.setUint32(t,r?a:i,r),e.setUint32(t+4,r?i:a,r)}(n,r-8,this.length*8,i),this.process(n,0),this.roundClean();let o=this.outputLen,s=o/4,c=this.get();if(o%4||s>c.length)throw Error(`invalid outputLen`);for(let t=0,n=0;t<s;t++,n+=4){let r=c[t];i?(e[n]=r,e[n+1]=r>>>8,e[n+2]=r>>>16,e[n+3]=r>>>24):(e[n]=r>>>24,e[n+1]=r>>>16,e[n+2]=r>>>8,e[n+3]=r)}}digest(){let{buffer:e,outputLen:t}=this;this.digestInto(e);let n=e.slice(0,t);return this.destroy(),n}_cloneIntoMeta(e){let{buffer:t,length:n,finished:r,destroyed:i,pos:a}=this;return e.destroyed=i,e.finished=r,e.length=n,e.pos=a,a&&e.buffer.set(t),e}clone(){return this._cloneInto()}};function r(e,t,n){let r=0;for(let n=2,i=0;i<e.length;n++){let a=2;for(;n%a;)a++;if(a===n){let a=t(n)%1*2**32|0;e[i++]=a,r=(r<<5)-r+a|0}}if(r!==n)throw Error(`invalid SHA2 constants`);return e}var Tt=r(new Uint32Array(8),Math.sqrt,-0x5a65adff),Et=r(new Int32Array(64),Math.cbrt,-366505483),en=new Int32Array(new ArrayBuffer(64)),tn=!1;function nn(e,t,n){e[t]=n>>>24,e[t+1]=n>>>16,e[t+2]=n>>>8,e[t+3]=n}var rn=new Int32Array(8);function an(e,t){let n=e[0],r=e[1],i=e[2],a=e[3],o=e[4],s=e[5],c=e[6],l=e[7],u=0,d=0;for(let e=0;e<64;e+=2){let f=e&15,p=t[f];if(e>=16){let e=t[f+1&15],n=t[f+14&15];p=(p+((e>>>7|e<<25)^(e>>>18|e<<14)^e>>>3)|0)+(t[f+9&15]+((n>>>17|n<<15)^(n>>>19|n<<13)^n>>>10)|0)|0,t[f]=p}u=((l+Et[e]|0)+p|0)+(c^o&(s^c))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,d=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,l=c,c=s,s=o,o=a+u|0,a=i,i=r,r=n,n=u+d|0;let m=e+1&15,h=t[m];if(e>=16){let e=t[m+1&15],n=t[m+14&15];h=(h+((e>>>7|e<<25)^(e>>>18|e<<14)^e>>>3)|0)+(t[m+9&15]+((n>>>17|n<<15)^(n>>>19|n<<13)^n>>>10)|0)|0,t[m]=h}u=((l+Et[e+1]|0)+h|0)+(c^o&(s^c))|0,u=u+((o>>>6|o<<26)^(o>>>11|o<<21)^(o>>>25|o<<7))|0,d=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,l=c,c=s,s=o,o=a+u|0,a=i,i=r,r=n,n=u+d|0}e[0]=n+e[0]|0,e[1]=r+e[1]|0,e[2]=i+e[2]|0,e[3]=a+e[3]|0,e[4]=o+e[4]|0,e[5]=s+e[5]|0,e[6]=c+e[6]|0,e[7]=l+e[7]|0}function on(e,t,n,r,i,a){a.set(n);for(let n=0;;n+=64){let r=Math.min(64,Math.max(0,t-n)),o=0;for(;o+4<=r;o+=4){let t=n+o;i[o>>>2]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3]}for(let e=o>>>2;e<16;e++)i[e]=0;let s=0,c=24;for(;o<r;o++,c-=8)s|=e[n+o]<<c;t>=n&&r<64&&(i[o>>>2]=s|128<<c);let l=t-n<56;if(l&&(i[15]=t*8),an(a,i),l)break}let o=new Uint8Array(r);for(let e=0;e<r;e+=4)nn(o,e,a[e>>>2]);return o}var sn=class extends Ct{constructor(e,t){super(64,e,8,!1),W(this,`S`,void 0);let n=new Int32Array(8);n.set(t),this.S=n}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,t){for(let n=0;n<16;n++,t+=4)en[n]=e.getInt32(t,!1);an(this.S,en)}roundClean(){for(let e=0;e<16;e++)en[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},cn=class extends sn{constructor(){super(32,Tt)}},ln=function(e,t){let n=e.outputLen;return _t(e,119,(e,r)=>function(e,t,n,r){let i=!tn,a=i?en:new Int32Array(16),o=i?rn:new Int32Array(8);i&&(tn=!0);try{return on(e,t,n,r,a,o)}finally{for(let e=0;e<16;e++)a[e]=0;for(let e=0;e<8;e++)o[e]=0;i&&(tn=!1)}}(e,r,t,n))}(n(()=>new cn,{oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,1])}),Tt),un=t,dn=n(()=>new cn);function fn(e,t,n,r){let i=mt(e,`password`);try{let e=mt(t,`salt`);try{let t=r??new Uint8Array(n),{iHash:a,oHash:o,outputLen:s}=bt.create(dn,i),c=new Uint8Array(s),l=new Uint8Array(4),u=at(l),d=a._cloneInto().update(e),f=o._cloneInto();a._cloneInto,o._cloneInto;for(let e=1,r=0;r<n;e++,r+=s){let n=t.subarray(r,r+s);u.setInt32(0,e,!1),d._cloneInto(f).update(l).digestInto(c),o._cloneInto(f).update(c).digestInto(c),n.set(c.subarray(0,n.length))}return a.destroy(),o.destroy(),d.destroy(),f.destroy(),it(c),t}finally{typeof t==`string`&&it(e)}}finally{typeof e==`string`&&it(i)}}var pn=0x40000800;function mn(e,t,n,r,i){let a=r,o=r+16*i,s=t+(2*i-1)*16,c=e[s],l=e[s+1],u=e[s+2],d=e[s+3],f=e[s+4],p=e[s+5],m=e[s+6],h=e[s+7],g=e[s+8],_=e[s+9],v=e[s+10],y=e[s+11],b=e[s+12],x=e[s+13],S=e[s+14],C=e[s+15];for(let r=0;r<2*i;r++){c^=e[t],l^=e[t+1],u^=e[t+2],d^=e[t+3],f^=e[t+4],p^=e[t+5],m^=e[t+6],h^=e[t+7],g^=e[t+8],_^=e[t+9],v^=e[t+10],y^=e[t+11],b^=e[t+12],x^=e[t+13],S^=e[t+14],C^=e[t+15],t+=16;let i=c,s=l,w=u,T=d,E=f,D=p,O=m,k=h,A=g,j=_,M=v,N=y,P=b,F=x,I=S,L=C;for(let e=0;e<4;e++){{let e=i+P|0;E^=e<<7|e>>>25}{let e=E+i|0;A^=e<<9|e>>>23}{let e=A+E|0;P^=e<<13|e>>>19}{let e=P+A|0;i^=e<<18|e>>>14}{let e=D+s|0;j^=e<<7|e>>>25}{let e=j+D|0;F^=e<<9|e>>>23}{let e=F+j|0;s^=e<<13|e>>>19}{let e=s+F|0;D^=e<<18|e>>>14}{let e=M+O|0;I^=e<<7|e>>>25}{let e=I+M|0;w^=e<<9|e>>>23}{let e=w+I|0;O^=e<<13|e>>>19}{let e=O+w|0;M^=e<<18|e>>>14}{let e=L+N|0;T^=e<<7|e>>>25}{let e=T+L|0;k^=e<<9|e>>>23}{let e=k+T|0;N^=e<<13|e>>>19}{let e=N+k|0;L^=e<<18|e>>>14}{let e=i+T|0;s^=e<<7|e>>>25}{let e=s+i|0;w^=e<<9|e>>>23}{let e=w+s|0;T^=e<<13|e>>>19}{let e=T+w|0;i^=e<<18|e>>>14}{let e=D+E|0;O^=e<<7|e>>>25}{let e=O+D|0;k^=e<<9|e>>>23}{let e=k+O|0;E^=e<<13|e>>>19}{let e=E+k|0;D^=e<<18|e>>>14}{let e=M+j|0;N^=e<<7|e>>>25}{let e=N+M|0;A^=e<<9|e>>>23}{let e=A+N|0;j^=e<<13|e>>>19}{let e=j+A|0;M^=e<<18|e>>>14}{let e=L+I|0;P^=e<<7|e>>>25}{let e=P+L|0;F^=e<<9|e>>>23}{let e=F+P|0;I^=e<<13|e>>>19}{let e=I+F|0;L^=e<<18|e>>>14}}let R=r&1?o:a;c=c+i|0,n[R]=c,l=l+s|0,n[R+1]=l,u=u+w|0,n[R+2]=u,d=d+T|0,n[R+3]=d,f=f+E|0,n[R+4]=f,p=p+D|0,n[R+5]=p,m=m+O|0,n[R+6]=m,h=h+k|0,n[R+7]=h,g=g+A|0,n[R+8]=g,_=_+j|0,n[R+9]=_,v=v+M|0,n[R+10]=v,y=y+N|0,n[R+11]=y,b=b+P|0,n[R+12]=b,x=x+F|0,n[R+13]=x,S=S+I|0,n[R+14]=S,C=C+L|0,n[R+15]=C,r&1?o+=16:a+=16}}function hn(e,t,n){var r;let{N:i,r:a,p:o,dkLen:s,asyncTick:c,maxmem:l,onProgress:u}=gt({dkLen:32,asyncTick:10,maxmem:pn},n,`opts`,[`N`,`r`,`p`,`onProgress`]);if(Ce(i,`N`),Ce(a,`r`),Ce(o,`p`),Ce(s,`dkLen`),Ce(c,`asyncTick`),Ce(l,`maxmem`),u!==void 0&&typeof u!=`function`)throw TypeError(`"onProgress" must be a function`);if(a<1)throw Error(`"r" expected integer >= 1`);let d=128*a,f=d/4,p=2**32;if(i<=1||i&i-1||i>p)throw Error(`"N" expected a power of 2, and 2^1 <= N <= 2^32`);if(o<1||o>(p-1)*32/d)throw Error(`"p" expected integer 1..((2^32 - 1) * 32) / (128 * r)`);if(s<1||s>(p-1)*32)throw RangeError(`"dkLen" expected integer 1..(2^32 - 1) * 32`);we(s,`dkLen`);let m=d*(i+o+1);if(m>l)throw RangeError(`"maxmem" limit was hit: memUsed(128*r*(N+p+1))=`+m+`, maxmem=`+l);if(s>l)throw RangeError(`"maxmem" limit was hit: dkLen=`+s+`, maxmem=`+l);let h=mt(e,`password`);typeof t!=`string`&&Ee(t,void 0,`salt`);let g=typeof e==`string`?h:function(e){return Uint8Array.from(Ee(e))}(h),_,v,y;try{let e=new Uint8Array(d*o);_=e,fn(g,t,e.length,e),v=new Int32Array(f*i),y=new Int32Array(f)}catch(e){throw it(g),_&&it(_),e}let b=(r=_,new Int32Array(r.buffer,r.byteOffset,Math.floor(r.byteLength/4))),x;if(u){let e=2*i*o,t=Math.max(Math.floor(e/1e4),1),n=0;x=()=>{if(n++,u&&(!(n%t)||n===e))try{u(n/e)}catch(e){throw it(_,v,y,g),e}}}return{N:i,r:a,p:o,dkLen:s,blockSize32:f,V:v,B32:b,B:_,tmp:y,pwd:g,blockMixCb:x,asyncTick:c}}function gn(e,t,n,r,i){try{return fn(e,n,t)}finally{it(n,r,i,e)}}async function _n(e,t,n){let{N:r,r:i,p:a,dkLen:o,blockSize32:s,V:c,B32:l,B:u,tmp:d,pwd:f,blockMixCb:p,asyncTick:m}=hn(e,t,n),h=()=>it(u,c,d,f);un(l);let g=r-1;for(let e=0;e<a;e++){let t=s*e;for(let e=0;e<s;e++)c[e]=l[t+e];let n=0;await pt(r-1,m,()=>{mn(c,n,c,n+=s,i),p&&p()},h),mn(c,(r-1)*s,l,t,i),p&&p();let a=l,o=t,u=d,f=0;await pt(r,m,()=>{let e=((a[o+s-16]&g)>>>0)*s;for(let t=0;t<s;t+=8){let n=o+t,r=e+t;a[n]^=c[r],a[n+1]^=c[r+1],a[n+2]^=c[r+2],a[n+3]^=c[r+3],a[n+4]^=c[r+4],a[n+5]^=c[r+5],a[n+6]^=c[r+6],a[n+7]^=c[r+7]}mn(a,o,u,f,i);let t=a;a=u,u=t;let n=o;o=f,f=n,p&&p()},h)}return un(l),gn(f,o,u,c,d)}var vn=new TextEncoder,yn=new TextDecoder;function bn(e){return crypto.getRandomValues(new Uint8Array(e))}function xn(e){return e.replace(/[۰-۹]/g,e=>String(e.charCodeAt(0)-1776)).replace(/[٠-٩]/g,e=>String(e.charCodeAt(0)-1632)).replace(/\D/g,``)}function Sn(e,t=``){let n=function(e,t,n){let{N:r,r:i,p:a,dkLen:o,blockSize32:s,V:c,B32:l,B:u,tmp:d,pwd:f,blockMixCb:p}=hn(e,t,n);un(l);let m=r-1;for(let e=0;e<a;e++){let t=s*e;for(let e=0;e<s;e++)c[e]=l[t+e];for(let e=0,t=0;e<r-1;e++)mn(c,t,c,t+=s,i),p&&p();mn(c,(r-1)*s,l,t,i),p&&p();let n=l,a=t,o=d,u=0;for(let e=0;e<r;e++){let e=((n[a+s-16]&m)>>>0)*s;for(let t=0;t<s;t+=8){let r=a+t,i=e+t;n[r]^=c[i],n[r+1]^=c[i+1],n[r+2]^=c[i+2],n[r+3]^=c[i+3],n[r+4]^=c[i+4],n[r+5]^=c[i+5],n[r+6]^=c[i+6],n[r+7]^=c[i+7]}mn(n,a,o,u,i);let t=n;n=o,o=t;let r=a;a=u,u=r,p&&p()}}return un(l),gn(f,o,u,c,d)}(vn.encode(t?`${e}|${t}`:e),vn.encode(`takhteh-nard room 1`),{N:8192,r:8,p:1,dkLen:48});return{topic:lt(n.subarray(0,16)),key:n.slice(16)}}function Cn(e,t){if(t.length<40)return null;try{return H(e,t.subarray(0,24)).decrypt(t.subarray(24))}catch{return null}}function wn(e,t){let n=Cn(e,t);try{return n&&JSON.parse(yn.decode(n))}catch{return null}}var Tn=()=>lt(bn(16)),En=e=>lt(ln(dt(e)));function er(e,t,n=0){let r=[];for(let i=0;r.length<2;i++)for(let a of ln(vn.encode(`${e}|${t}|${n}|${i}`)))a<252&&r.length<2&&r.push(a%6+1);return[r[0],r[1]]}var tr=(e=8)=>Array.from(crypto.getRandomValues(new Uint8Array(e)),e=>`abcdefghijkmnpqrstuvwxyz23456789`[e&31]).join(``),nr=[900,1600,2500,4e3,6e3,8e3],rr=7e3,ir=22e3,ar=class{constructor(e,t,n){W(this,`carrier`,void 0),W(this,`lock`,void 0),W(this,`s`,void 0),W(this,`onMessage`,()=>{}),W(this,`onStranger`,()=>!1),W(this,`onPresence`,()=>{}),W(this,`onRefused`,()=>{}),W(this,`onSave`,()=>{}),W(this,`here`,!1),W(this,`timer`,void 0),W(this,`heard`,0),W(this,`spoke`,0),W(this,`tries`,0),W(this,`nextTry`,0),W(this,`hi`,null),W(this,`due`,!1),W(this,`closed`,!1),W(this,`sent`,0),this.carrier=e,this.lock=t,this.s=n,e.onData=(e,t)=>this.take(e,t),this.timer=setInterval(()=>this.tick(),300)}introduce(e){this.hi=e,this.nextTry=0,this.tries=0,this.tick()}send(e){this.s.out.push([++this.s.n,e]),this.tries=0,this.soon()}rebind(e,t){Object.assign(this.s,{epoch:tr(5),n:0,out:[],peer:e,peerEpoch:t,seen:0})}soon(){this.due||(this.due=!0,queueMicrotask(()=>{this.due=!1,this.closed||this.flush()}))}flush(){let{s:e}=this;if(!e.peer)return;this.onSave();let t={f:e.id,e:e.epoch,t:e.peer};e.peerEpoch&&(t.a=e.seen,t.ae=e.peerEpoch),e.out.length&&(t.m=e.out.slice(0,12),this.sent=t.m[t.m.length-1][0]),this.put(t);let n=Date.now();this.nextTry=n+nr[Math.min(this.tries++,nr.length-1)]}put(e){this.spoke=Date.now(),this.carrier.send(((e,t)=>function(e,t){let n=bn(24);return ht(n,H(e,n).encrypt(t))}(e,vn.encode(JSON.stringify(t))))(this.lock.key,e))}tick(){let e=Date.now(),{s:t}=this;t.peer?(this.here&&e-this.heard>ir&&(this.here=!1,this.onPresence(!1)),(t.out.length?e>=this.nextTry:e-this.spoke>rr)&&this.flush()):this.hi!==null&&e>=this.nextTry&&(this.nextTry=e+1500,this.put({f:t.id,e:t.epoch,hi:this.hi}))}take(e,t){var n;let r=wn(this.lock.key,e);if(this.closed||!r||typeof r!=`object`||typeof r.f!=`string`||typeof r.e!=`string`)return;let{s:i}=this;if(!(r.f===i.id||r.t&&r.t!==i.id)){if(r.no)i.peer||this.onRefused();else{if(r.f!==i.peer||r.hi!==void 0&&r.e!==i.peerEpoch){if(r.hi!==void 0){if(this.hi!==null&&!i.peer)return;if(i.peer&&r.f!==i.peer&&this.here)return this.put({f:i.id,e:i.epoch,t:r.f,no:1});if(!this.onStranger(r.hi))return;this.rebind(r.f,r.e),this.meet(t),this.soon();return}if(i.peer||this.hi===null||!r.t)return;i.peer=r.f,i.peerEpoch=r.e,i.seen=0,this.hi=null}if(r.hi!==void 0)return this.s.out.length&&Date.now()>this.nextTry-500&&this.soon(),this.meet(t);if(r.e!==i.peerEpoch){if(i.peerEpoch!==null&&i.seen>0)return;i.peerEpoch=r.e,i.seen=0}if(r.bye)this.heard=0,this.here&&(this.here=!1,this.onPresence(!1));else{if(this.meet(t),r.ae===i.epoch&&r.a!==void 0){let e=i.out.length;for(;i.out.length&&i.out[0][0]<=r.a;)i.out.shift();i.out.length<e&&(this.tries=0,i.out.length&&i.out[0][0]>this.sent&&this.soon())}if((n=r.m)!=null&&n.length){for(let[e,t]of r.m)if(e===i.seen+1&&(i.seen=e,this.onMessage(t),this.closed))return;this.soon()}}}}}meet(e){let t=Date.now();e.heard=t;let n=t-this.heard>4e3;this.heard=t,this.here||(this.here=!0,this.onPresence(!0)),n&&this.s.out.length&&this.soon()}away(){let{s:e}=this;e.peer&&!this.closed&&this.put({f:e.id,e:e.epoch,t:e.peer,bye:1})}nudge(){this.tries=0,this.s.peer?this.soon():this.nextTry=0}close(){this.closed=!0,clearInterval(this.timer)}},or=e=>({name:String((e==null?void 0:e.name)??``).replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,``).trim().slice(0,20)||`دوست`,avatar:Math.abs(Number(e==null?void 0:e.avatar)|0)%16}),sr=(e,t,n)=>({v:1,code:e,...n?{key:n}:{},side:0,me:t,foe:null,cfg:null,round:0,log:[],inbox:[],chan:{id:tr(),epoch:tr(5),n:0,out:[],peer:null,peerEpoch:null,seen:0},joint:{},mine:Tn(),got:null,asked:!1,promise:null,gave:null,again:[!1,!1],at:Date.now()}),cr=(e,t,n,r=``)=>({...sr(e,t,r),cfg:n}),lr=(e,t,n=``)=>({...sr(e,t,n),side:1}),ur=class extends Error{},dr=class{constructor(e,t){W(this,`s`,void 0),W(this,`onStart`,()=>{}),W(this,`onPresence`,()=>{}),W(this,`onSay`,()=>{}),W(this,`onClip`,()=>{}),W(this,`onAgain`,()=>{}),W(this,`onRefused`,()=>{}),W(this,`onGiveUp`,()=>{}),W(this,`onFoul`,()=>{}),W(this,`save`,()=>{}),W(this,`lock`,void 0),W(this,`chan`,void 0),W(this,`wake`,[]),W(this,`closed`,!1),W(this,`state`,null),this.s=t,this.lock=Sn(t.code,t.key),this.chan=new ar(e(this.lock),this.lock,t.chan),this.chan.onSave=()=>this.keep(),this.chan.onMessage=e=>this.hear(e),this.chan.onPresence=e=>this.onPresence(e),this.chan.onRefused=()=>this.onRefused(),this.chan.onStranger=e=>this.seat(e),t.cfg?this.state=t.log.reduce(y,m(t.cfg)):this.chan.introduce({...t.me})}get playing(){return!!this.s.foe&&!!this.s.cfg}get here(){return this.chan.here}keep(){this.s.at=Date.now(),this.save(this.s)}say(e){this.chan.send(e)}seat(e){let{s:t}=this;return t.cfg?(t.foe=or(e),queueMicrotask(()=>{this.settle(),this.fresh(),this.say({t:`sync`,v:1,cfg:t.cfg,side:wt(t.side),who:t.me,round:t.round,log:t.log}),this.promise(),this.tell(),this.onStart(),this.rouse()}),!0):!1}fresh(){Object.assign(this.s,{joint:{},got:null,promise:null,gave:null,asked:!1,again:[!1,!1]})}settle(){let{s:e}=this;e.inbox.length&&(e.log.push(...e.inbox.map(e=>e.e)),e.inbox=[],this.state=e.log.reduce(y,m(e.cfg)))}promise(){this.say({t:`c`,c:En(this.s.mine)})}hear(e){try{this.take(e)}catch(e){this.onFoul(e)}}take(e){let{s:t}=this;switch(e.t){case`sync`:if(e.v!==1)throw new ur(`version`);t.cfg={target:Math.min(25,Math.max(1,e.cfg.target|0)),noHitRun:!!e.cfg.noHitRun,tripleMars:!!e.cfg.tripleMars,cube:!!e.cfg.cube},t.side=e.side===0?0:1,t.foe=or(e.who),t.round=e.round|0,t.log=e.log,t.inbox=[],this.fresh(),this.state=t.log.reduce(y,m(t.cfg)),this.promise(),this.tell(),this.onStart();break;case`c`:t.promise=e.c,this.give();break;case`ask`:t.asked=!0,this.give();break;case`x`:t.got=e.x;break;case`jc`:this.joint(e.k).promise=e.c,this.disclose(e.k);break;case`jr`:{let t=this.joint(e.k);if(!t.promise||En(e.r)!==t.promise)throw new ur(`opening secret does not match its promise`);t.theirs=e.r;break}case`ev`:if(e.e.t===`resign`){if(e.e.side!==wt(t.side))throw new ur(`resigned for the wrong side`);this.finish(e.e,e.l);break}if(e.e.t===`roll`){if(!e.r||!t.promise||!t.gave||En(e.r)!==t.promise)throw new ur(`a throw without its promise`);let[n,r]=er(e.r,t.gave);if(e.e.d[0]!==n||e.e.d[1]!==r)throw new ur(`dice do not match the secrets`);t.promise=t.gave=null,t.asked=!1}t.inbox.push({e:e.e,g:e.g});break;case`say`:this.onSay(String(e.s).slice(0,60));break;case`clip`:this.onClip(String(e.id).slice(0,40));break;case`again`:e.round===t.round+1&&(t.again[1]=!0,this.onAgain(),this.restart())}this.rouse()}finish(e,t){let{s:n}=this,r=[...n.log,...n.inbox.map(e=>e.e)].slice(0,t),i=r.reduce(y,m(n.cfg));r.length<t&&i.phase===`over`&&(r.push({t:`next`}),i=y(i,{t:`next`})),r.push(e),y(i,e),n.inbox=[],this.onGiveUp(r)}joint(e){return this.s.joint[e]??={mine:Tn()}}get opening(){var e;return`${this.s.round}.${((e=this.state)==null?void 0:e.games)??0}`}tell(){if(!this.state||this.state.phase!==`open`)return;let e=this.opening,t=this.joint(e);t.told||(t.told=!0,this.say({t:`jc`,k:e,c:En(t.mine)}),this.disclose(e))}disclose(e){let t=this.joint(e);t.promise&&t.told&&this.say({t:`jr`,k:e,r:t.mine})}give(){let{s:e,state:t}=this;t&&e.promise&&!e.gave&&t.phase===`roll`&&t.turn!==e.side&&(!e.cfg.cube||e.asked)&&(e.gave=Tn(),this.say({t:`x`,x:e.gave}))}rouse(){for(let e of this.wake.splice(0))e()}async until(e){for(;;){let t=e();if(t!=null)return t;if(this.closed)return new Promise(()=>{});await new Promise(e=>this.wake.push(e))}}async roll(e){let{s:t}=this;if(e===null){this.tell();let e=this.opening,n=await this.until(()=>{var n;return(n=t.joint[e])==null?void 0:n.theirs}),r=t.joint[e].mine,i=0;for(let e=t.log.length-1;e>=0&&t.log[e].t===`open`;e--)i++;return t.side===0?er(r,n,i):er(n,r,i)}return t.cfg.cube&&!t.got&&this.say({t:`ask`}),er(t.mine,await this.until(()=>t.got))}send(e){let{s:t}=this,n={t:`ev`,e,g:this.state.games,l:t.log.length};e.t===`roll`&&(n.r=t.mine),this.say(n),e.t===`roll`&&(t.mine=Tn(),t.got=null,this.promise())}next(){return this.until(()=>{var e,t;let{inbox:n}=this.s;for(;n.length&&n[0].g<(((e=this.state)==null?void 0:e.games)??0);)n.shift();return(t=n[0])==null?void 0:t.e})}applied(e,t,n){var r;let{s:i}=this;((r=i.inbox[0])==null?void 0:r.e)===e&&i.inbox.shift(),i.log=n.slice(),this.state=t,(t.phase===`over`||t.phase===`end`)&&(i.inbox=i.inbox.filter(e=>e.g>=t.games)),this.tell(),this.give(),this.keep()}talk(e){this.say({t:`say`,s:e})}clip(e){this.say({t:`clip`,id:e})}again(){let{s:e}=this;e.again[0]||(e.again[0]=!0,this.say({t:`again`,round:e.round+1}),this.restart())}restart(){let{s:e}=this;e.again[0]&&e.again[1]&&(e.again=[!1,!1],e.round++,e.log=[],e.inbox=[],e.joint=Object.fromEntries(Object.entries(e.joint).filter(([t])=>t.startsWith(`${e.round}.`))),this.state=m(e.cfg),this.tell(),this.onStart())}nudge(){this.chan.nudge()}away(){this.chan.away()}close(){this.closed||(this.closed=!0,this.keep(),this.chan.away(),this.chan.close())}},fr={khatam:{name:`خاتم شیراز`,mood:`orosi`,coat:[.55,.16],relief:.22,key:`#ffe2b8`,keyPower:3.1,fill:.62,spark:[`#ffc45e`,`#ff5a3a`],chip:[`#5a3219`,`#d8b27a`,`#5c1a18`,`#d9a441`]},modern:{name:`مدرن`,mood:`studio`,coat:[0,.5],relief:.55,key:`#fff1de`,keyPower:3.3,fill:.78,spark:[`#ffb066`,`#ff6b3d`],chip:[`#143a41`,`#b5ab99`,`#a04d2a`,`#d8a85a`]},kashi:{name:`کاشی اصفهان`,mood:`orosi`,coat:[.9,.06],relief:.5,key:`#ffeccc`,keyPower:3,fill:.66,spark:[`#59e6df`,`#ffc14d`],chip:[`#12306a`,`#e6ddc6`,`#17898c`,`#d9a441`]},marble:{name:`مرمر`,mood:`studio`,coat:[.8,.05],relief:.4,key:`#fff3e2`,keyPower:2.5,fill:.66,spark:[`#ffc454`,`#2fbf8a`],chip:[`#cfc9be`,`#c2934f`,`#1f5140`,`#d6a54c`]},leather:{name:`چرم`,mood:`orosi`,coat:[.12,.42],relief:.75,key:`#ffe4c2`,keyPower:3.2,fill:.6,spark:[`#ffc266`,`#ff7a35`],chip:[`#7f4522`,`#bfa273`,`#1f3757`,`#cfa04e`]},neon:{name:`نئون`,mood:`night`,coat:[.6,.06],relief:.3,key:`#c9d6ff`,keyPower:.7,fill:.5,glow:1.5,spark:[`#35e8fb`,`#ff3f8b`],chip:[`#0a0f20`,`#19d3e6`,`#ff2f7d`,`#ffb43c`]},yaghut:{name:`یاقوت`,mood:`jewel`,coat:[.42,.1],relief:.8,key:`#ffeedd`,keyPower:2.9,fill:.7,metal:`#f0bf62`,corner:`#b30b28`,spark:[`#ff4a62`,`#ffd27a`],chip:[`#2a0911`,`#b88a48`,`#8f0a20`,`#f3c566`]},zomorod:{name:`زمرد`,mood:`jewel`,coat:[.42,.1],relief:.8,key:`#fff0dc`,keyPower:2.9,fill:.7,metal:`#f0bf62`,corner:`#07804a`,spark:[`#4dffb0`,`#ffd27a`],chip:[`#0b3626`,`#c79d57`,`#0a5a3c`,`#f3c566`]},almas:{name:`الماس`,mood:`jewel`,coat:[.42,.08],relief:.9,key:`#f3f6ff`,keyPower:2.9,fill:.75,metal:`#dfe1e4`,corner:`#1c49b8`,spark:[`#eaf4ff`,`#8fc4ff`],chip:[`#13284f`,`#a9c3dd`,`#234a92`,`#e6e8ea`]},noghre:{name:`نقره`,mood:`jewel`,coat:[.15,.2],relief:.9,key:`#fff8ee`,keyPower:2.9,fill:.85,metal:`#eceae5`,corner:`#4c2580`,spark:[`#f4f6fa`,`#9fb6d8`],chip:[`#33363c`,`#c3c5c8`,`#10131b`,`#efeeea`]},tala:{name:`طلا`,mood:`jewel`,coat:[.35,.1],relief:.9,key:`#ffeccb`,keyPower:3,fill:.8,metal:`#f3c566`,corner:`#0a0808`,spark:[`#ffd36a`,`#fff0c2`],chip:[`#1a100a`,`#a8762f`,`#3a2210`,`#f3c566`]},firuze:{name:`فیروزه`,mood:`jewel`,coat:[.35,.12],relief:.8,key:`#fff0da`,keyPower:2.9,fill:.72,metal:`#e3b25c`,corner:`#a02a10`,spark:[`#5ff0e6`,`#ff8a4a`],chip:[`#24919a`,`#c99349`,`#38200f`,`#e3b25c`]}},pr={anar:{name:`ترمه اناری`,file:`cloth-anar`,repeat:[4.6,6.4],tone:`#8a8a8a`,coat:[0,1],chip:[`#3a0a14`,`#c08a3a`]},shab:{name:`ترمه شب`,file:`cloth-shab`,repeat:[4.6,6.4],tone:`#a0a0a0`,coat:[0,1],chip:[`#0c2036`,`#b98f45`]},sabz:{name:`ترمه سبز`,file:`cloth-sabz`,repeat:[4.6,6.4],tone:`#9a9a9a`,coat:[0,1],chip:[`#0d2f28`,`#b98f45`]},petrol:{name:`کاشی ستاره و چلیپا`,file:`table-petrol`,repeat:[9.3,9.3],tone:`#d0d0d0`,coat:[.35,.2],chip:[`#123c42`,`#c1934c`]},lajvard:{name:`کاشی لاجوردی`,file:`table-lajvard`,repeat:[9.3,9.3],tone:`#c4c4c4`,coat:[.5,.12],chip:[`#0f2a5c`,`#e6dcc4`]},cement:{name:`سیمان صیقلی`,file:`table-cement`,repeat:[9,9],tone:`#b8b8b8`,coat:[.1,.4],chip:[`#5c5a57`,`#77746f`]},planks:{name:`میز چوبی`,file:`table-planks`,repeat:[14.1,9.4],tone:`#b4b4b4`,coat:[.2,.3],chip:[`#4a2d19`,`#6d4526`]},nero:{name:`سنگ سیاه`,file:`table-nero`,repeat:[14,14],tone:`#e0e0e0`,coat:[.6,.08],chip:[`#161616`,`#a4977d`]},night:{name:`شب نئون`,file:`table-night`,repeat:[9.3,9.3],tone:`#ffffff`,coat:[.8,.12],glow:1.1,chip:[`#070a17`,`#4a5fe0`]},makhmal:{name:`مخمل زرشکی`,file:`table-velvet`,repeat:[5.4,5.4],tone:`#7a1220`,coat:[0,1],chip:[`#4a0a14`,`#8f2030`]},sormei:{name:`مخمل سرمه‌ای`,file:`table-velvet`,repeat:[5.4,5.4],tone:`#1e3478`,coat:[0,1],chip:[`#0d1a3d`,`#2c4584`]},yashmi:{name:`مخمل یشمی`,file:`table-velvet`,repeat:[5.4,5.4],tone:`#125238`,coat:[0,1],chip:[`#08281c`,`#1c6247`]},banafsh:{name:`مخمل بنفش`,file:`table-velvet`,repeat:[5.4,5.4],tone:`#402560`,coat:[0,1],chip:[`#1e1030`,`#553178`]},parquet:{name:`پارکت جناقی`,file:`table-parquet`,repeat:[9.051,9.051],tone:`#c0c0c0`,coat:[.35,.16],chip:[`#3f2413`,`#8a6a34`]}},mr=[.7,.12],hr=[.08,.4],gr=[1,.05],_r=[0,.1],vr={cut:`round`,ior:1.77,through:[.93,.07,.13],glow:[.05,0,.005]},yr={cut:`step`,ior:1.6,through:[.08,.86,.42],glow:[0,.03,.012]},br={cut:`round`,ior:2.42,through:[.97,.985,1],glow:[.004,.006,.01],fire:.06,punch:1.7},xr={cut:`round`,ior:2.42,through:[.36,.39,.47],glow:[.003,.003,.005],fire:.08,punch:1.3},Sr=e=>({...e,cut:`cube`}),Cr={ivory:{name:`عاج`,body:`#efe2c6`,mark:`#b06a2c`,coat:mr},ebony:{name:`آبنوس`,body:`#241712`,mark:`#d9a441`,coat:mr},wine:{name:`انار`,body:`#7d1828`,mark:`#efe2c6`,coat:mr},teal:{name:`سبز دریایی`,body:`#14808a`,mark:`#efe2c6`,coat:mr},sand:{name:`شنی`,body:`#ded4c3`,mark:`#b8683a`,coat:hr},coal:{name:`زغالی`,body:`#1f2224`,mark:`#d8a85a`,coat:hr},copper:{name:`مسی`,body:`#ad5a33`,mark:`#f0d9b0`,coat:hr},petrol:{name:`نفتی`,body:`#185c66`,mark:`#e3c187`,coat:hr},marmar:{name:`مرمر سفید`,body:`#e4dfd6`,mark:`#d9a647`,coat:gr},siah:{name:`مرمر سیاه`,body:`#1b1a1a`,mark:`#d9a647`,coat:gr},onyx:{name:`سنگ سبز`,body:`#2a6550`,mark:`#d9a647`,coat:gr},sefid:{name:`کاشی سفید`,body:`#eae4d3`,mark:`#14518c`,coat:gr},lajvard:{name:`کاشی لاجورد`,body:`#1a3d8a`,mark:`#efe9d8`,coat:gr},zaferan:{name:`کاشی زعفرانی`,body:`#d69422`,mark:`#12306e`,coat:gr},cyan:{name:`نئون آبی`,body:`#0c2230`,mark:`#19d3e6`,coat:gr,glow:1.7},pink:{name:`نئون صورتی`,body:`#260d1d`,mark:`#ff2f7d`,coat:gr,glow:1.7},yaghut:{name:`یاقوت`,body:`#b80f2e`,mark:`#f3c566`,coat:_r,gem:vr},zomorod:{name:`زمرد`,body:`#0c8a52`,mark:`#f3c566`,coat:_r,gem:yr},almas:{name:`الماس`,body:`#dfe8f2`,mark:`#8fa3bb`,coat:_r,gem:br},shabrang:{name:`الماس سیاه`,body:`#23262e`,mark:`#dcdad6`,coat:_r,gem:xr},noghre:{name:`نقره`,body:`#c9cacb`,mark:`#3a3d42`,coat:_r},tala:{name:`طلا`,body:`#e0ac45`,mark:`#5a3608`,coat:_r},siahghalam:{name:`سیاه‌قلم`,body:`#12141a`,mark:`#e9e8e4`,coat:_r},shabagh:{name:`شبق و طلا`,body:`#0c0a0a`,mark:`#f3c566`,coat:_r},firuze:{name:`فیروزه`,body:`#35b8bd`,mark:`#e6e4df`,coat:_r},aghigh:{name:`عقیق`,body:`#a52a10`,mark:`#e6e4df`,coat:_r},sadaf:{name:`صدف`,body:`#ece6da`,mark:`#d9a441`,coat:_r}},wr={bone:{name:`استخوانی`,body:`#efe4cb`,mark:`#1a0f0a`,coat:[.9,.08]},wine:{name:`اناری`,body:`#7a1626`,mark:`#f2e6cc`,coat:[.9,.08]},snow:{name:`سفید`,body:`#ebe7df`,mark:`#17191b`,coat:[.2,.3]},coal:{name:`زغالی`,body:`#212426`,mark:`#e0ad5c`,coat:[.2,.3]},lajvard:{name:`لاجوردی`,body:`#1a3c86`,mark:`#f3ecd9`,coat:gr},turq:{name:`سبز دریایی`,body:`#168c90`,mark:`#f3ecd9`,coat:gr},gold:{name:`طلایی`,body:`#d7a24a`,mark:`#23150a`,coat:[.3,.2]},marmar:{name:`مرمر سفید`,body:`#e4dfd6`,mark:`#1c1a18`,coat:gr},siah:{name:`مرمر سیاه`,body:`#1b1a1a`,mark:`#e3b35c`,coat:gr},cyan:{name:`نئون آبی`,body:`#0c2230`,mark:`#19d3e6`,coat:gr,glow:1.8},pink:{name:`نئون صورتی`,body:`#260d1d`,mark:`#ff2f7d`,coat:gr,glow:1.8},yaghut:{name:`یاقوت`,body:`#b80f2e`,mark:`#f3c566`,coat:_r,gem:Sr(vr)},zomorod:{name:`زمرد`,body:`#0c8a52`,mark:`#f3c566`,coat:_r,gem:Sr(yr)},almas:{name:`الماس`,body:`#dfe8f2`,mark:`#44536b`,coat:_r,gem:Sr({...br,ior:1.7,punch:1.2,glow:[.05,.06,.08]})},shabrang:{name:`الماس سیاه`,body:`#23262e`,mark:`#dcdad6`,coat:_r,gem:Sr({...xr,ior:1.7})},noghre:{name:`نقره`,body:`#c9cacb`,mark:`#17191d`,coat:_r},siahghalam:{name:`سیاه‌قلم`,body:`#12141a`,mark:`#e9e8e4`,coat:_r},shabagh:{name:`شبق و طلا`,body:`#0c0a0a`,mark:`#f3c566`,coat:_r},firuze:{name:`فیروزه`,body:`#35b8bd`,mark:`#f4f1ea`,coat:_r},aghigh:{name:`عقیق`,body:`#a52a10`,mark:`#f4f1ea`,coat:_r},sadaf:{name:`صدف`,body:`#ece6da`,mark:`#d9a441`,coat:_r}},Tr=[{id:`khatam`,name:`خاتم شیراز`,note:`گردو، خاتم و ترمه اناری`,board:`khatam`,table:`anar`,checkers:[`ivory`,`ebony`],dice:[`bone`,`wine`]},{id:`modern`,name:`مدرن`,note:`جیر نفتی، مس و کاشی ستاره و چلیپا`,board:`modern`,table:`petrol`,checkers:[`sand`,`coal`],dice:[`snow`,`coal`]},{id:`kashi`,name:`کاشی اصفهان`,note:`لاجورد و فیروزه`,board:`kashi`,table:`lajvard`,checkers:[`sefid`,`wine`],dice:[`bone`,`turq`]},{id:`marble`,name:`مرمر`,note:`سنگ سفید، سبز و طلایی`,board:`marble`,table:`nero`,checkers:[`marmar`,`siah`],dice:[`marmar`,`siah`]},{id:`leather`,name:`چرم`,note:`چرم دست‌دوز روی میز چوبی`,board:`leather`,table:`planks`,checkers:[`ivory`,`wine`],dice:[`bone`,`lajvard`]},{id:`neon`,name:`نئون`,note:`شیشه سیاه و خط‌های روشن`,board:`neon`,table:`night`,checkers:[`cyan`,`pink`],dice:[`cyan`,`pink`]},{id:`yaghut`,name:`یاقوت`,note:`مینای سرخ، یاقوت و الماس روی مخمل`,board:`yaghut`,table:`makhmal`,checkers:[`yaghut`,`almas`],dice:[`yaghut`,`almas`]},{id:`zomorod`,name:`زمرد`,note:`مالاکیت، بادبزن طلایی و صدف`,board:`zomorod`,table:`parquet`,checkers:[`zomorod`,`sadaf`],dice:[`zomorod`,`sadaf`]},{id:`almas`,name:`الماس`,note:`کریستال تراش‌خورده و پلاتین`,board:`almas`,table:`sormei`,checkers:[`almas`,`shabrang`],dice:[`almas`,`shabrang`]},{id:`noghre`,name:`نقره`,note:`قلم‌زنی نقره روی سیاه‌قلم`,board:`noghre`,table:`banafsh`,checkers:[`noghre`,`siahghalam`],dice:[`noghre`,`siahghalam`]},{id:`tala`,name:`طلا`,note:`لاک سیاه، زرافشان و سکه طلا`,board:`tala`,table:`nero`,checkers:[`tala`,`shabagh`],dice:[`gold`,`shabagh`]},{id:`firuze`,name:`فیروزه`,note:`فیروزه‌کوبی، برنج و عقیق`,board:`firuze`,table:`planks`,checkers:[`aghigh`,`noghre`],dice:[`aghigh`,`noghre`]}],Er=e=>Tr.find(t=>t.id===e)??Tr[0];function ei(e,t){try{let n=localStorage.getItem(`takhteh.${e}`);return n?JSON.parse(n):t}catch{return t}}function ti(e,t){try{t===null?localStorage.removeItem(`takhteh.${e}`):localStorage.setItem(`takhteh.${e}`,JSON.stringify(t))}catch{}}var G={name:``,avatar:Math.floor(Math.random()*16),sound:!0,haptics:!0,clips:!0,autoRoll:!1,autoDone:!1,pips:!0,outfit:Er(`khatam`),effects:!matchMedia(`(prefers-reduced-motion: reduce)`).matches,pace:1,level:`medium`,target:3,noHitRun:!1,tripleMars:!0,cube:!1,server:``,...ei(`settings`,{})};G.outfit=function(e){var t,n;let r=Er(e.board),i=(t=e.checkers)!=null&&t.every(e=>e in Cr)?e.checkers:r.checkers,a=(n=e.dice)!=null&&n.every(e=>e in wr)?e.dice:r.dice;return{board:e.board in fr?e.board:r.board,table:e.table in pr?e.table:r.table,checkers:[...i],dice:[...a]}}(G.outfit);var ni=new Set;function ri(e){Object.assign(G,e),ti(`settings`,G);for(let e of ni)e()}var ii=e=>ei(`record.${e}`,{played:0,won:0,mars:0,streak:0,best:0}),ai=class{constructor(e,t,n){W(this,`url`,void 0),W(this,`protocol`,void 0),W(this,`beatEvery`,void 0),W(this,`state`,`waiting`),W(this,`heard`,0),W(this,`onData`,()=>{}),W(this,`onState`,()=>{}),W(this,`ws`,null),W(this,`tries`,0),W(this,`retry`,void 0),W(this,`limit`,void 0),W(this,`beat`,void 0),W(this,`alive`,0),W(this,`asked`,0),this.url=e,this.protocol=t,this.beatEvery=n}get name(){return this.url.replace(/^wss?:\/\//,``).replace(/[:/].*$/,``)}go(e){this.state!==e&&(this.state=e,this.onState(this))}start(){if(this.state===`closed`||this.ws)return;clearTimeout(this.retry),this.go(`opening`);let e;try{e=this.protocol?new WebSocket(this.url,this.protocol):new WebSocket(this.url)}catch{return this.fail()}this.ws=e,e.binaryType=`arraybuffer`,this.limit=setTimeout(()=>this.drop(),12e3),e.onopen=()=>{this.ws===e&&this.greet()},e.onmessage=t=>{this.ws===e&&(this.alive=Date.now(),this.asked=0,this.read(t.data))},e.onclose=e.onerror=()=>{this.ws===e&&this.drop()}}ready(){clearTimeout(this.limit),this.tries=0,this.alive=Date.now(),clearInterval(this.beat),this.beat=setInterval(()=>this.check(this.beatEvery),5e3),this.go(`open`)}check(e){let t=Date.now();if(this.asked&&t-this.asked>9e3)return this.drop();!this.asked&&t-this.alive>e&&(this.asked=t,this.ping())}drop(){let e=this.ws;if(this.ws=null,e){e.onopen=e.onmessage=e.onclose=e.onerror=null;try{e.close()}catch{}}this.fail()}fail(){if(clearTimeout(this.limit),clearInterval(this.beat),this.asked=0,this.state===`closed`)return;this.go(`waiting`);let e=Math.min(2e4,900*1.7**this.tries++)*(.75+Math.random()*.5);clearTimeout(this.retry),this.retry=setTimeout(()=>this.start(),e)}nudge(){this.state!==`closed`&&(this.state===`waiting`?(this.tries=0,this.start()):this.state===`open`&&(this.asked=Date.now()-5e3,this.ping()))}close(){this.go(`closed`),clearTimeout(this.retry),this.drop()}put(e){var t;((t=this.ws)==null?void 0:t.readyState)===1&&this.ws.send(e)}},oi=new TextEncoder,si=e=>{let t=oi.encode(e);return[t.length>>8,t.length&255,...t]};function ci(e,t){let n=[],r=t.length;do n.push(r&127|(r>127?128:0)),r>>=7;while(r>0);let i=new Uint8Array(1+n.length+t.length);return i[0]=e,i.set(n,1),i.set(t,1+n.length),i}var li=class extends ai{constructor(e,t){super(e,`mqtt`,25e3),W(this,`topic`,void 0),W(this,`rest`,new Uint8Array),this.topic=t}greet(){this.rest=new Uint8Array;let e=`thn${Math.random().toString(36).slice(2,12)}${Math.random().toString(36).slice(2,8)}`;this.put(ci(16,[...si(`MQTT`),4,2,0,60,...si(e)]))}read(e){if(typeof e==`string`)return;let t=new Uint8Array(e),n=new Uint8Array(this.rest.length+t.length);n.set(this.rest),n.set(t,this.rest.length);let r=0;for(;;){let e=0,t=r+1,i=0;for(;t<n.length&&(e+=(n[t]&127)<<i,i+=7,n[t]&128);t++);if(t>=n.length||t+1+e>n.length)break;if(this.take(n[r],n.subarray(t+1,t+1+e)),!this.ws)return;r=t+1+e}this.rest=n.slice(r),this.rest.length>65536&&this.drop()}take(e,t){switch(e>>4){case 2:return t[1]===0?this.put(ci(130,[0,1,...si(this.topic),0])):this.drop();case 9:return t[2]===128?this.drop():this.ready();case 3:{let n=t[0]<<8|t[1],r=e>>1&3;this.onData(t.slice(2+n+(r?2:0)),this)}}}ping(){this.put(ci(192,[]))}send(e){if(this.state!==`open`)return;let t=si(this.topic),n=new Uint8Array(t.length+e.length);n.set(t),n.set(e,t.length),this.put(ci(48,n))}},ui=Object.freeze,di=115792089237316195423570985008687907853269984665640564039457584007908834671663n,fi=115792089237316195423570985008687907852837564279074904382605163141518161494337n,pi=55066263022277343669578718895168534326250603453777594175500187360389116729240n,mi=32670510020758816978083085130507043184471273380659243275938904335757337482424n,hi=ui({p:di,n:fi,h:1n,a:0n,b:7n,Gx:pi,Gy:mi}),gi=32,_i=e=>e instanceof Uint8Array||ArrayBuffer.isView(e)&&e.constructor.name===`Uint8Array`&&e.BYTES_PER_ELEMENT===1,vi=(e,t,n=``)=>{if(_i(e)&&(t===void 0||e.length===t))return e;let r=_i(e),i=t===void 0?``:` of length ${t}`,a=r?`length=${e.length}`:`type=${typeof e}`,o=(n?`"${n}" `:``)+`expected Uint8Array`+i+`, got `+a;throw r?RangeError(o):TypeError(o)},yi=(e,t)=>{if(typeof e!=`boolean`)throw TypeError(`"${t}" expected boolean, got type=${typeof e}`);return e},bi=(e,t,n)=>(e=>Uint8Array.from(e))(vi(e,n,t)),xi=(e,t)=>e.toString(16).padStart(t,`0`),Si=Array.from({length:256},(e,t)=>xi(t,2)),Ci=e=>{let t=[],n=``;for(let r of vi(e))t.push(Si[r]),t.length===4096&&(n+=t.join(``),t.length=0);return n+t.join(``)},wi=e=>{let t=`hex invalid`;if(typeof e!=`string`)throw TypeError(t);if(e.length%2||!/^[\da-f]*$/i.test(e))throw RangeError(t);let n=new Uint8Array(e.length/2);for(let t=0,r=0;t<n.length;t++,r+=2){let i=e.charCodeAt(r),a=e.charCodeAt(r+1);n[t]=((i&15)+(i>>6)*9)*16+(a&15)+(a>>6)*9}return n},Ti=()=>{var e;let t=(e=globalThis)==null||(e=e.crypto)==null?void 0:e.subtle;if(t)return t;throw Error(`crypto.subtle must be defined, consider polyfill`)},Ei=(...e)=>{let t=0;for(let n of e)t+=vi(n).length;let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return n},ea=(e=gi)=>{var t;if(typeof e!=`number`)throw TypeError(`"len" expected number, got `+typeof e);if(!Number.isSafeInteger(e)||e<0)throw RangeError(`"len" expected non-negative safe integer, got `+e);let n=(t=globalThis)==null?void 0:t.crypto;if(typeof(n==null?void 0:n.getRandomValues)!=`function`)throw Error(`crypto.getRandomValues must be defined, consider polyfill`);return n.getRandomValues(new Uint8Array(e))},ta=BigInt,na=(e,t,n,r=`bad number: out of range`)=>{if(typeof e!=`bigint`)throw TypeError(`bad number: expected bigint, got `+typeof e);if(t<=e&&e<n)return e;throw RangeError(r)},K=(e,t=di)=>(e%=t)>=0n?e:t+e,ra=e=>K(e,fi),ia=(e,t)=>{if(e===0n)throw Error(`invert: expected non-zero number`);if(t<=1n)throw Error(`invert: expected modulus > 1, got `+t);let n=K(e,t),r=t,i=0n,a=1n;for(;n!==0n;){let e=r/n,t=r-n*e,o=i-a*e;r=n,n=t,i=a,a=o}if(r!==1n)throw Error(`invert: does not exist`);return K(i,t)},aa=e=>{let t=wa[e];if(typeof t!=`function`)throw Error(`hashes.`+e+` not set`);return t},oa=(e,t,n)=>vi(aa(e)(t,n),gi,`digest`),sa=async(e,t,n)=>vi(await aa(e)(t,n),gi,`digest`),ca=e=>{if(e instanceof ga)return e;throw TypeError(`Point expected`)},la=`bad point: not on curve`,ua=e=>K(K(e*e)*e+7n),da=e=>na(e,0n,di),fa=e=>na(e,1n,di),pa=e=>na(e,1n,fi),ma=e=>!(e&1n),ha=e=>{let t=ua(fa(e)),n=1n;for(let e=t,r=115792089237316195423570985008687907853269984665640564039457584007908834671664n/4n;r>0n;r>>=1n)r&1n&&(n=n*e%di),e=e*e%di;if(K(n*n)!==t)throw Error(`sqrt invalid`);return new ga(e,ma(n)?n:K(-n),1n)},ga=class e{constructor(e,t,n){W(this,`X`,void 0),W(this,`Y`,void 0),W(this,`Z`,void 0),this.X=da(e),this.Y=fa(t),this.Z=da(n),ui(this)}static CURVE(){return hi}static fromAffine(t){let{x:n,y:r}=t;return n===0n&&r===0n?va:new e(n,r,1n)}static fromBytes(t){vi(t);let n=t.length,r=t[0],i=xa(t,1,33);try{if(n===33&&(r===2||r===3)){let e=ha(i);return r===3?e.negate():e}if(n===65&&r===4)return new e(i,xa(t,33,65),1n).assertValidity()}catch{throw Error(la)}throw Error(la)}static fromHex(t){return e.fromBytes(wi(t))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(e){let{X:t,Y:n,Z:r}=this,{X:i,Y:a,Z:o}=ca(e);return K(t*o)===K(i*r)&&K(n*o)===K(a*r)}is0(){return this.Z===0n}negate(){return new e(this.X,K(-this.Y),this.Z)}double(){return this.add(this)}add(t){let{X:n,Y:r,Z:i}=this,{X:a,Y:o,Z:s}=ca(t),c=0n,l=0n,u=0n,d=0n,f=K(7n*3n),p=K(n*a),m=K(r*o),h=K(i*s),g=K(n+r),_=K(a+o);g=K(g*_),_=K(p+m),g=K(g-_),_=K(n+i);let v=K(a+s);return _=K(_*v),v=K(p+h),_=K(_-v),v=K(r+i),l=K(o+s),v=K(v*l),l=K(m+h),v=K(v-l),d=K(c*_),l=K(f*h),d=K(l+d),l=K(m-d),d=K(m+d),u=K(l*d),m=K(p+p),m=K(m+p),h=K(c*h),_=K(f*_),m=K(m+h),h=K(p-h),h=K(c*h),_=K(_+h),p=K(m*_),u=K(u+p),p=K(v*_),l=K(g*l),l=K(l-p),p=K(g*m),d=K(v*d),d=K(d+p),new e(l,u,d)}subtract(e){return this.add(ca(e).negate())}multiply(e,t=!0){if(yi(t,`safe`),!t&&e===0n)return va;if(pa(e),e===1n)return this;if(this.equals(_a))return So(e).p;let n=va,r=va,i=this;for(let a=0;t?a<256:e>0n;a++)e&1n?n=n.add(i):t&&(r=r.add(i)),i=i.double(),e>>=1n;return n}multiplyUnsafe(e){return this.multiply(e,!1)}toAffine(){let{X:e,Y:t,Z:n}=this;if(n===0n)return{x:0n,y:0n};if(n===1n)return{x:e,y:t};let r=ia(n,di);if(K(n*r)!==1n)throw Error(`inverse invalid`);return{x:K(e*r),y:K(t*r)}}assertValidity(){if(this.is0())throw RangeError(`bad point: ZERO`);let{x:e,y:t}=this.toAffine();if(fa(e),fa(t),K(t*t)!==ua(e))throw RangeError(la);return this}toBytes(e=!0){yi(e,`isCompressed`);let{x:t,y:n}=this.assertValidity().toAffine(),r=Sa(t);return e?Ei((e=>Uint8Array.of(ma(e)?2:3))(n),r):Ei(Uint8Array.of(4),r,Sa(n))}toHex(e){return Ci(this.toBytes(e))}};W(ga,`BASE`,void 0),W(ga,`ZERO`,void 0);var _a=new ga(pi,mi,1n),va=new ga(0n,1n,0n);ga.BASE=_a,ga.ZERO=va;var ya=(e,t,n)=>_a.multiply(t,!1).add(e.multiply(n,!1)).assertValidity(),ba=e=>ta(`0x`+(Ci(e)||`0`)),xa=(e,t,n)=>ba(e.subarray(t,n)),Sa=e=>wi(xi(na(e,0n,2n**256n),64)),Ca=`SHA-256`,wa={hmacSha256Async:async(e,t)=>{vi(e,void 0,`key`);let n=Ti(),r=bi(t,`message`);try{let t={name:`HMAC`,hash:Ca,length:e.length*8},i=await n.importKey(`raw`,e,t,!1,[`sign`]);return new Uint8Array(await n.sign(`HMAC`,i,r))}finally{r.fill(0)}},hmacSha256:void 0,sha256Async:async e=>new Uint8Array(await Ti().digest(Ca,vi(e,void 0,`message`))),sha256:void 0},Ta=e=>{if(e=e===void 0?ea(48):e,vi(e),e.length<48||e.length>1024)throw RangeError(`expected 48-1024b`);return Sa(K(ba(e),fi-1n)+1n)},Ea=e=>Uint8Array.from(`BIP0340/`+e,e=>e.charCodeAt(0)),eo=(e,...t)=>{let n=oa(`sha256`,Ea(e));return oa(`sha256`,Ei(n,n,...t))},to=(e,...t)=>sa(`sha256Async`,Ea(e)).then(e=>sa(`sha256Async`,Ei(e,e,...t))),no=e=>{let t=(e=>na(ba(vi(e,gi,`secret key`)),1n,fi,`invalid secret key: outside of range`))(e),{x:n,y:r}=_a.multiply(t).assertValidity().toAffine();return{d:ma(r)?t:ra(-t),px:Sa(n)}},ro=e=>ra(ba(e)),io=(...e)=>ro(eo(`challenge`,...e)),ao=async(...e)=>ro(await to(`challenge`,...e)),oo=e=>no(e).px,so=(e=>t=>{let n=Ta(t);return{secretKey:n,publicKey:e(n)}})(oo),co=(e,t,n)=>{let r=bi(e,`message`),{px:i,d:a}=no(t);return{m:r,px:i,d:a,a:bi(n,`auxRand`,gi)}},lo=e=>{let t=ro(e);if(t===0n)throw Error(`sign failed: k is zero`);let{px:n,d:r}=no(Sa(t));return{rx:n,k:r}},uo=(e,t,n,r)=>Ei(t,Sa(ra(e+n*r))),fo=`invalid signature produced`,po=(e,t,n=ea(gi))=>{let{m:r,px:i,d:a,a:o}=co(e,t,n),{rx:s,k:c}=lo(eo(`nonce`,Sa(a^ba(eo(`aux`,o))),i,r)),l=uo(c,s,io(s,i,r),a);if(!go(l,r,i))throw Error(fo);return l},mo=async(e,t,n=ea(gi))=>{let{m:r,px:i,d:a,a:o}=co(e,t,n),{rx:s,k:c}=lo(await to(`nonce`,Sa(a^ba(await to(`aux`,o))),i,r)),l=uo(c,s,await ao(s,i,r),a);if(!await _o(l,r,i))throw Error(fo);return l},ho=(e,t,n,r)=>{let i=vi(e,64,`signature`),a=vi(t,void 0,`message`),o=vi(n,gi,`publicKey`),s,c,l,u;try{s=ha(ba(o)),c=fa(xa(i,0,gi)),l=pa(xa(i,gi,64)),u=Ei(Sa(c),o,a)}catch{return!1}return((e,t)=>e instanceof Promise?e.then(t):t(e))(r(u),e=>{try{let{x:t,y:n}=ya(s,l,ra(-e)).toAffine();return!(!ma(n)||t!==c)}catch{return!1}})},go=(e,t,n)=>ho(e,t,n,io),_o=async(e,t,n)=>ho(e,t,n,ao),vo=ui({keygen:so,getPublicKey:oo,sign:po,verify:go,signAsync:mo,verifyAsync:_o}),yo=()=>{let e=[],t=_a,n=t;for(let r=0;r<33;r++){n=t,e.push(n);for(let r=1;r<128;r++)n=n.add(t),e.push(n);t=n.double()}return e},bo=void 0,xo=(e,t)=>{let n=t.negate();return e?n:t},So=e=>{let t=bo||=yo(),n=va,r=_a;for(let i=0;i<33;i++){let a=Number(e&255n);e>>=8n,a>128&&(a-=256,e+=1n);let o=i*128,s=o+Math.abs(a)-1,c=i%2!=0,l=a<0;a===0?r=r.add(xo(c,t[o])):n=n.add(xo(l,t[s]))}if(e!==0n)throw Error(`invalid wnaf`);return{p:n,f:r}};wa.sha256=e=>ln(e),wa.hmacSha256=(e,t)=>bt(ln,e,t);var Co=new TextEncoder;function wo(e){let t=``;for(let n of e)t+=String.fromCharCode(n);return btoa(t)}function To(e){return Uint8Array.from(atob(e),e=>e.charCodeAt(0))}var Eo=class e extends ai{constructor(e,t){super(e,void 0,45e3),W(this,`topic`,void 0),W(this,`kind`,void 0),W(this,`sub`,Math.random().toString(36).slice(2,10)),this.topic=t,this.kind=2e4+parseInt(t.slice(-6),16)%1e4}static me(){if(!e.keys){let{secretKey:t,publicKey:n}=vo.keygen();e.keys={secret:t,pub:lt(n)}}return e.keys}greet(){this.ping()}ping(){let e=Math.floor(Date.now()/1e3)-60;this.put(JSON.stringify([`REQ`,this.sub,{kinds:[this.kind],"#x":[this.topic],since:e}]))}read(e){if(typeof e!=`string`)return;let t;try{t=JSON.parse(e)}catch{return}if(t[0]===`EOSE`&&t[1]===this.sub)this.ready();else if(t[0]===`EVENT`&&t[1]===this.sub){var n;let e=t[2];if(e.kind!==this.kind||!((n=e.tags)!=null&&n.some(e=>e[0]===`x`&&e[1]===this.topic)))return;try{this.onData(To(e.content),this)}catch{}}else t[0]===`CLOSED`&&t[1]===this.sub?this.drop():t[0]===`OK`&&t[2]===!1&&/^(blocked|restricted|auth-required|pow)/.test(String(t[3]))&&this.close()}send(t){this.state===`open`&&this.put(e.note(this.kind,this.topic,t))}static note(t,n,r){var i;if(((i=e.last)==null?void 0:i.p)===r)return e.last.text;let{secret:a,pub:o}=e.me(),s=Math.floor(Date.now()/1e3),c=[[`x`,n]],l=wo(r),u=ln(Co.encode(JSON.stringify([0,o,s,t,c,l]))),d=lt(vo.sign(u,a)),f=JSON.stringify([`EVENT`,{id:lt(u),pubkey:o,created_at:s,kind:t,tags:c,content:l,sig:d}]);return e.last={p:r,text:f},f}};W(Eo,`keys`,null),W(Eo,`last`,null);var es=class{constructor(e,t){W(this,`url`,void 0),W(this,`topic`,void 0),W(this,`state`,`waiting`),W(this,`heard`,0),W(this,`onData`,()=>{}),W(this,`onState`,()=>{}),W(this,`name`,void 0),W(this,`at`,-1),W(this,`timer`,void 0),W(this,`busy`,!1),W(this,`fails`,0),W(this,`tag`,Math.random().toString(36).slice(2,10)),this.url=e,this.topic=t,this.name=new URL(e,location.href).hostname}go(e){this.state!==e&&(this.state=e,this.onState(this))}start(){this.state!==`closed`&&(this.state===`waiting`&&this.go(`opening`),this.look())}async look(){if(this.busy||this.state===`closed`)return;this.busy=!0,clearTimeout(this.timer);try{let e=await(await fetch(`${this.url}?t=${this.topic}&a=${this.at}&w=${this.tag}`,{cache:`no-store`,signal:AbortSignal.timeout(12e3)})).json();this.at=e.a,this.fails=0,this.go(`open`);for(let t of e.m)this.onData(To(t),this)}catch{this.fails++,this.go(`waiting`)}if(this.busy=!1,this.state===`closed`)return;let e=Date.now()-this.heard>6e4,t=this.fails?Math.min(15e3,1500*1.6**this.fails):e?3e3:1300;this.timer=setTimeout(()=>void this.look(),t)}send(e){this.state!==`closed`&&fetch(`${this.url}?t=${this.topic}&w=${this.tag}`,{method:`POST`,body:wo(e),signal:AbortSignal.timeout(12e3)}).catch(()=>{})}nudge(){this.fails=0,this.look()}close(){this.go(`closed`),clearTimeout(this.timer)}},ts=e=>t=>new li(e,`thn1/${t}`),ns=e=>t=>new Eo(e,t),rs=[ts(`wss://broker.emqx.io:8084/mqtt`),ts(`wss://mqtt.eclipseprojects.io:443/mqtt`),ns(`wss://relay.primal.net`),ns(`wss://relay.nostr.net`),ts(`wss://broker.hivemq.com:8884/mqtt`),ts(`wss://test.mosquitto.org:8081/mqtt`),ns(`wss://nostr-pub.wellorder.net`),ns(`wss://relay.snort.social`),ns(`wss://nostr-01.yakihonne.com`),ns(`wss://relay.ditto.pub`),ns(`wss://nostr.data.haus`),ns(`wss://relay.notoshi.win`),ns(`wss://nostr.sathoarder.com`),ns(`wss://relay.wavlake.com`),ns(`wss://no.str.cr`),ns(`wss://nostrelay.circum.space`)],is={public:!0};async function as(){try{let e=await fetch(`./relay.json`,{cache:`no-cache`});e.ok&&(is={public:!0,...await e.json()})}catch{}let e=ei(`relays`,null);return e&&(is={...is,...e}),is}var os=e=>new URL(e,location.href).href.replace(/^http/,`ws`);function ss(e){return[...(is.own??[]).map(t=>()=>ts(os(t))(e)),...(is.poll??[]).map(t=>()=>new es(new URL(t,location.href).href,e)),...(is.extra??[]).map(t=>{let[n,r]=t.split(` `);return()=>(n===`nostr`?ns:ts)(r)(e)}),...is.public===!1?[]:rs.map(t=>()=>t(e))]}var cs=()=>is.site&&window.Takhteh?is.site.replace(/\/*$/,`/`):null,ls=()=>is.site||(window.Takhteh?null:location.href.replace(/[?#].*$/,``)),us,ds,fs,ps,ms,hs,gs,_s,vs,ys=1e3,bs=1001,xs=1002,Ss=1003,Cs=1004,ws=1005,Ts=1006,Es=1007,ec=1008,tc=1009,nc=1010,rc=1011,ic=1012,ac=1013,oc=1014,sc=1015,cc=1016,lc=1017,uc=1018,dc=1020,fc=35902,pc=35899,mc=1021,hc=1022,gc=1023,_c=1026,vc=1027,yc=1028,bc=1029,xc=1030,Sc=1031,Cc=1033,wc=33776,Tc=33777,Ec=33778,el=33779,tl=35840,nl=35841,rl=35842,il=35843,al=36196,ol=37492,sl=37496,cl=37488,ll=37489,ul=37490,dl=37491,fl=37808,pl=37809,ml=37810,hl=37811,gl=37812,_l=37813,vl=37814,yl=37815,bl=37816,xl=37817,Sl=37818,Cl=37819,wl=37820,Tl=37821,El=36492,eu=36494,tu=36495,nu=36283,ru=36284,iu=36285,au=36286,ou=2300,su=2301,cu=2302,lu=2303,uu=2400,du=2401,fu=2402,pu=3200,mu=`srgb`,hu=`srgb-linear`,gu=`linear`,_u=`srgb`,vu=7680,yu=35044,bu=35048,xu=2e3;function Su(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Cu={};function wu(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tu(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function q(...e){e=Tu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function J(...e){e=Tu(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Eu(...e){let t=e.join(` `);t in Cu||(Cu[t]=!0,q(...e))}var ed={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},td=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},nd=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),rd=1234567,id=Math.PI/180,ad=180/Math.PI;function od(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(nd[e&255]+nd[e>>8&255]+nd[e>>16&255]+nd[e>>24&255]+`-`+nd[t&255]+nd[t>>8&255]+`-`+nd[t>>16&15|64]+nd[t>>24&255]+`-`+nd[n&63|128]+nd[n>>8&255]+`-`+nd[n>>16&255]+nd[n>>24&255]+nd[r&255]+nd[r>>8&255]+nd[r>>16&255]+nd[r>>24&255]).toLowerCase()}function sd(e,t,n){return Math.max(t,Math.min(n,e))}function cd(e,t){return(e%t+t)%t}function ld(e,t,n){return(1-n)*e+n*t}function ud(e){return 2**Math.floor(Math.log2(e))}function dd(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pd(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=dd(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var md={DEG2RAD:id,RAD2DEG:ad,generateUUID:od,clamp:sd,euclideanModulo:cd,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ld,damp:function(e,t,n,r){return ld(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cd(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(rd=e);let t=rd+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*id},radToDeg:function(e){return e*ad},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ud,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:q(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pd,denormalize:fd};gs=Symbol.iterator;var Y=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=sd(this.x,e.x,t.x),this.y=sd(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=sd(this.x,e,t),this.y=sd(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[gs](){yield this.x,yield this.y}};us=Y,us.prototype.isVector2=!0;var hd=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:q(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(sd(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};_s=Symbol.iterator;var X=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=sd(this.x,e.x,t.x),this.y=sd(this.y,e.y,t.y),this.z=sd(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=sd(this.x,e,t),this.y=sd(this.y,e,t),this.z=sd(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gd.copy(this).projectOnVector(e),this.sub(gd)}reflect(e){return this.sub(gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(sd(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[_s](){yield this.x,yield this.y,yield this.z}};ds=X,ds.prototype.isVector3=!0;var gd=new X,_d=new hd,Z=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Eu(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(vd.makeScale(e,t)),this}rotate(e){return Eu(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(vd.makeRotation(-e)),this}translate(e,t){return Eu(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};fs=Z,fs.prototype.isMatrix3=!0;var vd=new Z,yd=new Z().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new Z().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xd=function(){let e={enabled:!0,workingColorSpace:hu,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sd(e.r),e.g=Sd(e.g),e.b=Sd(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Cd(e.r),e.g=Cd(e.g),e.b=Cd(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gu:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hu]:{primaries:t,whitePoint:r,transfer:gu,toXYZ:yd,fromXYZ:bd,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mu},outputColorSpaceConfig:{drawingBufferColorSpace:mu}},[mu]:{primaries:t,whitePoint:r,transfer:_u,toXYZ:yd,fromXYZ:bd,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mu}}}),e}();function Sd(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Cd(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wd,Td=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wd===void 0&&(wd=Su(`canvas`)),wd.width=e.width,wd.height=e.height;let t=wd.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wd}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Su(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sd(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sd(t[e]/255)*255):t[e]=Sd(t[e]);return{data:t,width:e.width,height:e.height}}return q(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ed=0,ef=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=od(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(tf(r[t].image)):e.push(tf(r[t]))}else e=tf(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function tf(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Td.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(q(`Texture: Unable to serialize Texture.`),{})}var nf=0,rf=new X,af=class e extends td{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=bs,i=bs,a=Ts,o=ec,s=gc,c=tc,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=od(),this.name=``,this.source=new ef(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new Y(0,0),this.repeat=new Y(1,1),this.center=new Y(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Z,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rf).x}get height(){return this.source.getSize(rf).y}get depth(){return this.source.getSize(rf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){q(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ys:e.x-=Math.floor(e.x);break;case bs:e.x=e.x<0?0:1;break;case xs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ys:e.y-=Math.floor(e.y);break;case bs:e.y=e.y<0?0:1;break;case xs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};af.DEFAULT_IMAGE=null,af.DEFAULT_MAPPING=300,af.DEFAULT_ANISOTROPY=1,vs=Symbol.iterator;var of=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=sd(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=sd(this.x,e.x,t.x),this.y=sd(this.y,e.y,t.y),this.z=sd(this.z,e.z,t.z),this.w=sd(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=sd(this.x,e,t),this.y=sd(this.y,e,t),this.z=sd(this.z,e,t),this.w=sd(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(sd(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[vs](){yield this.x,yield this.y,yield this.z,yield this.w}};ps=of,ps.prototype.isVector4=!0;var sf=class extends td{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ts,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new of(0,0,e,t),this.scissorTest=!1,this.viewport=new of(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new af({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ts,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ef(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},cf=class extends sf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},lf=class extends af{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ss,this.minFilter=Ss,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},uf=class extends af{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ss,this.minFilter=Ss,this.wrapR=bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},df=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ff.setFromMatrixColumn(e,0).length(),i=1/ff.setFromMatrixColumn(e,1).length(),a=1/ff.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mf,e,hf)}lookAt(e,t,n){let r=this.elements;return vf.subVectors(e,t),vf.lengthSq()===0&&(vf.z=1),vf.normalize(),gf.crossVectors(n,vf),gf.lengthSq()===0&&(Math.abs(n.z)===1?vf.x+=1e-4:vf.z+=1e-4,vf.normalize(),gf.crossVectors(n,vf)),gf.normalize(),_f.crossVectors(vf,gf),r[0]=gf.x,r[4]=_f.x,r[8]=vf.x,r[1]=gf.y,r[5]=_f.y,r[9]=vf.y,r[2]=gf.z,r[6]=_f.z,r[10]=vf.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ff.set(r[0],r[1],r[2]).length(),o=ff.set(r[4],r[5],r[6]).length(),s=ff.set(r[8],r[9],r[10]).length();i<0&&(a=-a),pf.copy(this);let c=1/a,l=1/o,u=1/s;return pf.elements[0]*=c,pf.elements[1]*=c,pf.elements[2]*=c,pf.elements[4]*=l,pf.elements[5]*=l,pf.elements[6]*=l,pf.elements[8]*=u,pf.elements[9]*=u,pf.elements[10]*=u,t.setFromRotationMatrix(pf),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xu,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xu,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ms=df,ms.prototype.isMatrix4=!0;var ff=new X,pf=new df,mf=new X(0,0,0),hf=new X(1,1,1),gf=new X,_f=new X,vf=new X,yf=new df,bf=new hd,xf=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(sd(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-sd(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(sd(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-sd(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(sd(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-sd(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:q(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xf.DEFAULT_ORDER=`XYZ`;var Sf=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cf=0,wf=new X,Tf=new hd,Ef=new df,ep=new X,tp=new X,np=new X,rp=new hd,ip=new X(1,0,0),ap=new X(0,1,0),op=new X(0,0,1),sp={type:`added`},cp={type:`removed`},lp={type:`childadded`,child:null},up={type:`childremoved`,child:null},dp=!0,fp=!0,pp=class e extends td{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=od(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new X,n=new xf,r=new hd,i=new X(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new df},normalMatrix:{value:new Z}}),this.matrix=new df,this.matrixWorld=new df,this.matrixAutoUpdate=dp,this.matrixWorldAutoUpdate=fp,this.matrixWorldNeedsUpdate=!1,this.layers=new Sf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Tf.setFromAxisAngle(e,t),this.quaternion.multiply(Tf),this}rotateOnWorldAxis(e,t){return Tf.setFromAxisAngle(e,t),this.quaternion.premultiply(Tf),this}rotateX(e){return this.rotateOnAxis(ip,e)}rotateY(e){return this.rotateOnAxis(ap,e)}rotateZ(e){return this.rotateOnAxis(op,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ip,e)}translateY(e){return this.translateOnAxis(ap,e)}translateZ(e){return this.translateOnAxis(op,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ef.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ep.copy(e):ep.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),tp.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ef.lookAt(tp,ep,this.up):Ef.lookAt(ep,tp,this.up),this.quaternion.setFromRotationMatrix(Ef),r&&(Ef.extractRotation(r.matrixWorld),Tf.setFromRotationMatrix(Ef),this.quaternion.premultiply(Tf.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?J(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sp),lp.child=e,this.dispatchEvent(lp),lp.child=null):J(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cp),up.child=e,this.dispatchEvent(up),up.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ef.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ef.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ef),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sp),lp.child=e,this.dispatchEvent(lp),lp.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tp,e,np),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tp,rp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Eu(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),dp}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Eu(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),dp=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Eu(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fp}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Eu(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fp=e}};pp.DEFAULT_UP=new X(0,1,0);var mp=class extends pp{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hp={type:`move`},gp=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mp,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mp,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mp,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mp;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_p={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vp={h:0,s:0,l:0},yp={h:0,s:0,l:0};function bp(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xp=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mu){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xd.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xd.workingColorSpace){return this.r=e,this.g=t,this.b=n,xd.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xd.workingColorSpace){if(e=cd(e,1),t=sd(t,0,1),n=sd(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bp(i,r,e+1/3),this.g=bp(i,r,e),this.b=bp(i,r,e-1/3)}return xd.colorSpaceToWorking(this,r),this}setStyle(e,t=mu){function n(t){t!==void 0&&parseFloat(t)<1&&q(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:q(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);q(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mu){let n=_p[e.toLowerCase()];return n===void 0?q(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sd(e.r),this.g=Sd(e.g),this.b=Sd(e.b),this}copyLinearToSRGB(e){return this.r=Cd(e.r),this.g=Cd(e.g),this.b=Cd(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mu){return xd.workingToColorSpace(Sp.copy(this),e),Math.round(sd(Sp.r*255,0,255))*65536+Math.round(sd(Sp.g*255,0,255))*256+Math.round(sd(Sp.b*255,0,255))}getHexString(e=mu){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xd.workingColorSpace){xd.workingToColorSpace(Sp.copy(this),t);let n=Sp.r,r=Sp.g,i=Sp.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xd.workingColorSpace){return xd.workingToColorSpace(Sp.copy(this),t),e.r=Sp.r,e.g=Sp.g,e.b=Sp.b,e}getStyle(e=mu){xd.workingToColorSpace(Sp.copy(this),e);let t=Sp.r,n=Sp.g,r=Sp.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vp),this.setHSL(vp.h+e,vp.s+t,vp.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vp),e.getHSL(yp),vp.s===0&&(vp.h=yp.h),yp.s===0&&(yp.h=vp.h);let n=ld(vp.h,yp.h,t),r=ld(vp.s,yp.s,t),i=ld(vp.l,yp.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sp=new xp;xp.NAMES=_p;var Cp=class extends pp{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xf,this.environmentIntensity=1,this.environmentRotation=new xf,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wp=new X,Tp=new X,Ep=new X,em=new X,tm=new X,nm=new X,rm=new X,im=new X,am=new X,om=new X,sm=new of,cm=new of,lm=new of,um=class e{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wp.subVectors(e,t),r.cross(wp);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wp.subVectors(r,t),Tp.subVectors(n,t),Ep.subVectors(e,t);let a=wp.dot(wp),o=wp.dot(Tp),s=wp.dot(Ep),c=Tp.dot(Tp),l=Tp.dot(Ep),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,em)!==null&&em.x>=0&&em.y>=0&&em.x+em.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,em)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,em.x),s.addScaledVector(a,em.y),s.addScaledVector(o,em.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sm.setScalar(0),cm.setScalar(0),lm.setScalar(0),sm.fromBufferAttribute(e,t),cm.fromBufferAttribute(e,n),lm.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sm,i.x),a.addScaledVector(cm,i.y),a.addScaledVector(lm,i.z),a}static isFrontFacing(e,t,n,r){return wp.subVectors(n,t),Tp.subVectors(e,t),wp.cross(Tp).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wp.subVectors(this.c,this.b),Tp.subVectors(this.a,this.b),wp.cross(Tp).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;tm.subVectors(r,n),nm.subVectors(i,n),im.subVectors(e,n);let s=tm.dot(im),c=nm.dot(im);if(s<=0&&c<=0)return t.copy(n);am.subVectors(e,r);let l=tm.dot(am),u=nm.dot(am);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(tm,a);om.subVectors(e,i);let f=tm.dot(om),p=nm.dot(om);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nm,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rm.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rm,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(tm,a).addScaledVector(nm,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dm=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pm.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pm.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pm.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pm):pm.fromBufferAttribute(r,t),pm.applyMatrix4(e.matrixWorld),this.expandByPoint(pm);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),mm.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),mm.copy(e.boundingBox)),mm.applyMatrix4(e.matrixWorld),this.union(mm)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pm),pm.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xm),Sm.subVectors(this.max,xm),hm.subVectors(e.a,xm),gm.subVectors(e.b,xm),_m.subVectors(e.c,xm),!Em(Tm,hm,gm,_m,Sm)))return!1;vm.subVectors(gm,hm),ym.subVectors(_m,gm),bm.subVectors(hm,_m);let t=[0,-vm.z,vm.y,0,-ym.z,ym.y,0,-bm.z,bm.y,vm.z,0,-vm.x,ym.z,0,-ym.x,bm.z,0,-bm.x,-vm.y,vm.x,0,-ym.y,ym.x,0,-bm.y,bm.x,0];return Em(t,hm,gm,_m,Sm)?(Cm.crossVectors(vm,ym),t=[Cm.x,Cm.y,Cm.z],Em(t,hm,gm,_m,Sm)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pm).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pm).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fm[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fm[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fm[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fm[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fm[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fm[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fm[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fm[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fm)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fm=[new X,new X,new X,new X,new X,new X,new X,new X],pm=new X,mm=new dm,hm=new X,gm=new X,_m=new X,vm=new X,ym=new X,bm=new X,xm=new X,Sm=new X,Cm=new X,wm=new X,Tm=[1,0,0,0,1,0,0,0,1];function Em(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wm.fromArray(e,a);let o=i.x*Math.abs(wm.x)+i.y*Math.abs(wm.y)+i.z*Math.abs(wm.z),s=t.dot(wm),c=n.dot(wm),l=r.dot(wm);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var eh=new X,th=new Y,nh=0,rh=class extends td{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nh++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=sc,this.version=0,this._normalizationScale=e===void 0?void 0:dd(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)th.fromBufferAttribute(this,t),th.applyMatrix3(e),this.setXY(t,th.x,th.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)eh.fromBufferAttribute(this,t),eh.applyMatrix3(e),this.setXYZ(t,eh.x,eh.y,eh.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)eh.fromBufferAttribute(this,t),eh.applyMatrix4(e),this.setXYZ(t,eh.x,eh.y,eh.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)eh.fromBufferAttribute(this,t),eh.applyNormalMatrix(e),this.setXYZ(t,eh.x,eh.y,eh.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)eh.fromBufferAttribute(this,t),eh.transformDirection(e),this.setXYZ(t,eh.x,eh.y,eh.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fd(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pd(e,this.array):Math.round(e*t)}},ih=class extends rh{constructor(e,t,n){super(new Uint16Array(e),t,n)}},ah=class extends rh{constructor(e,t,n){super(new Uint32Array(e),t,n)}},oh=class extends rh{constructor(e,t,n){super(new Float32Array(e),t,n)}},sh=new dm,ch=new X,lh=new X,uh=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sh.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ch.subVectors(e,this.center);let t=ch.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ch,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ch.copy(e.center).add(lh)),this.expandByPoint(ch.copy(e.center).sub(lh)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dh=0,fh=new df,ph=new pp,mh=new X,hh=new dm,gh=new dm,_h=new X,vh=new X,yh=new X,bh=class e extends td{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dh++}),this.uuid=od(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?ah:ih)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Z().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fh.makeRotationFromQuaternion(e),this.applyMatrix4(fh),this}rotateX(e){return fh.makeRotationX(e),this.applyMatrix4(fh),this}rotateY(e){return fh.makeRotationY(e),this.applyMatrix4(fh),this}rotateZ(e){return fh.makeRotationZ(e),this.applyMatrix4(fh),this}translate(e,t,n){return fh.makeTranslation(e,t,n),this.applyMatrix4(fh),this}scale(e,t,n){return fh.makeScale(e,t,n),this.applyMatrix4(fh),this}lookAt(e){return ph.lookAt(e),ph.updateMatrix(),this.applyMatrix4(ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mh).negate(),this.translate(mh.x,mh.y,mh.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new oh(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&q(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dm);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hh.setFromBufferAttribute(n),this.morphTargetsRelative?(vh.addVectors(this.boundingBox.min,hh.min),yh.addVectors(this.boundingBox.max,hh.max),this.boundingBox.expandByPoint(vh),this.boundingBox.expandByPoint(yh)):(this.boundingBox.expandByPoint(hh.min),this.boundingBox.expandByPoint(hh.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&J(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new uh);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)J(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new X,1/0);else if(e){let n=this.boundingSphere.center;if(hh.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gh.setFromBufferAttribute(n),this.morphTargetsRelative?(vh.addVectors(hh.min,gh.min),yh.addVectors(hh.max,gh.max),hh.expandByPoint(vh),hh.expandByPoint(yh)):(hh.expandByPoint(gh.min),hh.expandByPoint(gh.max))}hh.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_h.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_h));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_h.fromBufferAttribute(a,t),o&&(mh.fromBufferAttribute(e,t),_h.add(mh)),r=Math.max(r,n.distanceToSquared(_h))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&J(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){J(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rh(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new X,s[e]=new X;let l=new X,u=new X,d=new X,f=new Y,p=new Y,m=new Y,h=new X,g=new X;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new X,b=new X,x=new X,S=new X;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rh(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new X,i=new X,a=new X,o=new X,s=new X,c=new X,l=new X,u=new X;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_h.fromBufferAttribute(e,t),_h.normalize(),e.setXYZ(t,_h.x,_h.y,_h.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rh(a,r,i)}if(this.index===null)return q(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xh=new X,Sh=new X,Ch=new Z,wh=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xh.subVectors(n,t).cross(Sh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xh),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ch.getNormalMatrix(e),r=this.coplanarPoint(xh).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Th=0,Eh=class extends td{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=od(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xp(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vu,this.stencilZFail=vu,this.stencilZPass=vu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){q(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?q(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xp().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wh().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new Y().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Y().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},eg=new X,tg=new X,ng=new X,rg=new X,ig=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eg)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eg.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eg.copy(this.origin).addScaledVector(this.direction,t),eg.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tg.copy(e).add(t).multiplyScalar(.5),ng.copy(t).sub(e).normalize(),rg.copy(this.origin).sub(tg);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ng),o=rg.dot(this.direction),s=-rg.dot(ng),c=rg.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tg).addScaledVector(ng,d),f}intersectSphere(e,t){if(e.radius<0)return null;eg.subVectors(e.center,this.origin);let n=eg.dot(this.direction),r=eg.dot(eg)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,eg)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,R=E-F*D,ee=O-P*A,te=k-F*A,ne=j-P*N,z=M-F*N,B=ne*te-z*ee,re=L*z-R*ne,ie=ee*R-te*L;if(r){if(B<0||re<0||ie<0)return null}else if((B<0||re<0||ie<0)&&(B>0||re>0||ie>0))return null;let ae=B+re+ie;if(ae===0)return null;let oe=I*(B*D+re*A+ie*N);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ag=class extends Eh{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new xp(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xf,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},og=new df,sg=new ig,cg=new uh,lg=new X,ug=new X,dg=new X,fg=new X,pg=new X,mg=new X,hg=new X,gg=new Y,_g=new Y,vg=new Y,yg=new of,bg=new of,xg=new X,Sg=new X,Cg=class extends pp{constructor(e=new bh,t=new ag){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bg.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(yg.fromBufferAttribute(a[e],t),o?bg.addScaledVector(yg,r):bg.addScaledVector(yg.sub(n),r))}n.add(bg)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cg.copy(n.boundingSphere),cg.applyMatrix4(i),sg.copy(e.ray).recast(e.near),cg.containsPoint(sg.origin)===!1&&(sg.intersectSphere(cg,lg)===null||sg.origin.distanceToSquared(lg)>(e.far-e.near)**2)||(og.copy(i).invert(),sg.copy(e.ray).applyMatrix4(og),(n.boundingBox===null||sg.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,sg)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wg(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wg(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wg(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wg(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wg(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ug),e.getVertexAttribute(`position`,c,dg),e.getVertexAttribute(`position`,l,fg);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Sg.copy(s),Sg.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Sg);return c<n.near||c>n.far?null:{distance:c,point:Sg.clone(),object:e}}(e,t,n,r,ug,dg,fg,xg);if(u){let t=new X;um.getBarycoord(xg,ug,dg,fg,t),i&&(e.getVertexAttribute(`uv`,s,gg),e.getVertexAttribute(`uv`,c,_g),e.getVertexAttribute(`uv`,l,vg),u.uv=new Y().addScaledVector(gg,t.x).addScaledVector(_g,t.y).addScaledVector(vg,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gg),e.getVertexAttribute(`uv1`,c,_g),e.getVertexAttribute(`uv1`,l,vg),u.uv1=new Y().addScaledVector(gg,t.x).addScaledVector(_g,t.y).addScaledVector(vg,t.z)),o&&(e.getVertexAttribute(`normal`,s,pg),e.getVertexAttribute(`normal`,c,mg),e.getVertexAttribute(`normal`,l,hg),u.normal=new X().addScaledVector(pg,t.x).addScaledVector(mg,t.y).addScaledVector(hg,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new X,materialIndex:0};um.getNormal(ug,dg,fg,n.normal),u.face=n,u.barycoord=t}return u}var Tg=class extends af{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ss,l=Ss,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eg=class extends rh{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},e_=new df,t_=new df,n_=[],r_=new dm,i_=new df,a_=new Cg,o_=new uh,s_=class extends Cg{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Eg(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,i_)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dm),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,e_),r_.copy(e.boundingBox).applyMatrix4(e_),this.boundingBox.union(r_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new uh),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,e_),o_.copy(e.boundingSphere).applyMatrix4(e_),this.boundingSphere.union(o_)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(a_.geometry=this.geometry,a_.material=this.material,a_.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),o_.copy(this.boundingSphere),o_.applyMatrix4(n),e.ray.intersectsSphere(o_)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,e_),t_.multiplyMatrices(n,e_),a_.matrixWorld=t_,a_.raycast(e,n_);for(let e=0,n=n_.length;e<n;e++){let n=n_[e];n.instanceId=i,n.object=this,t.push(n)}n_.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Eg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tg(new Float32Array(r*this.count),r,this.count,yc,sc));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},c_=new uh,l_=new Y(.5,.5),u_=new X,d_=class{constructor(e=new wh,t=new wh,n=new wh,r=new wh,i=new wh,a=new wh){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xu,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),c_.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),c_.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(c_)}intersectsSprite(e){return c_.center.set(0,0,0),c_.radius=.7071067811865476+l_.distanceTo(e.center),c_.applyMatrix4(e.matrixWorld),this.intersectsSphere(c_)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(u_.x=r.normal.x>0?e.max.x:e.min.x,u_.y=r.normal.y>0?e.max.y:e.min.y,u_.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(u_)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},f_=new df,p_=class e{constructor(){this.coordinateSystem=xu,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];f_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new d_),n[e].setFromProjectionMatrix(f_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new d_),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},m_=class extends Eh{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new xp(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},h_=new df,g_=new ig,__=new uh,v_=new X,y_=class extends pp{constructor(e=new bh,t=new m_){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),__.copy(n.boundingSphere),__.applyMatrix4(r),__.radius+=i,e.ray.intersectsSphere(__)===!1)return;h_.copy(r).invert(),g_.copy(e.ray).applyMatrix4(h_);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);v_.fromBufferAttribute(l,n),b_(v_,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)v_.fromBufferAttribute(l,a),b_(v_,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function b_(e,t,n,r,i,a,o){let s=g_.distanceSqToPoint(e);if(s<n){let n=new X;g_.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var x_=class extends af{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},S_=class extends af{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},C_=class extends af{constructor(e,t,n=oc,r,i,a,o=Ss,s=Ss,c,l=_c,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ef(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},w_=class extends C_{constructor(e,t=oc,n=301,r,i,a=Ss,o=Ss,s,c=_c){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},T_=class extends af{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},E_=class e extends bh{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new oh(c,3)),this.setAttribute(`normal`,new oh(l,3)),this.setAttribute(`uv`,new oh(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new X;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},e1=class e extends bh{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new X,_=new X,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new oh(u,3)),this.setAttribute(`normal`,new oh(d,3)),this.setAttribute(`uv`,new oh(f,2));function _(n){let i=p,a=new Y,m=new X,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},t1=class e extends bh{constructor(e=[new Y(0,-.5),new Y(.5,0),new Y(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=sd(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new X,d=new Y,f=new X,p=new X,m=new X,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new oh(a,3)),this.setAttribute(`uv`,new oh(o,2)),this.setAttribute(`normal`,new oh(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},n1=class e extends bh{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new oh(p,3)),this.setAttribute(`normal`,new oh(m,3)),this.setAttribute(`uv`,new oh(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},r1=class e extends bh{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new X,d=new X,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new oh(p,3)),this.setAttribute(`normal`,new oh(m,3)),this.setAttribute(`uv`,new oh(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function i1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(o1(i))i.isRenderTargetTexture?(q(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(o1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function a1(e){let t={};for(let n=0;n<e.length;n++){let r=i1(e[n]);for(let e in r)t[e]=r[e]}return t}function o1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function s1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xd.workingColorSpace}var c1={clone:i1,merge:a1},l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,d1=class extends Eh{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=u1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=i1(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new xp().setHex(r.value);break;case`v2`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new of().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Z().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new df().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},f1=class extends d1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},p1=class extends Eh{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new xp(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xp(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new Y(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xf,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},m1=class extends p1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Y(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xp(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xp(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xp(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return sd(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Eu(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Eu(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},h1=class extends Eh{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},g1=class extends Eh{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function v1(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var y1=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},b1=class extends y1{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case du:i=e,o=2*t-n;break;case fu:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case du:a=e,s=2*n-t;break;case fu:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},x1=class extends y1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},S1=class extends y1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},C1=class extends y1{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=E1(n,t,g,y,r);i[p]=w1(x,o,_,b,m)}return i}};function w1(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function T1(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function E1(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=w1(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=T1(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var e0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_1(t,this.TimeBufferType),this.values=_1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_1(e.times,Array),values:_1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),v1(e.settings)&&(n.settings={inTangents:_1(e.settings.inTangents,Array),outTangents:_1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new S1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new x1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new b1(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new C1(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ou:t=this.InterpolantFactoryMethodDiscrete;break;case su:t=this.InterpolantFactoryMethodLinear;break;case cu:t=this.InterpolantFactoryMethodSmooth;break;case lu:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return q(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ou;case this.InterpolantFactoryMethodLinear:return su;case this.InterpolantFactoryMethodSmooth:return cu;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;v1(this.settings)&&(t0(this.settings.inTangents,e),t0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;v1(this.settings)&&(n0(this.settings.inTangents,e),n0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(J(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(J(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){J(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){J(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){J(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===cu,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,v1(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function t0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function n0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}e0.prototype.ValueTypeName=``,e0.prototype.TimeBufferType=Float32Array,e0.prototype.ValueBufferType=Float32Array,e0.prototype.DefaultInterpolation=su;var r0=class extends e0{constructor(e,t,n){super(e,t,n)}};r0.prototype.ValueTypeName=`bool`,r0.prototype.ValueBufferType=Array,r0.prototype.DefaultInterpolation=ou,r0.prototype.InterpolantFactoryMethodLinear=void 0,r0.prototype.InterpolantFactoryMethodSmooth=void 0;var i0=class extends e0{constructor(e,t,n,r){super(e,t,n,r)}};i0.prototype.ValueTypeName=`color`;var a0=class extends e0{constructor(e,t,n,r){super(e,t,n,r)}};a0.prototype.ValueTypeName=`number`;var o0=class extends y1{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)hd.slerpFlat(i,0,a,c-o,a,c,s);return i}},s0=class extends e0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new o0(this.times,this.values,this.getValueSize(),e)}};s0.prototype.ValueTypeName=`quaternion`,s0.prototype.InterpolantFactoryMethodSmooth=void 0;var c0=class extends e0{constructor(e,t,n){super(e,t,n)}};c0.prototype.ValueTypeName=`string`,c0.prototype.ValueBufferType=Array,c0.prototype.DefaultInterpolation=ou,c0.prototype.InterpolantFactoryMethodLinear=void 0,c0.prototype.InterpolantFactoryMethodSmooth=void 0;var l0=class extends e0{constructor(e,t,n,r){super(e,t,n,r)}};l0.prototype.ValueTypeName=`vector`;var u0={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(d0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!d0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function d0(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var f0=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},p0=class{constructor(e){this.manager=e===void 0?f0:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};p0.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var m0=new WeakMap,h0=class extends p0{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=u0.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=m0.get(a);e===void 0&&(e=[],m0.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Su(`img`);function s(){l(),t&&t(this);let n=m0.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}m0.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),u0.remove(`image:${e}`);let n=m0.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}m0.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),u0.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},g0=class extends p0{constructor(e){super(e)}load(e,t,n,r){let i=new af,a=new h0(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},_0=class extends pp{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new xp(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},v0=new df,y0=new X,b0=new X,x0=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Y(512,512),this.mapType=tc,this.map=null,this.mapPass=null,this.matrix=new df,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new d_,this._frameExtents=new Y(1,1),this._viewportCount=1,this._viewports=[new of(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;y0.setFromMatrixPosition(e.matrixWorld),t.position.copy(y0),b0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(b0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){v0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(v0,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(v0)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},S0=new X,C0=new hd,w0=new X,T0=class extends pp{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new df,this.projectionMatrix=new df,this.projectionMatrixInverse=new df,this.coordinateSystem=xu,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(S0,C0,w0),w0.x===1&&w0.y===1&&w0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(S0,C0,w0.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(S0,C0,w0),w0.x===1&&w0.y===1&&w0.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(S0,C0,w0.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},E0=new X,ev=new Y,tv=new Y,nv=class extends T0{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ad*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(id*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ad*2*Math.atan(Math.tan(id*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){E0.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(E0.x,E0.y).multiplyScalar(-e/E0.z),E0.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(E0.x,E0.y).multiplyScalar(-e/E0.z)}getViewSize(e,t){return this.getViewBounds(e,ev,tv),t.subVectors(tv,ev)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(id*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},rv=class extends T0{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},iv=class extends x0{constructor(){super(new rv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},av=class extends _0{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pp.DEFAULT_UP),this.updateMatrix(),this.target=new pp,this.shadow=new iv}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ov=-90,sv=1,cv=class extends pp{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nv(ov,sv,e,t);r.layers=this.layers,this.add(r);let i=new nv(ov,sv,e,t);i.layers=this.layers,this.add(i);let a=new nv(ov,sv,e,t);a.layers=this.layers,this.add(a);let o=new nv(ov,sv,e,t);o.layers=this.layers,this.add(o);let s=new nv(ov,sv,e,t);s.layers=this.layers,this.add(s);let c=new nv(ov,sv,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},lv=class extends nv{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},uv=RegExp(`[\\[\\]\\.:\\/]`,`g`),dv=`[^\\[\\]\\.:\\/]`,fv=`((?:WC+[\\/:])*)`.replace(`WC`,dv),pv=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,dv),mv=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,dv),hv=RegExp(`^`+fv+`([^\\[\\]:\\/]+)?`+pv+mv+`$`),gv=[`material`,`materials`,`bones`,`map`],_v=[`__proto__`,`constructor`,`prototype`],vv=class{constructor(e,t,n){let r=n||yv.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yv=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(uv,``)}static parseTrackName(e){let t=hv.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);gv.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){q(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(_v.includes(r)||_v.includes(n.objectIndex)||_v.includes(i)||_v.includes(a)){J(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){J(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){J(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){J(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){J(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){J(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){J(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){J(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){J(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){J(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yv.Composite=vv,yv.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yv.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yv.prototype.GetterByBindingType=[yv.prototype._getValue_direct,yv.prototype._getValue_array,yv.prototype._getValue_arrayElement,yv.prototype._getValue_toArray],yv.prototype.SetterByBindingTypeAndVersioning=[[yv.prototype._setValue_direct,yv.prototype._setValue_direct_setNeedsUpdate,yv.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yv.prototype._setValue_array,yv.prototype._setValue_array_setNeedsUpdate,yv.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yv.prototype._setValue_arrayElement,yv.prototype._setValue_arrayElement_setNeedsUpdate,yv.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yv.prototype._setValue_fromArray,yv.prototype._setValue_fromArray_setNeedsUpdate,yv.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bv=new df,xv=class{constructor(e,t,n=0,r=1/0){this.ray=new ig(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Sf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):J(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bv),this}intersectObject(e,t=!0,n=[]){return Cv(e,this,n,t),n.sort(Sv),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Cv(e[r],this,n,t);return n.sort(Sv),n}};function Sv(e,t){return e.distance-t.distance}function Cv(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Cv(r[e],t,n,!0)}}var wv=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=sd(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(sd(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};hs=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},hs.prototype.isMatrix2=!0;var Tv=new Y,Ev=class{constructor(e=new Y(1/0,1/0),t=new Y(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tv.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tv).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}};function ey(e,t,n,r){let i=function(e){switch(e){case tc:case nc:return{byteLength:1,components:1};case ic:case rc:case cc:return{byteLength:2,components:1};case lc:case uc:return{byteLength:2,components:4};case oc:case ac:case sc:return{byteLength:4,components:1};case fc:case pc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case mc:return e*t;case yc:case bc:return e*t/i.components*i.byteLength;case xc:case Sc:return e*t*2/i.components*i.byteLength;case hc:return e*t*3/i.components*i.byteLength;case gc:case Cc:return e*t*4/i.components*i.byteLength;case wc:case Tc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ec:case el:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nl:case il:return Math.max(e,16)*Math.max(t,8)/4;case tl:case rl:return Math.max(e,8)*Math.max(t,8)/2;case al:case ol:case cl:case ll:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case sl:case ul:case dl:case fl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ml:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case hl:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case yl:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case bl:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case wl:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Tl:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case El:case eu:case tu:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nu:case ru:return Math.ceil(e/4)*Math.ceil(t/4)*8;case iu:case au:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?q(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function ty(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ny(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var ry={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},iy=class extends cf{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new x_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new E_(5,5,5),i=new d1({name:`CubemapFromEquirect`,uniforms:i1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cg(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ts),new cv(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ay=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new cv(1,10,null),this._boxMesh=new Cg(new E_(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ly(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=cy(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ly(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cy(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function oy(e,t,n){return new iy(e,{minFilter:ec,generateMipmaps:t,type:cc,colorSpace:hu,depthBuffer:n})}function sy(e,t,n){return new d1({name:e,uniforms:t,vertexShader:ry.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function cy(e){return sy(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ly(e){return sy(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var uy=256,dy=256,fy=512,py=class{constructor(e){this._cubeMapGenerator=new ay(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ud(6/i),16),uy),o=Math.min(2*a,dy),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=oy(a,!1,!1),n.texture.minFilter=Ts);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=sy(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ud(n),dy),fy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=oy(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new xp(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Z}},envmap:{envMap:{value:null},envMapRotation:{value:new Z},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Z}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Z}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Z},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Z},normalScale:{value:new Y(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Z},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Z}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Z}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Z}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xp(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xp(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0},uvTransform:{value:new Z}},sprite:{diffuse:{value:new xp(0xffffff)},opacity:{value:1},center:{value:new Y(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Z},alphaMap:{value:null},alphaMapTransform:{value:new Z},alphaTest:{value:0}}},my={basic:{uniforms:a1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:ry.meshbasic_vert,fragmentShader:ry.meshbasic_frag},lambert:{uniforms:a1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new xp(0)},envMapIntensity:{value:1}}]),vertexShader:ry.meshlambert_vert,fragmentShader:ry.meshlambert_frag},phong:{uniforms:a1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new xp(0)},specular:{value:new xp(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ry.meshphong_vert,fragmentShader:ry.meshphong_frag},standard:{uniforms:a1([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new xp(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ry.meshphysical_vert,fragmentShader:ry.meshphysical_frag},toon:{uniforms:a1([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new xp(0)}}]),vertexShader:ry.meshtoon_vert,fragmentShader:ry.meshtoon_frag},matcap:{uniforms:a1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:ry.meshmatcap_vert,fragmentShader:ry.meshmatcap_frag},points:{uniforms:a1([Q.points,Q.fog]),vertexShader:ry.points_vert,fragmentShader:ry.points_frag},dashed:{uniforms:a1([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ry.linedashed_vert,fragmentShader:ry.linedashed_frag},depth:{uniforms:a1([Q.common,Q.displacementmap]),vertexShader:ry.depth_vert,fragmentShader:ry.depth_frag},normal:{uniforms:a1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:ry.meshnormal_vert,fragmentShader:ry.meshnormal_frag},sprite:{uniforms:a1([Q.sprite,Q.fog]),vertexShader:ry.sprite_vert,fragmentShader:ry.sprite_frag},background:{uniforms:{uvTransform:{value:new Z},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ry.background_vert,fragmentShader:ry.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Z}},vertexShader:ry.backgroundCube_vert,fragmentShader:ry.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ry.cube_vert,fragmentShader:ry.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ry.equirect_vert,fragmentShader:ry.equirect_frag},distance:{uniforms:a1([Q.common,Q.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ry.distance_vert,fragmentShader:ry.distance_frag},shadow:{uniforms:a1([Q.lights,Q.fog,{color:{value:new xp(0)},opacity:{value:1}}]),vertexShader:ry.shadow_vert,fragmentShader:ry.shadow_frag}};my.physical={uniforms:a1([my.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Z},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Z},clearcoatNormalScale:{value:new Y(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Z},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Z},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Z},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Z},sheen:{value:0},sheenColor:{value:new xp(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Z},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Z},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Z},transmissionSamplerSize:{value:new Y},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Z},attenuationDistance:{value:0},attenuationColor:{value:new xp(0)},specularColor:{value:new xp(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Z},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Z},anisotropyVector:{value:new Y},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Z}}]),vertexShader:ry.meshphysical_vert,fragmentShader:ry.meshphysical_frag};var hy={r:0,b:0,g:0},gy=new df,_y=new Z;_y.set(-1,0,0,0,1,0,0,0,1);function vy(e,t,n,r,i,a){let o=new xp(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new py(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(hy,s1(e)),n.buffers.color.setClear(hy.r,hy.g,hy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cg(new E_(1,1,1),new d1({name:`BackgroundCubeMaterial`,uniforms:i1(my.backgroundCube.uniforms),vertexShader:my.backgroundCube.vertexShader,fragmentShader:my.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(_y),l.material.toneMapped=xd.getTransfer(i.colorSpace)!==_u,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cg(new n1(2,2),new d1({name:`BackgroundMaterial`,uniforms:i1(my.background.uniforms),vertexShader:my.background.vertexShader,fragmentShader:my.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xd.getTransfer(i.colorSpace)!==_u,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function yy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function by(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function xy(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(q(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&q(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&q(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Sy(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wh,s=new Z,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Cy=256,wy=3,Ty=20,Ey=256,e2=16,t2=3,n2=new X,r2=new xp,i2=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ay(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=n2}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(r2));let h=new cv(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Cy,ud(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Cy:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=oy(e,!1,!1),n=Math.log2(e)-wy;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=oy(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sy(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ey}u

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
	`),this._integrationMaterial=sy(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:e2}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/e2);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-t2)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Ey*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sy(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ty}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function a2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new i2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new i2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new iy(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function o2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Eu(`WebGLRenderer: `+e+` extension not supported.`),t}}}function s2(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?ah:ih)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function c2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function l2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:J(`WebGLInfo: Unknown draw mode:`,r)}}}}function u2(e,t,n){let r=new WeakMap,i=new of;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new lf(h,p,m,u);g.type=sc,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new Y(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function d2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var f2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function p2(e,t,n,r,i,a){let o=new cf(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bh;u.setAttribute(`position`,new oh([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new oh([0,2,0,0,2,0],2));let d=new f1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cg(u,d),p=new rv(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new cf(t,n,{type:cc,depthBuffer:!1,stencilBuffer:!1}),c=new cf(t,n,{type:cc,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new C_(t,n),a===!0&&(l.format=vc,l.type=dc)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xd.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=f2[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var m2=new af,h2=new C_(1,1),g2=new w_(1),_2=new lf,v2=new uf,y2=new x_,b2=[],x2=[],S2=new Float32Array(16),C2=new Float32Array(9),w2=new Float32Array(4);function T2(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=b2[i];if(a===void 0&&(a=new Float32Array(i),b2[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function E2(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function e4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function t4(e,t){let n=x2[t];n===void 0&&(n=new Int32Array(t),x2[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function n4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function r4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(E2(n,t))return;e.uniform2fv(this.addr,t),e4(n,t)}}function i4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(E2(n,t))return;e.uniform3fv(this.addr,t),e4(n,t)}}function a4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(E2(n,t))return;e.uniform4fv(this.addr,t),e4(n,t)}}function o4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(E2(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),e4(n,t)}else{if(E2(n,r))return;w2.set(r),e.uniformMatrix2fv(this.addr,!1,w2),e4(n,r)}}function s4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(E2(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),e4(n,t)}else{if(E2(n,r))return;C2.set(r),e.uniformMatrix3fv(this.addr,!1,C2),e4(n,r)}}function c4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(E2(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),e4(n,t)}else{if(E2(n,r))return;S2.set(r),e.uniformMatrix4fv(this.addr,!1,S2),e4(n,r)}}function l4(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function u4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(E2(n,t))return;e.uniform2iv(this.addr,t),e4(n,t)}}function d4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(E2(n,t))return;e.uniform3iv(this.addr,t),e4(n,t)}}function f4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(E2(n,t))return;e.uniform4iv(this.addr,t),e4(n,t)}}function p4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function m4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(E2(n,t))return;e.uniform2uiv(this.addr,t),e4(n,t)}}function h4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(E2(n,t))return;e.uniform3uiv(this.addr,t),e4(n,t)}}function g4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(E2(n,t))return;e.uniform4uiv(this.addr,t),e4(n,t)}}function _4(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function v4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_4(h2):m2,n.setTexture2D(t||a,i)}function y4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||v2,i)}function b4(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_4(g2):y2,n.setTextureCube(t||a,i)}function x4(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_2,i)}function S4(e,t){e.uniform1fv(this.addr,t)}function C4(e,t){let n=T2(t,this.size,2);e.uniform2fv(this.addr,n)}function w4(e,t){let n=T2(t,this.size,3);e.uniform3fv(this.addr,n)}function T4(e,t){let n=T2(t,this.size,4);e.uniform4fv(this.addr,n)}function E4(e,t){let n=T2(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function e3(e,t){let n=T2(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function t3(e,t){let n=T2(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function n3(e,t){e.uniform1iv(this.addr,t)}function r3(e,t){e.uniform2iv(this.addr,t)}function i3(e,t){e.uniform3iv(this.addr,t)}function a3(e,t){e.uniform4iv(this.addr,t)}function o3(e,t){e.uniform1uiv(this.addr,t)}function s3(e,t){e.uniform2uiv(this.addr,t)}function c3(e,t){e.uniform3uiv(this.addr,t)}function l3(e,t){e.uniform4uiv(this.addr,t)}function u3(e,t,n){let r=this.cache,i=t.length,a=t4(n,i),o;E2(r,a)||(e.uniform1iv(this.addr,a),e4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_4(h2):m2;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function d3(e,t,n){let r=this.cache,i=t.length,a=t4(n,i);E2(r,a)||(e.uniform1iv(this.addr,a),e4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||v2,a[e])}function f3(e,t,n){let r=this.cache,i=t.length,a=t4(n,i),o;E2(r,a)||(e.uniform1iv(this.addr,a),e4(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_4(g2):y2;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function p3(e,t,n){let r=this.cache,i=t.length,a=t4(n,i);E2(r,a)||(e.uniform1iv(this.addr,a),e4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_2,a[e])}var m3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return n4;case 35664:return r4;case 35665:return i4;case 35666:return a4;case 35674:return o4;case 35675:return s4;case 35676:return c4;case 5124:case 35670:return l4;case 35667:case 35671:return u4;case 35668:case 35672:return d4;case 35669:case 35673:return f4;case 5125:return p4;case 36294:return m4;case 36295:return h4;case 36296:return g4;case 35678:case 36198:case 36298:case 36306:case 35682:return v4;case 35679:case 36299:case 36307:return y4;case 35680:case 36300:case 36308:case 36293:return b4;case 36289:case 36303:case 36311:case 36292:return x4}}(t.type)}},h3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return S4;case 35664:return C4;case 35665:return w4;case 35666:return T4;case 35674:return E4;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return n3;case 35667:case 35671:return r3;case 35668:case 35672:return i3;case 35669:case 35673:return a3;case 5125:return o3;case 36294:return s3;case 36295:return c3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return u3;case 35679:case 36299:case 36307:return d3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return p3}}(t.type)}},g3=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_3=/(\w+)(\])?(\[|\.)?/g;function v3(e,t){e.seq.push(t),e.map[t.id]=t}function y3(e,t,n){let r=e.name,i=r.length;for(_3.lastIndex=0;;){let a=_3.exec(r),o=_3.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){v3(n,l===void 0?new m3(s,e,t):new h3(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new g3(s),v3(n,e)),n=e}}}var b3=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);y3(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function x3(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var S3=37297,C3=0,w3=new Z;function T3(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var E3={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},e6=new X;function t6(e){return e!==``}function n6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var i6=/^[ \t]*#include +<([\w\d./]+)>/gm;function a6(e){return e.replace(i6,o6)}function o6(e,t){let n=ry[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return a6(n)}var s6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c6(e){return e.replace(s6,l6)}function l6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function u6(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var d6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},f6={302:`ENVMAP_MODE_REFRACTION`},p6={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function m6(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return d6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:f6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:p6[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(t6).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t6).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(t6).join(`
`)).length>0&&(g+=`
`)):(h=[u6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(t6).join(`
`),g=[u6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:ry.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=E3[t];return n===void 0?(q(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,ry.colorspace_pars_fragment,function(e,t){let n=function(e){xd._getMatrix(w3,xd.workingColorSpace,e);let t=`mat3( ${w3.elements.map(e=>e.toFixed(4))} )`;switch(xd.getTransfer(e)){case gu:return[t,`LinearTransferOETF`];case _u:return[t,`sRGBTransferOETF`];default:return q(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xd.getLuminanceCoefficients(e6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${e6.x.toFixed(4)}, ${e6.y.toFixed(4)}, ${e6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(t6).join(`
`)),o=a6(o),o=n6(o,n),o=r6(o,n),s=a6(s),s=n6(s,n),s=r6(s,n),o=c6(o),s=c6(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=x3(i,i.VERTEX_SHADER,v),x=x3(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=T3(i,b,`vertex`),n=T3(i,x,`fragment`);J(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):q(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new b3(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,S3)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=C3++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var h6=0,g6=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new _6(e),t.set(e,n)),n}},_6=class{constructor(e){this.id=h6++,this.code=e,this.usedTimes=0}};function v6(e,t,n,r,i,a){let o=new Sf,s=new g6,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&q(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=my[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,R=L&&x.isPMREMTexture===!0,ee=!!i.aoMap,te=!!i.lightMap,ne=!!i.bumpMap&&i.wireframe===!1,z=!!i.normalMap,B=!!i.displacementMap,re=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,V=ce&&!!i.diffuseRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,H=fe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,U=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=pe&&!!i.transmissionMap,we=pe&&!!i.thicknessMap,Te=!!i.gradientMap,Ee=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=R?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xd.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:R,envMapMaxLod:R?it.length-1:null,envMapSize:R?it[0].width:null,aoMap:ee,lightMap:te,bumpMap:ne,normalMap:z,displacementMap:B,emissiveMap:re,normalMapObjectSpace:z&&i.normalMapType===1,normalMapTangentSpace:z&&i.normalMapType===0,packedNormalMap:z&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:V,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:H,specularMap:xe,specularColorMap:U,specularIntensityMap:Se,transmission:pe,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ee,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:ee&&p(i.aoMap.channel),lightMapUv:te&&p(i.lightMap.channel),bumpMapUv:ne&&p(i.bumpMap.channel),normalMapUv:z&&p(i.normalMap.channel),displacementMapUv:B&&p(i.displacementMap.channel),emissiveMapUv:re&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:U&&p(i.specularColorMap.channel),specularIntensityMapUv:Se&&p(i.specularIntensityMap.channel),transmissionMapUv:Ce&&p(i.transmissionMap.channel),thicknessMapUv:we&&p(i.thicknessMap.channel),alphaMapUv:Ee&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(z||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Ee),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&z===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&xd.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:re&&i.emissiveMap.isVideoTexture===!0&&xd.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=my[t];n=c1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new m6(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function y6(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function b6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function x6(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function S6(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||b6),r.length>1&&r.sort(t||x6),i.length>1&&i.sort(t||x6)}}}function C6(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new S6,e.set(t,[i])):n>=r.length?(i=new S6,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function w6(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new X,color:new xp};break;case`SpotLight`:n={position:new X,direction:new X,color:new xp,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new X,color:new xp,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new X,skyColor:new xp,groundColor:new xp};break;case`RectAreaLight`:n={color:new xp,position:new X,halfWidth:new X,halfHeight:new X}}return e[t.id]=n,n}}}var T6=0;function E6(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function eb(e){let t=new w6,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Y,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new X,a=new df,o=new df;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(E6);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=T6++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function tb(e){let t=new eb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function nb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new tb(e),t.set(n,[a])):r>=i.length?(a=new tb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ib=`uniform sampler2D shadow_pass;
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
}`,ab=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],ob=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],sb=new df,cb=new X,lb=new X;function ub(e,t,n){let r=new d_,i=new Y,a=new Y,o=new of,s=new h1,c=new g1,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new d1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Y},radius:{value:4}},vertexShader:rb,fragmentShader:ib}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new bh;m.setAttribute(`position`,new rh(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Cg(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(q(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){q(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){q(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new cf(i.x,i.y,{format:xc,type:cc,minFilter:Ts,magFilter:Ts,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new C_(i.x,i.y,sc),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_c,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ss,d.map.depthTexture.magFilter=Ss}else l.isPointLight?(d.map=new iy(i.x),d.map.depthTexture=new w_(i.x,oc)):(d.map=new cf(i.x,i.y),d.map.depthTexture=new C_(i.x,i.y,oc)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_c,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ts,d.map.depthTexture.magFilter=Ts):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ss,d.map.depthTexture.magFilter=Ss);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),cb.setFromMatrixPosition(l.matrixWorld),e.position.copy(cb),lb.copy(e.position),lb.add(ab[t]),e.up.copy(ob[t]),e.lookAt(lb),e.updateMatrixWorld(),n.makeTranslation(-cb.x,-cb.y,-cb.z),sb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(sb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new cf(i.x,i.y,{format:xc,type:cc}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function db(e,t){let n=new function(){let t=!1,n=new of,r=null,i=new of(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ne(e.DEPTH_TEST):z(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ed[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ne(e.STENCIL_TEST):z(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xp(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new of().fromArray(F),R=new of().fromArray(I);function ee(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let te={};te[e.TEXTURE_2D]=ee(e.TEXTURE_2D,e.TEXTURE_2D,1),te[e.TEXTURE_CUBE_MAP]=ee(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[e.TEXTURE_2D_ARRAY]=ee(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),te[e.TEXTURE_3D]=ee(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ne(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),ne(e.CULL_FACE),ie(0);function ne(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function z(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let B={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};B[103]=e.MIN,B[104]=e.MAX;let re={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(z(e.BLEND),p=!1);else if(p===!1&&(ne(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:J(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:J(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:J(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:J(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(B[n],B[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(re[r],re[i],re[o],re[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?z(e.CULL_FACE):(ne(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(ne(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):z(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ne,disable:z,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?z(e.CULL_FACE):ne(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):z(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?ne(e.SCISSOR_TEST):z(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||te[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){J(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){J(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){R.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),R.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xp(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),R.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function fb(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Y,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Su(`canvas`)}function v(e,t,n){let r=1,i=le(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),q(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&q(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];q(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||q(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gu:xd.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,q(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)q(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)q(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ne(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ee(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xd.getPrimaries(xd.workingColorSpace),r=o.colorSpace===``?null:xd.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ce(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(R(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=le(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let F={[ys]:e.REPEAT,[bs]:e.CLAMP_TO_EDGE,[xs]:e.MIRRORED_REPEAT},I={[Ss]:e.NEAREST,[Cs]:e.NEAREST_MIPMAP_NEAREST,[ws]:e.NEAREST_MIPMAP_LINEAR,[Ts]:e.LINEAR,[Es]:e.LINEAR_MIPMAP_NEAREST,[ec]:e.LINEAR_MIPMAP_LINEAR},L={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Eu(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Ss,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Cs:Ss),e.texParameteri(n,e.TEXTURE_WRAP_S,F[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,F[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,F[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,I[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,I[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,L[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function te(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ne(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ee(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xd.getPrimaries(xd.workingColorSpace),r=o.colorSpace===``?null:xd.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ce(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vc,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=te(n.start,r.width,4),c=te(t.start,r.width,4);n.start<=i+1&&a===c&&te(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=ey(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?q(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=ey(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=le(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=le(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function z(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function B(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);se(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)se(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ie(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)re(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?re(i.__webglFramebuffer[0],t,0):re(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),B(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),B(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ae=[];function oe(e){return Math.min(i.maxSamples,e.samples)}function se(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ce(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xd.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&q(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):J(`WebGLTextures: Unsupported texture color space:`,n)),t}function le(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&q(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ne(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ne(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&z(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ie(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&se(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),B(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)z(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),R(c,a),z(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)z(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else z(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ie(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(se(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ae.length=0,ae.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ae.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=z,this.useMultisampledRTT=se,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function pb(e,t){return{convert:function(n,r=``){let i,a=xd.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var mb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hb=`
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

}`,gb=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new T_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new d1({vertexShader:mb,fragmentShader:hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cg(new n1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_b=class extends td{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new gb,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new Y,C=null,w=null,T=new nv;T.viewport=new of;let E=new nv;E.viewport=new of;let D=[T,E],O=new lv,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new gp,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new gp,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new gp,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&q(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vc:_c,a=_.stencil?dc:oc);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new cf(d.textureWidth,d.textureHeight,{format:gc,type:tc,depthTexture:new C_(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new cf(f.framebufferWidth,f.framebufferHeight,{format:gc,type:tc,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ad*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new ty;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new nv,o.layers.enable(n),o.viewport=new of,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new T_,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},vb=new df,yb=new Z;yb.set(-1,0,0,0,1,0,0,0,1);function bb(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(vb.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(yb),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,s1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function xb(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?q(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):q(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cb=null,wb=class{constructor(e={}){let{canvas:t=function(){let e=Su(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tc}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Cc,Sc,bc]),g=new Set([tc,oc,ic,dc,lc,uc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=mu;let j=0,M=0,N=null,P=-1,F=null,I=new of,L=new of,R=null,ee=new xp(0),te=0,ne=t.width,z=t.height,B=1,re=null,ie=null,ae=new of(0,0,ne,z),oe=new of(0,0,ne,z),se=!1,ce=new d_,le=new p_,ue=!1,de=!1,fe=new df,pe=new X,me=new of,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return N===null?B:1}let V=n;function ve(e,n){return t.getContext(e,n)}let ye,be,H,xe,U,Se,Ce,we,Te,Ee,et,tt,nt,rt,it,at,ot,W,st,ct,lt,ut,dt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,mt,!1),t.addEventListener(`webglcontextrestored`,ht,!1),t.addEventListener(`webglcontextcreationerror`,gt,!1),V===null){let t=`webgl2`;if((V=ve(t,e))===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ft()}catch(e){throw t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),J(`WebGLRenderer: `+e.message),e}function ft(){ye=new o2(V),ye.init(),lt=new pb(V,ye),be=new xy(V,ye,e,lt),H=new db(V,ye),be.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),xe=new l2(V),U=new y6,Se=new fb(V,ye,H,U,be,lt,xe),Ce=new a2(T),we=new ny(V),ut=new yy(V,we),Te=new s2(V,we,xe,ut),Ee=new d2(V,Te,we,ut,xe),W=new u2(V,be,Se),it=new Sy(U),et=new v6(T,Ce,ye,be,ut,it),tt=new bb(T,U),nt=new C6,rt=new nb(ye),ot=new vy(T,Ce,H,Ee,p,s),at=new ub(T,Ee,be),dt=new xb(V,xe,be,H),st=new by(V,ye,xe),ct=new c2(V,ye,xe),xe.programs=et.programs,T.capabilities=be,T.extensions=ye,T.properties=U,T.renderLists=nt,T.shadowMap=at,T.state=H,T.info=xe}m!==1009&&(w=new p2(m,t.width,t.height,o,r,i));let pt=new _b(T,V);function mt(e){e.preventDefault(),wu(`WebGLRenderer: Context Lost.`),E=!0}function ht(){wu(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=at.enabled,n=at.autoUpdate,r=at.needsUpdate,i=at.type;ft(),xe.autoReset=e,at.enabled=t,at.autoUpdate=n,at.needsUpdate=r,at.type=i}function gt(e){J(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function _t(e){let t=e.target;t.removeEventListener(`dispose`,_t),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){et.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&et.releaseShaderCache(e)})(e),U.remove(e)}(t)}function vt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&it.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,nn(e,t,r),e.side=0,e.needsUpdate=!0,nn(e,t,r),e.side=2):nn(e,t,r)}this.xr=pt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(e){e!==void 0&&e!==B&&(B=e,this.setSize(ne,z,!1))},this.getSize=function(e){return e.set(ne,z)},this.setSize=function(e,n,r=!0){pt.isPresenting?q(`WebGLRenderer: Can't change size while VR device is presenting.`):(ne=e,z=n,t.width=Math.floor(e*B),t.height=Math.floor(n*B),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ne*B,z*B).floor()},this.setDrawingBufferSize=function(e,n,r){ne=e,z=n,B=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)J(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){q(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),H.viewport(I.copy(ae).multiplyScalar(_e()).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),H.scissor(L.copy(oe).multiplyScalar(_e()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){H.setScissorTest(se=e)},this.setOpaqueSort=function(e){re=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(ot.getClearColor())},this.setClearColor=function(){ot.setClearColor(...arguments)},this.getClearAlpha=function(){return ot.getClearAlpha()},this.setClearAlpha=function(){ot.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=ot.getClearColor(),r=ot.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,mt,!1),t.removeEventListener(`webglcontextrestored`,ht,!1),t.removeEventListener(`webglcontextcreationerror`,gt,!1),w!==null&&w.dispose(),ot.dispose(),nt.dispose(),rt.dispose(),Se.dispose(),U.dispose(),Ce.dispose(),Ee.dispose(),Te.dispose(),ut.dispose(),dt.dispose(),et.dispose(),pt.dispose(),pt.removeEventListener(`sessionstart`,bt),pt.removeEventListener(`sessionend`,xt),St.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=he),Se.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xd.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==F)){let t=e===F&&r.id===P;it.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==it.numPlanes||v.numIntersection!==it.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===tn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=nn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):nn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,Se),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,Se),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,Se),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,Se)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,Se))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,Se),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,Se),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,Se));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&W.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(Cb===null&&(Cb=new Tg(Sb,16,16,xc,cc),Cb.name=`DFG_LUT`,Cb.minFilter=Ts,Cb.magFilter=Ts,Cb.wrapS=bs,Cb.wrapT=bs,Cb.generateMipmaps=!1,Cb.needsUpdate=!0),Cb)),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&tt.refreshFogUniforms(j,a),tt.refreshMaterialUniforms(j,r,B,z,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}b3.upload(V,rn(v),j,Se)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(b3.upload(V,rn(v),j,Se),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];dt.update(n,w),dt.bind(n,w)}}return w}(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=Te.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;ut.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=we.get(c),(g=ct).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*_e()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=rt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,(ue=it.init(this.clippingPlanes,de))===!0&&it.setGlobalState(this.clippingPlanes,t),D!==null&&at.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];vt(o,n,t,e),r.add(o)}else vt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let yt=null;function bt(){St.stop()}function xt(){St.start()}let St=new ty;function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&it.setGlobalState(T.clippingPlanes,n),r&&H.viewport(I.copy(r)),i.length>0&&Et(i,t,n),a.length>0&&Et(a,t,n),o.length>0&&Et(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Tt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new cf(1,1,{generateMipmaps:!0,type:e?cc:tc,minFilter:ec,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xd.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ee),(te=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ge&&ot.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&it.setGlobalState(T.clippingPlanes,r),Et(e,n,r),Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,en(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Se.updateMultisampleRenderTarget(a),Se.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ee,te),d!==void 0&&(r.viewport=d),T.toneMapping=u}function Et(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&en(o,t,n,s,l,c)}}function en(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function tn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function nn(e,t,n){t.isScene!==!0&&(t=he);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=et.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=et.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,_t),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return an(e,s),d}else s.uniforms=et.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=et.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=it.uniform),an(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=tn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function rn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=b3.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function an(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function on(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}St.setAnimationLoop(function(e){yt&&yt(e)}),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){yt=e,pt.setAnimationLoop(e),e===null?St.stop():St.start()},pt.addEventListener(`sessionstart`,bt),pt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){J(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=pt.enabled===!0&&pt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(t),t=pt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=rt.get(e,C.length),x.init(t),x.state.textureUnits=Se.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,xu,t.reversedDepth),de=this.localClippingEnabled,ue=it.init(this.clippingPlanes,de),b=nt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,T.sortObjects)}Ct(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(re,ie),(ge=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1)&&ot.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&it.beginShadows();let i=x.state.shadowsArray;if(at.render(i,e,t),ue===!0&&it.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Tt(n,r,e,i[t]);ge&&ot.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(b,e,n,n.viewport)}}else r.length>0&&Tt(n,r,e,t),ge&&ot.render(e),wt(b,e,t)}N!==null&&M===0&&(Se.updateMultisampleRenderTarget(N),Se.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),ut.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],Se.setTextureUnits(x.state.textureUnits),ue===!0&&it.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest,H.viewport(I),H.scissor(L),H.setScissorTest(R),P=-1;return}if(o.__webglFramebuffer===void 0)Se.setupRenderTarget(e);else if(o.__hasExternalTextures)Se.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Se.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Se.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),R=e.scissorTest}else I.copy(ae).multiplyScalar(B).round(),L.copy(oe).multiplyScalar(B).round(),R=se;if(n!==0&&(r=O),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(I),H.scissor(L),H.setScissorTest(R),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=U.get(e.textures[r]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=on(o);if(u.__formatReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){J(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,lt.convert(c),lt.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=on(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,lt.convert(u),lt.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Se.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=lt.convert(t.format),_=lt.convert(t.type),v;t.isData3DTexture?(Se.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Se.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(Se.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,k),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&Se.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Se.setTextureCube(e,0):e.isData3DTexture?Se.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Se.setTexture2DArray(e,0):Se.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,H.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xu}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xd._getDrawingBufferColorSpace(e),t.unpackColorSpace=xd._getUnpackColorSpace()}},Tb=1.1,Eb=6.7,e8={square:{l:11.9,point:5.15,row:5},long:{l:17,point:7.3,row:7}},t8=e8.square.l,n8=e8.square.point,r8=e8.square.row,i8=.62,a8=1.16,o8=.52,s8=-.34,c8=15.8,l8=t8+2*i8,u8=.5,d8=.3,f8=.78,p8=1.5;function m8(e){return(e<6?-1:1)*(.63+(e<6?5.5-e:e-5.5)*Tb)}function h8(e){return e<=12?12-e:e-13}function g8(e){return e<=12}function _8(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new bh;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=v8(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=v8(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function v8(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?sc:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new rh(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var y8=class{constructor(){W(this,`p`,[]),W(this,`n`,[]),W(this,`uv`,[]),W(this,`i`,[])}quad(e,t){let n=this.p.length/3,r=new X().subVectors(e[1],e[0]).cross(new X().subVectors(e[3],e[0])).normalize();e.forEach((e,n)=>{this.p.push(e.x,e.y,e.z),this.n.push(r.x,r.y,r.z),this.uv.push(...t[n])}),this.i.push(n,n+1,n+2,n,n+2,n+3)}build(){let e=new bh;return e.setAttribute(`position`,new oh(this.p,3)),e.setAttribute(`normal`,new oh(this.n,3)),e.setAttribute(`uv`,new oh(this.uv,2)),e.setIndex(this.i),e}},b8=4.157;function x8(e){let t=new y8,n=new y8,r=e.bevel,i=-e.w/2,a=e.w/2,o=-e.l/2,s=e.l/2,c=[{a:[i,s],b:[a,s],o:[0,1],w:e.end,wa:e.left,wb:e.right},{a:[a,s],b:[a,o],o:[1,0],w:e.right,wa:e.end,wb:e.end},{a:[a,o],b:[i,o],o:[0,-1],w:e.end,wa:e.right,wb:e.left},{a:[i,o],b:[i,s],o:[-1,0],w:e.left,wa:e.end,wb:e.end}];for(let i of c){let[a,o]=i.a,[s,c]=i.b,l=Math.hypot(s-a,c-o),u=(s-a)/l,d=(c-o)/l,f=(e,t,n)=>{let r=e?s:a,l=e?c:o,f=e?i.wb*t:-i.wa*t;return new X(r+i.o[0]*i.w*t+u*f,n,l+i.o[1]*i.w*t+d*f)},p=e=>((e.x-a)*u+(e.z-o)*d-l/2)/b8,m=r/i.w,h=(e,t,n,r,i,a,o,s=1)=>{let c=[f(0,r,i),f(1,r,i),f(1,t,n),f(0,t,n)];e.quad(c,[[p(c[0])*s,o],[p(c[1])*s,o],[p(c[2])*s,a],[p(c[3])*s,a]])},g=e.top-e.bottom;h(n,0,e.ground,0,e.top-r,0,(e.top-r-e.ground)/4,b8/4),h(t,0,e.top-r,m,e.top,0,m),h(t,m,e.top,1-m,e.top,m,1-m),h(t,1-m,e.top,1,e.top-r,1-m,1),h(t,1,e.top-r,1,e.bottom+.02,0,1,.62/g)}return{strip:t.build(),wood:n.build()}}function S8(e=56){let t=d8/2,n=[],r=[[0,t-.03],[.2,t-.03],[.3,t-.026],[.365,t-.012],[.395,t-.002],[.42,t],[.44,t-.002],[.462,t-.012],[.482,t-.03],[.494,t-.055],[u8,t-.085]];for(let[e,t]of[...r].reverse())n.push(new Y(e,-t));for(let[e,t]of[[u8-.012,-.02],[u8-.012,.02]])n.push(new Y(e,t));for(let[e,t]of r.slice().reverse())n.push(new Y(e,t));let i=new t1([...n.slice(0,r.length).reverse(),...n.slice(r.length)],e),a=i.attributes.position,o=i.attributes.uv;for(let e=0;e<a.count;e++)o.setXY(e,a.getX(e)/(2*u8)+.5,.5-a.getZ(e)/(2*u8));return i}var C8=[{n:[0,1,0],value:1},{n:[0,0,1],value:2},{n:[1,0,0],value:3},{n:[-1,0,0],value:4},{n:[0,0,-1],value:5},{n:[0,-1,0],value:6}];function w8(e,t=.17,n=7){let r=e/2,i=e*t,a=[],o=[],s=[],c=[],l=[];for(let e=0;e<=n;e++)l.push(-1+e/n*2*t);for(let e=0;e<=n;e++)l.push(1-2*t+e/n*2*t);let u=l.length;for(let e of C8){let t=new X(...e.n),n=Math.abs(t.y)>.5?new X(1,0,0):new X(0,1,0).cross(t),d=new X().crossVectors(t,n),f=(e.value-1)%3,p=Math.floor((e.value-1)/3),m=a.length/3;for(let e=0;e<u;e++)for(let c=0;c<u;c++){let u=t.clone().multiplyScalar(r).addScaledVector(n,l[e]*r).addScaledVector(d,l[c]*r),m=new X(md.clamp(u.x,-r+i,r-i),md.clamp(u.y,-r+i,r-i),md.clamp(u.z,-r+i,r-i)),h=u.clone().sub(m).normalize();u.copy(m).addScaledVector(h,i),a.push(u.x,u.y,u.z),o.push(h.x,h.y,h.z);let g=(l[e]*.496+.5+f)/3,_=1-(.5-l[c]*.496+p)/2;s.push(g,_)}for(let e=0;e<u-1;e++)for(let t=0;t<u-1;t++){let n=m+e*u+t;c.push(n,n+u,n+u+1,n,n+u+1,n+1)}}let d=new bh;return d.setAttribute(`position`,new oh(a,3)),d.setAttribute(`normal`,new oh(o,3)),d.setAttribute(`uv`,new oh(s,2)),d.setIndex(c),d}function T8(e){let t=new n1(e,t8);return t.rotateX(-Math.PI/2),t}function E8(e,t=64){return new t1(e.map(([e,t])=>new Y(e,t)),t)}function ex(e,t,n,r){let i=new y8,a=(n,r,i)=>new X(n*e/2,r,i*t/2),o=(i,a)=>new X(i*(e/2-r),n,a*(t/2-r)),s=[[0,0],[1,0],[1,1],[0,1]];i.quad([o(-1,1),o(1,1),o(1,-1),o(-1,-1)],s);let c=[[-1,1],[1,1],[1,-1],[-1,-1]];return c.forEach(([e,t],l)=>{let[u,d]=c[(l+1)%4];i.quad([a(e,n-r,t),a(u,n-r,d),o(u,d),o(e,t)],s),i.quad([a(e,0,t),a(u,0,d),a(u,n-r,d),a(e,n-r,t)],s)}),i.build()}var tx=(e,t,n,r,i)=>({w:n,l:r,left:e,right:t,end:i,top:o8,bottom:s8,ground:0,bevel:.05});function nx(e){let t=new Map;e.updateMatrixWorld(!0),e.traverse(e=>{if(!(e instanceof Cg))return;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();for(let e of Object.keys(n.attributes))e!==`position`&&e!==`normal`&&n.deleteAttribute(e);n.applyMatrix4(e.matrixWorld),t.set(e.material,[...t.get(e.material)??[],n])});let n=new mp;for(let[e,r]of t){let t=new Cg(_8(r),e);t.castShadow=t.receiveShadow=!0,n.add(t)}return n}var rx={linear:(e=>e),out:(e=>1-(1-e)**3),in:(e=>e*e*e),inOut:(e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2),sine:(e=>.5-.5*Math.cos(Math.PI*e)),back:(e=>1+2.4*(e-1)**3+1.4*(e-1)**2)},ix=class{constructor(){W(this,`jobs`,[]),W(this,`speed`,1)}get active(){return this.jobs.length>0}run(e,t,n=rx.out,r=0,i=null){return new Promise(a=>{this.jobs.push({t:0,dur:Math.max(.001,e),delay:r,step:e=>t(n(e)),end:a,tag:i})})}wait(e){return this.run(e,()=>{},rx.linear)}finish(e){for(let t of this.jobs.slice())(e===void 0||t.tag===e)&&(t.step(1),this.jobs.splice(this.jobs.indexOf(t),1),t.end())}update(e){e*=this.speed;for(let t of this.jobs.slice()){if(t.delay>0){if(t.delay-=e,t.delay>0)continue;t.t=-t.delay}else t.t+=e;let n=Math.min(1,t.t/t.dur);if(t.step(n),n>=1){let e=this.jobs.indexOf(t);e>=0&&this.jobs.splice(e,1),t.end()}}}},ax=new X(0,1,0),ox=class e{constructor(e){W(this,`tweens`,void 0),W(this,`group`,new mp),W(this,`sets`,[[],[]]),W(this,`shaking`,null),W(this,`shakeT`,0),W(this,`onKnock`,()=>{}),this.tweens=e,this.group.name=`dice`}setMaterials(e,t=()=>{}){let n=w8(f8);this.group.clear();for(let r of[0,1])this.sets[r]=[0,1].map(()=>{let i=e[r].clone();t(i,r);let a=new Cg(n,i);return a.castShadow=a.receiveShadow=!0,a.visible=!1,a.userData.seat=r,this.group.add(a),{mesh:a,mat:i}})}rest(e,t){return new X((e===0?1:-1)*(a8/2+Eb/2)+(t?.62:-.62),f8/2,0)}static turn(e,t){let n=C8.find(t=>t.value===e);return new hd().setFromUnitVectors(new X(...n.n),t)}hide(e){(this.shaking===e||e===void 0)&&(this.shaking=null);for(let t of e===void 0?[0,1]:[e])for(let e of this.sets[t])e.mesh.visible&&this.vanish(e)}vanish(e){let t=e.mesh.position.y;this.tweens.run(.22,n=>{e.mesh.scale.setScalar(n<1?1-n:1),e.mesh.position.y=t+n*.3,e.mesh.visible=n<1},rx.in,0,`dice`)}dim(e,t){e.mat.color.set(t?`#6a6059`:`#ffffff`),e.mat.envMapIntensity=t?.35:1}ready(t){this.tweens.finish(`dice`),this.hide(1-t),this.sets[t].forEach((n,r)=>{this.dim(n,!1),n.mesh.visible=!0,n.mesh.position.copy(this.rest(t,r)),n.mesh.quaternion.copy(e.turn(r?5:6,ax)),n.mesh.rotateOnWorldAxis(ax,r?.32:-.24),this.tweens.run(.32,e=>n.mesh.scale.setScalar(Math.max(.01,e)),rx.back,r*.06,`dice`)})}show(t,n){this.tweens.finish(`dice`),this.hide(1-t),this.shaking=null,this.sets[t].forEach((r,i)=>{this.dim(r,!1),r.mesh.visible=!0,r.mesh.scale.setScalar(1),r.mesh.position.copy(this.rest(t,i)),r.mesh.quaternion.copy(e.turn(n[i],ax)),r.mesh.rotateOnWorldAxis(ax,i?.1:-.08)})}shake(e){this.tweens.finish(`dice`),this.hide(1-e);for(let t of this.sets[e])this.dim(t,!1),t.mesh.visible=!0,t.mesh.scale.setScalar(1);this.shaking=e,this.shakeT=0}get busy(){return this.shaking!==null}tick(e){if(this.shaking===null)return!1;let t=this.shaking,n=t===0?1:-1,r=Math.floor(this.shakeT*9);this.shakeT+=e;let i=this.shakeT;Math.floor(i*9)!==r&&this.onKnock(.16+Math.random()*.12);let a=rx.out(Math.min(1,i/.2));return this.sets[t].forEach((r,o)=>{let s=this.rest(t,o),c=i*34+o*2.1;s.x+=1.6*a*n+Math.sin(c)*.16*a,s.z+=n*2.2*a+Math.cos(c*.9)*.18*a,s.y+=1.7*a+Math.sin(c*1.3+o)*.2*a,r.mesh.position.lerp(s,Math.min(1,e*20)),r.mesh.rotateX(e*(15+o*4)),r.mesh.rotateZ(e*(11-o*5))}),!0}static sample(e,t,n,r,i){let a=Math.min(e.count-1.0001,Math.max(0,n)),o=Math.floor(a),s=o*14+t*7,c=Math.min(e.count-1,o+1)*14+t*7,l=a-o,u=e.frames;r.set(u[s],u[s+1],u[s+2]).lerp(new X(u[c],u[c+1],u[c+2]),l),i.set(u[s+3],u[s+4],u[s+5],u[s+6]).slerp(new hd(u[c+3],u[c+4],u[c+5],u[c+6]),l).normalize()}static preset(t,n,r){let i=new X,a=new hd;e.sample(t,n,t.count-1,i,a);let o=new X,s=-2;for(let e of C8){let t=new X(...e.n),n=t.clone().applyQuaternion(a).y;n>s&&(s=n,o=t)}return new hd().setFromAxisAngle(o,Math.floor(Math.random()*4)*Math.PI/2).multiply(e.turn(r,o))}wake(e){this.dim(e,!1),e.mesh.visible=!0,e.mesh.scale.setScalar(1)}async toss(t,n){let r=t.map(t=>e.preset(t.t,t.k,t.value)),i=new X,a=new hd;if(n){let n=t.map(({d:e})=>({p:e.mesh.position.clone(),q:e.mesh.quaternion.clone()}));await this.tweens.run(.13,o=>{t.forEach(({d:t,k:s,t:c},l)=>{e.sample(c,s,0,i,a),t.mesh.position.lerpVectors(n[l].p,i,o),t.mesh.quaternion.slerpQuaternions(n[l].q,a.multiply(r[l]),o)})},rx.sine,0,`dice`)}let o=Math.max(...t.map(e=>e.t.count)),s=new Map;await this.tweens.run((o-1)/60/1.12,n=>{let c=n*(o-1);for(let{t:e}of t){let t=s.get(e)??0;for(;t<e.knocks.length&&e.knocks[t][0]<=c;)this.onKnock(e.knocks[t++][1]);s.set(e,t)}t.forEach(({d:t,k:n,t:o},s)=>{e.sample(o,n,Math.min(c,o.count-1),i,a),t.mesh.position.copy(i),t.mesh.quaternion.copy(a).multiply(r[s])})},rx.linear,0,`dice`)}async tidy(e,t=.3){let n=e.map(({d:e})=>({p:e.mesh.position.clone(),q:e.mesh.quaternion.clone()})),r=e.map(({d:e,yaw:t})=>{let n=new xf().setFromQuaternion(e.mesh.quaternion,`YXZ`).y,r=Math.round(n/(Math.PI/2))*(Math.PI/2)+t;return new hd().setFromAxisAngle(ax,r-n).multiply(e.mesh.quaternion)});await this.tweens.run(t,t=>{e.forEach(({d:e,to:i},a)=>{e.mesh.position.lerpVectors(n[a].p,i,t),e.mesh.position.y+=Math.sin(Math.PI*t)*.35,e.mesh.quaternion.slerpQuaternions(n[a].q,r[a],t)})},rx.inOut,.1,`dice`)}async roll(e,t,n){this.tweens.finish(`dice`),this.hide(1-e),this.shaking=null;let r=this.sets[e],i=r[0].mesh.visible;for(let e of r)this.wake(e);await this.toss(r.map((e,r)=>({d:e,k:r,value:t[r],t:n})),i),await this.tidy(r.map((t,n)=>({d:t,to:this.rest(e,n),yaw:n?.1:-.08})))}async opening(t,n,r){this.tweens.finish(`dice`),this.hide(),this.tweens.finish(`dice`);let i=this.sets[0][0],a=this.sets[1][0],o=e=>this.rest(e,0).add(new X(.62,0,0));if(!n||!r)return[i,a].forEach((n,r)=>{this.wake(n),n.mesh.position.copy(o(r)),n.mesh.quaternion.copy(e.turn(t[r],ax))}),this.tweens.wait(.3);this.wake(i),this.wake(a),await this.toss([{d:i,k:0,value:t[0],t:n},{d:a,k:0,value:t[1],t:r}],!1),await this.tidy([{d:i,to:o(0),yaw:.06},{d:a,to:o(1),yaw:-.06}])}async gather(t,n,r){await this.tweens.wait(.45);let[i,a]=this.sets[t],o=this.sets[1-t][0];this.wake(a),a.mesh.position.copy(o.mesh.position),a.mesh.quaternion.copy(e.turn(r,ax)),o.mesh.visible=!1,await this.tidy([{d:i,to:this.rest(t,0),yaw:-.08},{d:a,to:this.rest(t,1),yaw:.1}],.5)}places(e){return this.sets[e].filter(e=>e.mesh.visible).map(e=>e.mesh.position.clone())}used(e,t,n){let[r,i]=this.sets[e];this.dim(r,t),this.dim(i,n)}},sx=640,cx=14,lx=4,ux=26,dx={spark:0,dust:1,glint:2,leaf:3},fx={star:0,ring:1,flash:2},px=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),mx={transparent:!0,depthWrite:!1,premultipliedAlpha:!0,toneMapped:!1},hx=class{constructor(){W(this,`p`,[]),W(this,`mesh`,void 0),W(this,`pos`,void 0),W(this,`uv`,void 0),W(this,`mat`,void 0),W(this,`busy`,!1),W(this,`width`,.8),W(this,`life`,.2),this.pos=new Float32Array(156),this.uv=new Float32Array(104);let e=new bh;e.setAttribute(`position`,new rh(this.pos,3).setUsage(bu)),e.setAttribute(`uv`,new rh(this.uv,2).setUsage(bu));let t=[];for(let e=0;e<25;e++)t.push(e*2,e*2+1,e*2+3,e*2,e*2+3,e*2+2);e.setIndex(t),this.mat=new d1({...mx,side:2,uniforms:{c:{value:new X(1,1,1)},k:{value:1}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vUv; uniform vec3 c; uniform float k;
        void main(){
          float e = 1.0 - vUv.x * vUv.x;
          float core = pow(max(e, 0.0), 6.0);
          float a = k * pow(vUv.y, 1.7) * (0.34 * e + 0.5 * core);
          gl_FragColor = vec4(mix(c, vec3(1.0), core * 0.45) * a, a * 0.45);
        }`}),this.mesh=new Cg(e,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}start(e,t,n,r=1){return this.p.length=0,this.busy=!0,this.width=t,this.life=n,this.mat.uniforms.c.value.set(...e),this.mat.uniforms.k.value=r,this}push(e){let t=this.p[this.p.length-1];t&&t.v.distanceToSquared(e)<.003||(this.p.push({v:e.clone(),age:0}),this.p.length>ux&&this.p.shift())}stop(){this.busy=!1}tick(e,t){for(let t of this.p)t.age+=e;for(;this.p.length&&this.p[0].age>this.life;)this.p.shift();let n=this.p.length;if(this.mesh.visible=n>1,n<2)return this.busy;let r=new X,i=new X;for(let e=0;e<ux;e++){let a=Math.min(e,n-1),o=this.p[Math.max(0,a-1)].v,s=this.p[Math.min(n-1,a+1)].v,{v:c,age:l}=this.p[a];i.crossVectors(r.subVectors(s,o),new X().subVectors(t,c)).normalize();let u=Math.max(0,1-l/this.life)*Math.min(1,(a+1)/n+.15);i.multiplyScalar(this.width*.5*(.25+.75*u)),this.pos.set([c.x+i.x,c.y+i.y,c.z+i.z,c.x-i.x,c.y-i.y,c.z-i.z],e*6),this.uv.set([1,e<n?u:0,-1,e<n?u:0],e*4)}return this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.uv.needsUpdate=!0,!0}},gx=class{constructor(){W(this,`group`,new mp),W(this,`bits`,[]),W(this,`next`,0),W(this,`points`,void 0),W(this,`aPos`,void 0),W(this,`aCol`,void 0),W(this,`aMore`,void 0),W(this,`scale`,{value:1}),W(this,`box`,{value:new Y(9,9)}),W(this,`decals`,[]),W(this,`plates`,void 0),W(this,`aInfo`,void 0),W(this,`aTint`,void 0),W(this,`trails`,[]);for(let e=0;e<sx;e++)this.bits.push({on:!1,kind:0,age:0,life:1,wait:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,drag:0,fall:0,size:0,grow:0,spin:0,floor:0,c:[1,1,1],a:1});let e=new bh,t=e=>new rh(new Float32Array(sx*e),e).setUsage(bu);e.setAttribute(`position`,this.aPos=t(3)),e.setAttribute(`tint`,this.aCol=t(4)),e.setAttribute(`more`,this.aMore=t(3)),this.points=new y_(e,new d1({...mx,uniforms:{scale:this.scale},vertexShader:`attribute vec4 tint; attribute vec3 more; uniform float scale; varying vec4 vTint; varying vec2 vMore;
          void main(){
            vTint = tint; vMore = more.yz;
            vec4 p = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * p;
            gl_PointSize = more.x * scale / -p.z;
          }`,fragmentShader:`varying vec4 vTint; varying vec2 vMore;
          void main(){
            vec2 q = gl_PointCoord * 2.0 - 1.0;
            float r = length(q);
            float a = 0.0; float over = 0.3; vec3 c = vTint.rgb;
            if (vMore.x < 0.5) {                      // spark: hot core in a small glow
              a = exp(-r * r * 9.0) + 0.35 * exp(-r * r * 3.0) * (1.0 - r);
              c = mix(c, vec3(1.0), exp(-r * r * 22.0) * 0.8);
            } else if (vMore.x < 1.5) {               // dust: a soft puff laid over the board
              a = pow(max(0.0, 1.0 - r), 1.4); over = 1.0;
            } else if (vMore.x < 2.5) {               // glint: a small four-pointed star
              float s = sin(vMore.y), k = cos(vMore.y);
              q = abs(mat2(k, -s, s, k) * q);
              a = max(0.0, 1.0 - pow(q.x, 0.55) - pow(q.y, 0.55)) * 1.6 + exp(-r * r * 26.0);
              c = mix(c, vec3(1.0), clamp(a, 0.0, 1.0) * 0.5);
            } else {                                  // leaf: a scrap of gold leaf turning in the air
              float s = sin(vMore.y), k = cos(vMore.y), w = abs(cos(vMore.y * 1.7)) * 0.62 + 0.10;
              q = mat2(k, -s, s, k) * q;
              a = step(abs(q.x), 0.62) * step(abs(q.y), 0.62 * w);
              c *= 0.62 + 0.75 * abs(cos(vMore.y * 1.7 + 0.6)); over = 1.0;
            }
            a *= vTint.a;
            if (a < 0.004) discard;
            gl_FragColor = vec4(c * a, clamp(a * over, 0.0, 1.0));
          }`})),this.points.frustumCulled=!1,this.points.renderOrder=9;let n=new n1(2,2).rotateX(-Math.PI/2);n.setAttribute(`info`,this.aInfo=new Eg(new Float32Array(28),2).setUsage(bu)),n.setAttribute(`tint`,this.aTint=new Eg(new Float32Array(56),4).setUsage(bu)),this.plates=new s_(n,new d1({...mx,depthTest:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{box:this.box},vertexShader:`attribute vec2 info; attribute vec4 tint; varying vec2 vP; varying vec2 vInfo; varying vec4 vTint; varying vec3 vW;
          void main(){ vP = uv * 2.0 - 1.0; vInfo = info; vTint = tint; vec4 w = instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * modelViewMatrix * w; }`,fragmentShader:`varying vec2 vP; varying vec2 vInfo; varying vec4 vTint; varying vec3 vW; uniform vec2 box;
          // distance to the eight-pointed star of two crossed squares
          float star(vec2 p, float r) {
            vec2 a = abs(p);
            float s1 = max(a.x, a.y), s2 = (a.x + a.y) * 0.70710678;
            return min(s1, s2) - r * 0.70710678;
          }
          void main(){
            if (vW.y < 0.3 && (abs(vW.x) > box.x || abs(vW.z) > box.y)) discard;   // the walls hold the light in
            float t = vInfo.x; float a = 0.0; vec3 c = vTint.rgb; float over = 0.4;
            float r = length(vP);
            if (vInfo.y < 1.5) {
              float d = vInfo.y < 0.5 ? star(vP, 0.92) : r - 0.90;
              float thin = mix(0.055, 0.016, t);
              float line = exp(-d * d / (thin * thin));
              float wake = d < 0.0 ? exp(d * mix(5.0, 9.0, t)) * 0.42 : 0.0;
              a = (line + wake) * pow(1.0 - t, 1.5);
              c = mix(c, vec3(1.0), line * 0.45 * (1.0 - t));
            } else {
              a = (exp(-r * r * 7.0) + 0.5 * exp(-r * r * 40.0)) * pow(1.0 - t, 2.0) * step(r, 1.0);
              c = mix(c, vec3(1.0), exp(-r * r * 16.0));
            }
            a *= vTint.a;
            if (a < 0.004) discard;
            gl_FragColor = vec4(c * a, clamp(a * over, 0.0, 1.0));
          }`}),cx),this.plates.frustumCulled=!1,this.plates.renderOrder=6,this.plates.count=0,this.group.add(this.points,this.plates);for(let e=0;e<lx;e++){let e=new hx;this.trails.push(e),this.group.add(e.mesh)}this.group.visible=!1}view(e){this.scale.value=e}walls(e,t){this.box.value.set(e,t)}get active(){return this.group.visible}spray(e){let t=([e,t])=>e+Math.random()*(t-e),n=(e.dir??new X(0,1,0)).clone().normalize(),r=new X;for(let i=0;i<e.n;i++){let i=this.bits[this.next];this.next=(this.next+1)%sx,r.randomDirection().multiplyScalar(e.spread??1),(e.spread??1)<1?r.add(n):e.dir&&r.addScaledVector(n,.6),r.normalize().multiplyScalar(t(e.speed));let a=(e.radius??0)*Math.sqrt(Math.random()),o=Math.random()*6.283;Object.assign(i,{on:!0,kind:dx[e.kind],age:0,life:t(e.life),wait:(e.delay??0)*Math.random(),x:e.at.x+a*Math.cos(o),y:e.at.y,z:e.at.z+a*Math.sin(o),vx:r.x,vy:r.y,vz:r.z,drag:e.drag??1.6,fall:e.fall??14,size:t(e.size),grow:e.grow??0,spin:(Math.random()-.5)*12,floor:e.floor??.03,c:e.colors[Math.floor(Math.random()*e.colors.length)],a:e.alpha??1})}this.group.visible=!0}decal(e,t,n,r,i,a,o=1,s=0){this.decals.length>=cx&&this.decals.shift(),this.decals.push({age:0,life:i,wait:s,kind:fx[e],at:t.clone(),from:n,to:r,c:a,a:o}),this.group.visible=!0}trail(e,t,n,r=1){let i=this.trails.find(e=>!e.busy&&!e.mesh.visible)??this.trails[0];return this.group.visible=!0,i.start(e,t,n,r)}clear(){for(let e of this.bits)e.on=!1;this.decals.length=0;for(let e of this.trails)e.stop()}tick(e,t){if(!this.group.visible)return!1;let n=0;for(let t of this.bits){if(!t.on)continue;if(t.wait>0){t.wait-=e;continue}if(t.age+=e,t.age>=t.life){t.on=!1;continue}let r=Math.exp(-t.drag*e);t.vx*=r,t.vz*=r,t.vy=t.vy*r-t.fall*e,t.kind===3&&(t.vx+=Math.sin(t.age*7+t.spin)*2.2*e,t.vz+=Math.cos(t.age*6+t.spin*2)*1.6*e),t.x+=t.vx*e,t.y+=t.vy*e,t.z+=t.vz*e,t.y<t.floor&&(t.y=t.floor,t.vy*=t.kind===0?-.35:0,t.vx*=.7,t.vz*=.7);let i=t.age/t.life,a=t.kind===1?(1-i)*Math.min(1,i*9):t.kind===3?Math.min(1,(1-i)*4):(1-i)**1.3,o=t.size*(1+t.grow*i)*(t.kind===0?1-.55*i:1)*(t.kind===2?Math.sin(Math.PI*Math.min(1,i*1.15+.12)):1);this.aPos.setXYZ(n,t.x,t.y,t.z),this.aCol.setXYZW(n,t.c[0],t.c[1],t.c[2],t.a*a),this.aMore.setXYZ(n,o,t.kind,t.spin*(.4+t.age)),n++}let r=this.bits.some(e=>e.on&&e.wait>0);this.points.geometry.setDrawRange(0,n);for(let e of[this.aPos,this.aCol,this.aMore])e.needsUpdate=!0;let i=new df,a=0;for(let t of this.decals.slice()){if(t.wait>0){t.wait-=e;continue}t.age+=e;let n=t.age/t.life;if(n>=1){this.decals.splice(this.decals.indexOf(t),1);continue}let r=t.from+(t.to-t.from)*(1-(1-n)**3);i.makeScale(r,1,r).setPosition(t.at),this.plates.setMatrixAt(a,i),this.aInfo.setXY(a,n,t.kind),this.aTint.setXYZW(a,t.c[0],t.c[1],t.c[2],t.a),a++}this.plates.count=a,this.plates.instanceMatrix.needsUpdate=this.aInfo.needsUpdate=this.aTint.needsUpdate=!0;let o=!1;for(let n of this.trails)n.tick(e,t)&&(o=!0);return!n&&!r&&!this.decals.length&&!o?(this.group.visible=!1,!1):!0}},_x=`
  varying mat3 vGemB;
  varying vec3 vGemP;
  varying vec3 vGemN;
  varying vec3 vGemE;`,vx=`
  {
    mat4 gm = modelMatrix;
    #ifdef USE_INSTANCING
      gm = gm * instanceMatrix;
    #endif
    vGemB = mat3(gm);
    vGemP = position;
    vGemN = normal;
    vGemE = (cameraPosition - (gm * vec4(position, 1.0)).xyz) * vGemB;
  }`,yx=`
  varying mat3 vGemB;
  varying vec3 vGemP;
  varying vec3 vGemN;
  varying vec3 vGemE;
  uniform vec3 uGemThrough;
  uniform vec3 uGemGlow;
  uniform float uGemIor;
  uniform vec3 uGemSun;
  uniform vec3 uGemSunColour;

  vec3 gemRoom(vec3 d) {
    d = normalize(vGemB * d);
    #ifdef ENVMAP_TYPE_PMREM
      vec3 c = textureLod(envMap, envMapRotation * d, roughnessToMip(GEM_BLUR)).rgb * envMapIntensity;
    #else
      vec3 c = vec3(0.3 + 0.5 * max(d.y, 0.0));
    #endif
    float s = max(dot(d, uGemSun), 0.0);
    return c + uGemSunColour * (0.30 * pow(s, 14.0) + GEM_SPARK * pow(s, 420.0));
  }
  vec3 gemLeave(vec3 o) {
    #ifdef GEM_FIRE
      vec3 s = vec3(o.z, 0.0, -o.x) * GEM_FIRE;
      return vec3(gemRoom(o - s).r, gemRoom(o).g, gemRoom(o + s).b);
    #else
      return gemRoom(o);
    #endif
  }
  vec3 gemTop(vec2 uv, float lod) {
    vec3 t = textureLod(normalMap, uv, lod).xyz * 2.0 - 1.0;
    return normalize(vec3(t.x, t.z, -t.y));
  }`,bx={round:`
    const float GEM_K = 1.1628;       // 1 / depth
    void gemTry(vec3 m, vec3 p, vec3 d, inout float t, inout vec3 n) {
      float a = dot(m, d);
      float s = (1.0 - dot(m, p)) / max(a, 1e-5);
      if (a > 1e-5 && s > 1e-3 && s < t) { t = s; n = m; }
    }
    float gemHit(vec3 p, vec3 d, out vec3 n) {
      // the smooth cone first, to learn which facets are near
      float w = 1.0 + p.y * GEM_K;
      float g = d.y * GEM_K;
      float a = dot(d.xz, d.xz) - g * g;
      float b = dot(p.xz, d.xz) - w * g;
      float c = dot(p.xz, p.xz) - w * w;
      float q = sqrt(max(b * b - a * c, 0.0));
      float t0 = abs(a) < 1e-4 ? -c / (2.0 * b + 1e-5) : (-b + q) / a;
      if (t0 < 1e-3) t0 = abs(a) < 1e-4 ? 1.0 : (-b - q) / a;
      vec2 at = p.xz + d.xz * clamp(t0, 0.0, 4.0);
      float f = atan(at.y, at.x);
      float t = 1e3;
      n = vec3(0.0, -1.0, 0.0);
      float k = floor(f / 0.785398 + 0.5) * 0.785398;
      gemTry(vec3(cos(k), -GEM_K, sin(k)), p, d, t, n);
      float j = (floor(f / 0.392699) + 0.5) * 0.392699;
      gemTry(vec3(cos(j) * 0.985, -GEM_K * 0.93, sin(j) * 0.985), p, d, t, n);
      j += f > j ? 0.392699 : -0.392699;
      gemTry(vec3(cos(j) * 0.985, -GEM_K * 0.93, sin(j) * 0.985), p, d, t, n);
      n = -normalize(n);
      return t;
    }`,step:`
    void gemTry(vec2 m, vec3 p, vec3 d, inout float t, inout vec3 n) {
      for (int i = 0; i < 3; i++) {
        vec3 q = i == 0 ? vec3(m.x, -0.74, m.y) : i == 1 ? vec3(m.x * 0.862, -1.136, m.y * 0.862) : vec3(m.x * 0.704, -1.515, m.y * 0.704);
        float a = dot(q, d);
        float s = (1.0 - dot(q, p)) / max(a, 1e-5);
        if (a > 1e-5 && s > 1e-3 && s < t) { t = s; n = q; }
      }
    }
    float gemHit(vec3 p, vec3 d, out vec3 n) {
      float t = 1e3;
      n = vec3(0.0, -1.0, 0.0);
      const float A = 1.1628;         // 1 / 0.86
      const float B = 0.7463;         // corners, 0.7071 / 0.9475
      gemTry(vec2(A, 0.0), p, d, t, n);
      gemTry(vec2(-A, 0.0), p, d, t, n);
      gemTry(vec2(0.0, A), p, d, t, n);
      gemTry(vec2(0.0, -A), p, d, t, n);
      gemTry(vec2(B, B), p, d, t, n);
      gemTry(vec2(-B, B), p, d, t, n);
      gemTry(vec2(B, -B), p, d, t, n);
      gemTry(vec2(-B, -B), p, d, t, n);
      n = -normalize(n);
      return t;
    }`},xx=`
  vec3 gemLight(out float inside) {
    float r = length(vGemP.xz) / ${.345.toFixed(3)};
    inside = GEM_MASK;
    if (inside < 0.5 || abs(vGemN.y) < 0.5) { inside = 0.0; return vec3(0.0); }
    float up = sign(vGemP.y);
    vec3 e = normalize(vGemE) * vec3(1.0, up, 1.0);
    vec2 uv = vNormalMapUv;
    float lod = max(0.0, log2(max(fwidth(uv.x), fwidth(uv.y)) * float(textureSize(normalMap, 0).x)) - 0.7);
    vec3 n = gemTop(uv, lod);
    vec3 p = vec3(vGemP.x, 0.0, vGemP.z) / ${.345.toFixed(3)};
    n = normalize(mix(vec3(0.0, 1.0, 0.0), n, clamp(dot(e, n) * 4.0, 0.0, 1.0)));
    vec3 d = refract(-e, n, 1.0 / uGemIor);
    float path = 0.0;
    vec3 light = vec3(0.0);
    float left = 1.0;
    for (int i = 0; i < GEM_BOUNCES; i++) {
      vec3 m;
      float t = gemHit(p, d, m);
      float top = d.y > 1e-4 ? -p.y / d.y : 1e3;
      if (top < t) {
        p += d * top;
        path += top;
        vec3 x = -gemTop(vec2(p.x, -p.z) * ${.345.toFixed(3)} + 0.5, lod);
        vec3 o = refract(d, x, uGemIor);
        if (dot(o, o) > 0.5) {
          light += left * gemLeave(o * vec3(1.0, up, 1.0)) * pow(uGemThrough, vec3(path * 0.9));
          left = 0.0;
          break;
        }
        d = reflect(d, x);
      } else {
        p += d * t;
        path += t;
        d = reflect(d, m);
      }
    }
    // what never found its way out in time is a dim corner of the stone
    light += left * 0.10 * pow(uGemThrough, vec3(path * 0.9));
    return light + uGemGlow;
  }`,Sx=`
  vec3 gemPip(vec3 q, vec3 w, out float hit) {
    vec3 u = abs(w.y) > 0.5 ? vec3(1.0, 0.0, 0.0) : cross(vec3(0.0, 1.0, 0.0), w);
    vec3 v = cross(w, u);
    float f = w.y > 0.5 ? 0.0 : w.z > 0.5 ? 1.0 : w.x > 0.5 ? 2.0 : w.x < -0.5 ? 3.0 : w.z < -0.5 ? 4.0 : 5.0;
    vec2 at = vec2((dot(q, u) * 0.496 + 0.5 + mod(f, 3.0)) / 3.0, 1.0 - (0.5 - dot(q, v) * 0.496 + floor(f / 3.0)) / 2.0);
    vec4 c = textureLod(map, at, 1.0);
    hit = smoothstep(0.35, 0.75, textureLod(metalnessMap, at, 1.0).b);
    return c.rgb;
  }
  vec3 gemLight(out float inside) {
    inside = 1.0;
    const float H = ${.39.toFixed(3)};
    vec3 e = normalize(vGemE);
    vec3 n = normalize(vGemN);
    vec3 p = vGemP / H;
    vec3 d = refract(-e, n, 1.0 / uGemIor);
    p = clamp(p, -0.999, 0.999);
    float path = 0.0;
    vec3 light = vec3(0.0);
    vec3 left = vec3(1.0);
    for (int i = 0; i < GEM_BOUNCES; i++) {
      vec3 s = sign(d);
      vec3 t3 = (s - p) / (abs(d) + 1e-5) * s;
      float t = min(t3.x, min(t3.y, t3.z));
      vec3 w = t == t3.x ? vec3(s.x, 0.0, 0.0) : t == t3.y ? vec3(0.0, s.y, 0.0) : vec3(0.0, 0.0, s.z);
      p += d * t;
      path += t;
      float pip;
      vec3 c = gemPip(p, w, pip);
      vec3 seen = pow(uGemThrough, vec3(path * 0.55));
      light += left * seen * c * pip * 0.30;
      left *= 1.0 - 0.75 * pip;
      vec3 o = refract(d, -w, uGemIor);
      float out_ = dot(o, o) > 0.5 ? 0.55 : 0.0;
      if (out_ > 0.0) light += left * out_ * seen * gemLeave(o);
      left *= 1.0 - out_;
      d = reflect(d, w);
      p -= w * 1e-3;
    }
    light += left * pow(uGemThrough, vec3(path * 0.55)) * gemLeave(d) * 0.8;
    // edges gather light
    vec3 a = abs(vGemP) / H;
    float edge = smoothstep(0.62, 1.0, min(max(a.x, a.y), min(max(a.y, a.z), max(a.x, a.z))));
    return light + uGemGlow * (1.0 + 5.0 * edge) + pow(uGemThrough, vec3(0.8)) * 0.10 * edge;
  }`;function Cx(e,t,n,r){e.ior=Math.min(2.333,t.ior),e.clearcoat=0;let i=t.cut===`cube`,a=new xp,o=new X,s={uGemThrough:{value:new X(...t.through)},uGemGlow:{value:new X(...t.glow)},uGemIor:{value:t.ior},uGemSun:{value:o},uGemSunColour:{value:a}};e.onBeforeRender=()=>{o.copy(n.position).sub(n.target.position).normalize(),a.copy(n.color).multiplyScalar(n.intensity*.8)},e.onBeforeCompile=e=>{Object.assign(e.uniforms,s),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${_x}`).replace(`#include <project_vertex>`,`#include <project_vertex>
${vx}`);let n=[`#define GEM_BOUNCES ${i?r?2:3:r?3:5}`,`#define GEM_BLUR ${i?`0.42`:`0.04`}`,`#define GEM_SPARK ${i?`0.0`:`5.0`}`,t.fire?`#define GEM_FIRE ${t.fire.toFixed(3)}`:``,t.cut===`step`?`#define GEM_MASK step(max(max(abs(vGemP.x), abs(vGemP.z)) / 0.2967, (abs(vGemP.x) + abs(vGemP.z)) / 0.4623), 0.99)`:`#define GEM_MASK step(r, 0.985)`].join(`
`);e.fragmentShader=e.fragmentShader.replace(`#include <clipping_planes_pars_fragment>`,`#include <clipping_planes_pars_fragment>
${n}
${yx}
${t.cut===`cube`?Sx:bx[t.cut]+xx}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        {
          float inside;
          vec3 light = gemLight(inside);
          ${i?`inside *= 1.0 - smoothstep(0.35, 0.75, metalnessFactor);`:``}
          ${t.punch?`light *= pow(max(dot(light, vec3(0.3, 0.5, 0.2)), 1e-3) / 0.55, ${(t.punch-1).toFixed(2)});`:``}
          totalEmissiveRadiance += light * inside * diffuse;
        }`)},e.customProgramCacheKey=()=>`gem-${t.cut}-${t.fire??0}-${t.punch??1}-${r}`}function wx(e,t=128){let n=document.createElement(`canvas`);n.width=n.height=t,e(n.getContext(`2d`),t);let r=new S_(n);return r.colorSpace=mu,r}var Tx=class{constructor(){W(this,`group`,new mp),W(this,`rings`,void 0),W(this,`spots`,void 0),W(this,`beams`,[]),W(this,`ringMat`,void 0),W(this,`spotMat`,void 0),W(this,`beamMat`,void 0),W(this,`trail`,void 0),W(this,`on`,!1),W(this,`clock`,0);let e=wx((e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,t*.33,n,n,t*.5);r.addColorStop(0,`rgba(255,200,90,0)`),r.addColorStop(.3,`rgba(255,214,120,1)`),r.addColorStop(.42,`rgba(255,196,84,.55)`),r.addColorStop(1,`rgba(255,160,40,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)}),t=wx((e,t)=>{let n=t/2,r=e.createRadialGradient(n,n,0,n,n,n);r.addColorStop(0,`rgba(120,255,214,.42)`),r.addColorStop(.6,`rgba(110,255,210,.34)`),r.addColorStop(.74,`rgba(190,255,236,1)`),r.addColorStop(.8,`rgba(120,255,214,.6)`),r.addColorStop(1,`rgba(60,220,170,0)`),e.fillStyle=r,e.fillRect(0,0,t,t)}),n=wx((e,t)=>{let n=e.createImageData(t,t);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let i=e/t,a=.5*(1-i)*(1+.62*i*(1-i)*2-.1*Math.sin(Math.PI*i))+.015,o=Math.abs((r+.5)/t-.5)/a,s=o<1?.3+.7*o**5:Math.max(0,1-(o-1)*a*26),c=(e*t+r)*4;n.data.set([120,255,214,255*s*(.5+.5*i)],c)}e.putImageData(n,0,0)},256),r=e=>new ag({map:e,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1});this.ringMat=r(e),this.spotMat=r(t),this.beamMat=r(n);let i=(e,t=e)=>new n1(e,t).rotateX(-Math.PI/2),a=(e,t,n)=>{let r=new s_(e,t,n);return r.frustumCulled=!1,r.count=0,r.renderOrder=5,this.group.add(r),r};this.rings=a(i(1.62),this.ringMat,16),this.spots=a(i(1.3),this.spotMat,28),this.trail=a(i(1.5),new ag({map:e,transparent:!0,depthWrite:!1,blending:2,opacity:.4,toneMapped:!1}),8);let o=i(Tb*1.02,n8*1.03);for(let e=0;e<24;e++){let e=new Cg(o,this.beamMat);e.visible=!1,e.renderOrder=4,this.beams.push(e),this.group.add(e)}}reshape(){let e=new n1(Tb*1.02,n8*1.03).rotateX(-Math.PI/2);this.beams[0].geometry.dispose();for(let t of this.beams)t.geometry=e}fill(e,t,n){let r=new df;t.slice(0,e.instanceMatrix.count).forEach((t,i)=>e.setMatrixAt(i,r.makeTranslation(t.x,t.y+n,t.z))),e.count=Math.min(t.length,e.instanceMatrix.count),e.instanceMatrix.needsUpdate=!0}sources(e){this.fill(this.rings,e,d8/2+.012),this.refresh()}targets(e,t){this.beams.forEach((t,n)=>{let r=e[n];t.visible=!!r,r&&(t.position.set(r.x,.014,(r.near?1:-1)*(t8/2-n8*1.03/2-.02)),t.rotation.y=r.near?Math.PI:0)}),this.fill(this.spots,t,-d8/2+.02),this.refresh()}recent(e){this.fill(this.trail,e,d8/2+.01),this.refresh()}clear(){this.sources([]),this.targets([],[])}refresh(){this.on=this.rings.count>0||this.spots.count>0||this.beams.some(e=>e.visible)}tick(e){if(!this.on)return!1;this.clock+=e;let t=.5+.5*Math.sin(this.clock*4.2);return this.ringMat.opacity=.42+.5*t,this.spotMat.opacity=.6+.35*t,this.beamMat.opacity=.3+.2*t,!0}},Ex=new hd,e5=new hd,t5=new X(0,0,1),n5=new X(0,1,0),r5=`۰۱۲۳۴۵۶۷۸۹`,i5=e=>String(e).replace(/\d/g,e=>r5[Number(e)]),a5=e=>new X(e.x,e.y,e.z),o5=class{constructor(e){W(this,`canvas`,void 0),W(this,`renderer`,void 0),W(this,`scene`,new Cp),W(this,`camera`,new nv(30,1,1,200)),W(this,`tweens`,new ix),W(this,`dice`,new ox(this.tweens)),W(this,`markers`,new Tx),W(this,`effects`,new gx),W(this,`lively`,!0),W(this,`metal`,`#d8a548`),W(this,`sparks`,[px(`#ffc45e`),px(`#ff5a3a`)]),W(this,`onLand`,()=>{}),W(this,`onHit`,()=>{}),W(this,`mode`,`wide`),W(this,`loader`,new g0),W(this,`textures`,new Map),W(this,`key`,new av(`#ffffff`,3)),W(this,`board`,new mp),W(this,`trays`,[]),W(this,`checkers`,[]),W(this,`meshes`,[]),W(this,`blobs`,void 0),W(this,`insets`,{top:0,right:0,bottom:0,left:0}),W(this,`dirty`,2),W(this,`last`,0),W(this,`raf`,0),W(this,`ticks`,new Set),W(this,`rooms`,new Map),W(this,`worn`,null),W(this,`wanted`,null),W(this,`shape`,`square`),W(this,`fit`,`square`),W(this,`outline`,{value:new Y}),W(this,`onReshape`,()=>{}),W(this,`shot`,{pos:new X(0,40,12),quat:new hd,fov:30,ox:0,oy:0}),W(this,`showing`,!1),W(this,`drift`,0),W(this,`quality`,1),W(this,`jolt`,{t:0,dur:.4,power:0,x:0,y:0}),W(this,`slowness`,{k:1,left:0}),W(this,`held`,null),W(this,`ray`,new xv),W(this,`raised`,null),W(this,`pace`,0),W(this,`slow`,0),this.canvas=e;let t=new wb({canvas:e,antialias:!0,powerPreference:`high-performance`});t.toneMapping=4,t.toneMappingExposure=1,t.shadowMap.enabled=!0,t.shadowMap.type=1,t.shadowMap.autoUpdate=!1,this.renderer=t,this.scene.background=new xp(`#0c0a0a`),this.key.position.set(-9.5,17,-8),this.key.castShadow=!0;let n=this.key.shadow;n.mapSize.set(2048,2048),n.camera.left=-13,n.camera.right=13,n.camera.top=13,n.camera.bottom=-13,n.camera.near=5,n.camera.far=45,n.radius=3.2,n.normalBias=.02,n.bias=-6e-4,this.scene.add(this.key,this.key.target,this.dice.group,this.markers.group,this.effects.group),this.ticks.add((e,t)=>this.dice.tick(t)),this.ticks.add((e,t)=>this.markers.tick(t))}tex(e,t){let n=this.textures.get(e);return n||((n=this.loader.loadAsync(`./tex/${e}.webp`).then(e=>(e.colorSpace=t?mu:``,e.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),e))).catch(()=>this.textures.delete(e)),this.textures.set(e,n)),n}async pbr(e,t,n={}){let[r,i,a,o]=await Promise.all([this.tex(e,!0),this.tex(`${e}-n`,!1),this.tex(`${e}-orm`,!1),n.glow?this.tex(`${e}-e`,!0):null]);if(n.repeat)for(let e of[r,i,a,o])e&&(e.wrapS=e.wrapT=ys);return new m1({map:r,normalMap:i,aoMap:a,roughnessMap:a,metalnessMap:a,roughness:1,metalness:1,...o?{emissive:`#ffffff`,emissiveMap:o,emissiveIntensity:n.glow}:{},...t})}async wear(e,t=()=>{}){this.wanted=e;let n=0,r=0,i=e=>(r++,e.then(()=>t(++n/r),()=>{}),e),a=this.worn,o=this.fit,s=`floor-${e.board}${o===`long`?`-long`:``}`,c=fr[e.board],l=pr[e.table],u=([e,t])=>({clearcoat:e,clearcoatRoughness:t}),d=e=>new Y(e,e),f=(a==null?void 0:a.board)===e.board&&o===this.shape?null:Promise.all([i(this.pbr(s,{...u(c.coat),normalScale:d(c.relief)},{glow:c.glow})),i(this.pbr(`frame-${e.board}`,{...u(c.coat),normalScale:d(c.relief*1.6)},{repeat:!0,glow:c.glow})),i(this.tex(`plank-${e.board}`,!0)),i(this.tex(`plank-${e.board}-n`,!1))]),p=(a==null?void 0:a.table)===e.table?null:i(this.pbr(l.file,{...u(l.coat),color:l.tone},{repeat:!0,glow:l.glow})),m=(e,t,n)=>i(this.pbr(`${e}-${t}`,u(n.coat),{glow:n.glow})),h=(a==null?void 0:a.checkers.join())===e.checkers.join()?null:Promise.all(e.checkers.map(e=>m(`checker`,e,Cr[e]))),g=(a==null?void 0:a.dice.join())===e.dice.join()?null:Promise.all(e.dice.map(e=>m(`die`,e,wr[e]))),[_,v,y,b]=await Promise.all([f,p,h,g]);if(this.wanted===e&&this.fit===o){if(this.worn=e,_){let[e,t,n,r]=_;for(let e of[n,r])e.wrapS=e.wrapT=ys;let i=new m1({map:n,normalMap:r,normalScale:d(.3),roughness:.2+c.coat[1]*1.4,...u(c.coat)});this.key.color.set(c.key),this.key.intensity=c.keyPower,this.scene.environment=this.room(c.mood),this.scene.environmentIntensity=c.fill,this.sparks=[px(c.spark[0]),px(c.spark[1])],this.metal=c.metal??`#d8a548`,o!==this.shape&&(this.tweens.finish(),this.shape=o,function(e){({l:t8,point:n8,row:r8}=e8[e]),l8=t8+2*i8}(o),this.markers.reshape()),this.buildBoard(e,t,i,c)}v&&this.buildTable(v,l.repeat),y&&(y.forEach((t,n)=>{let{gem:r}=Cr[e.checkers[n]];r&&Cx(t,r,this.key,!this.lively)}),this.buildCheckers(y)),b&&this.dice.setMaterials(b,(t,n)=>{let{gem:r}=wr[e.dice[n]];r&&Cx(t,r,this.key,!this.lively)}),this.letGo(e,s),_&&(this.settle(),this.resize(this.insets,this.mode),this.onReshape()),this.invalidate()}}room(e){let t=this.rooms.get(e);return t||this.rooms.set(e,t=function(e,t){let n=new Cp,r=(e,t)=>new ag({color:new xp(e).multiplyScalar(t),side:2}),i=new E_(1,1,1),a=new n1(1,1),o=(e,t,r,i,a)=>{let o=new Cg(e,t);o.position.set(...r),a&&o.lookAt(...a),o.scale.set(...i),n.add(o)},s=(...e)=>{let t=new Cg(i,e.map(([e,t])=>r(e,t)));t.scale.set(26,14,26),t.position.y=5,n.add(t)};if(t===`studio`)s([`#8f9496`,.42],[`#83888b`,.4],[`#a8abab`,.5],[`#4b4643`,.3],[`#8d9192`,.42],[`#93979a`,.42]),o(a,r(`#fff6e8`,13),[-8,9.4,-6.5],[7.5,5,1],[0,0,0]),o(a,r(`#eef4ff`,6),[11.8,6.5,-3],[2.2,9,1],[0,1,0]),o(a,r(`#fff3e0`,4.5),[2.5,11.6,5],[8,2.2,1],[0,0,0]),o(a,r(`#ffffff`,1.6),[-3,5,12.4],[12,2.5,1],[0,0,0]);else if(t===`night`)s([`#141a33`,.35],[`#20123a`,.35],[`#101528`,.4],[`#05070f`,.3],[`#121936`,.35],[`#170f2c`,.35]),o(a,r(`#23d6ea`,11),[-11.5,5.5,-4],[.9,9,1],[0,1,0]),o(a,r(`#ff3b86`,10),[11.5,5.5,-3],[.9,9,1],[0,1,0]),o(a,r(`#9fb4ff`,2),[-3,11.6,-4],[8,1.6,1],[0,0,0]),o(a,r(`#7f6bff`,2),[0,6,12.4],[12,1.4,1],[0,0,0]);else if(t===`jewel`){s([`#40352f`,.36],[`#332c2e`,.32],[`#4a3e36`,.46],[`#84705c`,.62],[`#3b302b`,.32],[`#463a34`,.4]),o(a,r(`#ffe8cc`,13),[-8.6,8.6,-6.6],[5.6,6.6,1],[0,0,0]),o(a,r(`#fff1dc`,7),[3.6,11.5,3.4],[5.4,2.8,1],[0,0,0]),o(a,r(`#d6e4ff`,2.6),[11.7,5.6,1],[3.4,7.5,1],[0,1,0]),o(a,r(`#ffdcb4`,2.4),[-2,6,12.4],[9,3,1],[0,0,0]);for(let e=0;e<5;e++)for(let t=0;t<4;t++){let n=(e-2)*4.3+(t%2?1.1:-.6),i=(t-1.5)*4.6;Math.hypot(n-3.6,i-3.4)>3&&o(a,r(t%2?`#fff3df`:`#ffe2b8`,46),[n,11.4,i],[.46,.46,1],[0,0,0])}}else{s([`#5a3524`,.34],[`#4a2c20`,.3],[`#6b4630`,.42],[`#2a130c`,.25],[`#54301f`,.3],[`#6a4129`,.4]);let e=[`#ffe9c8`,`#ffd9a0`,`#fff1da`,`#ffb46a`,`#ff8f6a`,`#9fd6d2`,`#ffe2b0`],t=new mp;for(let n=0;n<4;n++)for(let i=0;i<6;i++){let o=i>=4,s=new Cg(a,r(o?e[3+(n*2+i)%3]:e[(n+i)%3],o?9:17));s.position.set((n-1.5)*1.75,(i-2.5)*1.5,0),s.scale.set(1.55,1.32,1),t.add(s)}t.position.set(-8.5,8.6,-6.5),t.lookAt(0,0,0),n.add(t),o(a,r(`#ffd7a3`,7.5),[3.5,11.4,3],[5,3.4,1],[0,0,0]),o(a,r(`#cfe0ff`,1.5),[11.5,5.5,2],[5,6,1],[0,0,0]),o(a,r(`#ffcf9a`,2.2),[-2,6,12.4],[9,3,1],[0,0,0])}let c=new i2(e),l=c.fromScene(n,.012,.1,60);return c.dispose(),n.traverse(e=>{if(e instanceof Cg)for(let t of[e.material].flat())t.dispose()}),i.dispose(),a.dispose(),l.texture}(this.renderer,e)),t}letGo(e,t){let n=new Set([t,`frame-${e.board}`,`plank-${e.board}`,pr[e.table].file,...e.checkers.map(e=>`checker-${e}`),...e.dice.map(e=>`die-${e}`)]);for(let[e,t]of this.textures)n.has(e.replace(/-(n|orm|e)$/,``))||(this.textures.delete(e),t.then(e=>e.dispose(),()=>{}))}buildBoard(e,t,n,r){for(let e of[this.board,...this.trays])e.traverse(e=>{e instanceof Cg&&(e.geometry.dispose(),e.material.dispose())});this.board.clear();let i=a8/2;for(let r of[-1,1]){let a=new mp;a.position.x=r*(i+Eb/2);let o=x8(tx(r<0?i8:i-.006,r<0?i-.006:i8,Eb,t8,i8)),s=new Cg(o.strip,t),c=new Cg(o.wood,n),l=new Cg(T8(Eb),e);s.castShadow=c.castShadow=!0;for(let e of[s,c,l])e.receiveShadow=!0,a.add(e);this.board.add(a)}let a=new m1({color:this.metal,metalness:1,roughness:.24,clearcoat:.3});for(let e of[-1,1]){let t=this.hinge(a);t.position.set(0,o8,e*(t8/2-.62)),this.board.add(t)}r.corner&&this.board.add(this.caps(a,r.corner)),this.scene.add(this.board),this.outline.value.set(c8/2,l8/2),this.effects.walls(c8/2-i8,t8/2);for(let e of this.trays)this.scene.remove(e);this.trays.length=0;for(let e=0;e<2;e++){let e=new mp,i=x8({w:5,l:p8-.44,left:.24,right:.24,end:.22,top:.3,bottom:s8,ground:s8+.08,bevel:.04}),a=new Cg(new n1(5,p8-.44).rotateX(-Math.PI/2),n);a.position.y=s8+.08;for(let o of[new Cg(i.wood,n),new Cg(i.strip,r.glow?t:n),a])o.castShadow=o!==a,o.receiveShadow=!0,e.add(o);this.trays.push(e),this.scene.add(e)}this.placeTrays()}caps(e,t){let n=new mp,r=new m1({color:t,roughness:.05,clearcoat:1,clearcoatRoughness:.03}),i=new r1(.15,28,12,0,Math.PI*2,0,Math.PI/2).scale(1,.55,1),a=E8([[.2,0],[.2,.026],[.19,.036],[.165,.036],[.15,.02]],32),o=new r1(.034,12,6,0,Math.PI*2,0,Math.PI/2),s=a8/2-.006;for(let t of[-1,1])for(let[c,l]of[[-1,t<0?i8:s],[1,t<0?s:i8]])for(let s of[-1,1]){let u=new mp;u.position.set(t*(a8/2+Eb/2)+c*(Eb/2+l/2),o8,s*(t8/2+i8/2));let d=new Cg(ex(l-.03,i8-.03,.018,.012),e);u.add(d,new Cg(a,e),new Cg(i,r)),u.children[1].position.y=u.children[2].position.y=.018;for(let t of[-1,1])for(let n of[-1,1]){let r=new Cg(o,e);r.position.set(t*(l/2-.085),.018,n*(i8/2-.085)),u.add(r)}n.add(u)}return nx(n)}hinge(e){let t=new mp,n=new E_(.34,.022,.62);for(let r of[-1,1]){let i=new Cg(n,e);i.position.set(r*.225,.011,0),t.add(i);for(let n of[-.2,.2]){let i=new Cg(new r1(.045,14,8,0,Math.PI*2,0,Math.PI/2),e);i.scale.y=.55,i.position.set(r*.26,.022,n),t.add(i)}}for(let n=-2;n<=2;n++){let r=new Cg(new e1(.062,.062,.12,18).rotateX(Math.PI/2),e);r.position.set(0,.035,n*.125),t.add(r)}return nx(t)}buildTable(e,t){let n=this.scene.getObjectByName(`table`);n&&(this.scene.remove(n),n.geometry.dispose(),n.material.dispose());let r=new n1(72,72,1,1).rotateX(-Math.PI/2),i=r.attributes.uv;for(let e=0;e<i.count;e++)i.setXY(e,(i.getX(e)-.5)*72/t[0]+.25,(i.getY(e)-.5)*72/t[1]+.25);e.onBeforeCompile=e=>{e.uniforms.uOutline=this.outline,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vTable;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vTable = position.xz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
          varying vec2 vTable;
          uniform vec2 uOutline;
          float wallShade(vec2 p, vec2 half_, float h) {
            vec2 q = abs(p) - half_;
            float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0);
            return 0.5 + 0.5 * max(d, 0.0) / sqrt(d * d + h * h);
          }`).replace(`#include <aomap_fragment>`,`#include <aomap_fragment>
          float shade = wallShade(vTable, uOutline, ${(o8-s8+.35).toFixed(3)});
          float away = smoothstep(6.0, 21.0, length(vTable * vec2(0.92, 1.0)));
          reflectedLight.indirectDiffuse *= shade * mix(1.0, 0.30, away);
          reflectedLight.indirectSpecular *= shade * mix(1.0, 0.25, away);
          reflectedLight.directDiffuse *= mix(1.0, 0.22, away);
          reflectedLight.directSpecular *= mix(0.10, 0.02, away);
          #ifdef USE_CLEARCOAT
            clearcoatSpecularDirect *= mix(0.05, 0.0, away);
            clearcoatSpecularIndirect *= shade * mix(0.8, 0.2, away);
          #endif
          totalEmissiveRadiance *= shade * mix(1.0, 0.45, away);`)};let a=new Cg(r,e);a.name=`table`,a.position.y=s8,a.receiveShadow=!0,this.scene.add(a)}buildCheckers(e){var t;for(let e of this.meshes)this.scene.remove(e),e.material.dispose(),e.dispose();let n=((t=this.meshes[0])==null?void 0:t.geometry)??S8();if(this.meshes=e.map(e=>{let t=new s_(n,e,15);return t.castShadow=t.receiveShadow=!0,t.frustumCulled=!1,this.scene.add(t),t}),!this.checkers.length)for(let e of[0,1])for(let t=0;t<15;t++)this.checkers.push({seat:e,pos:new X,quat:new hd,at:0,slot:t,busy:0,lift:0,tx:0,tz:0,yaw:0});if(!this.blobs){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(0,0,0,1)`),n.addColorStop(.66,`rgba(0,0,0,.95)`),n.addColorStop(.78,`rgba(0,0,0,.42)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new ag({map:new S_(e),transparent:!0,depthWrite:!1,opacity:.6,toneMapped:!1});this.blobs=new s_(new n1(1,1).rotateX(-Math.PI/2),r,30),this.blobs.frustumCulled=!1,this.blobs.renderOrder=1,this.scene.add(this.blobs)}this.flushCheckers()}flushCheckers(){let e=new df,t=new X(1,1,1),n=new X,r=new hd,i=new xf,a=[0,0];this.checkers.forEach((o,s)=>{n.copy(o.pos),n.y+=o.lift,r.setFromEuler(i.set(o.tx,0,o.tz)).multiply(o.quat),o.yaw&&r.multiply(e5.setFromAxisAngle(n5,o.yaw)),e.compose(n,r,t),this.meshes[o.seat].setMatrixAt(a[o.seat]++,e);let c=o.at===25&&Math.abs(o.pos.x)<.58?o8:0,l=Math.max(0,n.y-d8/2-c),u=o.at===0&&o.pos.y<.4?0:Math.max(0,1.3-l*1.5);e.compose(n.set(o.pos.x+.03,c+.006,o.pos.z+.03),Ex,new X(u,1,u)),this.blobs.setMatrixAt(s,e)});for(let e of[...this.meshes,this.blobs])e.instanceMatrix.needsUpdate=!0}placeTrays(){this.trays.forEach((e,t)=>{let n=t===0?1:-1;this.mode===`wide`?(e.rotation.y=Math.PI/2,e.position.set(c8/2+.16+p8/2,0,n*2.92)):(e.rotation.y=0,e.position.set(c8/2-2.5-.62,0,n*(l8/2+.2+p8/2)))})}trayPos(e,t){let n=this.trays[e],r=new X(-2.28+d8*(t+.5),s8+.08+u8,0).applyAxisAngle(new X(0,1,0),n.rotation.y).add(n.position);r.y=s8+.08+u8;let i=new hd().setFromAxisAngle(new X(0,0,1),Math.PI/2);return i.premultiply(new hd().setFromAxisAngle(new X(0,1,0),n.rotation.y)),{p:r,q:i}}fitting(e,t){let{top:n,right:r,bottom:i,left:a}=this.insets;return this.mode===`tall`&&t-n-i>1.2*(e-a-r)?`long`:`square`}expect(e,t){this.insets=e,this.mode=t,this.fit=this.fitting(this.canvas.clientWidth||innerWidth,this.canvas.clientHeight||innerHeight)}resize(e,t,n=0){this.insets=e;let r=t!==this.mode;this.mode=t;let i=this.canvas.clientWidth||innerWidth,a=this.canvas.clientHeight||innerHeight,o=this.fitting(i,a);o!==this.fit&&(this.fit=o,this.wanted&&this.wear(this.wanted).catch(()=>this.fit=this.shape)),this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,2)*this.quality),this.renderer.setSize(i,a,!1),this.camera.aspect=i/a,this.trays.length&&this.placeTrays(),this.showing?this.aim(this.showShot(),0):this.aim(this.playShot(i,a),n),(r||!this.tweens.active)&&this.settle()}aim(e,t){this.tweens.finish(`camera`);let n=e=>{this.shot=e,this.look()};if(t<=0)return n(e);let r=this.shot,i=md.lerp,a=new wv().setFromVector3(r.pos),o=new wv().setFromVector3(e.pos);o.theta-a.theta>Math.PI&&(o.theta-=Math.PI*2),a.theta-o.theta>Math.PI&&(o.theta+=Math.PI*2),this.tweens.run(t,t=>{let s=new X().setFromSpherical(new wv(i(a.radius,o.radius,t),i(a.phi,o.phi,t),i(a.theta,o.theta,t)));n({pos:s,quat:r.quat.clone().slerp(e.quat,t),fov:i(r.fov,e.fov,t),ox:i(r.ox,e.ox,t),oy:i(r.oy,e.oy,t)})},rx.inOut,0,`camera`)}look(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight,{shot:n,jolt:r}=this,i=r.t>0?r.power*(r.t/r.dur)**2:0,a=(r.dur-r.t)*62;this.camera.fov=n.fov*(1-.03*i),this.camera.position.copy(n.pos),this.camera.quaternion.copy(n.quat),i&&this.camera.quaternion.multiply(e5.setFromAxisAngle(t5,.006*i*Math.sin(a*.71+1))),this.camera.setViewOffset(e,t,n.ox+r.x*i*Math.cos(a),n.oy+r.y*i*Math.cos(a*.87),e,t),this.effects.view(t*this.renderer.getPixelRatio()/(2*Math.tan(this.camera.fov*Math.PI/360))),this.invalidate()}knock(e,t){if(!this.lively)return;let n=Math.min(innerWidth,innerHeight)*.014,r=Math.hypot(t.x,t.z)||1;Object.assign(this.jolt,{t:.42,dur:.42,power:e,x:t.x/r*n+n*.25,y:t.z/r*n+n*.4})}slowDown(e,t){this.lively&&(this.slowness={k:e,left:t})}show(e,t=0){this.showing=e;let n=this.canvas.clientWidth||innerWidth,r=this.canvas.clientHeight||innerHeight;this.aim(e?this.showShot():this.playShot(n,r),t)}showShot(){let e=this.canvas.clientWidth||innerWidth,t=this.canvas.clientHeight||innerHeight,n=t>e,r=-.52+Math.sin(this.drift*.09)*.16,i=.92+Math.sin(this.drift*.07+1)*.04,a=n?23:19,o=n?new X(1.2,0,.6):new X(1.5,0,.4),s=new X(Math.sin(r)*Math.sin(i)*a,Math.cos(i)*a,Math.cos(r)*Math.sin(i)*a).add(o),c=new nv;return c.position.copy(s),c.lookAt(o),{pos:s,quat:c.quaternion.clone(),fov:n?40:34,ox:n?0:e*.17,oy:n?t*.13:0}}playShot(e,t){let n=new nv(this.mode===`wide`?26:32,e/t,1,200),r=md.degToRad(this.mode===`wide`?24:27),i=new X(0,Math.cos(r),Math.sin(r));n.up.set(0,0,-1);let a=c8/2-(this.mode===`tall`?.1:.02),o=l8/2,s=[];for(let e of[-a,a])for(let t of[-o,o])s.push(new X(e,o8,t),new X(e,s8,t));let c=c8/2+.16+p8;if(this.mode!==`tall`)for(let e of[-5,5])s.push(new X(c,.3,e));else for(let e of[-1,1])s.push(new X(0,.3,e*(l8/2+.2+p8)));let{top:l,right:u,bottom:d,left:f}=this.insets,p={w:Math.max(80,e-f-u),h:Math.max(80,t-l-d)},m=40,h=new Ev;for(let r=0;r<14;r++){n.position.copy(i).multiplyScalar(m),n.lookAt(0,0,0),n.updateMatrixWorld(),h=new Ev;for(let e of s){let t=e.clone().project(n);h.expandByPoint(new Y(t.x,t.y))}m*=Math.max((h.max.x-h.min.x)*e/(2*p.w),(h.max.y-h.min.y)*t/(2*p.h))}let g=((h.min.x+h.max.x)/2+1)*.5*e,_=(1-(h.min.y+h.max.y)/2)*.5*t;return{pos:n.position.clone(),quat:n.quaternion.clone(),fov:n.fov,ox:g-(f+p.w/2),oy:_-(l+p.h/2)}}place(e){return e.at===0?this.trayPos(e.seat,e.slot):e.at===25?{p:a5(function(e,t){let n=Math.floor(t/4),r=1+t%4*1.02;return{x:0,y:.532+d8*(n+.5),z:e?r:-r}}(e.seat===0,e.slot)),q:Ex}:{p:a5(function(e,t){let n=Math.floor(t/r8),r=t%r8,i=t8/2-.06-u8-r*1.005;return{x:m8(h8(e)),y:d8*(n+.5),z:g8(e)?i:-i}}(e.seat===0?e.at:25-e.at,e.slot)),q:Ex}}setPosition(e){for(let t of[0,1]){let n=this.checkers.filter(e=>e.seat===t),r=0;for(let i=25;i>=0;i--)for(let a=0;a<e[t][i];a++){let e=n[r++];e.at=i,e.slot=a,e.busy=0}}this.settle()}settle(){if(this.trays.length&&this.meshes.length){for(let e of this.checkers){let{p:t,q:n}=this.place(e);e.pos.copy(t),e.quat.copy(n),e.lift=e.tx=e.tz=0}this.raised=null,this.flushCheckers(),this.invalidate()}}count(e,t){let n=0;for(let r of this.checkers)r.seat===e&&r.at===t&&r!==this.held&&n++;return n}top(e,t){let n;for(let r of this.checkers)r.seat===e&&r.at===t&&(!n||r.slot>n.slot)&&(n=r);return n}topOf(e,t){let n=this.top(e,t);return this.place(n??{seat:e,at:t,slot:0}).p}nextOf(e,t){return this.place({seat:e,at:t,slot:this.count(e,t)}).p}fly(e,t){let{p:n,q:r}=this.place(e);this.tweens.finish(e),e.pos.y+=e.lift,e.lift=e.tx=e.tz=0;let i=e.pos.clone(),a=e.quat.clone(),o=n.x-i.x,s=n.z-i.z,c=Math.hypot(o,s),l=Math.max(i.y,n.y)+t.lift,u=t.slam??0,d=.5+u*.16,f=Math.min(.42,.1+c*.028)*+!t.turns,p=e.yaw,m=p+(c>.5?Math.sign(o||1)*Math.min(2.2,c*.16):0),h=new X(s,0,-o).normalize(),g=t.late;return e.busy++,this.tweens.run(t.dur,_=>{let v=u?rx.inOut(Math.min(1,_*1.12)):rx.sine(_);e.pos.lerpVectors(i,n,v),e.pos.y=_<d?md.lerp(i.y,l,rx.out(_/d)):md.lerp(l,n.y,u?((_-d)/(1-d))**2.6:rx.in((_-d)/(1-d))),e.quat.slerpQuaternions(a,r,Math.min(1,v*1.15)),t.turns&&e.quat.premultiply(e5.setFromAxisAngle(h,-t.turns*Math.PI*2*rx.sine(_)));let y=Math.sin(Math.PI*Math.min(1,_*1.06))*f;c>.2&&(e.tz=-o/c*y,e.tx=s/c*y),e.yaw=md.lerp(p,m,v),g&&_>.74&&(g(),g=void 0),t.trail&&t.trail.push(e.pos),_===1&&(e.quat.copy(r),e.tx=e.tz=0)},rx.linear,0,e).then(()=>{var n;e.busy--,(n=t.trail)==null||n.stop()})}settleDown(e,t,n){if(e.at===0)return;let r=.13*t,i=Math.hypot(n.x,n.z)||1;this.tweens.run(.3,a=>{let o=(1-a)**2;e.lift=Math.abs(Math.sin(a*Math.PI*2.6))*.13*t*o;let s=Math.sin(a*19)*r*o;e.tz=-n.x/i*s,e.tx=n.z/i*s},rx.linear,0,e)}ripple(e,t,n){if(this.lively)for(let r of this.checkers){if(n.includes(r)||r.busy||r.at===0)continue;let i=Math.hypot(r.pos.x-e.x,r.pos.z-e.z),a=2.2+t*4.2;if(i>a)continue;let o=t*.34*(1-i/a)**1.4,s=i?1/i:0,c=(r.pos.z-e.z)*s*o*.8,l=-(r.pos.x-e.x)*s*o*.8;this.tweens.run(.34,e=>{let t=Math.sin(Math.PI*e);r.lift=o*t,r.tx=c*Math.sin(e*9)*(1-e),r.tz=l*Math.sin(e*9)*(1-e)},rx.linear,i*.028,r)}}impact(e,t,n){if(!this.lively)return;let[r,i]=this.sparks,a=e.clone();a.y=Math.max(.012,e.y-d8/2+.012),n?(this.effects.decal(`flash`,a,1.2,3.4,.34,i,.95),this.effects.decal(`star`,a,.5,3.6,.62,r,1),this.effects.decal(`ring`,a,.4,5.2,.8,i,.5,.05),this.effects.spray({kind:`spark`,n:46,at:e,dir:n5,spread:1,speed:[3,13],life:[.3,.85],size:[.16,.36],colors:[r,i,[1,.95,.8]],radius:.4,drag:2.2,fall:19}),this.effects.spray({kind:`glint`,n:9,at:e,dir:n5,spread:1,speed:[1,4],life:[.35,.8],size:[.5,1],colors:[r,[1,.96,.86]],radius:.7,drag:3,fall:2}),this.effects.spray({kind:`dust`,n:16,at:a,dir:n5,spread:1,speed:[1.2,3.4],life:[.4,.9],size:[.6,1.1],colors:[[.62,.54,.44]],radius:.5,drag:4.5,fall:-.6,grow:1.6,alpha:.22})):(this.effects.decal(`ring`,a,.5,.95+t*.7,.34,r,.34*t),this.effects.spray({kind:`dust`,n:Math.round(5+6*t),at:a,dir:n5,spread:1,speed:[.8,2.2],life:[.3,.6],size:[.4,.8],colors:[[.66,.58,.47]],radius:.5,drag:5,fall:-.5,grow:1.4,alpha:.17*t}))}async move(e,t,n,r){let i=this.held&&this.held.seat===e&&this.held.at===t?this.held:this.top(e,t);if(!i)return;let a=i===this.held;a&&(this.held=null,i.busy=0),i.at=n,i.slot=this.checkers.filter(t=>t!==i&&t.seat===e&&t.at===n).length;let o;r&&(o=this.top(1-e,25-n));let s=i.pos.clone(),c=this.place(i).p,l=c.clone().sub(s),u=Math.hypot(l.x,l.z),d=this.lively,[f,p]=this.sparks,m=d&&u>1.2?this.effects.trail(r?p:f,r?.95:.78,r?.26:.2,r?1.3:.8):void 0;if(n===0){await this.fly(i,{dur:.42+Math.min(.2,u*.014),lift:1.5,turns:+!!d,trail:m}),d&&this.effects.spray({kind:`glint`,n:8,at:c,dir:n5,spread:.8,speed:[1,3.4],life:[.35,.7],size:[.35,.7],colors:[f,[1,.96,.86]],radius:.3,drag:2.4,fall:4}),this.onLand(.8,!0);return}if(!o){let e=a?.12+Math.min(.12,u*.03):.3+Math.min(.26,u*.022);await this.fly(i,{dur:e,lift:a?.05:.75+Math.min(1.2,u*.11),trail:a?void 0:m});let t=Math.min(1,.45+u*.035);this.impact(c,t,!1),this.settleDown(i,t,l),this.ripple(c,t*.28,[i]),this.onLand(t,!1);return}await this.fly(i,{dur:a?.3:.44+Math.min(.2,u*.016),lift:a?1:1.9+Math.min(1.1,u*.08),slam:1,trail:m,late:()=>this.slowDown(.3,.13)}),this.impact(c,1,!0),this.settleDown(i,1.5,l),this.knock(1,u>.3?l:new X(1,0,1)),this.ripple(c,1,[i,o]),this.onHit(),this.slowDown(.12,.07),o.at=25,o.slot=this.checkers.filter(e=>e!==o&&e.seat===o.seat&&e.at===25).length;let h=o,g=this.place(h).p;this.fly(h,{dur:.74,lift:d?3.6:2,turns:d?2:1,trail:d?this.effects.trail(p,.7,.24,.9):void 0}).then(()=>{h.at===25&&(this.impact(g,.8,!1),this.settleDown(h,1.2,g.clone().sub(c)),this.onLand(.6,!1))})}async takeBack(e,t,n,r){let i=this.top(e,n);if(!i)return;i.at=t,i.slot=this.checkers.filter(n=>n!==i&&n.seat===e&&n.at===t).length;let a=[this.fly(i,{dur:.24,lift:.5})];if(r){let t=1-e,r=this.top(t,25);r&&(r.at=25-n,r.slot=0,a.push(this.fly(r,{dur:.3,lift:.9})))}await Promise.all(a),this.onLand(.35,!1)}onPlane(e,t,n){let r=this.canvas.getBoundingClientRect(),i=new Y((e-r.left)/r.width*2-1,1-(t-r.top)/r.height*2);return this.ray.setFromCamera(i,this.camera),this.ray.ray.intersectPlane(new wh(n5,-n),new X)??new X}spot(e,t){let n=this.onPlane(e,t,.25),r={point:null,bar:!1,tray:null,dice:!1,x:n.x,z:n.z},i=Math.abs(n.x);for(let e of this.dice.group.children)e.visible&&Math.hypot(e.position.x-n.x,e.position.z-n.z)<.78*1.15&&(r.dice=!0);if(Math.abs(n.z)<l8/2+.2&&i<7.9){if(i<.58)r.bar=!0;else{let e=0;for(let t=1;t<12;t++)Math.abs(m8(t)-n.x)<Math.abs(m8(e)-n.x)&&(e=t);r.point=n.z>=0?12-e:13+e}}return this.trays.forEach((e,t)=>{let i=Math.abs(Math.sin(e.rotation.y))>.5,a=(i?p8:5)/2+.5,o=(i?5:p8)/2+.5;Math.abs(n.x-e.position.x)<a&&Math.abs(n.z-e.position.z)<o&&(r.tray=t)}),r}raise(e,t){let n=t===null?null:this.top(e,t)??null;if(n===this.raised)return;let r=(e,t)=>{this.tweens.finish(e);let n=e.lift;this.tweens.run(.16,r=>e.lift=md.lerp(n,t,r),t?rx.back:rx.out,0,e)};this.raised&&!this.raised.busy&&this.raised!==this.held&&r(this.raised,0),n&&r(n,.34),this.raised=n}grab(e,t){let n=this.top(e,t);return n?(this.tweens.finish(n),n.pos.y+=n.lift,n.lift=n.tx=n.tz=0,this.raised===n&&(this.raised=null),this.held=n,n.busy=1,!0):!1}drag(e,t){let n=this.held;if(!n)return;let r=this.onPlane(e,t,.95),i=n.pos.x,a=n.pos.z;n.pos.lerp(new X(r.x,.95,r.z-.25),.55),n.tz+=(md.clamp((i-n.pos.x)*.9,-.4,.4)-n.tz)*.4,n.tx+=(md.clamp((n.pos.z-a)*.9,-.4,.4)-n.tx)*.4,this.flushCheckers(),this.invalidate()}async release(){let e=this.held;e&&(this.held=null,e.busy=0,await this.fly(e,{dur:.2,lift:.1}),this.settleDown(e,.4,new X(1,0,0)),this.onLand(.3,!1))}get holding(){return this.held!==null}markSources(e,t){this.markers.sources(t.map(t=>this.topOf(e,t))),this.invalidate()}markTargets(e,t){let n=t.filter(e=>e>0&&e<25).map(t=>{let n=e===0?t:25-t;return{x:m8(h8(n)),near:g8(n)}});this.markers.targets(n,t.map(t=>this.nextOf(e,t))),this.invalidate()}markRecent(e,t){this.markers.recent(t.filter(e=>e>0).map(t=>this.topOf(e,t))),this.invalidate()}clearMarks(){this.markers.clear(),this.invalidate()}columns(){let e=Array(24).fill(0);for(let t of this.checkers){if(t.at<1||t.at>24)continue;let n=t.seat===0?t.at:25-t.at;e[h8(n)+(g8(n)?0:12)]++}return e}async roll(e,t,n){n?await this.dice.roll(e,t,n):this.dice.show(e,t),this.invalidate()}shine(e){if(!this.lively)return;let[t]=this.sparks;for(let n of this.dice.places(e)){let e=n.clone().setY(.014);this.effects.decal(`star`,e,.4,1.5,.7,t,.9),this.effects.decal(`flash`,e,.8,1.9,.6,t,.6),this.effects.spray({kind:`glint`,n:10,at:n,dir:n5,spread:.9,speed:[1.4,4.6],life:[.5,1.1],size:[.35,.8],colors:[t,[1,.96,.86]],radius:.4,drag:2.4,fall:5,delay:.12})}}cheer(e,t){if(!this.lively)return;let[n,r]=this.sparks,i=this.checkers.filter(t=>t.seat===e&&!t.busy&&t.at>0&&t.at<25);for(let e of i)for(let n=0;n<(t?3:1);n++)this.tweens.run(.42,t=>e.lift=Math.sin(Math.PI*t)*.7,rx.linear,.05*(e.pos.x+Eb)*.8+n*.75,n?null:e);let a=new X(0,.02,0);if(this.effects.decal(`star`,a.clone().setY(o8+.02),1,t?11:7,1.1,n,.9),t){this.effects.decal(`star`,a.clone().setY(o8+.02),1,9,1.2,r,.7,.3),this.effects.decal(`star`,a.clone().setY(o8+.02),1,12,1.4,n,.7,.7);for(let t of[-1,1]){let i=new X(t*Eb*.95,1,e===0?l8*.42:-l8*.42),a=new X(-t*.45,1,e===0?-.75:.75);this.effects.spray({kind:`leaf`,n:120,at:i,dir:a,spread:.55,speed:[6,19],life:[2.2,4.2],size:[.3,.55],colors:[n,r,[.97,.9,.74],[.1,.56,.58]],drag:1.5,fall:5.5,delay:.5}),this.effects.spray({kind:`glint`,n:24,at:i,dir:a,spread:.6,speed:[5,16],life:[.8,1.8],size:[.5,1.1],colors:[n,[1,.96,.86]],drag:2,fall:4,delay:.7})}this.invalidate()}}invalidate(e=2){this.dirty=Math.max(this.dirty,e)}start(){let e=t=>{this.raf=requestAnimationFrame(e);let n=Math.min(.05,(t-this.last)/1e3);this.last=t,this.frame(t/1e3,n)};this.raf=requestAnimationFrame(e)}stop(){cancelAnimationFrame(this.raf)}frame(e,t){this.slowness.left>0&&(this.slowness.left-=t,t*=this.slowness.k);let n=this.tweens.active||this.held!==null||this.dice.busy||this.effects.active||this.jolt.t>0;if(this.tweens.active&&(this.tweens.update(t),this.flushCheckers(),this.dirty=Math.max(this.dirty,1)),this.effects.tick(t,this.camera.position)&&(this.dirty=Math.max(this.dirty,2)),this.jolt.t>0&&(this.jolt.t=Math.max(0,this.jolt.t-t),this.look()),this.pace+=t,n||this.pace>(this.showing?.03:.045)){let t=this.pace;this.pace=0;let n=!1;for(let r of this.ticks)r(e,t)&&(n=!0);this.showing&&!this.tweens.active&&(this.drift+=t,this.aim(this.showShot(),0),n=!0),n&&(this.dirty=Math.max(this.dirty,1))}this.dirty>0&&(this.dirty--,this.renderer.shadowMap.needsUpdate=!0,this.renderer.render(this.scene,this.camera)),n&&t>0&&this.slowness.left<=0&&(this.slow=this.slow*.96+(t>.03?.04:0),this.slow>.6&&this.quality>.55&&(this.quality-=.15,this.slow=0,this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,2)*this.quality),this.dirty=2))}};function $(e,t={},...n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))if(n!=null&&n!==!1){if(e===`class`)r.className=String(n);else if(e===`on`)for(let[e,t]of Object.entries(n))r.addEventListener(e,t);else if(e===`style`)for(let[e,t]of Object.entries(n))r.style.setProperty(e,String(t));else r.setAttribute(e,n===!0?``:String(n))}return s5(r,n),r}function s5(e,t){for(let n of t.flat())n!=null&&n!==!1&&e.append(n instanceof Node?n:String(n))}function c5(e,...t){e.replaceChildren(),s5(e,t)}function l5(e,t=``){let n=document.createElement(`template`);n.innerHTML=e;let r=n.content.firstElementChild;return t&&r.setAttribute(`class`,t),r.setAttribute(`aria-hidden`,`true`),r}var u5={gear:`<path d="M10.44 5.48L10.64 3.00L13.36 3.00L13.56 5.48L15.50 6.29L17.40 4.68L19.32 6.60L17.71 8.50L18.52 10.44L21.00 10.64L21.00 13.36L18.52 13.56L17.71 15.50L19.32 17.40L17.40 19.32L15.50 17.71L13.56 18.52L13.36 21.00L10.64 21.00L10.44 18.52L8.50 17.71L6.60 19.32L4.68 17.40L6.29 15.50L5.48 13.56L3.00 13.36L3.00 10.64L5.48 10.44L6.29 8.50L4.68 6.60L6.60 4.68L8.50 6.29z"/><circle cx="12" cy="12" r="2.9"/>`,help:`<path d="M8.6 9.2a3.5 3.5 0 1 1 5 3.2c-1.1.6-1.6 1.2-1.6 2.4"/><path d="M12 18.4v.1"/>`,chart:`<path d="M5 19V11M12 19V5M19 19v-6"/>`,back:`<path d="M9 5l7 7-7 7"/>`,close:`<path d="M6 6l12 12M18 6L6 18"/>`,undo:`<path d="M8 5L4 9l4 4"/><path d="M4.5 9H14a5.5 5.5 0 0 1 0 11h-4"/>`,check:`<path d="M5 12.5l4.6 4.6L19 7.5"/>`,globe:`<circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2M12 3.4c2.6 2.4 3.9 5.3 3.9 8.6s-1.3 6.2-3.9 8.6c-2.6-2.4-3.9-5.3-3.9-8.6S9.4 5.8 12 3.4z"/>`,wifi:`<path d="M3.5 9.5a12.5 12.5 0 0 1 17 0M6.6 13a8 8 0 0 1 10.8 0M9.6 16.4a3.6 3.6 0 0 1 4.8 0"/><path d="M12 19.3v.100"/>`,chip:`<rect x="6.5" y="6.5" width="11" height="11" rx="2"/><path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3"/>`,two:`<circle cx="8" cy="8.5" r="3.2"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M2.8 19c.5-3.5 2.6-5.3 5.2-5.3s4.7 1.8 5.2 5.3M15 14.6c2.9-.6 5.5 1 6.2 4.4"/>`,dice:`<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.6 8.6v.1M15.4 15.4v.1M12 12v.1M15.4 8.6v.1M8.6 15.4v.1"/>`,copy:`<rect x="8.5" y="8.5" width="11" height="11" rx="2.5"/><path d="M15.5 5.5a1.5 1.5 0 0 0-1.5-1.5H6a2 2 0 0 0-2 2v8a1.5 1.5 0 0 0 1.5 1.5"/>`,share:`<path d="M12 14.5V3.8M8 7.3l4-3.8 4 3.8M6 11.5v7a1.7 1.7 0 0 0 1.7 1.7h8.6a1.7 1.7 0 0 0 1.7-1.7v-7"/>`,flag:`<path d="M6 20.5V4M6 5c4-2.2 7 2 12 0v8.5c-5 2-8-2.2-12 0"/>`,turn:`<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5"/><path d="M19.8 3.6l-.5 4.4-4.3-.6"/>`,smile:`<circle cx="12" cy="12" r="8.6"/><path d="M8.3 14c1.9 2.8 5.5 2.8 7.4 0M9 9.5v.1M15 9.5v.1"/>`,bulb:`<path d="M9.3 17.5h5.4M10 20.5h4M12 3.5a6 6 0 0 0-3.6 10.8c.6.5.9 1.1.9 1.7v.500h5.4V16c0-.6.3-1.2.9-1.7A6 6 0 0 0 12 3.5z"/>`,sound:`<path d="M4.5 9.600h3.200L12 5.600v12.800l-4.300-4H4.500z"/><path d="M15.200 9.200a4 4 0 0 1 0 5.600M17.800 6.800a7.400 7.400 0 0 1 0 10.400"/>`,mute:`<path d="M4.5 9.600h3.200L12 5.600v12.800l-4.300-4H4.500z"/><path d="M16 9.700l4.600 4.600M20.600 9.700L16 14.300"/>`,menu:`<path d="M5 7.5h14M5 12h14M5 16.5h14"/>`,random:`<path d="M4 7h3.5c5 0 4 10 9 10H20M4 17h3.5c1.7 0 2.7-1.2 3.5-2.7M13 9.5c.8-1.5 1.8-2.5 3.5-2.5H20M17.5 4.5L20 7l-2.5 2.5M17.5 14.5L20 17l-2.5 2.5"/>`,key:`<circle cx="8" cy="15" r="4.2"/><path d="M11 12l8.5-8.5M16 7l3 3"/>`,lock:`<rect x="5.500" y="10.500" width="13" height="9.500" rx="2.200"/><path d="M8.300 10.500V8a3.700 3.700 0 0 1 7.400 0v2.500M12 14.200v2.300"/>`,home:`<path d="M4 11.5L12 4.5l8 7M6.5 10v9.5h11V10"/>`,palette:`<path d="M12 3.4a8.6 8.6 0 1 0 0 17.2c1.5 0 2-1 1.7-2.1-.4-1.400.3-2.500 1.800-2.500h2.200a2.900 2.900 0 0 0 2.900-2.900C20.600 7.600 16.700 3.400 12 3.400z"/><path d="M7.700 11.700v.1M10.300 7.800v.1M14.800 8.100v.1"/>`,link:`<path d="M10 14a4 4 0 0 0 5.700 0l3-3a4 4 0 0 0-5.700-5.700l-1 1"/><path d="M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>`,play:`<path d="M8 5.500l10.500 6.500L8 18.500z"/>`,minus:`<path d="M6 12h12"/>`,plus:`<path d="M6 12h12M12 6v12"/>`,trash:`<path d="M5 7h14M10 7V4.800h4V7M7 7l.800 12.200h8.400L17 7M10.300 10.500v5.500M13.700 10.500v5.500"/>`,pen:`<path d="M5 19l1-4L16 5l3 3L9 18z"/><path d="M14 7l3 3"/>`,grip:`<path d="M9 6.500v.1M15 6.500v.1M9 12v.1M15 12v.1M9 17.500v.1M15 17.500v.1" stroke-width="2.800"/>`,film:`<rect x="3.500" y="5.500" width="17" height="13" rx="2.500"/><path d="M8 5.500v13M16 5.500v13M3.500 9.800H8M3.500 14.200H8M16 9.800h4.500M16 14.200h4.500"/>`,pause:`<path d="M8.500 6v12M15.500 6v12" stroke-width="3"/>`,out:`<path d="M10 5H6.500A1.500 1.500 0 0 0 5 6.500v11A1.500 1.500 0 0 0 6.500 19h11a1.500 1.500 0 0 0 1.500-1.500V14M13.500 5H19v5.500M19 5l-8 8"/>`},d5=(e,t=`i`)=>l5(`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${u5[e]??``}</svg>`,t);function f5(e,t,n){let r=({1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]]}[e]??[]).map(([e,t])=>`<circle cx="${16+e*7.2}" cy="${16+t*7.2}" r="2.9"/>`).join(``);return l5(`<svg viewBox="0 0 32 32"><rect x="1.5" y="1.5" width="29" height="29" rx="7" fill="${n.body}" stroke="rgba(255,255,255,.18)"/><g fill="${n.mark}">${r}</g></svg>`,t?`die used`:`die`)}var p5=[[`#0f5f66`,`#f1e4c8`,`#d9a441`],[`#7a1626`,`#f1e4c8`,`#d9a441`],[`#1d3f77`,`#f1e4c8`,`#e0b75a`],[`#2f6b4a`,`#f3e6cb`,`#d9a441`],[`#c1672b`,`#2a120c`,`#f1e4c8`],[`#4a2a6b`,`#f1e4c8`,`#e0b75a`],[`#1c110c`,`#d9a441`,`#f1e4c8`],[`#b98a3a`,`#3a0d14`,`#f6ead0`]];function m5(e,t=`avatar`){let[n,r,i]=p5[e%8],a=(e,t=0,n=8,r=.74)=>{let i=[];for(let a=0;a<n*2;a++){let o=a*Math.PI/n+t,s=a%2?e*r:e;i.push(`${(24+s*Math.sin(o)).toFixed(2)},${(24-s*Math.cos(o)).toFixed(2)}`)}return i.join(` `)};return l5(`<svg viewBox="0 0 48 48"><rect width="48" height="48" fill="${n}"/>${[0,1,2,3].map(e=>`<polygon points="${a(11,0)}" transform="translate(${e%2?24:-24} ${e>1?24:-24})" fill="${i}" opacity=".85"/>`).join(``)}${e<8?`<polygon points="${a(18)}" fill="${r}"/><polygon points="${a(14.5)}" fill="${n}"/><polygon points="${a(10.5)}" fill="${i}"/><polygon points="${a(6,0,8,.6)}" fill="${r}"/>`:`<polygon points="${a(19,0,6,.577)}" fill="${r}"/><polygon points="${a(14.5,Math.PI/6,6,.6)}" fill="${n}"/><polygon points="${a(10,0,6,.577)}" fill="${i}"/><circle cx="24" cy="24" r="3.2" fill="${n}"/>`}</svg>`,t)}var h5=14,g5=56,_5=248;function v5([e,t]){let n=innerWidth,r=innerHeight,i=n>r*1.05,a=Math.min(Math.sqrt(n*r*(i?.2:.26)/(e*t)),n*(i?.5:.84)/e,r*(i?.72:.48)/t);return[Math.round(e*a),Math.round(t*a)]}function y5(){let e=$(`video`,{muted:!0,playsinline:!0,"webkit-playsinline":!0,preload:`auto`,disablepictureinpicture:!0,disableremoteplayback:!0});return e.muted=!0,e}var b5=class{constructor(e,t,n){W(this,`from`,void 0),W(this,`calm`,void 0),W(this,`live`,[null,null]),W(this,`box`,$(`div`,{class:`clips`})),W(this,`films`,[y5(),y5()]),W(this,`woken`,0),this.from=t,this.calm=n,e.append(this.box)}wake(){if(!(this.woken>6)){this.woken++;for(let e of this.films)e.hasAttribute(`src`)||e.load()}}stop(e){var t;(t=this.live[e])==null||t.stop()}stopAll(){this.stop(0),this.stop(1)}play(e,t){this.stop(e);let n=getComputedStyle(document.documentElement),r=n.getPropertyValue(`--metal`).trim(),i=n.getPropertyValue(`--face1`).trim(),a=$(`span`,{class:`hush`,hidden:!0},d5(`mute`),`برای شنیدن بزن`),o=null,s=null,c=null,l;if(t.size){let[n,r]=v5(t.size);(o=this.films[e]).removeAttribute(`src`),o.poster=typeof t.still==`string`?t.still:``,l=$(`div`,{class:`pane`,style:{width:`${n}px`,height:`${r}px`}},o,a)}else s=function(){let e=$(`canvas`,{class:`sun`}),t=Math.min(2,devicePixelRatio||1);e.width=e.height=_5*t;let n=e.getContext(`2d`),r=Math.PI/g5;return{el:e,draw(e,i,a){n.setTransform(t,0,0,t,_5/2*t,_5/2*t),n.clearRect(-124,-124,_5,_5);for(let t=0;t<g5;t++){let o=t%28,s=5+e[o<h5?o:27-o]*38;n.save(),n.rotate((t+.5)*r*2),n.beginPath(),n.moveTo(0,-69);let c=(69+s*.45)*r*.62;n.quadraticCurveTo(c*1.5,-69-s*.42,0,-69-s),n.quadraticCurveTo(-c*1.5,-69-s*.42,0,-69),n.fillStyle=t%2?i:a,n.fill(),n.beginPath(),n.arc(0,-74-s,1.5,0,7),n.fillStyle=i,n.fill(),n.restore()}}}}(),c=$(`span`,{class:`face`},t.face??`🔊`),l=$(`div`,{class:`medal`},s.el,$(`div`,{class:`disc`},c),a);let u=innerWidth>innerHeight*1.05,d=$(`div`,{class:`clip s${e} ${t.size?`film`:`voice`} ${u?`flat`:`up`} fetching`,role:`status`,"aria-label":`${t.who.name}: ${t.name}`},l,$(`div`,{class:`cap`},m5(t.who.avatar),$(`b`,{},t.name),$(`small`,{},t.who.name)));this.box.append(d);let f=!1,p=null,m=``,h=!1,g=0,_=0,v=t.secs,y=Float32Array.from({length:h5},()=>0),b=y.slice();o&&t.still&&typeof t.still!=`string`&&t.still.then(e=>{!f&&o.parentElement===l&&(o.poster=e)},()=>{});let x=this.from(e),S=l.getBoundingClientRect(),C=x?`translate(${x.left+x.width/2-S.left-S.width/2}px, ${x.top+x.height/2-S.top-S.height/2}px) scale(0.12)`:`scale(0.5)`,w=this.calm();d.animate(w?[{opacity:0},{opacity:1}]:[{transform:C,opacity:0},{opacity:1,offset:.35},{transform:`none`}],{duration:w?180:460,easing:w?`ease`:`cubic-bezier(0.2, 1.28, 0.36, 1)`});let T=()=>{if(f)return;f=!0,this.live[e]===E&&(this.live[e]=null),cancelAnimationFrame(g),removeEventListener(`pointerup`,j),p==null||p.stop(),(o==null?void 0:o.parentElement)===l&&o.pause();let t=d.animate(w?[{opacity:1},{opacity:0}]:[{transform:`none`,opacity:1},{opacity:.9,offset:.6},{transform:C,opacity:0}],{duration:w?160:240,easing:`cubic-bezier(0.5, 0, 0.9, 0.5)`,fill:`forwards`}),n=()=>{(o==null?void 0:o.parentElement)===l&&(o.removeAttribute(`src`),o.load(),o.remove()),d.remove(),m&&URL.revokeObjectURL(m)};t.onfinish=n,setTimeout(n,400)},E={el:d,stop:T};this.live[e]=E;let D=()=>{if(g=requestAnimationFrame(D),s){if(p)p.bands(y);else for(let e=0;e<h5;e++)y[e]=_?.2+.14*Math.sin(performance.now()/190+e*1.7):0;let e=0;for(let t=0;t<h5;t++)b[t]+=(y[t]-b[t])*(y[t]>b[t]?.55:.16),e+=b[t];s.draw(b,r,i),w||(c.style.transform=`scale(${(.94+e/h5*.42).toFixed(3)}) rotate(${(Math.sin(performance.now()/120)*(e/h5)*9).toFixed(2)}deg)`)}_&&(performance.now()-_)/1e3>v+(h?4:.35)&&T()};D();let O=async()=>{let[e,n]=await Promise.all([o?t.sound().catch(()=>null):t.sound(),o&&!m?t.film():null]);if(f)return void(e==null?void 0:e.stop());if(p=e,o){n?o.src=m=URL.createObjectURL(n):o.currentTime=0;let e=o.play().then(()=>!0,()=>!1);if(h=!await Promise.race([e,new Promise(e=>setTimeout(()=>e(!0),4e3))]),f)return}else e&&(v=e.secs);d.classList.remove(`fetching`),_=performance.now(),e==null||e.start(o&&!o.paused?o.currentTime:0),k()},k=()=>{a.hidden=!h&&(!!p||!!t.mute),a.replaceChildren(d5(h?`play`:`mute`),h?`برای پخش بزن`:`برای شنیدن بزن`)},A=()=>{f||(d.classList.remove(`fetching`),d.classList.add(`lost`),d.querySelector(`.cap b`).textContent=`از اینترنت نرسید`,setTimeout(T,1800))},j=()=>{f||!_||p||t.mute||t.sound().then(e=>{if(!e||f||p)return e==null?void 0:e.stop();e.stop(),O().catch(A)})};addEventListener(`pointerup`,j),l.addEventListener(`click`,()=>{if(a.hidden)return T();h&&o&&(o.currentTime=0,o.play().then(()=>{f||(h=!1,_=performance.now(),p==null||p.start(o.currentTime),k())},()=>{}))}),O().catch(A)}},x5=[``,`یک`,`دو`,`سه`,`چهار`,`پنج`,`شش`];function S5(e,t){if(e===t)return`جفت ${x5[e]}`;let[n,r]=e>t?[e,t]:[t,e];return n===6&&r===5?`شش و بش`:`${x5[n]} و ${x5[r]}`}var C5=class{constructor(e){W(this,`el`,void 0),W(this,`seats`,[]),W(this,`scores`,[]),W(this,`rollBox`,$(`div`,{class:`roll`})),W(this,`acts`,$(`div`,{class:`acts`})),W(this,`toastBox`,$(`div`,{class:`toast`,role:`status`})),W(this,`cubeBox`,$(`div`,{class:`cube`,hidden:!0})),W(this,`netBox`,$(`div`,{class:`net`,hidden:!0,role:`status`})),W(this,`emote`,void 0),W(this,`hint`,void 0),W(this,`note`,$(`div`,{class:`note`,hidden:!0})),W(this,`looks`,void 0),W(this,`rollNow`,[null]),W(this,`pick`,null),W(this,`waitingFor`,[]),W(this,`onMenu`,()=>{}),W(this,`onTalk`,()=>{}),W(this,`onHint`,()=>{}),this.looks=e;for(let e of[0,1]){let t=$(`div`,{class:`face`}),n=$(`b`),r=$(`span`),i=$(`i`,{class:`dot`}),a=$(`div`,{class:`seat ${e===0?`near`:`far`}`},t,$(`div`,{class:`who`},n,r));this.seats.push({root:a,name:n,face:t,pip:r,dot:i}),this.scores.push($(`div`,{class:`score ${e===0?`n`:`f`}`}))}let t=(e,t,n)=>$(`button`,{class:`round`,"aria-label":t,on:{click:n}},d5(e));this.emote=t(`smile`,`فرستادن پیام کوتاه`,()=>this.onTalk()),this.hint=t(`bulb`,`راهنمایی`,()=>this.onHint()),this.emote.hidden=this.hint.hidden=!0,this.el=$(`div`,{class:`hud`},this.seats[1].root,this.scores[1],this.scores[0],this.cubeBox,$(`div`,{class:`corner a`},t(`menu`,`منوی بازی`,()=>this.onMenu())),$(`div`,{class:`corner b`},this.hint,this.emote),$(`div`,{class:`deck`},this.rollBox,this.note,this.acts),this.seats[0].root,this.netBox,this.toastBox),this.setLooks(e)}setLooks(e){this.looks=e,this.seats.forEach((t,n)=>{let r=Cr[e.checkers[n]];t.dot.style.background=`radial-gradient(circle, ${r.mark} 0 26%, ${r.body} 30%)`}),this.setRoll(...this.rollNow)}layout(e){this.el.classList.toggle(`flat`,e===`wide`),this.el.classList.toggle(`up`,e!==`wide`)}setPlayers(e){e.forEach((e,t)=>{let n=this.seats[t];n.name.textContent=e.name,c5(n.face,l5(`<svg viewBox="0 0 50 50"><circle class="base" cx="25" cy="25" r="23.2" pathLength="100"/><circle class="run" cx="25" cy="25" r="23.2" pathLength="100"/></svg>`,`ring`),m5(e.avatar))})}setPips(e){this.seats.forEach((t,n)=>c5(t.pip,t.dot,e?`مانده ${i5(e[n])}`:null))}setScore(e,t){this.scores.forEach((n,r)=>{c5(n,i5(e[r]),$(`small`,{},`از ${i5(t)}`)),n.hidden=t===1})}setCube(e,t){this.cubeBox.hidden=!t,this.cubeBox.textContent=i5(e)}setTurn(e){this.seats.forEach((t,n)=>t.root.classList.toggle(`turn`,n===e))}setClock(e,t){let n=this.seats[e].root;n.style.setProperty(`--left`,String(t===null?100:Math.max(0,t*100))),n.classList.toggle(`low`,t!==null&&t<.25)}setRoll(e,t=[0,0],n=!1){if(this.rollNow=[e,t,n],!e)return c5(this.rollBox);let r=wr[this.looks.dice[+!!n]],i=e[0]===e[1];c5(this.rollBox,i?[0,1,2,3].map(n=>f5(e[0],n<t[0]+t[1],r)):e.map((e,n)=>f5(e,t[n]>0,r)),$(`b`,{},S5(e[0],e[1])))}setNote(e){this.note.hidden=!e,this.note.textContent=e??``}setActs(e,t){this.setNote(null),this.pick=t,this.waitingFor=e.map(e=>e.id),c5(this.acts,e.map(e=>$(`button`,{class:`plaque small ${e.look??``}`,id:`act-${e.id}`,on:{click:()=>this.press(e.id)}},e.icon?d5(e.icon):null,e.text)))}press(e){return!this.pick||!this.waitingFor.includes(e)?!1:(this.pick(e),!0)}clearActs(){this.pick=null,this.waitingFor=[],c5(this.acts)}toast(e,t=1.5){let n=this.toastBox;n.classList.remove(`on`),n.offsetWidth,n.textContent=e,n.style.setProperty(`--dur`,`${t}s`),n.classList.add(`on`)}setNet(e){this.netBox.hidden=!e,this.netBox.textContent=e??``}tools(e){this.hint.hidden=!e.hint,this.emote.hidden=!e.talk}say(e,t){var n;(n=this.el.querySelector(`.say.s${e}`))==null||n.remove();let r=this.seats[e].root.getBoundingClientRect(),i=$(`div`,{class:`say s${e}`},t),a=this.el.classList.contains(`up`);i.style.right=a?`16px`:``,i.style.left=a?``:`${r.right+4}px`,e===0?i.style.bottom=`${innerHeight-r.top+8}px`:i.style.top=`${r.bottom+8}px`,this.el.append(i),i.addEventListener(`animationend`,()=>i.remove())}tile(e){return this.seats[e].face.getBoundingClientRect()}insets(){let e=getComputedStyle(document.documentElement),t=t=>parseFloat(e.getPropertyValue(t))||0;return this.el.classList.contains(`flat`)?{top:8+t(`--sat`),bottom:8+t(`--sab`),left:116+t(`--sal`),right:128+t(`--sar`)}:{top:70+t(`--sat`),bottom:144+t(`--sab`),left:2,right:2}}},w5={v:1},T5=e=>e.normalize(`NFKC`).toLowerCase().replace(/[\s\u00ad\u0640\u064b-\u065f\u0670\u200b-\u200f\u202a-\u202e\u2060\u2066-\u2069\ufeff]/g,``).replace(/[\u064a\u0649]/g,`ی`).replace(/\u0643/g,`ک`).replace(/[\u0622\u0623\u0625\u0671]/g,`ا`).replace(/[\u0629\u06c0\u06c2]/g,`ه`).replace(/[\u06f0-\u06f9]/g,e=>String(e.charCodeAt(0)-1776)).replace(/[\u0660-\u0669]/g,e=>String(e.charCodeAt(0)-1632));async function E5(e,t){if(!t.salt||!t.slow||t.slow>18)throw Error(`not a lock`);return lt(await _n(new TextEncoder().encode(T5(e)),dt(t.salt),{N:2**t.slow,r:8,p:1,dkLen:32}))}function e7(e,t){var n;if(!e.box)return{now:``,keys:e.open??{}};let r=t?wn(dt(t),dt(e.box)):null;return r&&typeof r.now==`string`&&(n=r.keys)!=null&&n[r.now]?r:null}function t7(e,t){let n=JSON.parse(t);if(Array.isArray(n))return n;let r=(n==null?void 0:n.key)&&(e==null?void 0:e.keys[n.key]),i=r&&n.box?wn(dt(r),dt(n.box)):null;return Array.isArray(i)?i:null}var n7,r7=ei(`door`,null),i7=(r7==null||(n7=r7.file)==null?void 0:n7.v)===1?r7:{file:w5},a7=e7(i7.file,i7.key),o7=a7,s7=``,c7=0,l7=null,u7=(e,t)=>JSON.stringify(e)===JSON.stringify(t);async function d7(){let e=new AbortController,t=setTimeout(()=>e.abort(),7e3);try{let t=await fetch(`${s7}lock.json`,{cache:`no-cache`,signal:e.signal}),n=t.ok?await t.json():null;if((n==null?void 0:n.v)!==1)return;c7=Date.now(),i7.till&&Date.now()<i7.till||p7.heard(n)}catch{}finally{clearTimeout(t)}}function f7(e){i7=e.file.box?e:{file:e.file,till:e.till},a7=e7(i7.file,i7.key),o7=a7??o7,ti(`door`,i7),p7.onChange()}var p7={onChange:()=>{},at(e){s7=e},get closed(){return!a7},get stale(){return!a7&&!!i7.key},get ring(){return a7},get known(){return o7},get key(){return a7!=null&&a7.now?a7.keys[a7.now]:``},get word(){return(a7==null?void 0:a7.now)&&i7.word||``},learn(e=0){return Date.now()-c7<e?Promise.resolve():l7??=d7().finally(()=>l7=null)},async enter(e){for(let t=!1;;t=!0){let{file:n}=i7;if(!n.box)return!0;let r=await E5(e,n);if(e7(n,r)&&u7(n,i7.file))return f7({file:n,key:r,word:e.trim()}),p7.learn(),!0;if(t||(await Promise.race([p7.learn(),new Promise(e=>setTimeout(e,3e3))]),u7(n,i7.file)))return!1}},heard(e){u7(e,i7.file)||f7({file:e,key:i7.key,word:i7.word})},set(e,t,n){f7({file:e,key:t,word:n==null?void 0:n.trim(),till:Date.now()+6e5})}},m7=window.Takhteh,h7=!!m7,g7=null,_7={buzz(e){var t,n;m7?m7.buzz(e):(t=(n=navigator).vibrate)==null||t.call(n,{tick:8,thud:14,hit:34,win:60}[e])},async share(e){if(m7)return m7.share(e),!0;try{return await navigator.share({text:e}),!0}catch(e){return e.name===`AbortError`}},async copy(e){if(m7)return m7.copy(e),!0;try{return await navigator.clipboard.writeText(e),!0}catch{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.opacity=`0`,document.body.append(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}},async awake(e){if(m7)return m7.awake(e);try{let t=navigator.wakeLock;e&&t&&!g7?g7=await t.request(`screen`):!e&&g7&&(await g7.release(),g7=null)}catch{g7=null}}},v7=(()=>{let e=[];for(let t=0;t<16;t++){let n=t*Math.PI/8,r=t%2?26.5:35;e.push(`${(36+r*Math.sin(n)).toFixed(1)},${(36-r*Math.cos(n)).toFixed(1)}`)}let t=t=>e.map(e=>e.split(`,`).map(e=>(36+(Number(e)-36)*t).toFixed(1)).join(`,`)).join(` `);return`<svg viewBox="0 0 72 72"><polygon points="${t(1)}" style="fill:var(--metal)"/><polygon points="${t(.9)}" style="fill:var(--dark2)"/><polygon points="${t(.84)}" style="fill:var(--metal)"/><polygon points="${t(.8)}" style="fill:var(--face1)"/></svg>`})(),y7=class e{static get top(){return e.open[e.open.length-1]}static closeAll(){for(let t of e.open.slice())t.shut()}constructor(t,...n){W(this,`o`,void 0),W(this,`el`,void 0),W(this,`body`,void 0),this.o=t,this.body=$(`div`,{class:`body`},$(`h2`,{},t.title),...n);let r=t.close!==!1,i=$(`div`,{class:`sheet`,role:`dialog`,"aria-modal":`true`,"aria-label":t.title},$(`div`,{class:`star`},l5(v7,`shape`),typeof t.mark==`string`||!t.mark?d5(t.mark??`dice`):t.mark),this.body,r?$(`button`,{class:`x`,"aria-label":`بستن`,on:{click:()=>this.dismiss()}},d5(`close`)):null);this.el=$(`div`,{class:t.low?`veil low`:`veil`},i);let a=null;this.el.addEventListener(`pointerdown`,e=>a=e.target),this.el.addEventListener(`click`,e=>{e.target===this.el&&a===this.el&&r&&this.dismiss()}),this.el.addEventListener(`click`,t=>{t.target.closest(`button`)&&e.onTap()}),this.el.addEventListener(`focusin`,e=>{e.target.matches(`input[type=text]`)&&setTimeout(()=>this.el.classList.add(`typing`),80)}),e.host.append(this.el),e.open.push(this)}get closable(){return this.o.close!==!1}set(...e){c5(this.body,$(`h2`,{},this.o.title),...e)}dismiss(){var e,t;this.shut(),(e=(t=this.o).onClose)==null||e.call(t)}shut(){this.el.remove();let t=e.open.indexOf(this);t>=0&&e.open.splice(t,1)}};W(y7,`open`,[]),W(y7,`host`,void 0),W(y7,`onTap`,()=>{});function b7(e,t,n,r){let i=$(`button`,{class:`row`,role:`switch`,"aria-checked":String(n)},$(`span`,{},e,t?$(`small`,{},t):null),$(`i`,{class:`switch`}));return i.addEventListener(`click`,()=>{let e=i.getAttribute(`aria-checked`)!==`true`;i.setAttribute(`aria-checked`,String(e)),r(e)}),i}function x7(e,t,n){let r=$(`div`,{class:`pick`});for(let[i,a]of e){let e=$(`button`,{"aria-pressed":String(i===t)},a);e.addEventListener(`click`,()=>{for(let e of r.children)e.setAttribute(`aria-pressed`,`false`);e.setAttribute(`aria-pressed`,`true`),n(i)}),r.append(e)}return r}function S7(e,t,n,r){return $(`button`,{class:`plaque ${t}`,on:{click:n}},r?d5(r):null,e)}var C7=e=>$(`input`,{type:`text`,class:`word`,dir:`auto`,maxlength:60,placeholder:e,"aria-label":e,autocomplete:`off`,autocapitalize:`off`,autocorrect:`off`,spellcheck:`false`,enterkeyhint:`go`});function w7(e,...t){let n=C7(`رمز بازی`),r=$(`p`,{class:`fail`,role:`alert`,hidden:!0}),i=!1,a=S7(`باز کن`,`wide`,()=>void o(),`key`),o=async()=>{if(i)return;if(!n.value.trim())return n.focus();i=a.disabled=!0,r.hidden=!0,a.lastChild.textContent=`در حال بررسی…`,await new Promise(e=>setTimeout(e,30));let t=await p7.enter(n.value).catch(()=>!1);if(i=a.disabled=!1,a.lastChild.textContent=`باز کن`,t)return s.shut(),e();r.textContent=`رمز درست نیست. یک بار دیگر حرف‌به‌حرف نگاه کن.`,r.hidden=!1,n.animate([0,-9,8,-6,4,0].map(e=>({transform:`translateX(${e}px)`})),320),n.focus()};n.addEventListener(`keydown`,e=>e.key===`Enter`&&void o());let s=new y7({title:p7.stale?`رمز بازی عوض شده`:`این بازی رمز دارد`,mark:`lock`,close:!1},$(`p`,{},p7.stale?`رمز تازه را بنویس.`:`رمزی را که دوستت گفته بنویس. این گوشی دیگر آن را نمی‌پرسد.`),n,r,a,...t);return s}function T7(e,t,...n){let r=`رمز بازی تخته نرد: ${p7.word}${t?`
نشانی بازی: ${t}`:``}`,i=S7(`کپی`,`dark`,async()=>{let e=await _7.copy(r);i.lastChild.textContent=e?`کپی شد`:`کپی نشد`,setTimeout(()=>i.lastChild.textContent=`کپی`,1600)},`copy`),a=S7(`فرستادن`,``,async()=>{await _7.share(r)||i.click()},`share`);return new y7({title:`رمز بازی`,mark:`lock`},$(`div`,{class:`told`,dir:`auto`},p7.word),$(`p`,{},e),$(`div`,{class:`pair`},i,a),...n)}async function E7(e,t,n=()=>{}){let r=await e.decodeAudioData(t),i=e.createAnalyser();i.fftSize=1024,i.smoothingTimeConstant=.55,i.minDecibels=-78,i.maxDecibels=-18,i.connect(e.destination);let a=new Uint8Array(i.frequencyBinCount),o=null,s=()=>{if(o){o.onended=null;try{o.stop()}catch{}o.disconnect(),o=null,n(!1)}};return{secs:r.duration,start:(t=0)=>{s(),t>=r.duration||(o=e.createBufferSource(),o.buffer=r,o.connect(i),o.onended=s,o.start(0,t),n(!0))},stop:s,bands:t=>{if(!o)return void t.fill(0);i.getByteFrequencyData(a);let n=90/(e.sampleRate/i.fftSize),r=100**(1/t.length);for(let e=0;e<t.length;e++){let i=n*r,o=0;for(let e=Math.floor(n);e<=Math.min(a.length-1,Math.ceil(i));e++)o=Math.max(o,a[e]);t[e]=o/255,n=i}}}}async function e9(e){return e.state!==`running`&&await Promise.race([e.resume().catch(()=>{}),new Promise(e=>setTimeout(e,300))]),e.state===`running`}var t9=44100;function n9(e,t,n,r){let i=Math.floor(n*t9),a=new Float32Array(i);for(let[t,n,o]of e){let e=t*(.97+r()*.06),s=r()*6.28,c=2*Math.PI*e/t9,l=Math.exp(-1/(o*t9)),u=n*(.8+r()*.4);for(let e=0;e<i;e++)a[e]+=u*Math.sin(c*e+s),u*=l}let o=0;for(let e=0;e<.006*t9;e++)o+=.45*(r()*2-1-o),a[e]+=t*o*Math.exp(-e/(.0012*t9));for(let e=0;e<24;e++)a[e]*=e/24;for(let e=0;e<500;e++)a[i-1-e]*=e/500;return a}var r9=.9,i9=.28,a9=new class{constructor(){W(this,`ctx`,null),W(this,`bus`,void 0),W(this,`voices`,0),W(this,`room`,void 0),W(this,`bank`,new Map)}unlock(){if(!this.ctx){let e=window.AudioContext??window.webkitAudioContext;if(!e)return;let t=new e({latencyHint:`interactive`});this.ctx=t;let n=t.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=5,n.attack.value=.002,n.release.value=.12,this.bus=t.createGain(),this.bus.gain.value=r9,this.bus.connect(n).connect(t.destination);let r=t.createConvolver(),i=Math.floor(t.sampleRate*.9),a=t.createBuffer(2,i,t.sampleRate);for(let e=0;e<2;e++){let n=a.getChannelData(e),r=0;for(let e=0;e<i;e++)r+=.28*(Math.random()*2-1-r),n[e]=r*Math.exp(-e/(.16*t.sampleRate))*(e<300?e/300:1)}r.buffer=a,this.room=t.createGain(),this.room.gain.value=.5,this.room.connect(r).connect(this.bus),this.build()}this.ctx.state!==`running`&&this.ctx.resume()}put(e,t){this.bank.set(e,t.map(e=>{let t=0;for(let n of e)t=Math.max(t,Math.abs(n));let n=this.ctx.createBuffer(1,e.length,t9),r=n.getChannelData(0);for(let n=0;n<e.length;n++)r[n]=e[n]/(t||1)*.9;return n}))}build(){let e=Math.random,t=(e,t)=>Array.from({length:e},t);this.put(`die`,t(6,()=>n9([[620,.5,.03],[1480,.7,.018],[2650,.55,.012],[4100,.35,.008],[210,.35,.04]],1,.16,e))),this.put(`set`,t(6,()=>n9([[185,.75,.05],[410,.6,.034],[980,.6,.022],[1720,.42,.014],[2900,.22,.009]],.9,.24,e))),this.put(`hit`,t(4,()=>{let t=n9([[150,1,.075],[330,.8,.05],[860,.8,.03],[1500,.6,.02],[2500,.4,.012]],1.4,.36,e),n=n9([[900,.6,.02],[1900,.5,.013],[3200,.3,.009]],.8,.12,e),r=Math.floor(.055*t9);for(let e=0;e<n.length;e++)t[r+e]+=n[e]*.45;return t})),this.put(`off`,t(3,()=>{let t=n9([[300,.5,.04],[760,.7,.026],[1650,.5,.016],[2700,.3,.01]],.9,.34,e),n=n9([[420,.5,.03],[1100,.6,.02],[2300,.3,.012]],.8,.14,e),r=Math.floor((.085+e()*.02)*t9);for(let e=0;e<n.length;e++)t[r+e]+=n[e]*.55;return t})),this.put(`tap`,t(3,()=>n9([[1250,.5,.01],[2400,.3,.006]],.5,.05,e)))}note(e){let t=`n${e.toFixed(1)}`;return this.bank.has(t)||this.put(t,[function(e,t,n){let r=Math.floor(t*t9),i=new Float32Array(r);for(let t of[-3.5,0,2.6,5]){let a=e*2**(t/1200);for(let t=1;t<=9;t++){let o=a*t*Math.sqrt(1+22e-5*t*t);if(o>15e3)break;let s=Math.sin(Math.PI*t*.13)/t*.34,c=1.15/(1+.42*t)*(440/e)**.4,l=2*Math.PI*o/t9,u=n()*6.28,d=Math.exp(-1/(c*t9)),f=s;for(let e=0;e<r;e++)i[e]+=f*Math.sin(l*e+u),f*=d}}let a=n9([[1900,.12,.012],[3300,.08,.008]],.5,.05,n);for(let e=0;e<a.length;e++)i[e]+=a[e];let o=Math.floor(.12*t9);for(let e=0;e<o;e++)i[r-1-e]*=e/o;for(let e=0;e<30;e++)i[e]*=e/30;return i}(e,1.9,Math.random)]),this.bank.get(t)[0]}fire(e,t,n=0,r=1,i=0,a=.35){let o=this.ctx,s=o.createBufferSource();s.buffer=e,s.playbackRate.value=r;let c=o.createGain();c.gain.value=t;let l=s.connect(c);if(o.createStereoPanner){let e=o.createStereoPanner();e.pan.value=Math.max(-1,Math.min(1,i)),l=c.connect(e)}l.connect(this.bus);let u=o.createGain();u.gain.value=a,l.connect(u).connect(this.room),s.start(o.currentTime+n)}play(e,t=1,n=0){if(!G.sound||!this.ctx||this.ctx.state!==`running`)return;let r=this.bank.get(e);if(!r)return;let i=r[Math.floor(Math.random()*r.length)];this.fire(i,t**1.3*{die:.55,set:.75,hit:1,off:.7,tap:.22}[e],0,.93+Math.random()*.14,n*.5,e===`tap`?.05:.3)}get awake(){var e;return((e=this.ctx)==null?void 0:e.state)===`running`}async voice(e){let t=this.ctx;return!G.sound||!t||!await e9(t)?null:E7(t,e,e=>{this.voices+=e?1:-1,this.bus.gain.setTargetAtTime(this.voices?i9:r9,t.currentTime,e?.04:.25)})}phrase(e){if(!G.sound||!this.ctx||this.ctx.state!==`running`)return;let t={turn:[[12,0,.16],[17,.11,.13]],start:[[0,0,.3],[5,.13,.26],[7,.26,.26],[12,.39,.32]],game:[[5,0,.32],[7,.12,.28],[9,.24,.28],[12,.36,.34],[17,.6,.3]],win:[[0,0,.36],[5,.12,.3],[9,.24,.3],[12,.36,.36],[14,.5,.28],[12,.6,.26],[9,.7,.26],[12,.82,.34],[17,.98,.38],[5,.98,.24],[17,1.12,.2],[17,1.22,.22],[17,1.32,.26],[21,1.5,.36],[12,1.5,.24]],lose:[[12,0,.3],[10,.2,.26],[8.5,.4,.26],[7,.62,.28],[5,.9,.26],[0,1.2,.3]]}[e];for(let[e,n,r]of t)this.fire(this.note(293.66*2**(e/12)),r,n,1,0,.8)}},o9=`nard-clips`,s9=new URL(`./clips/`,location.href).href,c9=e=>typeof e.id==`string`&&typeof e.name==`string`&&typeof e.file==`string`&&/^[\w-]+$/.test(e.file)&&typeof e.secs==`number`&&(!e.size||e.size.length===2),l9=[],u9=new Set,d9=null;async function f9(e,t){let n=new AbortController,r=setTimeout(()=>n.abort(),t);try{let[t]=await Promise.all([fetch(`${e}list.json`,{cache:`no-cache`,signal:n.signal}),p7.learn(5e3)]),r=t.ok?t7(p7.known,await t.text()):null;return r&&r.filter(c9)}catch{return null}finally{clearTimeout(r)}}async function p9(){l9.length||(l9=ei(`clips`,[]).filter(c9));let e=cs(),[t,n]=await Promise.all([f9(s9,8e3),e?f9(`${e}clips/`,6e3):null]);t&&(u9=new Set(t.map(e=>e.file)));let r=n??(e&&l9.length?l9:t);return r&&(l9=r,ti(`clips`,l9),x9()),l9}var m9={get list(){return l9},get panel(){let e=cs();return e?`${e}panel/`:ei(`panel`,null)?new URL(`../panel/`,s9).href:null},refresh(){return d9??=p9().finally(()=>d9=null)},async find(e){let t=()=>l9.find(t=>t.id===e)??null;return t()??(await this.refresh(),t())},async warm(){var e,t;if(await this.refresh(),(e=navigator.connection)!=null&&e.saveData)return;let n=((t=navigator.connection)==null?void 0:t.type)===`wifi`;for(let e of l9)if(!(e.size&&!n||cs()&&u9.has(e.file)))for(let t of e.size?[`webp`,`mp3`,`mp4`]:[`mp3`])t===`mp3`&&e.mute||await y9(e,t).catch(()=>{})},sound:e=>e.mute?Promise.resolve(null):b9(e,`mp3`).then(e=>e.buffer),film:e=>b9(e,`mp4`).then(e=>new Blob([e],{type:`video/mp4`})),still(e){if(!e.key)return _9(e,`webp`);let t=h9.get(e.file);return t||((t=b9(e,`webp`).then(e=>URL.createObjectURL(new Blob([e],{type:`image/webp`})))).catch(()=>h9.delete(e.file)),h9.set(e.file,t)),t}},h9=new Map,g9=()=>{let e=cs();return e?`${e}clips/`:s9};function _9(e,t){let n=cs();return`${n&&!u9.has(e.file)?`${n}clips/`:s9}${e.file}.${t}`}var v9=async()=>{try{return await caches.open(o9)}catch{return null}};async function y9(e,t){let n=_9(e,t),r=cs()&&u9.has(e.file)?null:await v9(),i=await(r==null?void 0:r.match(n));if(!i){if(!(i=await fetch(n)).ok)throw Error(`${i.status} ${n}`);r&&await r.put(n,i.clone()).catch(()=>{})}return i}var b9=async(e,t)=>function(e,t,n){if(!t)return n;let r=e==null?void 0:e.keys[t],i=r?Cn(dt(r),n):null;if(!i)throw Error(`sealed`);return i}(p7.known,e.key,new Uint8Array(await(await y9(e,t)).arrayBuffer()));async function x9(){let e=await v9();if(!e)return;let t=new Set(l9.map(e=>e.file));for(let n of await e.keys())t.has(n.url.replace(/^.*\/|\.\w+$/g,``))||await e.delete(n)}var S9=e=>$(`div`,{class:`label`},e),C9=()=>G.name.trim()||`تو`;function w9(){let e=$(`input`,{type:`text`,maxlength:16,placeholder:`اسمت چیه؟`,value:G.name,autocomplete:`off`,enterkeyhint:`done`,"aria-label":`اسم بازیکن`});return e.addEventListener(`input`,()=>ri({name:e.value.trim()})),e.addEventListener(`keydown`,t=>{t.key===`Enter`&&e.blur()}),e}function T9(e,t){let n=ii(e);if(!n.played)return[];let r=(e,t)=>$(`div`,{},$(`b`,{},i5(e)),$(`span`,{},t));return[S9(t),$(`div`,{class:`stats`},r(n.played,`مسابقه`),r(n.won,`برد`),r(n.mars,`مارس`),r(n.best,`برد پشت هم`))]}function E9(e={}){let t=new y7({title:`تنظیمات`,mark:`gear`},e.look?S7(`ظاهر تخته و مهره‌ها`,`dark wide`,()=>{t.shut(),e.look()},`palette`):null,$(`div`,{class:`rows`},b7(`صدا`,null,G.sound,e=>{ri({sound:e}),e&&a9.play(`set`)}),b7(`لرزش`,h7||`vibrate`in navigator?null:`مرورگر این گوشی لرزش ندارد`,G.haptics,e=>ri({haptics:e})),b7(`میم‌های حریف`,`ویس و ویدیویی که حریف می‌فرستد پخش شود`,G.clips,e=>ri({clips:e})),b7(`جلوه‌های نمایشی`,`جرقه، لرزش صفحه و حرکت آهسته هنگام زدن مهره`,G.effects,e=>ri({effects:e})),b7(`تاس خودکار`,`نوبتت که شد، تاس خودش ریخته می‌شود`,G.autoRoll,e=>ri({autoRoll:e})),b7(`پایان خودکار نوبت`,`بعد از آخرین حرکت، نوبت عوض می‌شود`,G.autoDone,e=>ri({autoDone:e})),b7(`شمارش خانه‌های مانده`,null,G.pips,e=>ri({pips:e}))),m9.panel?$(`a`,{class:`plaque dark wide`,href:m9.panel,target:`_blank`,rel:`noopener`},d5(`smile`),`میم‌ها و رمز بازی`):null,p7.word?S7(`دیدن رمز بازی`,`dark wide`,()=>{t.shut(),T7(`هر کس می‌خواهد با تو بازی کند، باید یک بار این رمز را بزند.`,ls())},`lock`):null,S9(`سرعت مهره‌ها`),x7([[.75,`آرام`],[1,`عادی`],[1.5,`تند`]],G.pace,e=>ri({pace:e})),e.check?S7(`بررسی راه‌های اتصال`,`dark wide`,()=>{t.shut(),e.check()},`wifi`):null)}function eS(){let e=(e,...t)=>[$(`h3`,{},e),...t.map(e=>$(`p`,{},e))];new y7({title:`راهنما`,mark:`help`},$(`div`,{class:`rules`},...e(`هدف`,`مهره‌هایت را دور تخته به خانه خودت، پایین سمت راست، بیاور و زودتر از حریف بیرون ببر.`),...e(`حرکت`,`روی مهره بزن و بعد روی خانه مقصد، یا مهره را بکش و رها کن. خانه‌های مجاز روشن می‌شوند. تا وقتی «تمام» را نزده‌ای، می‌توانی حرکت را برگردانی.`),...e(`تاس`,`هر تاس یک حرکت است و هر دو را می‌شود با یک مهره بازی کرد. جفت یعنی چهار حرکت. اگر بشود هر دو تاس را بازی کرد، باید بازی کنی؛ اگر فقط یکی ممکن باشد، تاس بزرگ‌تر.`),...e(`زدن مهره`,`اگر روی خانه‌ای بنشینی که حریف فقط یک مهره دارد، آن مهره بیرون می‌رود. صاحبش تا آن را از خانه تو وارد نکند، حرکت دیگری ندارد. روی خانه‌ای که دو مهره یا بیشتر از حریف دارد نمی‌شود نشست.`),...e(`بیرون بردن`,`وقتی هر ۱۵ مهره‌ات در خانه خودت باشد، می‌توانی مهره‌ها را بیرون ببری.`),...e(`امتیاز`,`برد ساده ۱ امتیاز است. اگر حریف هیچ مهره‌ای بیرون نبرده باشد، مارس می‌شود: ۲ امتیاز. اگر هنوز در خانه تو یا بیرون تخته هم مهره داشته باشد، سگ‌مارس است: ۳ امتیاز. سگ‌مارس را موقع ساختن بازی می‌شود خاموش کرد.`),...e(`تاس آنلاین`,`هر تاس از دو عدد مخفی ساخته می‌شود، یکی از هر گوشی. هیچ‌کدام از دو گوشی به‌تنهایی نتیجه را تعیین نمی‌کند و هر دو درستی آن را بررسی می‌کنند.`)))}var tS={single:``,mars:`مارس!`,triple:`سگ‌مارس!`,resign:`تسلیم`,drop:`قبول نکرد`};function nS(e,t,n){let r=1-t,i=t=>$(`div`,{class:e.score[t]>e.score[1-t]?`ahead`:``},m5(n[t].avatar),$(`b`,{},i5(e.score[t])),$(`span`,{},n[t].name));return $(`div`,{class:`tally`},i(t),$(`i`,{},e.cfg.target>1?`تا ${i5(e.cfg.target)}`:``),i(r))}function rS(e,t,n,r,i){return r?i?e.winner===t?`مسابقه را بردی!`:`این بار نشد`:e.winner===t?`این دست را بردی`:`این دست را باختی`:`${n[e.winner].name} ${i?`مسابقه را برد`:`این دست را برد`}`}function iS(e){let t=tS[e.kind],n=[t,e.points>1||t?`${i5(e.points)} امتیاز`:``].filter(Boolean).join(`، `);return n?$(`p`,{class:`kind`},n):null}function aS(e,t,n,r,i=`نه، ادامه می‌دهم`){let a=new y7({title:e,mark:`flag`},$(`p`,{},t),$(`div`,{class:`pair`},S7(i,`dark`,()=>a.dismiss()),S7(n,``,()=>{a.shut(),r()})));return a}{let e=[],t=(t,n)=>t<=0?1:n<=0?0:e[t][n];for(let t=0;t<32;t++)e.push(Array(32).fill(.5));for(let n=2;n<64;n++)for(let r=1;r<32;r++){let i=n-r;i<1||i>=32||(e[r][i]=.5*(.74*t(r-1,i)+.25*t(r-2,i)+.01*t(r-3,i))+.5*(.74*t(r,i-1)+.25*t(r,i-2)+.01*t(r,i-3)))}}function oS(e,t){return{need:[e.cfg.target-e.score[t],e.cfg.target-e.score[wt(t)]],cube:e.cube,triple:e.cfg.tripleMars}}var sS=class extends Error{};function cS(){let e=new Uint8Array(1);do crypto.getRandomValues(e);while(e[0]>=252);return e[0]%6+1}var lS=()=>[cS(),cS()],uS=class{constructor(e,t,n,r){W(this,`stage`,void 0),W(this,`hud`,void 0),W(this,`helper`,void 0),W(this,`setup`,void 0),W(this,`state`,void 0),W(this,`log`,[]),W(this,`turn`,null),W(this,`from`,null),W(this,`targets`,new Map),W(this,`moving`,!1),W(this,`hand`,!1),W(this,`closed`,!1),W(this,`stopNow`,null),W(this,`pending`,null),W(this,`rewrite`,null),W(this,`down`,null),W(this,`rollTap`,null),W(this,`finished`,()=>{}),this.stage=e,this.hud=t,this.helper=n,this.setup=r,this.state=m(r.cfg);for(let e of r.replay??[])this.state=y(this.state,e),this.log.push(e);e.onLand=(e,t)=>{a9.play(t?`off`:`set`,e),this.felt&&dS(`thud`)},e.onHit=()=>{a9.play(`hit`,1),dS(`hit`)};let i=0;e.dice.onKnock=e=>{a9.play(`die`,e);let t=performance.now();e>.45&&this.felt&&t-i>70&&(i=t,dS(`tick`))}}get felt(){let e=this.state;return e.phase===`open`||this.actor(e.turn).kind===`here`}seat(e){return e===this.setup.near?0:1}actor(e){return this.setup.actors[e]}isMe(e){return this.actor(e).kind===`here`&&this.actor(wt(e)).kind!==`here`}apply(e,t){var n,r,i;this.state=y(this.state,e),this.log.push(e),t&&((n=this.setup.link)==null||n.send(e)),(r=(i=this.setup).onEvent)==null||r.call(i,e,this.state,this.log),this.refresh()}refresh(){var e;let t=this.state,{near:n}=this.setup,r=wt(n),i=((e=this.turn)==null?void 0:e.pos)??t.pos;this.hud.setPips(G.pips?[a(i,n),a(i,r)]:null),this.hud.setScore([t.score[n],t.score[r]],t.cfg.target),this.hud.setCube(t.cube,t.cfg.cube&&t.cube>1),this.hud.setTurn(t.phase===`open`||t.phase===`over`||t.phase===`end`?null:this.seat(t.phase===`offer`?wt(t.turn):t.turn))}redraw(){this.closed||(this.refresh(),this.hand&&this.turn&&!this.moving&&!this.down&&(this.from===null?this.offer():this.choose(this.from)))}layPosition(){let e=this.state.pos,t=this.setup.near;this.stage.setPosition([e.slice(t*26,t*26+26),e.slice((1-t)*26,(1-t)*26+26)])}guard(e){return this.closed||this.pending||this.rewrite?Promise.reject(new sS):new Promise((t,n)=>{this.stopNow=n,e.then(t,n)})}wait(e){return this.guard(new Promise(t=>setTimeout(t,e*1e3)))}force(e){var t;this.pending=e,(t=this.stopNow)==null||t.call(this,new sS)}reset(e){var t;this.rewrite=e,(t=this.stopNow)==null||t.call(this,new sS)}resign(){let e=this.state;if(e.phase===`over`||e.phase===`end`)return;let t=this.actor(0).kind===`here`&&this.actor(1).kind===`here`?e.turn:this.setup.near;this.force({t:`resign`,side:t})}close(){var e;this.closed=!0,(e=this.stopNow)==null||e.call(this,new sS),this.tidy(),this.stage.dice.hide(),this.stage.markRecent(0,[]),this.hud.setRoll(null)}tidy(){this.turn=null,this.hand=!1,this.from=null,this.targets.clear(),this.down=null,this.rollTap=null,this.hud.clearActs(),this.hud.setNote(null),this.stage.raise(0,null),this.stage.clearMarks(),this.stage.holding&&this.stage.release()}async run(){this.layPosition(),this.refresh();let e=this.state;for(e.phase===`move`&&e.dice&&this.stage.dice.show(this.seat(e.turn),e.dice);!this.closed;)try{let e=this.state.phase;if(e===`open`)await this.opening();else if(e===`roll`)await this.rolling();else if(e===`move`)await this.moves();else if(e===`offer`)await this.offered();else if(e===`over`)this.stage.cheer(this.seat(this.state.result.winner),!1),await this.wait(.7),await this.guard(this.setup.onOver(this.state.result,this.state)),this.apply({t:`next`},!1),this.stage.dice.hide(),this.hud.setRoll(null),this.stage.markRecent(0,[]),this.layPosition();else{this.stage.cheer(this.seat(this.state.winner),!0),await this.wait(G.effects?1.8:.6),this.setup.onEnd(this.state);return}}catch(e){if(e instanceof p&&this.setup.onFoul){this.close(),this.setup.onFoul(e);return}if(!(e instanceof sS))throw e;if(this.closed)return;let r=this.pending;if(this.pending=null,this.rewrite){var t,n;let e=this.rewrite;this.rewrite=null,this.tidy(),this.stage.tweens.finish(),this.log.splice(0,this.log.length,...e),this.state=e.reduce(y,m(this.setup.cfg)),(t=(n=this.setup).onEvent)==null||t.call(n,e[e.length-1],this.state,this.log),this.refresh(),this.layPosition();continue}if(r){this.tidy(),this.stage.tweens.finish();let e=r.t===`resign`&&this.actor(r.side).kind===`here`;this.apply(r,e),this.layPosition()}}}async throwDice(e,t){let n=this.seat(e),r=await this.helper.throwDice(this.stage.columns(),n===0,this.stage.shape).catch(()=>null);await this.guard(this.stage.roll(n,t,r)),this.hud.setRoll(t,[0,0],n===1)}async opening(){let{near:e}=this.setup;for(this.hud.setRoll(null),this.hud.toast(this.state.games?`دست ${i5(this.state.games+1)}`:`شروع بازی`,1.3),await this.wait(.9);;){this.setup.link&&this.hud.setNote(`منتظر ${this.setup.players[wt(e)].name}…`);let t=this.setup.link?await this.guard(this.setup.link.roll(null)):lS();this.hud.setNote(null);let[n,r]=await Promise.all([this.helper.throwDice(this.stage.columns(),!0,this.stage.shape).catch(()=>null),this.helper.throwDice(this.stage.columns(),!1,this.stage.shape).catch(()=>null)]);if(await this.guard(this.stage.dice.opening([t[e],t[wt(e)]],n,r)),await this.wait(.35),t[0]===t[1]){this.apply({t:`open`,d:t},!1),this.hud.toast(`مساوی شد، دوباره`,1.2),await this.wait(1.1);continue}let i=t[0]>t[1]?0:1;this.hud.toast(this.isMe(i)?`تو شروع می‌کنی`:`${this.setup.players[i].name} شروع می‌کند`,1.6),await this.guard(this.stage.dice.gather(this.seat(i),t[i],t[wt(i)])),this.apply({t:`open`,d:t},!1),this.hud.setRoll(this.state.dice,[0,0],this.seat(i)===1),await this.wait(.5);return}}async rolling(){let e=this.state,t=e.turn,n=this.seat(t),r=this.actor(t);if(this.hud.setRoll(null),r.kind===`away`){this.stage.dice.ready(n),this.hud.setNote(`نوبت ${this.setup.players[t].name}`);let e=await this.guard(this.setup.link.next());this.hud.setNote(null),e.t===`roll`&&await this.throwDice(t,e.d),this.apply(e,!1);return}if(r.kind===`computer`){if(this.stage.dice.ready(n),await this.wait(.45),h(e)&&await this.guard(this.helper.offers(e)))return this.apply({t:`double`},!0);let r=lS();return await this.throwDice(t,r),this.apply({t:`roll`,d:r},!0)}this.stage.dice.ready(n),this.isMe(t)&&a9.phrase(`turn`);let i=h(e);if(G.autoRoll&&!i)await this.wait(.35);else{let e=await this.guard(new Promise(e=>{this.rollTap=()=>e(`roll`),this.hud.setActs([...i?[{id:`double`,text:`دو`,look:`dark`}]:[],{id:`roll`,text:`تاس بریز`,icon:`dice`}],e)}));if(this.rollTap=null,this.hud.clearActs(),e===`double`)return this.apply({t:`double`},!0)}dS(`tick`),this.setup.link&&this.stage.dice.shake(n);let a=this.setup.link?await this.guard(this.setup.link.roll(t)):lS();await this.throwDice(t,a),this.apply({t:`roll`,d:a},!0)}async moves(){let e=this.state,t=e.turn,n=this.seat(t),r=this.actor(t),i=new f(e.pos,t,e.dice,e.cfg),a,o;if(this.hud.setRoll(e.dice,[0,0],n===1),e.dice[0]===e.dice[1]&&i.must>0&&(this.hud.toast(S5(...e.dice),1.2),this.stage.shine(n)),i.must===0){let n=this.isMe(t)?`حرکتی نداری`:`حرکتی ندارد`;if(this.hud.toast(e.pos[t*26+25]>0?`${n}، مهره بیرون ماند`:n,1.7),r.kind===`away`){let[e]=await Promise.all([this.guard(this.setup.link.next()),this.wait(1.5)]);return this.apply(e,!1)}return await this.wait(1.5),this.apply({t:`play`,s:[]},!0)}if(r.kind===`here`)return this.handMoves(i);if(r.kind===`computer`){let n=performance.now();a=await this.guard(this.helper.choose(e.pos,t,e.dice,{noHitRun:e.cfg.noHitRun},oS(e,t),r.level))??[];let i=(performance.now()-n)/1e3;await this.wait(Math.max(.05,.55+Math.random()*.35-i)),o={t:`play`,s:a.map(e=>[e.from,e.die])}}else{if((o=await this.guard(this.setup.link.next())).t!==`play`)return this.apply(o,!1);let e=i.clone();a=o.s.map(([t,n])=>{let r=e.play(t,n);if(!r)throw new p(`step ${t}/${n}`);return r})}let s=[];for(let e of a){this.turn=i,i.play(e.from,e.die),this.markUsed(i,n),await this.guard(this.stage.move(n,e.from,e.to,e.hit));let t=s.indexOf(e.from);t>=0&&s.splice(t,1),s.push(e.to),this.refresh()}this.turn=null,this.stage.markRecent(n,[...new Set(s)]),this.apply(o,r.kind===`computer`)}markUsed(e,t){let[n,r]=e.dice,i;if(n===r){let n=e.steps.length+(e.done?4-e.must:0);i=[Math.min(2,n),Math.max(0,n-2)],this.stage.dice.used(t,i[0]===2,i[1]===2)}else i=[+!e.left.includes(n),+!e.left.includes(r)],this.stage.dice.used(t,!!i[0],!!i[1]);this.hud.setRoll(e.dice,i,t===1),this.stage.invalidate()}async offered(){let e=this.state,t=wt(e.turn),n=this.actor(t),r=this.setup.players[e.turn].name;if(this.hud.toast(this.isMe(e.turn)?`دو گفتی!`:`${r}: دو!`,1.5),n.kind===`computer`){await this.wait(1.2);let t=await this.guard(this.helper.accepts(e));return this.hud.toast(t?`قبول کرد`:`قبول نکرد`,1.4),await this.wait(1),this.apply({t:t?`take`:`drop`},!0)}if(n.kind===`away`){this.hud.setNote(`منتظر جواب ${this.setup.players[t].name}…`);let e=await this.guard(this.setup.link.next());return this.hud.setNote(null),this.apply(e,!1)}let i=await this.guard(new Promise(t=>this.hud.setActs([{id:`drop`,text:`می‌بازم`,look:`dark`},{id:`take`,text:`قبول، ${i5(e.cube*2)} امتیازی`}],t)));this.hud.clearActs(),this.apply({t:i===`take`?`take`:`drop`},!0)}async handMoves(e){let t=this.seat(e.side);this.turn=e,this.hand=!0,this.from=null,this.stage.markRecent(t,[]),this.offer(),e.pos[e.side*26+25]>0&&this.isMe(e.side)&&this.hud.toast(`اول مهره‌ی بیرون را بنشان`,1.6),await this.guard(new Promise(e=>{this.finished=e}));let n=e.steps.map(e=>[e.from,e.die]);this.tidy(),this.apply({t:`play`,s:n},!0)}offer(){let e=this.turn,t=this.seat(e.side),n=[];e.steps.length&&n.push({id:`undo`,text:`برگردان`,icon:`undo`,look:`dark`}),e.done?(n.push({id:`done`,text:`تمام`,icon:`check`}),this.stage.clearMarks()):this.from===null&&(this.stage.markTargets(t,[]),this.stage.markSources(t,[...new Set(e.options().map(e=>e.from))])),this.hud.setActs(n,e=>{e===`undo`?this.undo():e===`done`&&!this.moving&&this.finished()}),e.done&&G.autoDone&&setTimeout(()=>{this.turn===e&&e.done&&!this.moving&&this.finished()},550)}async undo(){let e=this.turn;if(!e||this.moving)return;this.choose(null);let t=e.undo();if(!t)return;this.moving=!0,a9.play(`tap`);let n=this.seat(e.side);await this.stage.takeBack(n,t.from,t.to,t.hit),this.moving=!1,this.turn===e&&(this.markUsed(e,n),this.refresh(),this.offer())}choose(e){let t=this.turn,n=this.seat(t.side);this.from=e,this.stage.raise(n,e),this.targets=e===null?new Map:t.targets(e),e===null?(this.stage.markTargets(n,[]),t.done||this.stage.markSources(n,[...new Set(t.options().map(e=>e.from))])):(this.stage.markSources(n,[e]),this.stage.markTargets(n,[...this.targets.keys()]))}async go(e){let t=this.turn,n=this.seat(t.side),r=this.targets.get(e);if(r){this.moving=!0,this.from=null,this.targets=new Map,this.stage.clearMarks();for(let e of r)if(t.play(e.from,e.die),this.markUsed(t,n),this.refresh(),await this.stage.move(n,e.from,e.to,e.hit),this.turn!==t)break;this.moving=!1,this.turn===t&&this.offer()}}at(e,t){let n=this.stage.spot(e,t),r=this.turn?this.seat(this.turn.side):0;return{spot:n.bar?25:n.point===null?null:r===0?n.point:25-n.point,tray:n.tray===r,dice:n.dice}}pointerDown(e){let t=this.at(e.clientX,e.clientY);if(this.rollTap&&t.dice){this.rollTap();return}let n=this.turn;if(!n||!this.hand||this.moving||this.down||n.done)return;let r=t.spot,i=r!==null&&n.options().some(e=>e.from===r);this.down={x:e.clientX,y:e.clientY,id:e.pointerId,from:i?r:null,drag:!1}}pointerMove(e){let t=this.down;if(t&&t.id===e.pointerId&&t.from!==null&&this.turn){if(!t.drag){if(Math.hypot(e.clientX-t.x,e.clientY-t.y)<9)return;t.drag=!0,this.choose(t.from),this.stage.markers.sources([]),this.stage.grab(this.seat(this.turn.side),t.from),dS(`tick`)}this.stage.drag(e.clientX,e.clientY)}}pointerUp(e){let t=this.down;if(!t||t.id!==e.pointerId)return;this.down=null;let n=this.turn;if(!n||this.moving)return;let r=this.at(e.clientX,e.clientY),i=()=>r.tray&&this.targets.has(0)?0:r.spot!==null&&this.targets.has(r.spot)?r.spot:null;if(t.drag){let t=i();if(t===null){let r=this.stage.spot(e.clientX,e.clientY),i=1.7;for(let e of this.targets.keys()){let a=this.stage.nextOf(this.seat(n.side),e),o=Math.abs(a.x-r.x)+Math.max(0,Math.abs(a.z-r.z)-3)*.6;o<i&&Math.sign(a.z||1)===Math.sign(r.z||1)&&(i=o,t=e)}}t===null?(this.stage.release(),this.choose(null)):this.go(t);return}if(this.from!==null){let e=i();if(e!==null)return void this.go(e)}if(t.from!==null&&t.from!==this.from){this.choose(t.from),a9.play(`tap`),dS(`tick`),this.targets.size===1&&this.go([...this.targets.keys()][0]);return}let a=n.options().filter(e=>r.tray?e.to===0:e.to===r.spot),o=new Set(a.map(e=>e.from));this.from===null&&o.size===1?(this.choose([...o][0]),this.go(a[0].to)):this.choose(null)}pointerCancel(){let e=this.down;this.down=null,e!=null&&e.drag&&(this.stage.release(),this.turn&&this.choose(null))}async hint(){let e=this.turn;if(!e||!this.hand||this.moving||e.done)return;let t=this.state,n=await this.helper.choose(t.pos,e.side,e.dice,{noHitRun:t.cfg.noHitRun},oS(t,e.side),`master`);if(this.turn!==e||this.moving||!n)return;let r=e.steps.map(e=>`${e.from}/${e.die}`),i=n.find(t=>{let n=r.indexOf(`${t.from}/${t.die}`);return n>=0?(r.splice(n,1),!1):e.options().some(e=>e.from===t.from&&e.die===t.die)});if(!i||e.steps.length>n.length){this.hud.toast(`اول «برگردان» را بزن`,1.4);return}let a=this.seat(e.side);this.from=i.from,this.stage.raise(a,i.from),this.targets=e.targets(i.from),this.stage.markSources(a,[i.from]),this.stage.markTargets(a,[i.to])}get canHint(){return!!this.turn&&this.hand&&!this.turn.done}get highestLeft(){return o(this.state.pos,this.setup.near)}},dS=e=>{G.haptics&&_7.buzz(e)},fS='function et(e){"@babel/helpers - typeof";return et=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},et(e)}function t(e,t,n){return(t=function(e){var t=function(e,t){if(et(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t);if(et(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return String(e)}(e,`string`);return et(t)==`symbol`?t:t+``}(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}const n={noHitRun:!1},r=e=>1-e;function i(e,t){let n=0;for(let r=1;r<=25;r++)n+=r*e[t*26+r];return n}function a(e,t){let n=t*26;for(let t=25;t>0;t--)if(e[n+t]>0)return t;return 0}function o(e,t,n,r,i=0){let o=t*26;if(e[o+n]<=0||n!==25&&e[o+25]>0||i>>n&1&&e[o+n]<2)return-1;let s=n-r;if(s>=1)return e[(1-t)*26+25-s]>=2?-1:s;let c=a(e,t);return c>6?-1:s===0||c===n?0:-1}function s(e,t,n,r){let i=t*26,a=(1-t)*26;return e[i+n]--,e[i+r]++,r!==0&&e[a+25-r]===1&&(e[a+25-r]=0,e[a+25]++,!0)}function c(e,t,n,r){return r.noHitRun&&n&&t>=1&&t<=6?e|1<<t:e}function l(e){return String.fromCharCode.apply(null,e)}function u(e,t,r,i=n){let a=/* @__PURE__ */ new Map,u=1,f=[],p=(e,t)=>{if(t<u)return;t>u&&(u=t,a.clear());let n=l(e);a.has(n)||a.set(n,{steps:f.slice(),pos:e})},m=(e,n,r,a)=>{let l=f.length,u=!1;if(n.length>0){let l=n[0],d=n.slice(1),p=d.length>0&&d[0]===l;for(let n=r;n>=1;n--){let r=o(e,t,n,l,a);if(r<0)continue;u=!0;let h=e.slice(),g=s(h,t,n,r);f.push({from:n,to:r,die:l,hit:g}),m(h,d,p?n:25,c(a,r,g,i)),f.pop()}}!u&&l>0&&p(e,l)},[h,g]=r;if(h===g)m(e,[h,h,h,h],25,0);else{let n=Math.max(h,g),r=Math.min(h,g);if(m(e,[n,r],25,0),m(e,[r,n],25,0),u===1&&a.size>0&&([...a.values()].filter(e=>e.steps[0].die===n).length>0||d(e,t,n).length>0)){a.clear();for(let r of d(e,t,n)){let n=e.slice();s(n,t,r.from,r.to);let i=l(n);a.has(i)||a.set(i,{steps:[r],pos:n})}}}return[...a.values()]}function d(e,t,n,r=0){let i=[];for(let a=25;a>=1;a--){let s=o(e,t,a,n,r);s>=0&&i.push({from:a,to:s,die:n,hit:s!==0&&e[(1-t)*26+25-s]===1})}return i}const f={easy:.2,medium:.06,hard:0,master:0};function p(e,t){let n=(n,r)=>{let i=e.getFloat32(t,!0);t+=4;for(let a=0;a<128;a++,t+=2)n[r*128+a]=e.getInt16(t,!0)*i},r=()=>{let n=e.getFloat32(t,!0);return t+=4,n},i={w1:/* @__PURE__ */ new Float32Array(26624),b1:/* @__PURE__ */ new Float32Array(128),w2:/* @__PURE__ */ new Float32Array(640),b2:/* @__PURE__ */ new Float32Array(5)};for(let e=0;e<208;e++)n(i.w1,e);for(let e=0;e<128;e++)i.b1[e]=r();for(let e=0;e<5;e++)n(i.w2,e),i.b2[e]=r();return[i,t]}function m(e,t){let n=t*26,r=(1-t)*26,i=0,a=0,o=0;for(let t=1;t<=24;t++)e[n+t]>=2?++a>i&&(i=a,o=t):a=0;if(i<2)return[i,0];let s=e[r+25];for(let t=1;t<o-i+1;t++)s+=e[r+25-t];return[i,s]}function h(e,t){let n=t*26,r=(1-t)*26,i=0;for(let t=1;t<=24;t++)if(e[n+t]===1)for(let n=1;n<=6;n++)25-t+n<=25&&e[r+25-t+n]>0&&(i|=1<<n);let a=0;for(let e=1;e<=6;e++)a+=i>>e&1;return(12*a-a*a)/36}const g=(()=>{let e=[],t=(t,n)=>t<=0?1:n<=0?0:e[t][n];for(let t=0;t<32;t++)e.push(Array(32).fill(.5));for(let n=2;n<64;n++)for(let r=1;r<32;r++){let i=n-r;i<1||i>=32||(e[r][i]=.5*(.74*t(r-1,i)+.25*t(r-2,i)+.01*t(r-3,i))+.5*(.74*t(r,i-1)+.25*t(r,i-2)+.01*t(r,i-3)))}return(e,n)=>t(Math.min(e,31),Math.min(n,31))})();var _=class{constructor(e){t(this,`nets`,void 0),t(this,`z`,/* @__PURE__ */ new Float32Array(128)),t(this,`idx`,/* @__PURE__ */ new Int32Array(128)),t(this,`val`,/* @__PURE__ */ new Float32Array(128));let n=new DataView(e),[r,i]=p(n,0),[a]=p(n,i);this.nets=[r,a]}encode(e,t){let{idx:n,val:a}=this,o=0,s=(e,t)=>{t!==0&&(n[o]=e,a[o++]=t)};for(let n=0;n<2;n++){let r=(n===0?t:1-t)*26,i=n*98;for(let t=1;t<=24;t++){let n=e[r+t];if(n<=0)continue;let a=i+(t-1)*4;s(a,1),n>=2&&s(a+1,1),n>=3&&s(a+2,1),n>3&&s(a+3,(n-3)*.5)}s(i+96,e[r+25]*.5),s(i+97,e[r+0]/15)}let c=i(e,t),l=i(e,r(t));s(196,c/100),s(197,l/100),s(198,(l-c)/50);for(let n=0;n<2;n++){let r=n===0?t:1-t,[i,a]=m(e,r);s(199+n*4,i/6),s(200+n*4,i*a/12),s(201+n*4,h(e,r));let o=0;for(let t=1;t<=6;t++)e[r*26+t]>=2&&o++;s(202+n*4,o*Math.min(2,e[(1-r)*26+25])/6)}return s(207,1),o}outlook(e,t){let n=r(t);if(e[n*26+0]===15){let t=function(e,t,n){let i=r(t)*26;if(e[i+0]>0)return{kind:`single`,points:1};{let t=e[i+25];for(let n=19;n<=24;n++)t+=e[i+n];if(t>0)return{kind:`triple`,points:3}}return{kind:`mars`,points:2}}(e,n,!0).points;return[0,0,0,+(t>=2),+(t>=3)]}let i=this.nets[+(a(e,0)+a(e,1)<25)],o=this.encode(e,t),{z:s,idx:c,val:l}=this;s.set(i.b1);let u=i.w1;for(let e=0;e<o;e++){let t=c[e]*128,n=l[e];for(let e=0;e<128;e++)s[e]+=u[t+e]*n}for(let e=0;e<128;e++)s[e]=s[e]/(1+Math.abs(s[e]));let d=[0,0,0,0,0];for(let e=0;e<5;e++){let t=i.b2[e],n=e*128;for(let e=0;e<128;e++)t+=i.w2[n+e]*s[e];d[e]=1/(1+Math.exp(-t))}return e[n*26+0]>0&&(d[1]=d[2]=0),e[t*26+0]>0&&(d[3]=d[4]=0),d[1]=Math.min(d[1],d[0]),d[2]=Math.min(d[2],d[1]),d[3]=Math.min(d[3],1-d[0]),d[4]=Math.min(d[4],d[3]),d}worth(e,t){let[n,r]=t.need,i=t.cube,a=t.triple?3:2,o=(e[0]-e[1])*g(n-i,r)+(e[1]-e[2])*g(n-2*i,r)+e[2]*g(n-a*i,r)+(1-e[0]-e[3])*g(n,r-i)+(e[3]-e[4])*g(n,r-2*i)+e[4]*g(n,r-a*i),s=Math.max(.02,g(n-i,r)-g(n,r-i))/2;return(o-(g(n-i,r)+g(n,r-i))/2)/s}rank(e,t,n,i,a,o){let s=r(t),c={...a,need:[a.need[1],a.need[0]]},l=u(e,t,n,i).map(e=>({play:e,worth:-this.worth(this.outlook(e.pos,s),c)}));if(l.sort((e,t)=>t.worth-e.worth),!o||l.length<2)return l;let d=l.filter((e,t)=>t<8&&e.worth>l[0].worth-.22);if(d.length<2)return l;for(let e of d)e.worth=-this.ahead(e.play.pos,s,i,c);return d.sort((e,t)=>t.worth-e.worth),[...d,...l.filter(e=>!d.includes(e))]}ahead(e,t,n,i){let a=r(t);if(e[a*26+0]===15)return this.worth(this.outlook(e,t),i);let o={...i,need:[i.need[1],i.need[0]]},s=0;for(let r=1;r<=6;r++)for(let i=r;i<=6;i++){let c=u(e,t,[r,i],n),l=-1/0;for(let e of c)l=Math.max(l,-this.worth(this.outlook(e.pos,a),o));c.length===0&&(l=-this.worth(this.outlook(e,a),o)),s+=l*(r===i?1:2)}return s/36}choose(e,t,n,r,i,a,o=Math.random){let s=this.rank(e,t,n,r,i,a===`master`);if(s.length===0)return null;let c=f[a];if(c===0)return s[0].play;let l=()=>Math.sqrt(-2*Math.log(1-o()))*Math.cos(2*Math.PI*o()),u=s[0],d=-1/0;for(let e of s){let t=e.worth+c*l();t>d&&(d=t,u=e)}return u.play}offers(e){if(!(e.cfg.cube&&e.phase===`roll`&&!e.crawford&&e.cube<64&&(e.cubeOwner===null||e.cubeOwner===e.turn)&&e.score[e.turn]+e.cube<e.cfg.target))return!1;let t=this.outlook(e.pos,e.turn),n=2*t[0]-1+t[1]-t[3];return n>.52&&!(n>1.05&&t[1]>.45)}accepts(e){let t=this.outlook(e.pos,e.turn),n=e.cfg.target-e.score[e.turn],i=e.cfg.target-e.score[r(e.turn)],a=e.cube,o=g(n-a,i);return(t[0]-t[1])*g(n-2*a,i)+t[1]*g(n-4*a,i)+(1-t[0]-t[3])*g(n,i-2*a)+t[3]*g(n,i-4*a)-.015<=o}};const v={square:{l:11.9,point:5.15,row:5},long:{l:17,point:7.3,row:7}};let y=v.square.l,b=v.square.point,x=v.square.row,S,C,w,T,E,D,O;y+1.24;function k(e){({l:y,point:b,row:x}=v[e]),y+1.24}function ee(e){return(e<6?-1:1)*(.63+(e<6?5.5-e:e-5.5)*1.1)}var te=class e{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new A);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new A);let n=this.elements,r=e.x,i=e.y,a=e.z;return t.x=n[0]*r+n[1]*i+n[2]*a,t.y=n[3]*r+n[4]*i+n[5]*a,t.z=n[6]*r+n[7]*i+n[8]*a,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(t,n){n===void 0&&(n=new e);let r=this.elements,i=t.elements,a=n.elements,o=r[0],s=r[1],c=r[2],l=r[3],u=r[4],d=r[5],f=r[6],p=r[7],m=r[8],h=i[0],g=i[1],_=i[2],v=i[3],y=i[4],b=i[5],x=i[6],S=i[7],C=i[8];return a[0]=o*h+s*v+c*x,a[1]=o*g+s*y+c*S,a[2]=o*_+s*b+c*C,a[3]=l*h+u*v+d*x,a[4]=l*g+u*y+d*S,a[5]=l*_+u*b+d*C,a[6]=f*h+p*v+m*x,a[7]=f*g+p*y+m*S,a[8]=f*_+p*b+m*C,n}scale(t,n){n===void 0&&(n=new e);let r=this.elements,i=n.elements;for(let e=0;e!==3;e++)i[3*e+0]=t.x*r[3*e+0],i[3*e+1]=t.y*r[3*e+1],i[3*e+2]=t.z*r[3*e+2];return n}solve(e,t){t===void 0&&(t=new A);let n=[],r,i;for(r=0;r<12;r++)n.push(0);for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+4*i]=this.elements[r+3*i];n[3]=e.x,n[7]=e.y,n[11]=e.z;let a=3,o=a,s,c;do{if(r=o-a,n[r+4*r]===0){for(i=r+1;i<o;i++)if(n[r+4*i]!==0){s=4;do c=4-s,n[c+4*r]+=n[c+4*i];while(--s);break}}if(n[r+4*r]!==0)for(i=r+1;i<o;i++){let e=n[r+4*i]/n[r+4*r];s=4;do c=4-s,n[c+4*i]=c<=r?0:n[c+4*i]-n[c+4*r]*e;while(--s)}}while(--a);if(t.z=n[11]/n[10],t.y=(n[7]-n[6]*t.z)/n[5],t.x=(n[3]-n[2]*t.z-n[1]*t.y)/n[0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e=``;for(let t=0;t<9;t++)e+=this.elements[t]+`,`;return e}reverse(t){t===void 0&&(t=new e);let n=ne,r,i;for(r=0;r<3;r++)for(i=0;i<3;i++)n[r+6*i]=this.elements[r+3*i];n[3]=1,n[9]=0,n[15]=0,n[4]=0,n[10]=1,n[16]=0,n[5]=0,n[11]=0,n[17]=1;let a=3,o=a,s,c;do{if(r=o-a,n[r+6*r]===0){for(i=r+1;i<o;i++)if(n[r+6*i]!==0){s=6;do c=6-s,n[c+6*r]+=n[c+6*i];while(--s);break}}if(n[r+6*r]!==0)for(i=r+1;i<o;i++){let e=n[r+6*i]/n[r+6*r];s=6;do c=6-s,n[c+6*i]=c<=r?0:n[c+6*i]-n[c+6*r]*e;while(--s)}}while(--a);r=2;do{i=r-1;do{let e=n[r+6*i]/n[r+6*r];s=6;do c=6-s,n[c+6*i]=n[c+6*i]-n[c+6*r]*e;while(--s)}while(i--)}while(--r);r=2;do{let e=1/n[r+6*r];s=6;do c=6-s,n[c+6*r]=n[c+6*r]*e;while(--s)}while(r--);r=2;do{i=2;do{if(c=n[3+i+6*r],isNaN(c)||c===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(r,i,c)}while(i--)}while(r--);return t}setRotationFromQuaternion(e){let t=e.x,n=e.y,r=e.z,i=e.w,a=t+t,o=n+n,s=r+r,c=t*a,l=t*o,u=t*s,d=n*o,f=n*s,p=r*s,m=i*a,h=i*o,g=i*s,_=this.elements;return _[0]=1-(d+p),_[1]=l-g,_[2]=u+h,_[3]=l+g,_[4]=1-(c+p),_[5]=f-m,_[6]=u-h,_[7]=f+m,_[8]=1-(c+d),this}transpose(t){t===void 0&&(t=new e);let n=this.elements,r=t.elements,i;return r[0]=n[0],r[4]=n[4],r[8]=n[8],i=n[1],r[1]=n[3],r[3]=i,i=n[2],r[2]=n[6],r[6]=i,i=n[5],r[5]=n[7],r[7]=i,t}};const ne=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];var A=class e{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(t,n){n===void 0&&(n=new e);let r=t.x,i=t.y,a=t.z,o=this.x,s=this.y,c=this.z;return n.x=s*a-c*i,n.y=c*r-o*a,n.z=o*i-s*r,n}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,n){if(n)n.x=t.x+this.x,n.y=t.y+this.y,n.z=t.z+this.z;else return new e(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,n){if(n)n.x=this.x-t.x,n.y=this.y-t.y,n.z=this.z-t.z;else return new e(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new te([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,r=Math.sqrt(e*e+t*t+n*n);if(r>0){let e=1/r;this.x*=e,this.y*=e,this.z*=e}else this.x=0,this.y=0,this.z=0;return r}unit(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=Math.sqrt(n*n+r*r+i*i);return a>0?(a=1/a,t.x=n*a,t.y=r*a,t.z=i*a):(t.x=1,t.y=0,t.z=0),t}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return Math.sqrt((i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r))}distanceSquared(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z;return(i-t)*(i-t)+(a-n)*(a-n)+(o-r)*(o-r)}scale(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z;return n.x=t*r,n.y=t*i,n.z=t*a,n}vmul(t,n){return n===void 0&&(n=new e),n.x=t.x*this.x,n.y=t.y*this.y,n.z=t.z*this.z,n}addScaledVector(t,n,r){return r===void 0&&(r=new e),r.x=this.x+t*n.x,r.y=this.y+t*n.y,r.z=this.z+t*n.z,r}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(e,t){let n=this.length();if(n>0){let r=re,i=1/n;r.set(this.x*i,this.y*i,this.z*i);let a=ie;Math.abs(r.x)<.9?a.set(1,0,0):a.set(0,1,0),r.cross(a,e),r.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let r=this.x,i=this.y,a=this.z;n.x=r+(e.x-r)*t,n.y=i+(e.y-i)*t,n.z=a+(e.z-a)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(ae),ae.almostEquals(e,t)}clone(){return new e(this.x,this.y,this.z)}};A.ZERO=new A(0,0,0),A.UNIT_X=new A(1,0,0),A.UNIT_Y=new A(0,1,0),A.UNIT_Z=new A(0,0,1);const re=new A,ie=new A,ae=new A;var j=class e{constructor(e){e===void 0&&(e={}),this.lowerBound=new A,this.upperBound=new A,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,r){let i=this.lowerBound,a=this.upperBound;i.copy(e[0]),n&&n.vmult(i,i),a.copy(i);for(let t=1;t<e.length;t++){let r=e[t];n&&(n.vmult(r,oe),r=oe),r.x>a.x&&(a.x=r.x),r.x<i.x&&(i.x=r.x),r.y>a.y&&(a.y=r.y),r.y<i.y&&(i.y=r.y),r.z>a.z&&(a.z=r.z),r.z<i.z&&(i.z=r.z)}return t&&(t.vadd(i,i),t.vadd(a,a)),r&&(i.x-=r,i.y-=r,i.z-=r,a.x+=r,a.y+=r,a.z+=r),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new e().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound,a=r.x<=n.x&&n.x<=i.x||t.x<=i.x&&i.x<=n.x,o=r.y<=n.y&&n.y<=i.y||t.y<=i.y&&i.y<=n.y,s=r.z<=n.z&&n.z<=i.z||t.z<=i.z&&i.z<=n.z;return a&&o&&s}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,r=e.lowerBound,i=e.upperBound;return t.x<=r.x&&n.x>=i.x&&t.y<=r.y&&n.y>=i.y&&t.z<=r.z&&n.z>=i.z}getCorners(e,t,n,r,i,a,o,s){let c=this.lowerBound,l=this.upperBound;e.copy(c),t.set(l.x,c.y,c.z),n.set(l.x,l.y,c.z),r.set(c.x,l.y,l.z),i.set(l.x,c.y,l.z),a.set(c.x,l.y,c.z),o.set(c.x,c.y,l.z),s.copy(l)}toLocalFrame(e,t){let n=se,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToLocal(r,r)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=se,r=n[0],i=n[1],a=n[2],o=n[3],s=n[4],c=n[5],l=n[6],u=n[7];this.getCorners(r,i,a,o,s,c,l,u);for(let t=0;t!==8;t++){let r=n[t];e.pointToWorld(r,r)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,r=1/t.x,i=1/t.y,a=1/t.z,o=(this.lowerBound.x-n.x)*r,s=(this.upperBound.x-n.x)*r,c=(this.lowerBound.y-n.y)*i,l=(this.upperBound.y-n.y)*i,u=(this.lowerBound.z-n.z)*a,d=(this.upperBound.z-n.z)*a,f=Math.max(Math.max(Math.min(o,s),Math.min(c,l)),Math.min(u,d)),p=Math.min(Math.min(Math.max(o,s),Math.max(c,l)),Math.max(u,d));return!(p<0||f>p)}};const oe=new A,se=[new A,new A,new A,new A,new A,new A,new A,new A];var ce=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:r}=t;if(r>n){let e=r;r=n,n=e}return this.matrix[(n*(n+1)>>1)+r-1]}set(e,t,n){let{index:r}=e,{index:i}=t;if(i>r){let e=i;i=r,r=e}this.matrix[(r*(r+1)>>1)+i-1]=+!!n}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},le=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners!==void 0&&this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let r=n[e].indexOf(t);return r!==-1&&n[e].splice(r,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let t=this._listeners[e.type];if(t!==void 0){e.target=this;for(let n=0,r=t.length;n<r;n++)t[n].call(this,e)}return this}},M=class e{constructor(e,t,n,r){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),r===void 0&&(r=1),this.x=e,this.y=t,this.z=n,this.w=r}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new A),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let t=ue,n=de;e.tangents(t,n),this.setFromAxisAngle(t,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(t,n){n===void 0&&(n=new e);let r=this.x,i=this.y,a=this.z,o=this.w,s=t.x,c=t.y,l=t.z,u=t.w;return n.x=r*u+o*s+i*l-a*c,n.y=i*u+o*c+a*s-r*l,n.z=a*u+o*l+r*c-i*s,n.w=o*u-r*s-i*c-a*l,n}inverse(t){t===void 0&&(t=new e);let n=this.x,r=this.y,i=this.z,a=this.w;this.conjugate(t);let o=1/(n*n+r*r+i*i+a*a);return t.x*=o,t.y*=o,t.z*=o,t.w*=o,t}conjugate(t){return t===void 0&&(t=new e),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new A);let n=e.x,r=e.y,i=e.z,a=this.x,o=this.y,s=this.z,c=this.w,l=c*n+o*i-s*r,u=c*r+s*n-a*i,d=c*i+a*r-o*n,f=-a*n-o*r-s*i;return t.x=l*c+f*-a+u*-s-d*-o,t.y=u*c+f*-o+d*-a-l*-s,t.z=d*c+f*-s+l*-o-u*-a,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t=`YZX`);let n,r,i,a=this.x,o=this.y,s=this.z,c=this.w;switch(t){case`YZX`:let e=a*o+s*c;if(e>.499&&(n=2*Math.atan2(a,c),r=Math.PI/2,i=0),e<-.499&&(n=-2*Math.atan2(a,c),r=-Math.PI/2,i=0),n===void 0){let t=a*a,l=o*o,u=s*s;n=Math.atan2(2*o*c-2*a*s,1-2*l-2*u),r=Math.asin(2*e),i=Math.atan2(2*a*c-2*o*s,1-2*t-2*u)}break;default:throw Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=r,e.x=i}setFromEuler(e,t,n,r){r===void 0&&(r=`XYZ`);let i=Math.cos(e/2),a=Math.cos(t/2),o=Math.cos(n/2),s=Math.sin(e/2),c=Math.sin(t/2),l=Math.sin(n/2);return r===`XYZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`YXZ`?(this.x=s*a*o+i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`ZXY`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o-s*c*l):r===`ZYX`?(this.x=s*a*o-i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o+s*c*l):r===`YZX`?(this.x=s*a*o+i*c*l,this.y=i*c*o+s*a*l,this.z=i*a*l-s*c*o,this.w=i*a*o-s*c*l):r===`XZY`&&(this.x=s*a*o-i*c*l,this.y=i*c*o-s*a*l,this.z=i*a*l+s*c*o,this.w=i*a*o+s*c*l),this}clone(){return new e(this.x,this.y,this.z,this.w)}slerp(t,n,r){r===void 0&&(r=new e);let i=this.x,a=this.y,o=this.z,s=this.w,c=t.x,l=t.y,u=t.z,d=t.w,f,p,m,h,g;return(p=i*c+a*l+o*u+s*d)<0&&(p=-p,c=-c,l=-l,u=-u,d=-d),1-p>1e-6?(f=Math.acos(p),m=Math.sin(f),h=Math.sin((1-n)*f)/m,g=Math.sin(n*f)/m):(h=1-n,g=n),r.x=h*i+g*c,r.y=h*a+g*l,r.z=h*o+g*u,r.w=h*s+g*d,r}integrate(t,n,r,i){i===void 0&&(i=new e);let a=t.x*r.x,o=t.y*r.y,s=t.z*r.z,c=this.x,l=this.y,u=this.z,d=this.w,f=n*.5;return i.x+=f*(a*d+o*u-s*l),i.y+=f*(o*d+s*c-a*u),i.z+=f*(s*d+a*l-o*c),i.w+=f*(-a*c-o*l-s*u),i}};const ue=new A,de=new A,e={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256};var N=class e{constructor(t){t===void 0&&(t={}),this.id=e.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=!t.collisionResponse||t.collisionResponse,this.collisionFilterGroup=t.collisionFilterGroup===void 0?1:t.collisionFilterGroup,this.collisionFilterMask=t.collisionFilterMask===void 0?-1:t.collisionFilterMask,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,r){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};N.idCounter=0,N.types=e;var P=class e{constructor(e){e===void 0&&(e={}),this.position=new A,this.quaternion=new M,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(t,n){return e.pointToLocalFrame(this.position,this.quaternion,t,n)}pointToWorld(t,n){return e.pointToWorldFrame(this.position,this.quaternion,t,n)}vectorToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,r){return r===void 0&&(r=new A),n.vsub(e,r),t.conjugate(tt),tt.vmult(r,r),r}static pointToWorldFrame(e,t,n,r){return r===void 0&&(r=new A),t.vmult(n,r),r.vadd(e,r),r}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new A),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,r){return r===void 0&&(r=new A),t.w*=-1,t.vmult(n,r),t.w*=-1,r}};const tt=new M;var nt=class e extends N{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:r=[],axes:i,boundingSphereRadius:a}=e;super({type:N.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=r,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=i?i.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let r=new A;for(let i=0;i!==e.length;i++){let a=e[i],o=a.length;for(let e=0;e!==o;e++){let i=(e+1)%o;t[a[e]].vsub(t[a[i]],r),r.normalize();let s=!1;for(let e=0;e!==n.length;e++)if(n[e].almostEquals(r)||n[e].almostEquals(r)){s=!0;break}s||n.push(r.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let t=0;t<this.faces[e].length;t++)if(!this.vertices[this.faces[e][t]])throw Error(`Vertex ${this.faces[e][t]} not found!`);let t=this.faceNormals[e]||new A;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let t=0;t<this.faces[e].length;t++)console.warn(`.vertices[${this.faces[e][t]}] = Vec3(${this.vertices[this.faces[e][t]].toString()})`)}}}getFaceNormal(t,n){let r=this.faces[t],i=this.vertices[r[0]],a=this.vertices[r[1]],o=this.vertices[r[2]];e.computeNormal(i,a,o,n)}static computeNormal(e,t,n,r){let i=new A,a=new A;t.vsub(e,a),n.vsub(t,i),i.cross(a,r),r.isZero()||r.normalize()}clipAgainstHull(e,t,n,r,i,a,o,s,c){let l=new A,u=-1,d=-Number.MAX_VALUE;for(let e=0;e<n.faces.length;e++){l.copy(n.faceNormals[e]),i.vmult(l,l);let t=l.dot(a);t>d&&(d=t,u=e)}let f=[];for(let e=0;e<n.faces[u].length;e++){let t=n.vertices[n.faces[u][e]],a=new A;a.copy(t),i.vmult(a,a),r.vadd(a,a),f.push(a)}u>=0&&this.clipFaceAgainstHull(a,e,t,f,o,s,c)}findSeparatingAxis(e,t,n,r,i,a,o,s){let c=new A,l=new A,u=new A,d=new A,f=new A,p=new A,m=Number.MAX_VALUE,h=this;if(h.uniqueAxes)for(let o=0;o!==h.uniqueAxes.length;o++){n.vmult(h.uniqueAxes[o],c);let s=h.testSepAxis(c,e,t,n,r,i);if(s===!1)return!1;s<m&&(m=s,a.copy(c))}else{let s=o?o.length:h.faces.length;for(let l=0;l<s;l++){let s=o?o[l]:l;c.copy(h.faceNormals[s]),n.vmult(c,c);let u=h.testSepAxis(c,e,t,n,r,i);if(u===!1)return!1;u<m&&(m=u,a.copy(c))}}if(e.uniqueAxes)for(let o=0;o!==e.uniqueAxes.length;o++){i.vmult(e.uniqueAxes[o],l);let s=h.testSepAxis(l,e,t,n,r,i);if(s===!1)return!1;s<m&&(m=s,a.copy(l))}else{let o=s?s.length:e.faces.length;for(let c=0;c<o;c++){let o=s?s[c]:c;l.copy(e.faceNormals[o]),i.vmult(l,l);let u=h.testSepAxis(l,e,t,n,r,i);if(u===!1)return!1;u<m&&(m=u,a.copy(l))}}for(let o=0;o!==h.uniqueEdges.length;o++){n.vmult(h.uniqueEdges[o],d);for(let o=0;o!==e.uniqueEdges.length;o++)if(i.vmult(e.uniqueEdges[o],f),d.cross(f,p),!p.almostZero()){p.normalize();let o=h.testSepAxis(p,e,t,n,r,i);if(o===!1)return!1;o<m&&(m=o,a.copy(p))}}return r.vsub(t,u),u.dot(a)>0&&a.negate(a),!0}testSepAxis(t,n,r,i,a,o){let s=this;e.project(s,t,r,i,rt),e.project(n,t,a,o,it);let c=rt[0],l=rt[1],u=it[0],d=it[1];if(c<d||u<l)return!1;let f=c-d,p=u-l;return f<p?f:p}calculateLocalInertia(e,t){let n=new A,r=new A;this.computeLocalAABB(r,n);let i=n.x-r.x,a=n.y-r.y,o=n.z-r.z;t.x=1/12*e*(2*a*2*a+2*o*2*o),t.y=1/12*e*(2*i*2*i+2*o*2*o),t.z=1/12*e*(2*a*2*a+2*i*2*i)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],r=this.vertices[t[0]];return-n.dot(r)}clipFaceAgainstHull(e,t,n,r,i,a,o){let s=new A,c=new A,l=new A,u=new A,d=new A,f=new A,p=new A,m=new A,h=this,g=[],_=-1,v=Number.MAX_VALUE;for(let t=0;t<h.faces.length;t++){s.copy(h.faceNormals[t]),n.vmult(s,s);let r=s.dot(e);r<v&&(v=r,_=t)}if(_<0)return;let y=h.faces[_];y.connectedFaces=[];for(let e=0;e<h.faces.length;e++)for(let t=0;t<h.faces[e].length;t++)y.indexOf(h.faces[e][t])!==-1&&e!==_&&y.connectedFaces.indexOf(e)===-1&&y.connectedFaces.push(e);let b=y.length;for(let e=0;e<b;e++){let i=h.vertices[y[e]],a=h.vertices[y[(e+1)%b]];i.vsub(a,c),l.copy(c),n.vmult(l,l),t.vadd(l,l),u.copy(this.faceNormals[_]),n.vmult(u,u),t.vadd(u,u),l.cross(u,d),d.negate(d),f.copy(i),n.vmult(f,f),t.vadd(f,f);let o=y.connectedFaces[e];p.copy(this.faceNormals[o]);let s=this.getPlaneConstantOfFace(o);m.copy(p),n.vmult(m,m);let v=s-m.dot(t);for(this.clipFaceAgainstPlane(r,g,m,v);r.length;)r.shift();for(;g.length;)r.push(g.shift())}p.copy(this.faceNormals[_]);let x=this.getPlaneConstantOfFace(_);m.copy(p),n.vmult(m,m);let S=x-m.dot(t);for(let e=0;e<r.length;e++){let t=m.dot(r[e])+S;if(t<=i&&(console.log(`clamped: depth=${t} to minDist=${i}`),t=i),t<=a){let n=r[e];if(t<=1e-6){let e={point:n,normal:m,depth:t};o.push(e)}}}}clipFaceAgainstPlane(e,t,n,r){let i,a,o=e.length;if(o<2)return t;let s=e[e.length-1],c=e[0];i=n.dot(s)+r;for(let l=0;l<o;l++){if(c=e[l],a=n.dot(c)+r,i<0){if(a<0){let e=new A;e.copy(c),t.push(e)}else{let e=new A;s.lerp(c,i/(i-a),e),t.push(e)}}else if(a<0){let e=new A;s.lerp(c,i/(i-a),e),t.push(e),t.push(c)}s=c,i=a}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new A);let n=this.vertices,r=this.worldVertices;for(let i=0;i!==this.vertices.length;i++)t.vmult(n[i],r[i]),e.vadd(r[i],r[i]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let r=0;r<this.vertices.length;r++){let i=n[r];i.x<e.x?e.x=i.x:i.x>t.x&&(t.x=i.x),i.y<e.y?e.y=i.y:i.y>t.y&&(t.y=i.y),i.z<e.z?e.z=i.z:i.z>t.z&&(t.z=i.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new A);let n=this.faceNormals,r=this.worldFaceNormals;for(let i=0;i!==t;i++)e.vmult(n[i],r[i]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let r=t[n].lengthSquared();r>e&&(e=r)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,r){let i=this.vertices,a,o,s,c,l,u,d=new A;for(let n=0;n<i.length;n++)d.copy(i[n]),t.vmult(d,d),e.vadd(d,d),(a===void 0||d.x<a)&&(a=d.x),(c===void 0||d.x>c)&&(c=d.x),(o===void 0||d.y<o)&&(o=d.y),(l===void 0||d.y>l)&&(l=d.y),(s===void 0||d.z<s)&&(s=d.z),(u===void 0||d.z>u)&&(u=d.z);n.set(a,o,s),r.set(c,l,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new A);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,r=this.vertices;if(t){for(let e=0;e<n;e++){let n=r[e];t.vmult(n,n)}for(let e=0;e<this.faceNormals.length;e++){let n=this.faceNormals[e];t.vmult(n,n)}}if(e)for(let t=0;t<n;t++){let n=r[t];n.vadd(e,n)}}pointIsInside(e){let t=this.vertices,n=this.faces,r=this.faceNormals,i=new A;this.getAveragePointLocal(i);for(let a=0;a<this.faces.length;a++){let o=r[a],s=t[n[a][0]],c=new A;e.vsub(s,c);let l=o.dot(c),u=new A;i.vsub(s,u);let d=o.dot(u);if(l<0&&d>0||l>0&&d<0)return!1}return-1}static project(e,t,n,r,i){let a=e.vertices.length,o=at,s=0,c=0,l=ot,u=e.vertices;l.setZero(),P.vectorToLocalFrame(n,r,t,o),P.pointToLocalFrame(n,r,l,l);let d=l.dot(o);c=s=u[0].dot(o);for(let e=1;e<a;e++){let t=u[e].dot(o);t>s&&(s=t),t<c&&(c=t)}if(c-=d,s-=d,c>s){let e=c;c=s,s=e}i[0]=s,i[1]=c}};const rt=[],it=[];new A;const at=new A,ot=new A;var st=class e extends N{constructor(e){super({type:N.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,r=A,i=new nt({vertices:[new r(-e,-t,-n),new r(e,-t,-n),new r(e,t,-n),new r(-e,t,-n),new r(-e,-t,n),new r(e,-t,n),new r(e,t,n),new r(-e,t,n)],faces:[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],axes:[new r(0,0,1),new r(0,1,0),new r(1,0,0)]});this.convexPolyhedronRepresentation=i,i.material=this.material}calculateLocalInertia(t,n){return n===void 0&&(n=new A),e.calculateInertia(this.halfExtents,t,n),n}static calculateInertia(e,t,n){n.x=1/12*t*(2*e.y*2*e.y+2*e.z*2*e.z),n.y=1/12*t*(2*e.x*2*e.x+2*e.z*2*e.z),n.z=1/12*t*(2*e.y*2*e.y+2*e.x*2*e.x)}getSideNormals(e,t){let n=this.halfExtents;if(e[0].set(n.x,0,0),e[1].set(0,n.y,0),e[2].set(0,0,n.z),e[3].set(-n.x,0,0),e[4].set(0,-n.y,0),e[5].set(0,0,-n.z),t!==void 0)for(let n=0;n!==e.length;n++)t.vmult(e[n],e[n]);return e}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let r=this.halfExtents,i=[[r.x,r.y,r.z],[-r.x,r.y,r.z],[-r.x,-r.y,r.z],[-r.x,-r.y,-r.z],[r.x,-r.y,-r.z],[r.x,r.y,-r.z],[-r.x,r.y,-r.z],[r.x,-r.y,r.z]];for(let r=0;r<i.length;r++)F.set(i[r][0],i[r][1],i[r][2]),t.vmult(F,F),e.vadd(F,F),n(F.x,F.y,F.z)}calculateWorldAABB(e,t,n,r){let i=this.halfExtents;I[0].set(i.x,i.y,i.z),I[1].set(-i.x,i.y,i.z),I[2].set(-i.x,-i.y,i.z),I[3].set(-i.x,-i.y,-i.z),I[4].set(i.x,-i.y,-i.z),I[5].set(i.x,i.y,-i.z),I[6].set(-i.x,i.y,-i.z),I[7].set(i.x,-i.y,i.z);let a=I[0];t.vmult(a,a),e.vadd(a,a),r.copy(a),n.copy(a);for(let i=1;i<8;i++){let a=I[i];t.vmult(a,a),e.vadd(a,a);let o=a.x,s=a.y,c=a.z;o>r.x&&(r.x=o),s>r.y&&(r.y=s),c>r.z&&(r.z=c),o<n.x&&(n.x=o),s<n.y&&(n.y=s),c<n.z&&(n.z=c)}}};const F=new A,I=[new A,new A,new A,new A,new A,new A,new A,new A];var L=class e extends le{constructor(t){t===void 0&&(t={}),super(),this.id=e.idCounter++,this.index=-1,this.world=null,this.vlambda=new A,this.collisionFilterGroup=typeof t.collisionFilterGroup==`number`?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask==`number`?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse!=`boolean`||t.collisionResponse,this.position=new A,this.previousPosition=new A,this.interpolatedPosition=new A,this.initPosition=new A,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new A,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new A,this.force=new A;let n=typeof t.mass==`number`?t.mass:0;this.mass=n,this.invMass=n>0?1/n:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping==`number`?t.linearDamping:.01,this.type=n<=0?e.STATIC:e.DYNAMIC,typeof t.type==typeof e.STATIC&&(this.type=t.type),this.allowSleep=t.allowSleep===void 0||t.allowSleep,this.sleepState=e.AWAKE,this.sleepSpeedLimit=t.sleepSpeedLimit===void 0?.1:t.sleepSpeedLimit,this.sleepTimeLimit=t.sleepTimeLimit===void 0?1:t.sleepTimeLimit,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new A,this.quaternion=new M,this.initQuaternion=new M,this.previousQuaternion=new M,this.interpolatedQuaternion=new M,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new A,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new A,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new A,this.invInertia=new A,this.invInertiaWorld=new te,this.invMassSolve=0,this.invInertiaSolve=new A,this.invInertiaWorldSolve=new te,this.fixedRotation=t.fixedRotation!==void 0&&t.fixedRotation,this.angularDamping=t.angularDamping===void 0?.01:t.angularDamping,this.linearFactor=new A(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new A(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new j,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new A,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=e.AWAKE,this.wakeUpAfterNarrowphase=!1,t===e.SLEEPING&&this.dispatchEvent(e.wakeupEvent)}sleep(){this.sleepState=e.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let n=this.sleepState,r=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;n===e.AWAKE&&r<i?(this.sleepState=e.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(e.sleepyEvent)):n===e.SLEEPY&&r>i?this.wakeUp():n===e.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(e.sleepEvent))}}updateSolveMassProperties(){this.sleepState===e.SLEEPING||this.type===e.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new A),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new A),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new A),this.quaternion.vmult(e,t),t}addShape(e,t,n){let r=new A,i=new M;return t&&r.copy(t),n&&i.copy(n),this.shapes.push(e),this.shapeOffsets.push(r),this.shapeOrientations.push(i),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?console.warn(`Shape does not belong to the body`):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null),this}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,r=0;for(let i=0;i!==n;i++){let n=e[i];n.updateBoundingSphereRadius();let a=t[i].length(),o=n.boundingSphereRadius;a+o>r&&(r=a+o)}this.boundingRadius=r}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,r=e.length,i=ct,a=lt,o=this.quaternion,s=this.aabb,c=ut;for(let l=0;l!==r;l++){let r=e[l];o.vmult(t[l],i),i.vadd(this.position,i),o.mult(n[l],a),r.calculateWorldAABB(i,a,c.lowerBound,c.upperBound),l===0?s.copy(c):s.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(t.x!==t.y||t.y!==t.z||e){let e=dt,n=en;e.setRotationFromQuaternion(this.quaternion),e.transpose(n),e.scale(t,e),e.mmult(n,this.invInertiaWorld)}}applyForce(t,n){if(n===void 0&&(n=new A),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=tn;n.cross(t,r),this.force.vadd(t,this.force),this.torque.vadd(r,this.torque)}applyLocalForce(t,n){if(n===void 0&&(n=new A),this.type!==e.DYNAMIC)return;let r=nn,i=rn;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyForce(r,i)}applyTorque(t){this.type===e.DYNAMIC&&(this.sleepState===e.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,n){if(n===void 0&&(n=new A),this.type!==e.DYNAMIC)return;this.sleepState===e.SLEEPING&&this.wakeUp();let r=n,i=an;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let a=on;r.cross(t,a),this.invInertiaWorld.vmult(a,a),this.angularVelocity.vadd(a,this.angularVelocity)}applyLocalImpulse(t,n){if(n===void 0&&(n=new A),this.type!==e.DYNAMIC)return;let r=sn,i=cn;this.vectorToWorldFrame(t,r),this.vectorToWorldFrame(n,i),this.applyImpulse(r,i)}updateMassProperties(){let e=ln;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),st.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new A;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(t,n,r){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),this.type!==e.DYNAMIC&&this.type!==e.KINEMATIC||this.sleepState===e.SLEEPING)return;let i=this.velocity,a=this.angularVelocity,o=this.position,s=this.force,c=this.torque,l=this.quaternion,u=this.invMass,d=this.invInertiaWorld,f=this.linearFactor,p=u*t;i.x+=s.x*p*f.x,i.y+=s.y*p*f.y,i.z+=s.z*p*f.z;let m=d.elements,h=this.angularFactor,g=c.x*h.x,_=c.y*h.y,v=c.z*h.z;a.x+=t*(m[0]*g+m[1]*_+m[2]*v),a.y+=t*(m[3]*g+m[4]*_+m[5]*v),a.z+=t*(m[6]*g+m[7]*_+m[8]*v),o.x+=i.x*t,o.y+=i.y*t,o.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),n&&(r?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};L.idCounter=0,L.COLLIDE_EVENT_NAME=`collide`,L.DYNAMIC=1,L.STATIC=2,L.KINEMATIC=4,L.AWAKE=0,L.SLEEPY=1,L.SLEEPING=2,L.wakeupEvent={type:`wakeup`},L.sleepyEvent={type:`sleepy`},L.sleepEvent={type:`sleep`};const ct=new A,lt=new M,ut=new j,dt=new te,en=new te;new te;const tn=new A,nn=new A,rn=new A,an=new A,on=new A,sn=new A,cn=new A,ln=new A;var un=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw Error(`collisionPairs not implemented for this BroadPhase class!`)}needBroadphaseCollision(e,t){return(e.collisionFilterGroup&t.collisionFilterMask)!==0&&(t.collisionFilterGroup&e.collisionFilterMask)!==0&&((e.type&L.STATIC)===0&&e.sleepState!==L.SLEEPING||(t.type&L.STATIC)===0&&t.sleepState!==L.SLEEPING)}intersectionTest(e,t,n,r){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,r):this.doBoundingSphereBroadphase(e,t,n,r)}doBoundingSphereBroadphase(e,t,n,r){let i=dn;t.position.vsub(e.position,i);let a=(e.boundingRadius+t.boundingRadius)**2;i.lengthSquared()<a&&(n.push(e),r.push(t))}doBoundingBoxBroadphase(e,t,n,r){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),r.push(t))}makePairsUnique(e,t){let n=er,r=tr,i=nr,a=e.length;for(let n=0;n!==a;n++)r[n]=e[n],i[n]=t[n];e.length=0,t.length=0;for(let e=0;e!==a;e++){let t=r[e].id,a=i[e].id,o=t<a?`${t},${a}`:`${a},${t}`;n[o]=e,n.keys.push(o)}for(let a=0;a!==n.keys.length;a++){let a=n.keys.pop(),o=n[a];e.push(r[o]),t.push(i[o]),delete n[a]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new A;e.position.vsub(t.position,n);let r=e.shapes[0],i=t.shapes[0];return(r.boundingSphereRadius+i.boundingSphereRadius)**2>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(`.aabbQuery is not implemented in this Broadphase subclass.`),[]}};const dn=new A;new A,new M,new A;const er={keys:[]},tr=[],nr=[];new A,new A,new A;var rr=class extends un{constructor(){super()}collisionPairs(e,t,n){let r=e.bodies,i=r.length,a,o;for(let e=0;e!==i;e++)for(let i=0;i!==e;i++)a=r[e],o=r[i],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let r=0;r<e.bodies.length;r++){let i=e.bodies[r];i.aabbNeedsUpdate&&i.updateAABB(),i.aabb.overlaps(t)&&n.push(i)}return n}},ir=class{constructor(){this.rayFromWorld=new A,this.rayToWorld=new A,this.hitNormalWorld=new A,this.hitPointWorld=new A,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,r,i,a,o){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(r),this.shape=i,this.body=a,this.distance=o}};S=N.types.SPHERE,C=N.types.PLANE,w=N.types.BOX,T=N.types.CYLINDER,E=N.types.CONVEXPOLYHEDRON,D=N.types.HEIGHTFIELD,O=N.types.TRIMESH;var R=class e{get[S](){return this._intersectSphere}get[C](){return this._intersectPlane}get[w](){return this._intersectBox}get[T](){return this._intersectConvex}get[E](){return this._intersectConvex}get[D](){return this._intersectHeightfield}get[O](){return this._intersectTrimesh}constructor(t,n){t===void 0&&(t=new A),n===void 0&&(n=new A),this.from=t.clone(),this.to=n.clone(),this.direction=new A,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=e.ANY,this.result=new ir,this.hasHit=!1,this.callback=e=>{}}intersectWorld(t,n){return this.mode=n.mode||e.ANY,this.result=n.result||new ir,this.skipBackfaces=!!n.skipBackfaces,this.collisionFilterMask=n.collisionFilterMask===void 0?-1:n.collisionFilterMask,this.collisionFilterGroup=n.collisionFilterGroup===void 0?-1:n.collisionFilterGroup,this.checkCollisionResponse=n.checkCollisionResponse===void 0||n.checkCollisionResponse,n.from&&this.from.copy(n.from),n.to&&this.to.copy(n.to),this.callback=n.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(ar),or.length=0,t.broadphase.aabbQuery(t,ar,or),this.intersectBodies(or),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let r=lr,i=ur;for(let t=0,a=e.shapes.length;t<a;t++){let a=e.shapes[t];if((!n||a.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[t],i),e.quaternion.vmult(e.shapeOffsets[t],r),r.vadd(e.position,r),this.intersectShape(a,i,r,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let t=0,n=e.length;!this.result.shouldStop&&t<n;t++)this.intersectBody(e[t])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,r){if(function(e,t,n){n.vsub(e,U);let r=U.dot(t);return t.scale(r,ra),ra.vadd(e,ra),n.distanceTo(ra)}(this.from,this.direction,n)>e.boundingSphereRadius)return;let i=this[e.type];i&&i.call(this,e,t,n,r,e)}_intersectBox(e,t,n,r,i){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,r,i)}_intersectPlane(e,t,n,r,i){let a=this.from,o=this.to,s=this.direction,c=new A(0,0,1);t.vmult(c,c);let l=new A;a.vsub(n,l);let u=l.dot(c);if(o.vsub(n,l),u*l.dot(c)>0||a.distanceTo(o)<u)return;let d=c.dot(s);if(Math.abs(d)<this.precision)return;let f=new A,p=new A,m=new A;a.vsub(n,f);let h=-c.dot(f)/d;s.scale(h,p),a.vadd(p,m),this.reportIntersection(c,m,i,r,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,r=this.to,i=this.from;t.x=Math.min(r.x,i.x),t.y=Math.min(r.y,i.y),t.z=Math.min(r.z,i.z),n.x=Math.max(r.x,i.x),n.y=Math.max(r.y,i.y),n.z=Math.max(r.z,i.z)}_intersectHeightfield(e,t,n,r,i){e.data,e.elementSize;let a=ti;a.from.copy(this.from),a.to.copy(this.to),P.pointToLocalFrame(n,t,a.from,a.from),P.pointToLocalFrame(n,t,a.to,a.to),a.updateDirection();let o=ni,s,c,l,u;s=c=0,l=u=e.data.length-1;let d=new j;a.getAABB(d),e.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,o,!0),s=Math.max(s,o[0]),c=Math.max(c,o[1]),e.getIndexOfPosition(d.upperBound.x,d.upperBound.y,o,!0),l=Math.min(l,o[0]+1),u=Math.min(u,o[1]+1);for(let o=s;o<l;o++)for(let s=c;s<u;s++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(o,s,d),d.overlapsRay(a)){if(e.getConvexTrianglePillar(o,s,!1),P.pointToWorldFrame(n,t,e.pillarOffset,ei),this._intersectConvex(e.pillarConvex,t,ei,r,i,dr),this.result.shouldStop)return;e.getConvexTrianglePillar(o,s,!0),P.pointToWorldFrame(n,t,e.pillarOffset,ei),this._intersectConvex(e.pillarConvex,t,ei,r,i,dr)}}}_intersectSphere(e,t,n,r,i){let a=this.from,o=this.to,s=e.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,l=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),u=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-s**2,d=l**2-4*c*u,f=ri,p=ii;if(!(d<0)){if(d===0)a.lerp(o,d,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1);else{let e=(-l-Math.sqrt(d))/(2*c),t=(-l+Math.sqrt(d))/(2*c);if(e>=0&&e<=1&&(a.lerp(o,e,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1)),this.result.shouldStop)return;t>=0&&t<=1&&(a.lerp(o,t,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,i,r,-1))}}}_intersectConvex(t,n,r,i,a,o){let s=ai,c=oi,l=o&&o.faceList||null,u=t.faces,d=t.vertices,f=t.faceNormals,p=this.direction,m=this.from,h=this.to,g=m.distanceTo(h),_=l?l.length:u.length,v=this.result;for(let t=0;!v.shouldStop&&t<_;t++){let o=l?l[t]:t,h=u[o],_=f[o];c.copy(d[h[0]]),n.vmult(c,c),c.vadd(r,c),c.vsub(m,c),n.vmult(_,s);let y=p.dot(s);if(Math.abs(y)<this.precision)continue;let b=s.dot(c)/y;if(!(b<0)){p.scale(b,z),z.vadd(m,z),B.copy(d[h[0]]),n.vmult(B,B),r.vadd(B,B);for(let t=1;!v.shouldStop&&t<h.length-1;t++){V.copy(d[h[t]]),H.copy(d[h[t+1]]),n.vmult(V,V),n.vmult(H,H),r.vadd(V,V),r.vadd(H,H);let c=z.distanceTo(m);!(e.pointInTriangle(z,B,V,H)||e.pointInTriangle(z,V,B,H))||c>g||this.reportIntersection(s,z,a,i,o)}}}}_intersectTrimesh(t,n,r,i,a,o){let s=si,c=ta,l=na,u=oi,d=ci,f=li,p=ui,m=ea,h=di,g=t.indices;t.vertices;let _=this.from,v=this.to,y=this.direction;l.position.copy(r),l.quaternion.copy(n),P.vectorToLocalFrame(r,n,y,d),P.pointToLocalFrame(r,n,_,f),P.pointToLocalFrame(r,n,v,p),p.x*=t.scale.x,p.y*=t.scale.y,p.z*=t.scale.z,f.x*=t.scale.x,f.y*=t.scale.y,f.z*=t.scale.z,p.vsub(f,d),d.normalize();let b=f.distanceSquared(p);t.tree.rayQuery(this,l,c);for(let o=0,l=c.length;!this.result.shouldStop&&o!==l;o++){let l=c[o];t.getNormal(l,s),t.getVertex(g[l*3],B),B.vsub(f,u);let p=d.dot(s),_=s.dot(u)/p;if(_<0)continue;d.scale(_,z),z.vadd(f,z),t.getVertex(g[l*3+1],V),t.getVertex(g[l*3+2],H);let v=z.distanceSquared(f);!(e.pointInTriangle(z,V,B,H)||e.pointInTriangle(z,B,V,H))||v>b||(P.vectorToWorldFrame(n,s,h),P.pointToWorldFrame(r,n,z,m),this.reportIntersection(h,m,a,i,l))}c.length=0}reportIntersection(t,n,r,i,a){let o=this.from,s=this.to,c=o.distanceTo(n),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=a===void 0?-1:a,this.mode){case e.ALL:this.hasHit=!0,l.set(o,s,t,n,r,i,c),l.hasHit=!0,this.callback(l);break;case e.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c));break;case e.ANY:this.hasHit=!0,l.hasHit=!0,l.set(o,s,t,n,r,i,c),l.shouldStop=!0}}static pointInTriangle(e,t,n,r){r.vsub(t,U),n.vsub(t,sr),e.vsub(t,cr);let i=U.dot(U),a=U.dot(sr),o=U.dot(cr),s=sr.dot(sr),c=sr.dot(cr),l,u;return(l=s*o-a*c)>=0&&(u=i*c-a*o)>=0&&l+u<i*s-a*a}};R.CLOSEST=1,R.ANY=2,R.ALL=4;const ar=new j,or=[],sr=new A,cr=new A,lr=new A,ur=new M,z=new A,B=new A,V=new A,H=new A;new A,new ir;const dr={faceList:[0]},ei=new A,ti=new R,ni=[],ri=new A,ii=new A,ai=new A;new A,new A;const oi=new A,si=new A,ci=new A,li=new A,ui=new A,di=new A,ea=new A;new j;const ta=[],na=new P,U=new A,ra=new A;var ia=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},aa=class{constructor(){this.spatial=new A,this.rotational=new A}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},oa=class e{constructor(t,n,r,i){r===void 0&&(r=-1e6),i===void 0&&(i=1e6),this.id=e.idCounter++,this.minForce=r,this.maxForce=i,this.bi=t,this.bj=n,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new aa,this.jacobianElementB=new aa,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){this.a=4/(n*(1+4*t)),this.b=4*t/(1+4*t),this.eps=4/(n*n*e*(1+4*t))}computeB(e,t,n){let r=this.computeGW(),i=this.computeGq(),a=this.computeGiMf();return-i*e-r*t-a*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.position,a=r.position;return e.spatial.dot(i)+t.spatial.dot(a)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.velocity,a=r.velocity,o=n.angularVelocity,s=r.angularVelocity;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.vlambda,a=r.vlambda,o=n.wlambda,s=r.wlambda;return e.multiplyVectors(i,o)+t.multiplyVectors(a,s)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.force,a=n.torque,o=r.force,s=r.torque,c=n.invMassSolve,l=r.invMassSolve;return i.scale(c,sa),o.scale(l,ca),n.invInertiaWorldSolve.vmult(a,la),r.invInertiaWorldSolve.vmult(s,ua),e.multiplyVectors(sa,la)+t.multiplyVectors(ca,ua)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,r=this.bj,i=n.invMassSolve,a=r.invMassSolve,o=n.invInertiaWorldSolve,s=r.invInertiaWorldSolve,c=i+a;return o.vmult(e.rotational,da),c+=da.dot(e.rotational),s.vmult(t.rotational,da),c+=da.dot(t.rotational)}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,r=this.bi,i=this.bj,a=eo;r.vlambda.addScaledVector(r.invMassSolve*e,t.spatial,r.vlambda),i.vlambda.addScaledVector(i.invMassSolve*e,n.spatial,i.vlambda),r.invInertiaWorldSolve.vmult(t.rotational,a),r.wlambda.addScaledVector(e,a,r.wlambda),i.invInertiaWorldSolve.vmult(n.rotational,a),i.wlambda.addScaledVector(e,a,i.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};oa.idCounter=0;const sa=new A,ca=new A,la=new A,ua=new A,da=new A,eo=new A;var to=class extends oa{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new A,this.rj=new A,this.ni=new A}computeB(e){let t=this.a,n=this.b,r=this.bi,i=this.bj,a=this.ri,o=this.rj,s=no,c=ro,l=r.velocity,u=r.angularVelocity;r.force,r.torque;let d=i.velocity,f=i.angularVelocity;i.force,i.torque;let p=io,m=this.jacobianElementA,h=this.jacobianElementB,g=this.ni;a.cross(g,s),o.cross(g,c),g.negate(m.spatial),s.negate(m.rotational),h.spatial.copy(g),h.rotational.copy(c),p.copy(i.position),p.vadd(o,p),p.vsub(r.position,p),p.vsub(a,p);let _=g.dot(p),v=this.restitution+1,y=v*d.dot(g)-v*l.dot(g)+f.dot(c)-u.dot(s),b=this.computeGiMf();return-_*t-y*n-e*b}getImpactVelocityAlongNormal(){let e=ao,t=oo,n=so,r=co,i=lo;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,r),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(r,t),e.vsub(t,i),this.ni.dot(i)}};const no=new A,ro=new A,io=new A,ao=new A,oo=new A,so=new A,co=new A,lo=new A;new A,new A,new A,new A,new A,new A,new A,new A,new A,new A;var uo=class extends oa{constructor(e,t,n){super(e,t,-n,n),this.ri=new A,this.rj=new A,this.t=new A}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,r=this.rj,i=es,a=ts,o=this.t;n.cross(o,i),r.cross(o,a);let s=this.jacobianElementA,c=this.jacobianElementB;o.negate(s.spatial),i.negate(s.rotational),c.spatial.copy(o),c.rotational.copy(a);let l=this.computeGW(),u=this.computeGiMf();return-l*t-e*u}};const es=new A,ts=new A;var ns=class e{constructor(t,n,r){r=ia.defaults(r,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=e.idCounter++,this.materials=[t,n],this.friction=r.friction,this.restitution=r.restitution,this.contactEquationStiffness=r.contactEquationStiffness,this.contactEquationRelaxation=r.contactEquationRelaxation,this.frictionEquationStiffness=r.frictionEquationStiffness,this.frictionEquationRelaxation=r.frictionEquationRelaxation}};ns.idCounter=0;var rs=class e{constructor(t){t===void 0&&(t={});let n=``;typeof t==`string`&&(n=t,t={}),this.name=n,this.id=e.idCounter++,this.friction=t.friction===void 0?-1:t.friction,this.restitution=t.restitution===void 0?-1:t.restitution}};rs.idCounter=0,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new R,new A,new A,new A,new A(1,0,0),new A(0,1,0),new A(0,0,1),new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new A;var is=class extends N{constructor(){super({type:N.types.PLANE}),this.worldNormal=new A,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(e){let t=this.worldNormal;t.set(0,0,1),e.vmult(t,t),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(e,t){return t===void 0&&(t=new A),t}volume(){return Number.MAX_VALUE}calculateWorldAABB(e,t,n,r){W.set(0,0,1),t.vmult(W,W);let i=Number.MAX_VALUE;n.set(-i,-i,-i),r.set(i,i,i),W.x===1?r.x=e.x:W.x===-1&&(n.x=e.x),W.y===1?r.y=e.y:W.y===-1&&(n.y=e.y),W.z===1?r.z=e.z:W.z===-1&&(n.z=e.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}};const W=new A;new A,new A,new A,new A,new A,new A,new A,new A,new A,new A,new j,new A,new j,new A,new A,new A,new A,new A,new A,new A,new j,new A,new P,new j;var as=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},os=class extends as{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,r=this.iterations,i=this.tolerance*this.tolerance,a=this.equations,o=a.length,s=t.bodies,c=s.length,l,u,d,f,p,m;if(o!==0)for(let e=0;e!==c;e++)s[e].updateSolveMassProperties();let h=cs,g=ls,_=ss;h.length=o,g.length=o,_.length=o;for(let t=0;t!==o;t++){let n=a[t];_[t]=0,g[t]=n.computeB(e),h[t]=1/n.computeC()}if(o!==0){for(let e=0;e!==c;e++){let t=s[e],n=t.vlambda,r=t.wlambda;n.set(0,0,0),r.set(0,0,0)}for(n=0;n!==r;n++){f=0;for(let e=0;e!==o;e++){let t=a[e];l=g[e],u=h[e],m=_[e],p=t.computeGWlambda(),d=u*(l-p-t.eps*m),m+d<t.minForce?d=t.minForce-m:m+d>t.maxForce&&(d=t.maxForce-m),_[e]+=d,f+=d>0?d:-d,t.addToWlambda(d)}if(f*f<i)break}for(let e=0;e!==c;e++){let t=s[e],n=t.velocity,r=t.angularVelocity;t.vlambda.vmul(t.linearFactor,t.vlambda),n.vadd(t.vlambda,n),t.wlambda.vmul(t.angularFactor,t.wlambda),r.vadd(t.wlambda,r)}let t=a.length,v=1/e;for(;t--;)a[t].multiplier=_[t]*v}return n}};const ss=[],cs=[],ls=[];L.STATIC;var us=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw Error(`constructObject() not implemented in this Pool subclass yet!`)}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},ds=class extends us{constructor(){super(...arguments),this.type=A}constructObject(){return new A}};const G={sphereSphere:N.types.SPHERE,spherePlane:N.types.SPHERE|N.types.PLANE,boxBox:N.types.BOX|N.types.BOX,sphereBox:N.types.SPHERE|N.types.BOX,planeBox:N.types.PLANE|N.types.BOX,convexConvex:N.types.CONVEXPOLYHEDRON,sphereConvex:N.types.SPHERE|N.types.CONVEXPOLYHEDRON,planeConvex:N.types.PLANE|N.types.CONVEXPOLYHEDRON,boxConvex:N.types.BOX|N.types.CONVEXPOLYHEDRON,sphereHeightfield:N.types.SPHERE|N.types.HEIGHTFIELD,boxHeightfield:N.types.BOX|N.types.HEIGHTFIELD,convexHeightfield:N.types.CONVEXPOLYHEDRON|N.types.HEIGHTFIELD,sphereParticle:N.types.PARTICLE|N.types.SPHERE,planeParticle:N.types.PLANE|N.types.PARTICLE,boxParticle:N.types.BOX|N.types.PARTICLE,convexParticle:N.types.PARTICLE|N.types.CONVEXPOLYHEDRON,cylinderCylinder:N.types.CYLINDER,sphereCylinder:N.types.SPHERE|N.types.CYLINDER,planeCylinder:N.types.PLANE|N.types.CYLINDER,boxCylinder:N.types.BOX|N.types.CYLINDER,convexCylinder:N.types.CONVEXPOLYHEDRON|N.types.CYLINDER,heightfieldCylinder:N.types.HEIGHTFIELD|N.types.CYLINDER,particleCylinder:N.types.PARTICLE|N.types.CYLINDER,sphereTrimesh:N.types.SPHERE|N.types.TRIMESH,planeTrimesh:N.types.PLANE|N.types.TRIMESH};var ec=class{get[G.sphereSphere](){return this.sphereSphere}get[G.spherePlane](){return this.spherePlane}get[G.boxBox](){return this.boxBox}get[G.sphereBox](){return this.sphereBox}get[G.planeBox](){return this.planeBox}get[G.convexConvex](){return this.convexConvex}get[G.sphereConvex](){return this.sphereConvex}get[G.planeConvex](){return this.planeConvex}get[G.boxConvex](){return this.boxConvex}get[G.sphereHeightfield](){return this.sphereHeightfield}get[G.boxHeightfield](){return this.boxHeightfield}get[G.convexHeightfield](){return this.convexHeightfield}get[G.sphereParticle](){return this.sphereParticle}get[G.planeParticle](){return this.planeParticle}get[G.boxParticle](){return this.boxParticle}get[G.convexParticle](){return this.convexParticle}get[G.cylinderCylinder](){return this.convexConvex}get[G.sphereCylinder](){return this.sphereConvex}get[G.planeCylinder](){return this.planeConvex}get[G.boxCylinder](){return this.boxConvex}get[G.convexCylinder](){return this.convexConvex}get[G.heightfieldCylinder](){return this.heightfieldCylinder}get[G.particleCylinder](){return this.particleCylinder}get[G.sphereTrimesh](){return this.sphereTrimesh}get[G.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new ds,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,r,i,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=e,o.bj=t):o=new to(e,t),o.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&r.collisionResponse;let s=this.currentContactMaterial;o.restitution=s.restitution,o.setSpookParams(s.contactEquationStiffness,s.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,l=r.material||t.material;return c&&l&&c.restitution>=0&&l.restitution>=0&&(o.restitution=c.restitution*l.restitution),o.si=i||n,o.sj=a||r,o}createFrictionEquationsFromContact(e,t){let n=e.bi,r=e.bj,i=e.si,a=e.sj,o=this.world,s=this.currentContactMaterial,c=s.friction,l=i.material||n.material,u=a.material||r.material;if(l&&u&&l.friction>=0&&u.friction>=0&&(c=l.friction*u.friction),c>0){let i=c*(o.frictionGravity||o.gravity).length(),a=n.invMass+r.invMass;a>0&&(a=1/a);let l=this.frictionEquationPool,u=l.length?l.pop():new uo(n,r,i*a),d=l.length?l.pop():new uo(n,r,i*a);return u.bi=d.bi=n,u.bj=d.bj=r,u.minForce=d.minForce=-i*a,u.maxForce=d.maxForce=i*a,u.ri.copy(e.ri),u.rj.copy(e.rj),d.ri.copy(e.ri),d.rj.copy(e.rj),e.ni.tangents(u.t,d.t),u.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),d.setSpookParams(s.frictionEquationStiffness,s.frictionEquationRelaxation,o.dt),u.enabled=d.enabled=e.enabled,t.push(u,d),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],r=this.frictionResult[this.frictionResult.length-1];K.setZero(),q.setZero(),J.setZero();let i=t.bi;t.bj;for(let n=0;n!==e;n++)(t=this.result[this.result.length-1-n]).bi===i?(K.vsub(t.ni,K),q.vadd(t.rj,q),J.vadd(t.ri,J)):(K.vadd(t.ni,K),q.vadd(t.ri,q),J.vadd(t.rj,J));let a=1/e;q.scale(a,n.ri),J.scale(a,n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj),K.normalize(),K.tangents(n.t,r.t)}getContacts(e,t,n,r,i,a,o){this.contactPointPool=i,this.frictionEquationPool=o,this.result=r,this.frictionResult=a;let s=rc,c=ic,l=tc,u=nc;for(let r=0,i=e.length;r!==i;r++){let i=e[r],a=t[r],o=null;i.material&&a.material&&(o=n.getContactMaterial(i.material,a.material)||null);let d=i.type&L.KINEMATIC&&a.type&L.STATIC||i.type&L.STATIC&&a.type&L.KINEMATIC||i.type&L.KINEMATIC&&a.type&L.KINEMATIC;for(let e=0;e<i.shapes.length;e++){i.quaternion.mult(i.shapeOrientations[e],s),i.quaternion.vmult(i.shapeOffsets[e],l),l.vadd(i.position,l);let t=i.shapes[e];for(let e=0;e<a.shapes.length;e++){a.quaternion.mult(a.shapeOrientations[e],c),a.quaternion.vmult(a.shapeOffsets[e],u),u.vadd(a.position,u);let r=a.shapes[e];if(!(t.collisionFilterMask&r.collisionFilterGroup&&r.collisionFilterMask&t.collisionFilterGroup)||l.distanceTo(u)>t.boundingSphereRadius+r.boundingSphereRadius)continue;let f=null;t.material&&r.material&&(f=n.getContactMaterial(t.material,r.material)||null),this.currentContactMaterial=f||o||n.defaultContactMaterial;let p=t.type|r.type,m=this[p];m&&(t.type<r.type?m.call(this,t,r,l,u,s,c,i,a,t,r,d):m.call(this,r,t,u,l,c,s,a,i,t,r,d))&&d&&(n.shapeOverlapKeeper.set(t.id,r.id),n.bodyOverlapKeeper.set(i.id,a.id))}}}}sphereSphere(e,t,n,r,i,a,o,s,c,l,u){if(u)return n.distanceSquared(r)<(e.radius+t.radius)**2;let d=this.createContactEquation(o,s,e,t,c,l);r.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(e.radius,d.ri),d.rj.scale(-t.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(o.position,d.ri),d.rj.vadd(r,d.rj),d.rj.vsub(s.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(e,t,n,r,i,a,o,s,c,l,u){let d=this.createContactEquation(o,s,e,t,c,l);if(d.ni.set(0,0,1),a.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(e.radius,d.ri),n.vsub(r,dl),d.ni.scale(d.ni.dot(dl),eu),dl.vsub(eu,d.rj),-dl.dot(d.ni)<=e.radius){if(u)return!0;let e=d.ri,t=d.rj;e.vadd(n,e),e.vsub(o.position,e),t.vadd(r,t),t.vsub(s.position,t),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}sphereBox(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool,f=lu;n.vsub(r,au),t.getSideNormals(f,a);let p=e.radius,m=!1,h=du,g=ed,_=td,v=null,y=0,b=0,x=0,S=null;for(let e=0,t=f.length;e!==t&&m===!1;e++){let t=ou;t.copy(f[e]);let n=t.length();t.normalize();let r=au.dot(t);if(r<n+p&&r>0){let i=su,a=cu;i.copy(f[(e+1)%3]),a.copy(f[(e+2)%3]);let o=i.length(),s=a.length();i.normalize(),a.normalize();let c=au.dot(i),l=au.dot(a);if(c<o&&c>-o&&l<s&&l>-s){let e=Math.abs(r-n-p);if((S===null||e<S)&&(S=e,b=c,x=l,v=n,h.copy(t),g.copy(i),_.copy(a),y++,u))return!0}}}if(y){m=!0;let i=this.createContactEquation(o,s,e,t,c,l);h.scale(-p,i.ri),i.ni.copy(h),i.ni.negate(i.ni),h.scale(v,h),g.scale(b,g),h.vadd(g,h),_.scale(x,_),h.vadd(_,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}let C=d.get(),w=uu;for(let i=0;i!==2&&!m;i++)for(let a=0;a!==2&&!m;a++)for(let d=0;d!==2&&!m;d++)if(C.set(0,0,0),i?C.vadd(f[0],C):C.vsub(f[0],C),a?C.vadd(f[1],C):C.vsub(f[1],C),d?C.vadd(f[2],C):C.vsub(f[2],C),r.vadd(C,w),w.vsub(n,w),w.lengthSquared()<p*p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(w),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(p,i.ri),i.rj.copy(C),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}d.release(C),C=null;let T=d.get(),E=d.get(),D=d.get(),O=d.get(),k=d.get(),ee=f.length;for(let i=0;i!==ee&&!m;i++)for(let a=0;a!==ee&&!m;a++)if(i%3!=a%3){f[a].cross(f[i],T),T.normalize(),f[i].vadd(f[a],E),D.copy(n),D.vsub(E,D),D.vsub(r,D);let d=D.dot(T);T.scale(d,O);let h=0;for(;h===i%3||h===a%3;)h++;k.copy(n),k.vsub(O,k),k.vsub(E,k),k.vsub(r,k);let g=Math.abs(d),_=k.length();if(g<f[h].length()&&_<p){if(u)return!0;m=!0;let i=this.createContactEquation(o,s,e,t,c,l);E.vadd(O,i.rj),i.rj.copy(i.rj),k.negate(i.ni),i.ni.normalize(),i.ri.copy(i.rj),i.ri.vadd(r,i.ri),i.ri.vsub(n,i.ri),i.ri.normalize(),i.ri.scale(p,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}d.release(T,E,D,O,k)}planeBox(e,t,n,r,i,a,o,s,c,l,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,r,i,a,o,s,e,t,u)}convexConvex(e,t,n,r,i,a,o,s,c,l,u,d,f){let p=af;if(!(n.distanceTo(r)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,i,r,a,p,d,f)){let d=[],f=of;e.clipAgainstHull(n,i,t,r,a,p,-100,100,d);let m=0;for(let i=0;i!==d.length;i++){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l),h=a.ri,g=a.rj;p.negate(a.ni),d[i].normal.negate(f),f.scale(d[i].depth,f),d[i].point.vadd(f,h),g.copy(d[i].point),h.vsub(n,h),g.vsub(r,g),h.vadd(n,h),h.vsub(o.position,h),g.vadd(r,g),g.vsub(s.position,g),this.result.push(a),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(a,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,r,i,a,o,s,c,l,u){let d=this.v3pool;n.vsub(r,nd);let f=t.faceNormals,p=t.faces,m=t.vertices,h=e.radius,g=!1;for(let i=0;i!==m.length;i++){let d=m[i],f=od;a.vmult(d,f),r.vadd(f,f);let p=ad;if(f.vsub(n,p),p.lengthSquared()<h*h){if(u)return!0;g=!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ri.copy(p),i.ri.normalize(),i.ni.copy(i.ri),i.ri.scale(h,i.ri),f.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult);return}}for(let i=0,_=p.length;i!==_&&g===!1;i++){let _=f[i],v=p[i],y=sd;a.vmult(_,y);let b=cd;a.vmult(m[v[0]],b),b.vadd(r,b);let x=ld;y.scale(-h,x),n.vadd(x,x);let S=ud;x.vsub(b,S);let C=S.dot(y),w=dd;if(n.vsub(b,w),C<0&&w.dot(y)>0){let i=[];for(let e=0,t=v.length;e!==t;e++){let t=d.get();a.vmult(m[v[e]],t),r.vadd(t,t),i.push(t)}if(iu(i,y,n)){if(u)return!0;g=!0;let a=this.createContactEquation(o,s,e,t,c,l);y.scale(-h,a.ri),y.negate(a.ni);let f=d.get();y.scale(-C,f);let p=d.get();y.scale(-h,p),n.vsub(r,a.rj),a.rj.vadd(p,a.rj),a.rj.vadd(f,a.rj),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),d.release(f),d.release(p),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);return}for(let f=0;f!==v.length;f++){let p=d.get(),g=d.get();a.vmult(m[v[(f+1)%v.length]],p),a.vmult(m[v[(f+2)%v.length]],g),r.vadd(p,p),r.vadd(g,g);let _=rd;g.vsub(p,_);let y=id;_.unit(y);let b=d.get(),x=d.get();n.vsub(p,x);let S=x.dot(y);y.scale(S,b),b.vadd(p,b);let C=d.get();if(b.vsub(n,C),S>0&&S*S<_.lengthSquared()&&C.lengthSquared()<h*h){if(u)return!0;let a=this.createContactEquation(o,s,e,t,c,l);b.vsub(r,a.rj),b.vsub(n,a.ni),a.ni.normalize(),a.ni.scale(h,a.ri),a.rj.vadd(r,a.rj),a.rj.vsub(s.position,a.rj),a.ri.vadd(n,a.ri),a.ri.vsub(o.position,a.ri),this.result.push(a),this.createFrictionEquationsFromContact(a,this.frictionResult);for(let e=0,t=i.length;e!==t;e++)d.release(i[e]);d.release(p),d.release(g),d.release(b),d.release(C),d.release(x);return}d.release(p),d.release(g),d.release(b),d.release(C),d.release(x)}for(let e=0,t=i.length;e!==t;e++)d.release(i[e])}}}planeConvex(e,t,n,r,i,a,o,s,c,l,u){let d=ef,f=tf;f.set(0,0,1),i.vmult(f,f);let p=0,m=nf;for(let i=0;i!==t.vertices.length;i++)if(d.copy(t.vertices[i]),a.vmult(d,d),r.vadd(d,d),d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l),a=rf;f.scale(f.dot(m),a),d.vsub(a,a),a.vsub(n,i.ri),i.ni.copy(f),d.vsub(r,i.rj),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.vadd(r,i.rj),i.rj.vsub(s.position,i.rj),this.result.push(i),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(i,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}sphereHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=e.radius,p=t.elementSize,m=cp,h=sp;P.pointToLocalFrame(r,a,n,h);let g=Math.floor((h.x-f)/p)-1,_=Math.ceil((h.x+f)/p)+1,v=Math.floor((h.y-f)/p)-1,y=Math.ceil((h.y+f)/p)+1;if(_<0||y<0||g>d.length||v>d[0].length)return;g<0&&(g=0),_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),g>=d.length&&(g=d.length-1),_>=d.length&&(_=d.length-1),y>=d[0].length&&(y=d[0].length-1),v>=d[0].length&&(v=d[0].length-1);let b=[];t.getRectMinMax(g,v,_,y,b);let x=b[0],S=b[1];if(h.z-f>S||h.z+f<x)return;let C=this.result;for(let c=g;c<_;c++)for(let l=v;l<y;l++){let d=C.length,f=!1;if(t.getConvexTrianglePillar(c,l,!1),P.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f||(t.getConvexTrianglePillar(c,l,!0),P.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(f=this.sphereConvex(e,t.pillarConvex,n,m,i,a,o,s,e,t,u)),u&&f))return!0;if(C.length-d>2)return}}boxHeightfield(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexHeightfield(e,t,n,r,i,a,o,s,c,l,u){let d=t.data,f=t.elementSize,p=e.boundingSphereRadius,m=ap,h=op,g=ip;P.pointToLocalFrame(r,a,n,g);let _=Math.floor((g.x-p)/f)-1,v=Math.ceil((g.x+p)/f)+1,y=Math.floor((g.y-p)/f)-1,b=Math.ceil((g.y+p)/f)+1;if(v<0||b<0||_>d.length||y>d[0].length)return;_<0&&(_=0),v<0&&(v=0),y<0&&(y=0),b<0&&(b=0),_>=d.length&&(_=d.length-1),v>=d.length&&(v=d.length-1),b>=d[0].length&&(b=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);let x=[];t.getRectMinMax(_,y,v,b,x);let S=x[0],C=x[1];if(!(g.z-p>C||g.z+p<S))for(let c=_;c<v;c++)for(let l=y;l<b;l++){let d=!1;if(t.getConvexTrianglePillar(c,l,!1),P.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d||(t.getConvexTrianglePillar(c,l,!0),P.pointToWorldFrame(r,a,t.pillarOffset,m),n.distanceTo(m)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(d=this.convexConvex(e,t.pillarConvex,n,m,i,a,o,s,null,null,u,h,null)),u&&d))return!0}}sphereParticle(e,t,n,r,i,a,o,s,c,l,u){let d=uf;if(d.set(0,0,1),r.vsub(n,d),d.lengthSquared()<=e.radius*e.radius){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);d.normalize(),n.rj.copy(d),n.rj.scale(e.radius,n.rj),n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}planeParticle(e,t,n,r,i,a,o,s,c,l,u){let d=sf;d.set(0,0,1),o.quaternion.vmult(d,d);let f=cf;if(r.vsub(o.position,f),d.dot(f)<=0){if(u)return!0;let n=this.createContactEquation(s,o,t,e,c,l);n.ni.copy(d),n.ni.negate(n.ni),n.ri.set(0,0,0);let i=lf;d.scale(d.dot(r),i),r.vsub(i,i),n.rj.copy(i),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}boxParticle(e,t,n,r,i,a,o,s,c,l,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,r,i,a,o,s,e,t,u)}convexParticle(e,t,n,r,i,a,o,s,c,l,u){let d=-1,f=tp,p=rp,m=null,h=ep;if(h.copy(r),h.vsub(n,h),i.conjugate(df),df.vmult(h,h),e.pointIsInside(h)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,i),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(i);for(let t=0,n=e.faces.length;t!==n;t++){let n=[e.worldVertices[e.faces[t][0]]],i=e.worldFaceNormals[t];r.vsub(n[0],np);let a=-i.dot(np);if(m===null||Math.abs(a)<Math.abs(m)){if(u)return!0;m=a,d=t,f.copy(i)}}if(d!==-1){let i=this.createContactEquation(s,o,t,e,c,l);f.scale(m,p),p.vadd(r,p),p.vsub(n,p),i.rj.copy(p),f.negate(i.ni),i.ri.set(0,0,0);let a=i.ri,u=i.rj;a.vadd(r,a),a.vsub(s.position,a),u.vadd(n,u),u.vsub(o.position,u),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}else console.warn(`Point found inside convex, but did not find penetrating face!`)}}heightfieldCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexHeightfield(t,e,r,n,a,i,s,o,c,l,u)}particleCylinder(e,t,n,r,i,a,o,s,c,l,u){return this.convexParticle(t,e,r,n,a,i,s,o,c,l,u)}sphereTrimesh(e,t,n,r,i,a,o,s,c,l,u){let d=el,f=tl,p=nl,m=rl,h=il,g=al,_=ll,v=dc,y=lc,b=ul;P.pointToLocalFrame(r,a,n,h);let x=e.radius;_.lowerBound.set(h.x-x,h.y-x,h.z-x),_.upperBound.set(h.x+x,h.y+x,h.z+x),t.getTrianglesInAABB(_,b);let S=uc,C=e.radius*e.radius;for(let i=0;i<b.length;i++)for(let d=0;d<3;d++)if(t.getVertex(t.indices[b[i]*3+d],S),S.vsub(h,y),y.lengthSquared()<=C){if(v.copy(S),P.pointToWorldFrame(r,a,v,S),S.vsub(n,y),u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);i.ni.copy(y),i.ni.normalize(),i.ri.copy(i.ni),i.ri.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),i.rj.copy(S),i.rj.vsub(s.position,i.rj),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}for(let i=0;i<b.length;i++)for(let _=0;_<3;_++){t.getVertex(t.indices[b[i]*3+_],d),t.getVertex(t.indices[b[i]*3+(_+1)%3],f),f.vsub(d,p),h.vsub(f,g);let v=g.dot(p);h.vsub(d,g);let y=g.dot(p);if(y>0&&v<0&&(h.vsub(d,g),m.copy(p),m.normalize(),y=g.dot(m),m.scale(y,g),g.vadd(d,g),g.distanceTo(h)<e.radius)){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),P.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),P.vectorToWorldFrame(a,i.ni,i.ni),P.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}let w=ol,T=sl,E=cl,D=cc;for(let i=0,d=b.length;i!==d;i++){t.getTriangleVertices(b[i],w,T,E),t.getNormal(b[i],D),h.vsub(w,g);let d=g.dot(D);if(D.scale(d,g),h.vsub(g,g),d=g.distanceTo(h),R.pointInTriangle(g,w,T,E)&&d<e.radius){if(u)return!0;let i=this.createContactEquation(o,s,e,t,c,l);g.vsub(h,i.ni),i.ni.normalize(),i.ni.scale(e.radius,i.ri),i.ri.vadd(n,i.ri),i.ri.vsub(o.position,i.ri),P.pointToWorldFrame(r,a,g,g),g.vsub(s.position,i.rj),P.vectorToWorldFrame(a,i.ni,i.ni),P.vectorToWorldFrame(a,i.ri,i.ri),this.result.push(i),this.createFrictionEquationsFromContact(i,this.frictionResult)}}b.length=0}planeTrimesh(e,t,n,r,i,a,o,s,c,l,u){let d=new A,f=ac;f.set(0,0,1),i.vmult(f,f);for(let i=0;i<t.vertices.length/3;i++){t.getVertex(i,d);let p=new A;p.copy(d),P.pointToWorldFrame(r,a,p,d);let m=oc;if(d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let n=this.createContactEquation(o,s,e,t,c,l);n.ni.copy(f);let r=sc;f.scale(m.dot(f),r),d.vsub(r,r),n.ri.copy(r),n.ri.vsub(o.position,n.ri),n.rj.copy(d),n.rj.vsub(s.position,n.rj),this.result.push(n),this.createFrictionEquationsFromContact(n,this.frictionResult)}}}};const K=new A,q=new A,J=new A,tc=new A,nc=new A,rc=new M,ic=new M,ac=new A,oc=new A,sc=new A,cc=new A,lc=new A;new A;const uc=new A,dc=new A,el=new A,tl=new A,nl=new A,rl=new A,il=new A,al=new A,ol=new A,sl=new A,cl=new A,ll=new j,ul=[],dl=new A,eu=new A,tu=new A,nu=new A,ru=new A;function iu(e,t,n){let r=null,i=e.length;for(let a=0;a!==i;a++){let o=e[a],s=tu;e[(a+1)%i].vsub(o,s);let c=nu;s.cross(t,c);let l=ru;n.vsub(o,l);let u=c.dot(l);if(r===null||u>0&&r===!0||u<=0&&r===!1)r===null&&(r=u>0);else return!1}return!0}const au=new A,ou=new A,su=new A,cu=new A,lu=[new A,new A,new A,new A,new A,new A],uu=new A,du=new A,ed=new A,td=new A,nd=new A,rd=new A,id=new A,ad=new A,od=new A,sd=new A,cd=new A,ld=new A,ud=new A,dd=new A;new A,new A;const ef=new A,tf=new A,nf=new A,rf=new A,af=new A,of=new A,sf=new A,cf=new A,lf=new A,uf=new A,df=new M,ep=new A;new A;const tp=new A,np=new A,rp=new A,ip=new A,ap=new A,op=[0],sp=new A,cp=new A;var lp=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),r=this.current,i=0;for(;n>r[i];)i++;if(n!==r[i]){for(let e=r.length-1;e>=i;e--)r[e+1]=r[e];r[i]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,r=this.previous,i=n.length,a=r.length,o=0;for(let t=0;t<i;t++){let i=n[t];for(;i>r[o];)o++;i===r[o]||up(e,i)}o=0;for(let e=0;e<a;e++){let i=r[e];for(;i>n[o];)o++;n[o]===i||up(t,i)}}};function up(e,t){e.push((t&0xffff0000)>>16,t&65535)}const dp=(e,t)=>e<t?`${e}-${t}`:`${t}-${e}`;var em=class{constructor(){this.data={keys:[]}}get(e,t){let n=dp(e,t);return this.data[n]}set(e,t,n){let r=dp(e,t);this.get(e,t)||this.data.keys.push(r),this.data[r]=n}delete(e,t){let n=dp(e,t),r=this.data.keys.indexOf(n);r!==-1&&this.data.keys.splice(r,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},tm=class extends le{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip===void 0?0:e.quatNormalizeSkip,this.quatNormalizeFast=e.quatNormalizeFast!==void 0&&e.quatNormalizeFast,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new A,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new A,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase===void 0?new rr:e.broadphase,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver===void 0?new os:e.solver,this.constraints=[],this.narrowphase=new ec(this),this.collisionMatrix=new ce,this.collisionMatrixPrevious=new ce,this.bodyOverlapKeeper=new lp,this.shapeOverlapKeeper=new lp,this.contactmaterials=[],this.contactMaterialTable=new em,this.defaultMaterial=new rs(`default`),this.defaultContactMaterial=new ns(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:`addBody`,body:null},this.removeBodyEvent={type:`removeBody`,body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof ir?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,r){return n===void 0&&(n={}),n.mode=R.ALL,n.from=e,n.to=t,n.callback=r,nm.intersectWorld(this,n)}raycastAny(e,t,n,r){return n===void 0&&(n={}),n.mode=R.ANY,n.from=e,n.to=t,n.result=r,nm.intersectWorld(this,n)}raycastClosest(e,t,n,r){return n===void 0&&(n={}),n.mode=R.CLOSEST,n.from=e,n.to=t,n.result=r,nm.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof L&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,r=n.indexOf(e);if(r!==-1){n.splice(r,1);for(let e=0;e!==n.length;e++)n[e].index=e;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let r=t[n].shapes;for(let t=0;t<r.length;t++){let n=r[t];if(n.id===e)return n}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Y.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let r=n-this.lastCallTime;this.step(e,r,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let r=Y.now(),i=0;for(;this.accumulator>=e&&i<n&&(this.internalStep(e),this.accumulator-=e,i++,!(Y.now()-r>e*1e3)););this.accumulator%=e;let a=this.accumulator/e;for(let e=0;e!==this.bodies.length;e++){let t=this.bodies[e];t.previousPosition.lerp(t.position,a,t.interpolatedPosition),t.previousQuaternion.slerp(t.quaternion,a,t.interpolatedQuaternion),t.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=cm,r=lm,i=this.bodies.length,a=this.bodies,o=this.solver,s=this.gravity,c=this.doProfiling,l=this.profile,u=L.DYNAMIC,d=-1/0,f=this.constraints,p=sm;s.length();let m=s.x,h=s.y,g=s.z,_=0;for(c&&(d=Y.now()),_=0;_!==i;_++){let e=a[_];if(e.type===u){let t=e.force,n=e.mass;t.x+=n*m,t.y+=n*h,t.z+=n*g}}for(let e=0,t=this.subsystems.length;e!==t;e++)this.subsystems[e].update();c&&(d=Y.now()),n.length=0,r.length=0,this.broadphase.collisionPairs(this,n,r),c&&(l.broadphase=Y.now()-d);let v=f.length;for(_=0;_!==v;_++){let e=f[_];if(!e.collideConnected)for(let t=n.length-1;t>=0;--t)(e.bodyA===n[t]&&e.bodyB===r[t]||e.bodyB===n[t]&&e.bodyA===r[t])&&(n.splice(t,1),r.splice(t,1))}this.collisionMatrixTick(),c&&(d=Y.now());let y=om,b=t.length;for(_=0;_!==b;_++)y.push(t[_]);t.length=0;let x=this.frictionEquations.length;for(_=0;_!==x;_++)p.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,r,this,t,y,this.frictionEquations,p),c&&(l.narrowphase=Y.now()-d),c&&(d=Y.now()),_=0;_<this.frictionEquations.length;_++)o.addEquation(this.frictionEquations[_]);let S=t.length;for(let e=0;e!==S;e++){let n=t[e],r=n.bi,i=n.bj,a=n.si,s=n.sj,c;c=r.material&&i.material&&this.getContactMaterial(r.material,i.material)||this.defaultContactMaterial,c.friction,r.material&&i.material&&(r.material.friction>=0&&i.material.friction>=0&&r.material.friction*i.material.friction,r.material.restitution>=0&&i.material.restitution>=0&&(n.restitution=r.material.restitution*i.material.restitution)),o.addEquation(n),r.allowSleep&&r.type===L.DYNAMIC&&r.sleepState===L.SLEEPING&&i.sleepState===L.AWAKE&&i.type!==L.STATIC&&i.velocity.lengthSquared()+i.angularVelocity.lengthSquared()>=i.sleepSpeedLimit**2*2&&(r.wakeUpAfterNarrowphase=!0),i.allowSleep&&i.type===L.DYNAMIC&&i.sleepState===L.SLEEPING&&r.sleepState===L.AWAKE&&r.type!==L.STATIC&&r.velocity.lengthSquared()+r.angularVelocity.lengthSquared()>=r.sleepSpeedLimit**2*2&&(i.wakeUpAfterNarrowphase=!0),this.collisionMatrix.set(r,i,!0),this.collisionMatrixPrevious.get(r,i)||(am.body=i,am.contact=n,r.dispatchEvent(am),am.body=r,i.dispatchEvent(am)),this.bodyOverlapKeeper.set(r.id,i.id),this.shapeOverlapKeeper.set(a.id,s.id)}for(this.emitContactEvents(),c&&(l.makeContactConstraints=Y.now()-d,d=Y.now()),_=0;_!==i;_++){let e=a[_];e.wakeUpAfterNarrowphase&&=(e.wakeUp(),!1)}for(v=f.length,_=0;_!==v;_++){let e=f[_];e.update();for(let t=0,n=e.equations.length;t!==n;t++){let n=e.equations[t];o.addEquation(n)}}o.solve(e,this),c&&(l.solve=Y.now()-d),o.removeAllEquations();let C=Math.pow;for(_=0;_!==i;_++){let t=a[_];if(t.type&u){let n=C(1-t.linearDamping,e),r=t.velocity;r.scale(n,r);let i=t.angularVelocity;if(i){let n=C(1-t.angularDamping,e);i.scale(n,i)}}}this.dispatchEvent(im),c&&(d=Y.now());let w=this.stepnumber%(this.quatNormalizeSkip+1)===0,T=this.quatNormalizeFast;for(_=0;_!==i;_++)a[_].integrate(e,w,T);this.clearForces(),this.broadphase.dirty=!0,c&&(l.integrate=Y.now()-d),this.stepnumber+=1,this.dispatchEvent(rm);let E=!0;if(this.allowSleep)for(E=!1,_=0;_!==i;_++){let e=a[_];e.sleepTick(this.time),e.sleepState!==L.SLEEPING&&(E=!0)}this.hasActiveBodies=E}emitContactEvents(){let e=this.hasAnyEventListener(`beginContact`),t=this.hasAnyEventListener(`endContact`);if((e||t)&&this.bodyOverlapKeeper.getDiff(X,Z),e){for(let e=0,t=X.length;e<t;e+=2)um.bodyA=this.getBodyById(X[e]),um.bodyB=this.getBodyById(X[e+1]),this.dispatchEvent(um);um.bodyA=um.bodyB=null}if(t){for(let e=0,t=Z.length;e<t;e+=2)dm.bodyA=this.getBodyById(Z[e]),dm.bodyB=this.getBodyById(Z[e+1]),this.dispatchEvent(dm);dm.bodyA=dm.bodyB=null}X.length=Z.length=0;let n=this.hasAnyEventListener(`beginShapeContact`),r=this.hasAnyEventListener(`endShapeContact`);if((n||r)&&this.shapeOverlapKeeper.getDiff(X,Z),n){for(let e=0,t=X.length;e<t;e+=2){let t=this.getShapeById(X[e]),n=this.getShapeById(X[e+1]);Q.shapeA=t,Q.shapeB=n,t&&(Q.bodyA=t.body),n&&(Q.bodyB=n.body),this.dispatchEvent(Q)}Q.bodyA=Q.bodyB=Q.shapeA=Q.shapeB=null}if(r){for(let e=0,t=Z.length;e<t;e+=2){let t=this.getShapeById(Z[e]),n=this.getShapeById(Z[e+1]);$.shapeA=t,$.shapeB=n,t&&($.bodyA=t.body),n&&($.bodyB=n.body),this.dispatchEvent($)}$.bodyA=$.bodyB=$.shapeA=$.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let t=e[n];t.force,t.torque,t.force.set(0,0,0),t.torque.set(0,0,0)}}};new j;const nm=new R,Y=globalThis.performance||{};if(!Y.now){let e=Date.now();Y.timing&&Y.timing.navigationStart&&(e=Y.timing.navigationStart),Y.now=()=>Date.now()-e}new A;const rm={type:`postStep`},im={type:`preStep`},am={type:L.COLLIDE_EVENT_NAME,body:null,contact:null},om=[],sm=[],cm=[],lm=[],X=[],Z=[],um={type:`beginContact`,bodyA:null,bodyB:null},dm={type:`endContact`,bodyA:null,bodyB:null},Q={type:`beginShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null},$={type:`endShapeContact`,bodyA:null,bodyB:null,shapeA:null,shapeB:null};function eh(e,t,n){let r=new tm({gravity:new A(0,-46,0)});r.allowSleep=!1,r.solver.iterations=12;let i=new rs(`wood`),a=new rs(`bone`);r.addContactMaterial(new ns(i,a,{friction:.22,restitution:.42})),r.addContactMaterial(new ns(a,a,{friction:.12,restitution:.5}));let o=t?1:-1,s=(e,t,n,a,o,s)=>{let c=new L({mass:0,material:i,shape:new st(new A(e/2,t/2,n/2))});c.position.set(a,o,s),r.addBody(c)},c=new L({mass:0,material:i,shape:new is});c.quaternion.setFromEuler(-Math.PI/2,0,0),r.addBody(c);let l=o*7.86/2;s(1,8,y+2,o*(.58-.5),4,0),s(1,8,y+2,o*7.78,4,0),s(8.7,8,1,l,4,y/2+.5),s(8.7,8,1,l,4,-y/2-.5);for(let t=0;t<12;t++){let n=ee(t);if(Math.sign(n)===o)for(let r of[1,-1]){let i=e[t+(r>0?0:12)];if(!i)continue;let a=Math.min(x,i)*1.005,o=Math.ceil(i/x)*.3;s(.98,o,a,n,o/2,r*(y/2-.06-a/2))}}let u=[],d=0,f=[0,1].map(e=>{let t=new L({mass:1,material:a,shape:new st(new A(.39,.39,.39)),linearDamping:.12,angularDamping:.2});return t.position.set(o*(6.28-e*.95),2.5+e*.4+n()*.3,o*(3.6-e*.7+n()*.4)),t.velocity.set(-o*(6.5+n()*3.5),.5+n()*1.5,-o*(8.5+n()*3)),t.angularVelocity.set((n()-.5)*38,(n()-.5)*26,(n()-.5)*38),t.quaternion.setFromEuler(n()*6.3,n()*6.3,n()*6.3),t.addEventListener(`collide`,e=>{let t=Math.abs(e.contact.getImpactVelocityAlongNormal());t>.9&&u.push([d,Math.min(1,t/14)])}),r.addBody(t),t}),p=/* @__PURE__ */ new Float32Array(2380),m=0;for(;d<170&&(f.forEach((e,t)=>{p.set([e.position.x,e.position.y,e.position.z,e.quaternion.x,e.quaternion.y,e.quaternion.z,e.quaternion.w],d*14+t*7)}),!((m=f.every(e=>e.velocity.lengthSquared()<.02&&e.angularVelocity.lengthSquared()<.05)?m+1:0)>3));d++)for(let e=0;e<3;e++)r.step(1/60/3);if(d>=170)return null;for(let e of f){if(Math.abs(e.position.y-.39)>.03)return null;let t=[new A(1,0,0),new A(0,1,0),new A(0,0,1)].map(t=>Math.abs(e.quaternion.vmult(t).y));if(Math.max(...t)<.998)return null}return{frames:p.slice(0,(d+1)*14),count:d+1,knocks:u}}function th(e,t,n=Math.random){for(let r=0;r<12;r++){let r=eh(e,t,n);if(r)return r}return null}let nh=null;function rh(e){switch(e.t){case`init`:return nh=new _(e.weights),!0;case`choose`:var t;return((t=nh.choose(e.pos,e.side,e.dice,e.rules,e.stakes,e.level))==null?void 0:t.steps)??null;case`cube`:return e.what===`offer`?nh.offers(e.state):nh.accepts(e.state);case`throw`:return k(e.shape),th(e.stacks,e.near)}}self.onmessage=e=>{let t=e.data.id;try{let n=rh(e.data),r=n&&typeof n==`object`&&`frames`in n?[n.frames.buffer]:[];self.postMessage({id:t,r:n},r)}catch(e){self.postMessage({id:t,error:String(e)})}};',pS=typeof self<`u`&&self.Blob&&new Blob([`URL.revokeObjectURL(import.meta.url);`,fS],{type:`text/javascript;charset=utf-8`});function mS(e){let t;try{if(!(t=pS&&(self.URL||self.webkitURL).createObjectURL(pS)))throw``;let n=new Worker(t,{type:`module`,name:e==null?void 0:e.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(fS),{type:`module`,name:e==null?void 0:e.name})}}var hS=new URL(`weights-Bde_LkKV.bin`,import.meta.url).href,gS=class{constructor(){W(this,`worker`,new mS),W(this,`waiting`,new Map),W(this,`n`,0),this.worker.onmessage=e=>{let t=this.waiting.get(e.data.id);this.waiting.delete(e.data.id),e.data.error?t==null||t.no(Error(e.data.error)):t==null||t.ok(e.data.r)}}ask(e,t=[]){let n=++this.n;return new Promise((r,i)=>{this.waiting.set(n,{ok:r,no:i}),this.worker.postMessage({id:n,...e},t)})}async init(){let e=await(await fetch(hS)).arrayBuffer();await this.ask({t:`init`,weights:e},[e])}choose(e,t,n,r,i,a){return this.ask({t:`choose`,pos:e,side:t,dice:n,rules:{noHitRun:r.noHitRun},stakes:i,level:a})}offers(e){return this.ask({t:`cube`,state:e,what:`offer`})}accepts(e){return this.ask({t:`cube`,state:e,what:`accept`})}throwDice(e,t,n){return this.ask({t:`throw`,stacks:e,near:t,shape:n})}},_S=(e,t,n)=>{let r=[];for(let i=0;i<16;i++){let a=i*Math.PI/8,o=i%2?n*.765:n;r.push(`${(e+o*Math.sin(a)).toFixed(1)},${(t-o*Math.cos(a)).toFixed(1)}`)}return r.join(` `)};function vS(e,t,n){let[,r,i]=fr[e].chip,a=``,o=Math.round(t/11),s=t/o;for(let e=0;e<o;e++)for(let t of[0,1]){let o=e*s,c=t?n:0,l=t?n*.56:n*.44;a+=`<path d="M${(o+.7).toFixed(1)} ${c}H${(o+s-.7).toFixed(1)}L${(o+s/2).toFixed(1)} ${l.toFixed(1)}z" fill="${(e+t)%2?r:i}"/>`}return a}var yS=e=>{let[t,,,n]=fr[e].chip;return l5(`<svg viewBox="0 0 66 48"><rect width="66" height="48" fill="${t}"/>${vS(e,66,48)}<rect x="1" y="1" width="64" height="46" rx="4" fill="none" stroke="${n}" stroke-width="2"/></svg>`,`chip`)},bS=e=>{let[t,n]=pr[e].chip;return l5(`<svg viewBox="0 0 66 48"><rect width="66" height="48" fill="${t}"/><g fill="none" stroke="${n}" stroke-width="1.5">${[[16,24],[50,24],[33,7],[33,41]].map(([e,t])=>`<polygon points="${_S(e,t,12)}"/>`).join(``)}</g></svg>`,`chip`)},xS=(e,t,n,r)=>{let{body:i,mark:a}=Cr[e];return`<circle cx="${t}" cy="${n}" r="${r}" fill="${i}" stroke="rgba(0,0,0,.35)" stroke-width="1"/><circle cx="${t}" cy="${n}" r="${r*.68}" fill="none" stroke="${a}" stroke-width="${r*.08}"/><polygon points="${_S(t,n,r*.42)}" fill="${a}"/>`},SS=e=>l5(`<svg viewBox="0 0 48 48">${xS(e,24,24,21)}</svg>`,`chip`),CS=e=>{let{body:t,mark:n}=wr[e];return l5(`<svg viewBox="0 0 48 48"><rect x="4" y="4" width="40" height="40" rx="9" fill="${t}" stroke="rgba(0,0,0,.35)"/><g fill="${n}">${[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]].map(([e,t])=>`<circle cx="${24+e*9.5}" cy="${24+t*9.5}" r="3.6"/>`).join(``)}</g></svg>`,`chip`)},wS=e=>{let[t,,,n]=fr[e.board].chip,[r]=pr[e.table].chip;return l5(`<svg viewBox="0 0 108 72"><rect width="108" height="72" fill="${r}"/><g transform="translate(10 7)"><rect width="88" height="58" rx="3" fill="${t}"/>${vS(e.board,88,58)}<rect x=".8" y=".8" width="86.4" height="56.4" rx="3" fill="none" stroke="${n}" stroke-width="2"/><path d="M44 0v58" stroke="${n}" stroke-width="2"/></g>${xS(e.checkers[0],36,48,11)}${xS(e.checkers[1],72,24,11)}</svg>`,`chip`)},TS=[[`theme`,`تم آماده`],[`board`,`تخته`],[`table`,`میز`],[`mine`,`مهره من`],[`theirs`,`مهره حریف`],[`dice`,`تاس`]],ES=e=>Object.keys(e),eC={bone:`wine`,wine:`bone`,snow:`coal`,coal:`snow`,lajvard:`bone`,turq:`bone`,gold:`shabagh`,marmar:`siah`,siah:`marmar`,cyan:`pink`,pink:`cyan`,yaghut:`almas`,zomorod:`sadaf`,almas:`shabrang`,shabrang:`almas`,noghre:`siahghalam`,siahghalam:`noghre`,shabagh:`gold`,firuze:`aghigh`,aghigh:`noghre`,sadaf:`yaghut`},tC=3,nC=8,rC=4,iC=[9e3,17e3],aC=class{constructor(e){W(this,`routes`,void 0),W(this,`live`,new Map),W(this,`timer`,void 0),W(this,`widened`,Date.now()),W(this,`short`,0),W(this,`lean`,!1),W(this,`onData`,()=>{}),W(this,`onChange`,()=>{}),this.routes=e,this.open(nC),this.timer=setInterval(()=>this.tend(),1e3)}get count(){let e=0;for(let t of this.live.values())t.state===`open`&&e++;return e}get names(){return[...this.live.values()].map(e=>({name:e.name,open:e.state===`open`}))}open(e){for(let t=0;t<this.routes.length&&e>0;t++){if(this.live.has(t))continue;e--;let n=this.routes[t]();this.live.set(t,n),n.onData=(e,t)=>this.onData(e,t),n.onState=()=>this.onChange(),n.start()}}tend(){let e=Date.now(),t=[...this.live.entries()].filter(([,e])=>e.state===`open`),n=t.filter(([,t])=>e-t.heard<4e4);if(!this.lean&&n.length>=tC&&t.length>tC){let e=new Set(n.sort((e,t)=>e[0]-t[0]).slice(0,tC).map(([e])=>e));for(let[t,n]of[...this.live])e.has(t)||(n.onState=()=>{},n.close(),this.live.delete(t));this.lean=!0,this.short=0,this.onChange()}let r=Math.max(0,...[...this.live.values()].map(e=>e.heard));if(e-Math.max(r,this.widened)>iC[+!!r]&&this.live.size<this.routes.length&&(this.widened=e,this.lean=!1,this.open(rC)),t.length>=2)this.short=0;else if(++this.short>=6){this.short=0,this.lean=!1;for(let[e,t]of[...this.live])t.state===`closed`&&this.live.delete(e);this.open(rC)}}send(e){for(let t of this.live.values())t.send(e)}nudge(){for(let e of this.live.values())e.nudge()}close(){clearInterval(this.timer);for(let e of this.live.values())e.onState=()=>{},e.close();this.live.clear()}},oC=2592e5,sC=()=>{let e=ei(`room`,null);return e&&e.v===1&&Date.now()-e.at<oC&&(e.foe||(e.key??``)===p7.key)?e:null},cC=e=>i5(e.replace(/(\d{4})(?=\d)/g,`$1 `)),lC=class{constructor(){W(this,`room`,null),W(this,`lines`,null),W(this,`sheet`,null),W(this,`timer`,void 0),W(this,`quiet`,0),W(this,`status`,null),W(this,`onPlay`,()=>{}),W(this,`onNotice`,()=>{}),W(this,`onSay`,()=>{}),W(this,`onClip`,()=>{}),W(this,`onAgain`,()=>{}),W(this,`onGiveUp`,()=>{}),W(this,`onFoul`,()=>{}),W(this,`onLeft`,()=>{})}me(){return{name:C9()===`تو`?`دوست`:C9(),avatar:G.avatar}}async sure(e){await Promise.race([p7.learn(3e4),new Promise(e=>setTimeout(e,2500))]),p7.closed?this.onLeft():e()}start(){p7.learn(3e4);let e=new y7({title:`بازی با دوست`,mark:`globe`,onClose:()=>this.onLeft()},$(`p`,{},`یکی از شما اتاق می‌سازد و پیوندش را برای دیگری می‌فرستد. فرقی نمی‌کند کدام‌تان آیفون دارد و کدام اندروید.`),S9(`اسمت`),w9(),$(`div`,{class:`stack`},S7(`اتاق می‌سازم`,`wide`,()=>{e.shut(),this.rules()},`plus`),S7(`کد یا پیوند دارم`,`dark wide`,()=>{e.shut(),this.askCode()},`key`)))}rules(){let e=new y7({title:`اتاق تازه`,mark:`dice`,onClose:()=>this.onLeft()},S9(`مسابقه تا چند امتیاز؟`),x7([[1,`۱`],[3,`۳`],[5,`۵`],[7,`۷`]],G.target,e=>ri({target:e})),uC(),S7(`ساختن اتاق`,`wide`,()=>{e.shut();let{target:t,noHitRun:n,tripleMars:r,cube:i}=G,a={target:t,noHitRun:n,tripleMars:r,cube:i&&t>1};this.sure(()=>this.enter(cr(function(){let e=``;for(;e.length<8;)for(let t of bn(12))t<250&&e.length<8&&(e+=t%10);return e}(),this.me(),a,p7.key)))},`check`))}askCode(){let e=$(`input`,{type:`text`,class:`code`,inputmode:`numeric`,autocomplete:`off`,enterkeyhint:`go`,placeholder:`۰۰۰۰ ۰۰۰۰`,"aria-label":`کد اتاق`}),t=S7(`ورود به اتاق`,`wide`,()=>{let t=xn(e.value.replace(/^.*#/,``));t.length===8&&(n.shut(),this.join(t))},`check`);t.disabled=!0,e.addEventListener(`input`,()=>{let n=xn(e.value.replace(/^.*#/,``)).slice(0,8);e.value=cC(n),t.disabled=n.length!==8}),e.addEventListener(`keydown`,e=>{e.key===`Enter`&&t.click()});let n=new y7({title:`کد اتاق`,mark:`key`,onClose:()=>this.onLeft()},$(`p`,{},`هشت رقمی را که دوستت فرستاده بنویس.`),e,t);e.focus()}invited(e){p7.learn(3e4);let t=new y7({title:`دعوت به بازی`,mark:`globe`,onClose:()=>this.onLeft()},$(`p`,{},`دوستت منتظر توست. اسمت را بنویس و وارد شو.`),w9(),S7(`شروع بازی`,`wide`,()=>{t.shut(),this.join(e)},`play`))}join(e){this.sure(()=>this.enter(lr(e,this.me(),p7.key)))}enter(e){this.drop(),e.v===1&&(e.me=this.me()),ti(`where`,`room`);let t=new dr(e=>this.lines=new aC(ss(e.topic)),e);this.room=t,t.save=e=>ti(`room`,e),t.onStart=()=>this.play(),t.onSay=e=>this.onSay(e),t.onClip=e=>this.onClip(e),t.onAgain=()=>this.onAgain(),t.onGiveUp=e=>this.onGiveUp(e),t.onFoul=e=>this.onFoul(e),t.onRefused=()=>{this.room!==t||t.playing||(this.leave(),this.full())},ti(`room`,e),this.timer=setInterval(()=>this.watch(),700),t.playing?this.play():e.cfg?this.waiting(e.code):this.searching(e.code)}play(){var e;(e=this.sheet)==null||e.shut(),this.sheet=null,this.status=null,this.quiet=0,this.onPlay(this.room)}waiting(e){let t=function(e){let t=ls();return t&&`${t}#${e}`}(e),n=`بیا تخته نرد بازی کنیم!
${t?`این پیوند را باز کن:
${t}

`:`در برنامه تخته نرد، «بازی با دوست از راه دور» و بعد «کد یا پیوند دارم» را بزن.
`}کد اتاق: ${cC(e)}${p7.key?`
اگر بازی رمز خواست، از خودم بپرس.`:``}`,r=S7(`کپی دعوت`,`dark`,async()=>{let e=await _7.copy(n);r.lastChild.textContent=e?`کپی شد`:`کپی نشد`,setTimeout(()=>r.lastChild.textContent=`کپی دعوت`,1600)},`copy`);this.status=$(`div`,{class:`wait`,role:`status`},`منتظر دوستت…`),this.sheet=new y7({title:`اتاق آماده است`,mark:`globe`,onClose:()=>this.leaveAndTell()},$(`div`,{class:`bigcode`,"aria-label":`کد ${e}`},cC(e)),$(`p`,{},t?`دعوت را در هر پیام‌رسانی برای دوستت بفرست و همین صفحه را باز نگه دار. پیوند را که باز کند، بازی شروع می‌شود.`:`کد را برای دوستت بفرست و همین صفحه را باز نگه دار. کد را که وارد کند، بازی شروع می‌شود.`),$(`div`,{class:`pair`},r,S7(`فرستادن`,``,()=>void this.send(n,r),`share`)),this.status)}async send(e,t){await _7.share(e)||t.click()}searching(e){this.status=$(`div`,{class:`wait`,role:`status`},`در حال پیدا کردن دوستت…`),this.sheet=new y7({title:`ورود به اتاق`,mark:`globe`,onClose:()=>this.leaveAndTell()},$(`div`,{class:`bigcode`},cC(e)),this.status,$(`p`,{class:`late`,hidden:!0},`هنوز کسی در این اتاق نیست. به دوستت بگو بازی را باز کند و کد را با هم مقایسه کنید.${p7.key?` نسخه بازی هر دو گوشی هم باید تازه باشد.`:``}`));let t=this.sheet.body.querySelector(`.late`),n=this.sheet;setTimeout(()=>{this.sheet===n&&(t.hidden=!1)},14e3)}full(){new y7({title:`اتاق پر است`,mark:`globe`,onClose:()=>this.onLeft()},$(`p`,{},`دو نفر در این اتاق بازی می‌کنند. از دوستت بخواه اتاق تازه‌ای بسازد.`))}watch(){var e;let{room:t,lines:n}=this;if(!t||!n)return;let r=n.count;if(!t.playing){if(!this.status)return;let e=t.s.cfg?`منتظر دوستت…`:`در حال پیدا کردن دوستت…`;this.status.textContent=r?e:navigator.onLine===!1?`اینترنت این گوشی قطع است`:`در حال وصل شدن…`;return}let i=((e=t.s.foe)==null?void 0:e.name)??`دوستت`,a=r===0?`اتصال اینترنت قطع شده، دوباره تلاش می‌کنم…`:t.here?null:`${i} الان وصل نیست، بازی منتظرش می‌ماند`;this.quiet=a?this.quiet+1:0,a?this.quiet>4&&this.onNotice(a):this.onNotice(null)}wakeUp(){var e,t;(e=this.lines)==null||e.nudge(),(t=this.room)==null||t.nudge()}sleep(){var e;(e=this.room)==null||e.away()}leaveAndTell(){this.leave(),this.onLeft()}leave(){this.drop(),ti(`room`,null),ti(`where`,``)}pause(){this.drop(),ti(`where`,``)}drop(){var e,t;clearInterval(this.timer),(e=this.sheet)==null||e.shut(),this.sheet=null,this.status=null,(t=this.room)==null||t.close(),this.room=null;let n=this.lines;this.lines=null,n&&setTimeout(()=>n.close(),400)}};function uC(){return $(`div`,{class:`rows`},b7(`سگ‌مارس سه امتیاز دارد`,`اگر خاموش باشد، مثل مارس دو امتیاز است`,G.tripleMars,e=>ri({tripleMars:e})),b7(`زدن و رد شدن در خانه ممنوع`,`مهره‌ای که در خانه خودت می‌زند، در همان نوبت جلوتر نمی‌رود`,G.noHitRun,e=>ri({noHitRun:e})),b7(`دوبل`,`می‌توانی پیشنهاد بدهی امتیاز دست دو برابر شود`,G.cube,e=>ri({cube:e})))}function dC(){let e=ss(Array.from(bn(16),e=>e.toString(16).padStart(2,`0`)).join(``)).map(e=>e()),t=$(`div`,{class:`routes`}),n=$(`div`,{class:`wait`,role:`status`},`در حال امتحان…`),r=bn(24),i=0,a=e.length,o=()=>{n.className=``,n.replaceChildren($(`p`,{},i?`${i5(i)} راه از ${i5(e.length)} راه باز است. همین یک راه هم برای بازی بس است، به شرطی که روی گوشی دوستت هم باز باشد.`:`هیچ راهی باز نیست. اینترنت بین‌الملل را بررسی کن یا با فیلترشکن دوباره امتحان کن.`))};new y7({title:`راه‌های اتصال`,mark:`wifi`,onClose:()=>e.forEach(e=>e.close())},n,t);for(let n of e){let e=$(`span`,{},`…`),s=$(`div`,{},$(`span`,{},n.name),e);t.append(s);let c=0,l=!1,u=(t,r)=>{l||(l=!0,e.textContent=t,r&&(i++,s.className=`ok`),n.close(),--a||o())};n.onState=()=>{n.state!==`open`||c||(c=performance.now(),n.send(r))},n.onData=e=>{e.length===r.length&&e.every((e,t)=>e===r[t])&&u(`${i5(Math.round(performance.now()-c))} هزارم ثانیه`,!0)},n.start(),setTimeout(()=>u(`بسته`,!1),13e3)}e.length||o()}var fC={easy:{name:`نوآموز`,avatar:3},medium:{name:`حریف`,avatar:10},hard:{name:`کهنه‌کار`,avatar:5},master:{name:`استاد`,avatar:14}},pC=[`سلام!`,`چه تاسی!`,`آفرین`,`ای بابا!`,`دمت گرم`,`نوبت توست`,`عجله نکن`,`یک لحظه صبر کن`,`خوش‌شانسی!`,`باید بروم، بعداً ادامه می‌دهیم`],mC=[`😂`,`👏`,`😱`,`😢`,`🔥`,`❤️`],hC=/iPhone|iPad/.test(navigator.userAgent)||/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1,gC=()=>{let e=ei(`match`,null);return e&&e.v===1&&Array.isArray(e.log)?e:null},_C=class{constructor(e,t,n){W(this,`stage`,void 0),W(this,`helper`,void 0),W(this,`ui`,void 0),W(this,`hud`,null),W(this,`game`,null),W(this,`menuEl`,null),W(this,`lookEl`,null),W(this,`result`,null),W(this,`online`,new lC),W(this,`show`,void 0),W(this,`lockedBy`,null),W(this,`clipAt`,[0,0]),this.stage=e,this.helper=t,this.ui=n,y7.host=n,y7.onTap=()=>a9.play(`tap`);let{online:r}=this;r.onPlay=e=>this.playRoom(e),r.onNotice=e=>{var t;return(t=this.hud)==null?void 0:t.setNet(e)},r.onSay=e=>{var t;(t=this.hud)==null||t.say(1,e),a9.play(`tap`)},r.onClip=e=>void this.hearClip(e),this.show=new b5(n,e=>{var t;return((t=this.hud)==null?void 0:t.tile(e))??null},()=>!G.effects),r.onLeft=()=>this.menu(),r.onGiveUp=e=>{var t,n;(t=this.result)==null||t.shut(),(n=this.game)==null||n.reset(e)},r.onFoul=e=>this.foul(e);let{canvas:i}=e,a=e=>t=>{this.game&&!this.lookEl&&e(this.game,t)};i.addEventListener(`pointerdown`,a((e,t)=>{var n;(n=i.setPointerCapture)==null||n.call(i,t.pointerId),e.pointerDown(t)})),i.addEventListener(`pointermove`,a((e,t)=>e.pointerMove(t))),i.addEventListener(`pointerup`,a((e,t)=>e.pointerUp(t))),i.addEventListener(`pointercancel`,a(e=>e.pointerCancel()));for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`])addEventListener(e,()=>{a9.unlock(),(e===`touchend`||e===`click`)&&this.show.wake()},{capture:!0,passive:!0});addEventListener(`resize`,()=>this.layout()),addEventListener(`orientationchange`,()=>setTimeout(()=>this.layout(),250)),document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?(this.show.stopAll(),r.sleep()):(r.wakeUp(),p7.learn(6e4),this.game&&_7.awake(!0),e.invalidate())}),addEventListener(`pagehide`,()=>r.sleep()),addEventListener(`online`,()=>r.wakeUp()),e.onReshape=()=>{var e;return(e=this.game)==null?void 0:e.redraw()},function(e){ni.add(e)}(()=>this.applySettings()),this.applySettings(),this.watchBack(),p7.onChange=()=>{p7.closed?this.menuEl&&this.locked():this.opened()}}locked(){this.lockedBy||=(y7.closeAll(),this.shutMenu(),w7(()=>this.opened()))}opened(){this.lockedBy&&(this.lockedBy.shut(),this.lockedBy=null,this.begin())}applySettings(){var e;this.stage.tweens.speed=G.pace,this.stage.lively=G.effects,(e=this.game)==null||e.redraw()}layout(e=0){let t=innerWidth,n=innerHeight,r=yC(),i=vC;if(this.lookEl){let e=this.lookEl.querySelector(`.panel`).getBoundingClientRect();i=r===`wide`&&e.left>40?{top:10,right:t-e.left+10,bottom:10,left:10}:{top:14,right:6,bottom:n-e.top+10,left:6}}else this.hud&&(this.hud.layout(r),i=this.hud.insets());this.stage.resize(i,r,e)}menu(){var e;if(this.leaveTable(),this.online.pause(),_7.awake(!1),p7.closed)return this.scenery(),this.stage.show(!0,.9),this.locked();p7.learn(6e4);let t=sC(),n=gC(),r=$(`button`,{class:`me`,"aria-label":`بازیکن`,on:{click:()=>function(e){let t=$(`div`,{class:`tiles`});for(let e=0;e<16;e++){let n=$(`button`,{"aria-pressed":String(e===G.avatar),"aria-label":`نشان ${i5(e+1)}`},m5(e));n.addEventListener(`click`,()=>{for(let e of t.children)e.setAttribute(`aria-pressed`,`false`);n.setAttribute(`aria-pressed`,`true`),ri({avatar:e})}),t.append(n)}let n=new y7({title:`بازیکن`,mark:`two`,onClose:e},S9(`اسم`),w9(),S9(`نشان`),t,...T9(`online`,`با دوستان از راه دور`),...T9(`ai`,`با کامپیوتر`),S7(`ذخیره`,`wide`,()=>n.dismiss(),`check`))}(()=>this.menu())}},$(`span`,{},C9()),m5(G.avatar)),i=(e,t,n)=>$(`button`,{class:`round`,"aria-label":t,title:t,on:{click:n}},d5(e)),a=e=>()=>{a9.play(`tap`),e()},o=$(`div`,{class:`menu`},$(`h1`,{},`تخته نرد`),$(`div`,{class:`list`},t?S7(t.foe?`ادامه بازی با ${t.foe.name}`:t.cfg?`برگشت به اتاقی که ساختی`:`برگشت به اتاق دوستت`,``,a(()=>{this.shutMenu(),this.online.enter(t)}),`play`):null,S7(`بازی با دوست از راه دور`,t?`dark`:``,a(()=>{this.shutMenu(),this.online.start()}),`globe`),n?S7(n.kind===`ai`?`ادامه با کامپیوتر`:`ادامه بازی دونفره`,`dark`,a(()=>this.playLocal(n)),`play`):null,S7(`بازی با کامپیوتر`,`dark`,a(()=>this.newAi()),`chip`),S7(`دونفره روی همین گوشی`,`dark`,a(()=>this.newTwo()),`two`)),$(`div`,{class:`foot`},r,i(`palette`,`ظاهر تخته و مهره‌ها`,a(()=>this.look())),i(`gear`,`تنظیمات`,a(()=>this.openSettings())),i(`help`,`راهنما`,a(eS))));(e=this.menuEl)==null||e.remove(),this.menuEl=o,this.ui.prepend(o),this.scenery(),this.stage.show(!0,.9)}scenery(){let e=i();e[6]=3,e[4]=2,e[24]=1,e[18]=1,e[32]=6,e[39]=3,e[36]=1,this.stage.clearMarks(),this.stage.markRecent(0,[]),this.stage.setPosition([e.slice(0,26),e.slice(26)]),this.stage.dice.show(0,[6,5]),this.stage.invalidate()}shutMenu(){let e=this.menuEl;this.menuEl=null,e&&(e.classList.add(`gone`),setTimeout(()=>e.remove(),350))}leaveTable(){var e,t,n;this.show.stopAll(),(e=this.result)==null||e.shut(),this.result=null,(t=this.game)==null||t.close(),this.game=null,(n=this.hud)==null||n.el.remove(),this.hud=null}openSettings(){E9({look:()=>this.look(),check:dC})}look(){var e;this.lookEl||((e=this.menuEl)==null||e.classList.add(`gone`),this.hud&&this.hud.el.classList.add(`gone`),this.lookEl=function(e,t){let n=`theme`,r=$(`div`,{class:`shelf`,role:`listbox`}),i=$(`div`,{class:`tabs`,role:`tablist`}),a=t=>{let n={...G.outfit,...t};ri({outfit:n}),a9.play(`tap`),e(n),c()},o=(e,t)=>{let n=G.outfit.checkers,r=[...n];n[1-e]===t&&(r[1-e]=n[e]),r[e]=t,a({checkers:r})},s=(e,t,n,r,i=!1)=>$(`button`,{class:i?`item wide`:`item`,role:`option`,"aria-selected":String(n),on:{click:r}},e,$(`span`,{},t));function c(){var e;let t=G.outfit,i=r.scrollLeft;c5(r,n===`theme`?Tr.map(e=>s(wS(e),e.name,e.board===t.board&&e.table===t.table&&e.checkers.join()===t.checkers.join()&&e.dice.join()===t.dice.join(),()=>a({board:e.board,table:e.table,checkers:[...e.checkers],dice:[...e.dice]}),!0)):n===`board`?ES(fr).map(e=>s(yS(e),fr[e].name,e===t.board,()=>a({board:e}))):n===`table`?ES(pr).map(e=>s(bS(e),pr[e].name,e===t.table,()=>a({table:e}))):n===`dice`?ES(wr).map(e=>s(CS(e),wr[e].name,e===t.dice[0],()=>a({dice:[e,eC[e]]}))):ES(Cr).map(e=>{let r=n===`mine`?0:1;return s(SS(e),Cr[e].name,e===t.checkers[r],()=>o(r,e))})),r.scrollLeft=i,(e=r.querySelector(`[aria-selected=true]`))==null||e.scrollIntoView({inline:`center`,block:`nearest`})}for(let[e,t]of TS)i.append($(`button`,{role:`tab`,"aria-selected":String(e===n),on:{click:t=>{for(let e of i.children)e.setAttribute(`aria-selected`,`false`);t.currentTarget.setAttribute(`aria-selected`,`true`),n=e,r.scrollLeft=0,c()}}},t));return c(),$(`div`,{class:`look`},$(`div`,{class:`panel`},$(`div`,{class:`head`},d5(`palette`),$(`h2`,{},`ظاهر بازی`),S7(`تمام`,`small`,t,`check`)),i,r))}(e=>void this.dress(e),()=>this.lookDone()),this.ui.append(this.lookEl),this.layout(0),this.stage.show(!1,.8))}lookDone(){var e;if((e=this.lookEl)==null||e.remove(),this.lookEl=null,this.game)this.hud.el.classList.remove(`gone`),this.layout(.6);else{var t;(t=this.menuEl)==null||t.classList.remove(`gone`),this.stage.show(!0,.8)}}async dress(e){var t;(t=this.hud)==null||t.setLooks(e);try{await this.stage.wear(e),CC(G.outfit),this.game||this.stage.dice.show(0,[6,5]),this.stage.invalidate()}catch{new y7({title:`بار نشد`,mark:`palette`},$(`p`,{},`تصویر این ظاهر از اینترنت نرسید. دوباره امتحان کن.`))}}newAi(){let e=new y7({title:`بازی با کامپیوتر`,mark:`chip`},S9(`حریف`),x7([[`easy`,`نوآموز`],[`medium`,`متوسط`],[`hard`,`سخت`],[`master`,`استاد`]],G.level,e=>ri({level:e})),S9(`مسابقه تا چند امتیاز؟`),x7([[1,`۱`],[3,`۳`],[5,`۵`],[7,`۷`]],G.target,e=>ri({target:e})),uC(),S7(`شروع`,`wide`,()=>{e.shut(),this.playLocal({v:1,kind:`ai`,cfg:bC(),level:G.level,near:0,log:[]})},`play`))}newTwo(){let e=new y7({title:`دونفره روی همین گوشی`,mark:`two`},S9(`مسابقه تا چند امتیاز؟`),x7([[1,`۱`],[3,`۳`],[5,`۵`],[7,`۷`]],G.target,e=>ri({target:e})),uC(),S7(`شروع`,`wide`,()=>{e.shut(),this.playLocal({v:1,kind:`two`,cfg:bC(),level:`medium`,near:0,log:[]})},`play`))}playLocal(e){let t=e.kind===`ai`,n=t?fC[e.level]:{name:`بازیکن بالا`,avatar:(G.avatar+9)%16},r={name:t||G.name?C9():`بازیکن پایین`,avatar:G.avatar},i=()=>ti(`match`,e);ti(`where`,`match`),this.table({cfg:e.cfg,near:e.near,players:[r,n],actors:[{kind:`here`},t?{kind:`computer`,level:e.level}:{kind:`here`}],replay:e.log.slice(),onEvent:(t,n,r)=>{e.log=r.slice(),i()},kind:t?`ai`:null,end:()=>{ti(`match`,null),ti(`where`,``)},again:()=>this.playLocal({...e,log:[]})}),i()}playRoom(e){this.shutMenu();let{s:t}=e,n={name:C9(),avatar:G.avatar},r=t.side===0;this.table({cfg:t.cfg,near:t.side,players:r?[n,t.foe]:[t.foe,n],actors:r?[{kind:`here`},{kind:`away`}]:[{kind:`away`},{kind:`here`}],replay:t.log.slice(),onEvent:(t,n,r)=>e.applied(t,n,r),kind:`online`,room:e,end:()=>{},again:()=>e.again()}),setTimeout(()=>{this.online.room===e&&m9.warm()},3e3)}table(e){let t=this.game?0:.9;this.leaveTable(),this.shutMenu();let{near:n,players:r,kind:i,room:a}=e,o=i!==null,s=new C5(G.outfit);this.hud=s,s.setPlayers([r[n],r[1-n]]),s.tools({hint:i!==`online`,talk:i===`online`}),s.onMenu=()=>this.gameMenu(i,a),s.onHint=()=>{var e;(e=this.game)==null||e.hint()},s.onTalk=()=>this.talk(a),this.ui.prepend(s.el),this.stage.dice.hide(),this.layout(0),this.stage.show(!1,t),_7.awake(!0),e.replay.length||a9.phrase(`start`);let c=new uS(this.stage,s,this.helper,{cfg:e.cfg,near:n,players:r,actors:e.actors,link:a,replay:e.replay,onEvent:e.onEvent,onFoul:e=>this.foul(e),onOver:(e,t)=>this.over(e,t,n,r,o,a),onEnd:t=>{e.end(),this.end(t,n,r,i,a,e.again)}});this.game=c,c.run()}over(e,t,n,r,i,a){return a9.phrase(!i||e.winner===n?`game`:`lose`),new Promise(o=>{this.result=new y7({title:rS(e,n,r,i,!1),mark:m5(r[e.winner].avatar),close:!1,low:!0},iS(e),nS(t,n,r),S7(`دست بعد`,`wide`,()=>{var e;(e=this.result)==null||e.shut(),this.result=null,o()},`dice`),a?S7(`پیام و میم`,`dark wide`,()=>this.talk(a),`smile`):null)})}end(e,t,n,r,i,a){var o;let s=e.result,c=s.winner===t;a9.phrase(!r||c?`win`:`lose`),G.haptics&&_7.buzz(`win`);let l=i?`${i.s.code}.${i.s.round}`:``;r&&(!l||ei(`counted`,``)!==l)&&(function(e,t,n){let r=ii(e);r.played++,r.mars+=n,t?(r.won++,r.streak++,r.best=Math.max(r.best,r.streak)):r.streak=0,ti(`record.${e}`,r)}(r,c,c&&(s.kind===`mars`||s.kind===`triple`)?1:0),l&&ti(`counted`,l));let u=$(`div`,{class:`wait`,hidden:!0},`منتظر جواب ${(i==null||(o=i.s.foe)==null?void 0:o.name)??``}…`),d=S7(`یک مسابقه دیگر`,`wide`,()=>{i?(d.hidden=!0,u.hidden=!1):f.shut(),a()},`dice`),f=new y7({title:rS(s,t,n,!!r,!0),mark:m5(n[s.winner].avatar),close:!1,low:!0},iS(s),nS(e,t,n),d,u,i?S7(`پیام و میم`,`dark wide`,()=>this.talk(i),`smile`):null,S7(`منوی اصلی`,`dark wide`,()=>{f.shut(),i&&this.online.leave(),this.menu()},`home`));if(this.result=f,i){let e=()=>{var e;d.hidden||(d.lastChild.textContent=`${((e=i.s.foe)==null?void 0:e.name)??`دوستت`} یک مسابقه دیگر می‌خواهد`)};this.online.onAgain=e,i.s.again[1]&&e(),i.s.again[0]&&(d.hidden=!0,u.hidden=!1)}}foul(e){console.warn(e),this.online.pause(),this.leaveTable();let t=new y7({title:`بازی ادامه پیدا نکرد`,mark:`globe`,onClose:()=>this.menu()},$(`p`,{},e.message===`version`?`نسخه بازی روی دو گوشی یکی نیست. هر دو نفر صفحه را ببندید و دوباره باز کنید.`:`اطلاعات دو گوشی با هم نخواند. اتاق تازه‌ای بسازید.`),S7(`منوی اصلی`,`wide`,()=>t.dismiss(),`home`))}gameMenu(e,t){let n=new y7({title:`منوی بازی`,mark:`menu`},$(`div`,{class:`stack`},S7(`ادامه بازی`,`wide`,()=>n.dismiss(),`play`),S7(`ظاهر تخته و مهره‌ها`,`dark wide`,()=>{n.shut(),this.look()},`palette`),S7(`تنظیمات`,`dark wide`,()=>{n.shut(),this.openSettings()},`gear`),S7(`راهنما`,`dark wide`,()=>{n.shut(),eS()},`help`),S7(`تسلیم در این دست`,`dark wide`,()=>{n.shut(),this.giveUp()},`flag`),S7(`منوی اصلی`,`dark wide`,()=>{var e;n.shut(),t?aS(`خروج از بازی`,`بازی با ${((e=t.s.foe)==null?void 0:e.name)??`دوستت`} نگه داشته می‌شود و از منوی اصلی می‌توانی ادامه‌اش بدهی.`,`خروج`,()=>this.menu(),`می‌مانم`):(ti(`where`,``),this.menu())},`home`)))}giveUp(){let e=this.game;e&&e.state.phase!==`over`&&e.state.phase!==`end`&&aS(`تسلیم`,`این دست را با ${i5(e.state.cube)} امتیاز به حریف می‌دهی؟`,`تسلیم می‌شوم`,()=>e.resign())}talk(e){let t=t=>()=>{var n;a.shut(),e.talk(t),(n=this.hud)==null||n.say(0,t)},n=t=>()=>{a.shut(),this.sendClip(e,t)},r=()=>[$(`div`,{class:`phrases faces`},mC.map(e=>$(`button`,{on:{click:t(e)}},e))),$(`div`,{class:`phrases`},pC.map(e=>$(`button`,{on:{click:t(e)}},e)))],i=$(`div`,{class:`stack`}),a=new y7({title:`پیام`,mark:`smile`}),o=()=>{if(!m9.list.length)return a.set(...r());let e=e=>{ti(`talk`,e),c5(i,e===`words`?r():[$(`div`,{class:`memes`},m9.list.map(e=>$(`button`,{class:e.size?`film`:`voice`,on:{click:n(e)}},e.size?xC(m9.still(e)):$(`span`,{class:`face`},e.face??`🔊`),$(`b`,{},e.name),d5(e.size?`play`:`sound`))),m9.panel?$(`a`,{class:`more`,href:m9.panel,target:`_blank`,rel:`noopener`},d5(`plus`),$(`b`,{},`کم و زیاد کن`)):null),hC?$(`p`,{class:`tip`},`اگر صدا نمی‌آید، آیفون را از حالت بی‌صدا بیرون بیاور.`):null])},t=ei(`talk`,`memes`);e(t),a.set(x7([[`memes`,`میم‌ها`],[`words`,`پیام و شکلک`]],t,e),i)};o();let s=JSON.stringify(m9.list);m9.refresh().then(e=>{JSON.stringify(e)!==s&&o()})}sendClip(e,t){var n,r;let i=Date.now();if(!(i-this.clipAt[0]<1e3)){if(this.clipAt[0]=i,!e.here)return(n=this.hud)==null?void 0:n.toast(`${((r=e.s.foe)==null?void 0:r.name)??`دوستت`} الان وصل نیست`);e.clip(t.id),this.showClip(0,{name:C9(),avatar:G.avatar},t)}}async hearClip(e){let{room:t}=this.online,n=Date.now();if(!t||n-this.clipAt[1]<700)return;this.clipAt[1]=n;let r=await m9.find(e);this.online.room===t&&this.hud&&(r&&G.clips&&document.visibilityState!==`hidden`?this.showClip(1,t.s.foe,r):this.hud.say(1,r?`${r.face??`🎬`} ${r.name}`:`🎬 یک میم فرستاد که این گوشی ندارد`))}showClip(e,t,n){this.show.play(e,{name:n.name,face:n.face,secs:n.secs,size:n.size,still:n.size?m9.still(n):void 0,who:t,mute:n.mute||!G.sound,sound:async()=>{if(!G.sound||n.mute)return null;let e=await m9.sound(n);return e&&a9.voice(e)},film:()=>m9.film(n)})}back(){let e=y7.top;if(this.lockedBy)return!1;if(e)return e.closable&&e.dismiss(),!0;if(this.lookEl)return this.lookDone(),!0;if(this.game){var t;return(t=this.hud)==null||t.onMenu(),!0}return!1}watchBack(){window.onAndroidBack=()=>this.back();let e=()=>history.pushState({in:!0},``);history.replaceState({in:!1},``,location.href),addEventListener(`pointerup`,e,{once:!0}),addEventListener(`popstate`,t=>{var n;this.follow()||(n=t.state)!=null&&n.in||(this.back()?e():history.back())}),addEventListener(`hashchange`,()=>this.follow())}follow(){if(p7.closed)return!1;let e=xn(location.hash);if(!/^#[\d۰-۹٠-٩ -]+$/.test(decodeURIComponent(location.hash))||e.length!==8)return!1;history.replaceState(history.state,``,location.pathname+location.search);let t=sC();if((t==null?void 0:t.code)===e){var n;return((n=this.online.room)==null?void 0:n.s.code)===e||(y7.closeAll(),this.shutMenu(),this.online.enter(t)),!0}let r=()=>{y7.closeAll(),this.leaveTable(),this.shutMenu(),this.scenery(),this.stage.show(!0),this.online.pause(),this.online.invited(e)};return t!=null&&t.foe&&t.log.length?aS(`دعوت تازه`,`بازی نیمه‌کاره‌ات با ${t.foe.name} کنار گذاشته شود؟`,`برو به بازی تازه`,r,`همان بازی`):r(),!0}begin(){if(this.layout(),this.scenery(),this.stage.show(!0),p7.closed)return this.locked();if(this.follow()){!this.online.room&&!y7.top&&this.menu();return}let e=ei(`where`,``),t=sC(),n=gC();if(e===`room`&&t)return this.online.enter(t);if(e===`match`&&n)return this.playLocal(n);this.menu()}get now(){return{game:this.game,online:this.online,stage:this.stage,guestRoom:lr}}},vC={top:20,right:10,bottom:20,left:10},yC=()=>innerWidth>innerHeight*1.05?`wide`:`tall`,bC=()=>{let{target:e,noHitRun:t,tripleMars:n,cube:r}=G;return{target:e,noHitRun:t,tripleMars:n,cube:r&&e>1}};function xC(e){let t=$(`img`,{alt:``,decoding:`async`});return typeof e==`string`?t.src=e:e.then(e=>t.src=e,()=>{}),t}async function SC(){await as(),p7.at(g9());let e=p7.learn();p7.key||await Promise.race([e,new Promise(e=>setTimeout(e,2e3))])}function CC(e){var t;document.documentElement.dataset.board=e.board;let n=getComputedStyle(document.documentElement).getPropertyValue(`--bg`).trim();(t=document.querySelector(`meta[name=theme-color]`))==null||t.setAttribute(`content`,n)}(async function(){Object.assign(window,{begun:!0});let e=document.querySelector(`.boot`),t=e.querySelector(`.bar i`),n=(t,n)=>{c5(e,$(`h1`,{},`تخته نرد`),$(`p`,{},t),n?S7(`دوباره`,``,()=>location.reload(),`turn`):null)},r;CC(G.outfit);try{r=new o5(document.getElementById(`stage`))}catch{return n(`این مرورگر گرافیک سه‌بعدی را باز نمی‌کند. با کروم یا سافاری تازه امتحان کن.`,!1)}r.expect(vC,yC());let i=new gS;try{await Promise.all([r.wear(G.outfit,e=>t.style.width=`${Math.round(e*100)}%`),i.init(),SC(),Promise.race([Promise.all([document.fonts.load(`24px Lalezar`,`تخته`),document.fonts.load(`16px "Vazirmatn Variable"`,`تخته`)]),new Promise(e=>setTimeout(e,2500))])])}catch(e){return console.error(e),n(`بخشی از بازی از اینترنت نرسید.`,!0)}let a=new _C(r,i,document.getElementById(`ui`));r.start(),a.begin(),e.classList.add(`gone`),setTimeout(()=>e.remove(),600),!h7&&`serviceWorker`in navigator&&navigator.serviceWorker.register(`sw.js`).then(()=>navigator.serviceWorker.ready).then(e=>{var t;return(t=e.active)==null?void 0:t.postMessage({keep:performance.getEntriesByType(`resource`).map(e=>e.name)})}).catch(()=>{}),Object.assign(window,{app:a,ready:!0})})();