'use strict';
// Звуки рук и предметов. Каждый собирается из затухающих призвуков (mode) и коротких шорохов (nz), как настоящий пластик, и каждый раз чуть отличается.
const SND=(()=>{let sr=48000,d;const mode=(at,f,dec,a,ph=0)=>{const n0=floor(at*sr),n=min(d.length-n0,floor(dec*7*sr));for(let i=0;i<n;i++){const t=i/sr;d[n0+i]+=a*sin(6.2832*f*t+ph)*Math.exp(-t/dec)*min(1,i/14)}},
 /* шорох между частотами lo и hi, форма e(0..1) */nz=(at,len,lo,hi,a,e=u=>(1-u)**2)=>{const n0=floor(at*sr),n=min(d.length-n0,floor(len*sr)),kh=1-Math.exp(-6.2832*hi/sr),kl=1-Math.exp(-6.2832*lo/sr);let x=0,x2=0,y=0;for(let i=0;i<n;i++){x+=(random()*2-1-x)*kh;x2+=(x-x2)*kh;y+=(x2-y)*kl;d[n0+i]+=a*(x2-y)*e(i/n)}},
 bump=u=>sin(PI*u)**2,j=()=>rnd(.94,1.06),grains=(at,len,n,lo,hi,a)=>{for(let i=0;i<n;i++)nz(at+random()*len,rnd(.006,.022),lo*j(),hi*j(),a*rnd(.3,1))},
 snap=(at,k,a)=>{nz(at,.005,900,9000,a*1.6);mode(at,780*k*j(),.011,a*.55);mode(at,1650*k*j(),.008,a*.5,1);mode(at,2900*k*j(),.005,a*.35,2);mode(at,230*k*j(),.018,a*.5)};
 const R={/* крышка шайбы: ноготь поддел край, щелчок, крышка откинулась */
  open:[.34,.5,()=>{grains(0,.07,7,1500,6000,.5);snap(.085,1.05,.9);snap(.098,1.4,.35);nz(.12,.09,1200,4500,.25,bump);snap(.20,.72,.22)}],
  close:[.30,.5,()=>{nz(0,.06,1000,4000,.22,bump);snap(.07,.82,1);snap(.079,1.25,.5);mode(.07,150,.03,.5)}],
  /* пальцы перебирают мягкие паучи */take:[.55,.42,()=>{grains(.02,.38,26,900,4200,.55);nz(.05,.16,500,2200,.35,bump);nz(.26,.18,600,2600,.4,bump);mode(.44,300,.012,.15)}],
  /* пауч под губу: шорох, влажный звук и выдох */eat:[1.55,.42,()=>{nz(0,.10,600,2600,.35,bump);for(const[a,f]of[[.13,520],[.21,690],[.245,430]]){nz(a,.012,700,5200,.55);const n0=floor(a*sr);for(let i=0;i<.045*sr;i++){const t=i/sr;d[n0+i]+=.22*sin(6.2832*(f*t+f*9*t*t))*Math.exp(-t/.011)}}mode(.30,140,.025,.3);nz(.55,.85,350,1500,.62,u=>min(1,u*7)*(1-u)**1.4);nz(.55,.7,1800,4200,.10,u=>min(1,u*7)*(1-u)**2)}],
  breath:[1.4,.5,()=>{nz(0,1.3,350,1500,.6,u=>min(1,u*5)*(1-u)**1.3)}],
  cloth:[.6,.35,()=>{nz(0,.5,500,3000,.6,bump);grains(.05,.4,12,800,4000,.3)}],
  step:[.2,.4,()=>{mode(0,95,.03,.6);grains(0,.11,22,900,4200,.6);nz(0,.12,500,2600,.5)}],
  door:[.5,.5,()=>{snap(0,.6,.7);mode(.01,120,.05,.6);nz(.05,.3,300,1600,.22,bump)}]};
 return{R,make(k,rate){sr=rate;d=new Float32Array(Math.ceil(R[k][0]*sr));R[k][2]();let m=0;for(const v of d)m=max(m,abs(v));for(let i=0;i<d.length;i++)d[i]=d[i]/m*R[k][1]*min(1,(d.length-i)/200);return d},play(k){const q=this.make(k,AC.sampleRate),b=AC.createBuffer(1,q.length,AC.sampleRate),s=AC.createBufferSource();b.getChannelData(0).set(q);s.buffer=b;s.connect(AC.destination);s.start()}}})();
