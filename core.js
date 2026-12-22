'use strict';
// Общие помощники: цвета, текстуры, распаковка моделей из meshes.js
const {sin,cos,PI,abs,min,max,hypot,floor,random,sign,atan2,tan,sqrt}=Math;
const clamp=(v,a,b)=>max(a,min(b,v)),lerp=(a,b,t)=>a+(b-a)*t,pick=a=>a[floor(random()*a.length)],rnd=(a,b)=>a+random()*(b-a),angd=(a,b)=>atan2(sin(b-a),cos(b-a));
const $=id=>document.getElementById(id),FONT='"Sofia Sans Condensed","Arial Narrow",sans-serif';
if(!window.THREE){$('how').textContent='Не загрузилась 3D-библиотека. Обнови страницу.';throw new Error('no three')}
const T3=THREE,COL=h=>new T3.Color(h).convertSRGBToLinear();
const mLam=(c,o)=>new T3.MeshLambertMaterial({color:COL(c),...o}),mBas=(c,o)=>new T3.MeshBasicMaterial({color:COL(c),...o}),mStd=(c,r=.7,m=0,o)=>new T3.MeshStandardMaterial({color:COL(c),roughness:r,metalness:m,...o});
const tex=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T3.CanvasTexture(c);t.encoding=T3.sRGBEncoding;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T3.RepeatWrapping;return t};
const raw=(s,T)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer)};
const geo={};for(const k in MESH){const m=MESH[k],q=raw(m.p,Uint16Array),n=raw(m.n,Int8Array),P=new Float32Array(q.length),N=new Float32Array(n.length);for(let i=0;i<q.length;i++){P[i]=m.lo[i%3]+q[i]/65535*m.sz[i%3];N[i]=n[i]/127}
 const g=geo[k]=new T3.BufferGeometry();g.setAttribute('position',new T3.BufferAttribute(P,3));g.setAttribute('normal',new T3.BufferAttribute(N,3));if(m.c){const c=raw(m.c,Uint8Array),C=new Float32Array(c.length);for(let i=0;i<c.length;i++)C[i]=(c[i]/255)**2.2;g.setAttribute('color',new T3.BufferAttribute(C,3))}g.setIndex(new T3.BufferAttribute(raw(m.f,Uint16Array),1))}
const mesh=(g,m,p,x=0,y=0,z=0)=>{const o=new T3.Mesh(g,m);o.position.set(x,y,z);p&&p.add(o);return o};
const box=(w,h,d,m,p,x,y,z)=>mesh(new T3.BoxGeometry(w,h,d),m,p,x,y,z);
const text=(g,t,x,y,s,c,w=900,mw)=>{g.font=`${w} ${s}px ${FONT}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y,mw)};
const glowT=tex(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.18,'#ffffffd0');r.addColorStop(.45,'#ffffff38');r.addColorStop(1,'#fff0');g.fillStyle=r;g.fillRect(0,0,64,64)});
const addM=(c,o=1,m=glowT)=>new T3.MeshBasicMaterial({map:m,color:COL(c),transparent:true,opacity:o,blending:T3.AdditiveBlending,depthWrite:false,fog:false});
