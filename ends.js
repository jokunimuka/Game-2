'use strict';
// Два конца дня посреди езды: 'fpv' (дрон попал: тряска, машина горит и встаёт, глаза закрываются) и 'hton' (зрада 100%: машина прижимается к обочине, вздох, взгляд вниз, темнота, балкон).
// Пока End.on, шаг игры вместо управления делает End.step (см. step в main.js).
const End=(()=>{let k=null,t=0,last=0,fl=[],sm=[],gl=[],g=null,snd=null,st=0;const ev=(a,f)=>{if(last<a&&t>=a)f()},ez=(a,b)=>{const q=clamp((t-a)/(b-a),0,1);return q*q*(3-2*q)};
 function build(){g=new T3.Group();const S=(c,m,add)=>{const q=new T3.Sprite(new T3.SpriteMaterial({map:glowT,color:COL(c).multiplyScalar(m),transparent:true,opacity:0,depthWrite:false,blending:add?T3.AdditiveBlending:T3.NormalBlending}));airy(q.material,add?.1:.2,add);g.add(q);return q};
  for(let i=0;i<7;i++)sm.push([S(0x4a4148,1,0),i/7,rnd(-.6,.6)]);for(let i=0;i<5;i++)gl.push(S(0xff6a1a,.8,1));
  /* язык пламени: капля, внизу светлая, к концу красная */const ft_=tex(128,256,(c,w,h)=>{c.clearRect(0,0,w,h);for(const[k,a,b]of[[1,'rgba(255,70,14,.75)',10],[.72,'rgba(255,150,30,.9)',7],[.42,'rgba(255,236,150,1)',5]]){c.filter=`blur(${b}px)`;c.fillStyle=a;const R=46*k,H=218*k,y=h-24;c.beginPath();c.moveTo(w/2+R*.25,y-H);c.bezierCurveTo(w/2+R*.2,y-H*.6,w/2+R*1.25,y-H*.4,w/2+R*.8,y-R*.3);c.quadraticCurveTo(w/2,y+R*.35,w/2-R*.8,y-R*.3);c.bezierCurveTo(w/2-R*1.2,y-H*.35,w/2-R*.1,y-H*.55,w/2+R*.25,y-H);c.fill()}c.filter='none'});
  for(let i=0;i<13;i++){const q=S(0xffffff,1.25,1);q.material.map=ft_;q.center.set(.5,.08);fl.push([q,random(),(i/12-.5)*1.7+rnd(-.05,.05),rnd(-.25,.35),rnd(.75,1.2)*(1.15-abs(i/12-.5)*.7)])}g.visible=false;sc.add(g)}
 /* треск огня: глухой гул и редкие щелчки */
 function fire(){if(!AC||snd)return;const sr=AC.sampleRate,n=sr*3,b=AC.createBuffer(1,n,sr),d=b.getChannelData(0);let q=0;for(let i=0;i<n;i++){q+=((random()*2-1)-q)*.05;d[i]=q*.9}for(let j=0;j<70;j++){const s=floor(random()*(n-900)),a=rnd(.1,.5);for(let i=0;i<800;i++)d[s+i]+=(random()*2-1)*a*Math.exp(-i/120)}const s=AC.createBufferSource(),v=AC.createGain();s.buffer=b;s.loop=true;v.gain.value=0;v.gain.setTargetAtTime(.5,AC.currentTime,.3);s.connect(v);v.connect(AC.destination);s.start();snd={s,v}}
 function hush(f=.4){if(!snd)return;const a=AC.currentTime;snd.v.gain.setTargetAtTime(0,a,f);snd.s.stop(a+f*6);snd=null}
 const E={build,down:0,get on(){return !!k},get kind(){return k},get t(){return t},
  start(q){if(k)return;k=q;t=last=0;st=0;Cab.drop();Tut.hide();G.call=null;G.ck=G.cop=null;G.drone=null;G.air=0;World.dr.visible=World.ring.visible=false;G.den='cruise';buzz(0);sirenStop(.5);keysOff();$('hint').hidden=true;$('snus').hidden=$('exit').hidden=true;$('silence').hidden=true;
   if(q==='fpv'){G.shake=0;p.on=0;p.gear='N';sfx('die');fire()}else{say(pick(['Всё. Не могу больше.','Хватит с меня.','Больше не могу.']),2.4);$('toast').style.opacity=0}},
  /* вызывается вместо обычного шага */
  step(dt){last=t;t+=dt;if(sayT>0&&(sayT-=dt)<=0)$('say').style.opacity=0;if(tt>0&&(tt-=dt)<=0)$('toast').style.opacity=0;const v0=p.v;
   if(k==='fpv'){p.v-=sign(p.v)*min(abs(p.v),7*dt);p.rpm=lerp(p.rpm,0,min(1,3*dt));p.st=lerp(p.st,.25*sin(t*3)*max(0,1-t/1.5),min(1,6*dt));
    $('burn').style.opacity=min(1,t*1.2)*(.55+.2*sin(t*17)+.12*sin(t*41));
    /* глаза: тяжело моргнул, ещё раз, закрыл */const l=t<2.4?0:t<3.3?.62*sin((t-2.4)/.9*PI):t<3.7?0:t<4.6?.12+.68*sin((t-3.7)/.9*PI)*(t<4.15?1:1):.12+.88*ez(4.6,6);Intro.lids(clamp(l,0,1));E.down=-.20*ez(2.6,5.6);$('fade').style.opacity=ez(5.1,6.3);
    ev(1.5,()=>say(pick(['Ниссан…','Как же так…','Кава остынет…']),2.2));ev(3.2,()=>sfx('breath'));for(let i=0;i<5;i++)ev(1.6+i*(.85+i*.09),()=>tone(58,.16,'sine',.30,40));ev(4.8,()=>hush(.45));
    if(t>6.6)return E.finish()}
   else{/* сам прижимается к обочине по ходу движения */const S=p.S,d=sin(p.la)<0?1:-1,w=d*(S.rw-1.35),a0=toA(S,d>0?-PI/2:PI/2),off=(w-p.l)*d,turn=abs(cos(p.la))>.6,busy=cars.some(c=>{const[F,Q]=rel(p,c.x,c.z);return F>0&&F<8&&Q<1.8});
    if(!st){const go=!turn&&!busy&&abs(off)>.35&&t<7;const want=go?4.5:0;p.v+=clamp(want-p.v,-(busy?8:3.6)*dt,2.4*dt);const er=turn?0:clamp(off*.17,-.42,.42)*(abs(p.v)>.4?1:0);const da=angd(p.a,turn?p.a:a0+er);p.st=lerp(p.st,clamp(da*2.2,-1,1),min(1,5*dt));p.a+=da*min(1,1.7*dt)*min(1,abs(p.v)/3);p.rpm=lerp(p.rpm,p.on?.85+abs(p.v)*.1:0,min(1,4*dt));if(!go&&abs(p.v)<.06){p.v=0;st=t;last=t}}
    if(st){const u=t-st,at=(a,f)=>{if(u>=a&&u-dt<a)f()};p.st=lerp(p.st,0,min(1,2*dt));at(.5,()=>{p.on=0;p.gear='N';p.bump=.3;sfx('die')});if(!p.on)p.rpm=lerp(p.rpm,0,min(1,4*dt));at(1.5,()=>sfx('breath'));const z=(a,b)=>{const q=clamp((u-a)/(b-a),0,1);return q*q*(3-2*q)};E.down=.05*z(1.4,2.2)*(1-z(2.2,2.8))-.62*z(2.4,4.4);$('fade').style.opacity=z(4.0,5.6);if(u>6)return E.finish()}}
   p.x+=cos(p.a)*p.v*dt;p.z+=sin(p.a)*p.v*dt;{let q=locate(p.x,p.z,p.a);if(q.k>.001)[p.x,p.z]=toW(q.S,q.cl,q.cs);p.S=q.S;p.l=q.cl;p.s=q.cs;p.la=atan2(sin(q.la),cos(q.la))}p.acc=lerp(p.acc,(p.v-v0)/dt,min(1,8*dt));p.side=0;p.y=lerp(p.y,0,.1);p.pit=lerp(p.pit,0,.1);p.roll=lerp(p.roll,0,.1);p.bump=max(0,p.bump-dt*2.2);
   traffic(dt);walk(dt);for(const c of cars){const[F,Q]=rel(c,p.x,p.z);if(F>0&&F<8&&Q<1.7){c.v=0;c.stop=.5}}World.gps.visible=World.beam.visible=World.label.visible=false;if(eng){eng.frequency.value=22+p.rpm*13;eg.gain.value=p.rpm>.1?.03:0;music()}
   fx(dt);Shahed.tick(dt);if(k==='fpv')burn(dt)},
  finish(){const q=k,f=G.free;E.off();if(q==='fpv'){$('fade').style.opacity=1;Radio.stop();YT.hide();if(mus)mus.gain.value=0;rOn=false;modal('Дрон попал в Ниссан',f?'Олег закрыл глаза.':'Олег закрыл глаза. Этот день можно прожить ещё раз.',[['Начать заново',()=>begin(f)],['Выйти в меню',menu]]);$('fade').style.opacity=1}
   else{const r=dayList();$('fade').style.opacity=1;paused=true;Balcony.start(()=>modal(`День ${G.day}: зрада победила`,'Настроение кончилось. Олегу нужен был выходной и одна кава.',[['Прожить день заново',()=>begin()],['В начало',menu]],[r]))}},
  /* сбросить всё, что осталось на экране */
  off(){k=null;t=last=st=0;E.down=0;hush(.2);if(g)g.visible=false;$('burn').style.opacity=0;Intro.lids(0);$('fade').style.opacity=0;LU.fxC.value.set(0,0,0)},
  /* голова: сильный удар, потом затухающая дрожь */
  shake(a,b){if(k!=='fpv')return;const m=Math.exp(-t*1.55)*(t<2.6?1:0),q=(f,o)=>sin(t*f+o)*.6+sin(t*f*1.7+o*2.3)*.4,X=.13*m*q(31,0)+.10*Math.exp(-t*4),Y=.12*m*q(27,1.4),Z=.20*m*q(23,.6);for(const c of[a,b]){c.rotation.x+=X;c.rotation.y+=Y;c.rotation.z+=Z}b.position.x+=.05*m*q(37,2);b.position.y+=.04*m*q(33,3)}};
 function burn(dt){g.visible=true;const f=2.15;g.position.set(p.x+cos(p.a)*f,0,p.z+sin(p.a)*f);const P=min(1,t*1.4),rx=-sin(p.a),rz=cos(p.a);
  for(const[s,a,b,c,h]of fl){const w=t*(7+a*5)+a*40,y=(.72+.2*sin(w)+.12*sin(w*2.3))*h*P,l=b+sin(w*.6)*.05;s.position.set(rx*l+cos(p.a)*c,.93,rz*l+sin(p.a)*c);s.scale.set((.42+.07*sin(w*1.7))*(.5+.5*P)*(sin(w*.5+a*9)>0?1:-1),y+.01,1);s.material.rotation=.12*sin(w*.8);s.material.opacity=.85*P}
  gl.forEach((s,i)=>{const l=(i/4-.5)*1.8;s.position.set(rx*l,1.15,rz*l);s.scale.setScalar(1.5+.2*sin(t*11+i*2));s.material.opacity=.2*P})
  for(const[s,a,b]of sm){const q=(t*.35+a)%1;s.position.set(rx*b,1.3+q*3,rz*b);s.scale.setScalar(.8+q*2.4);s.material.opacity=.42*sin(PI*q)*P}
  if(ft>1.4){const q=P*(.8+.12*sin(t*13)+.08*sin(t*29));LU.fxP.value.set(p.x+cos(p.a)*2.4,1.3,p.z+sin(p.a)*2.4);LU.fxC.value.set(3.2*q,1.35*q,.3*q)}}
 return E})();
