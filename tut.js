'use strict';
// Обучение: крупная карточка по центру ведёт по шагам, как завести машину и поехать. Пока оно идёт, часы стоят, дроны и звонки ждут.
// Шаг выбирается по тому, что сейчас с машиной, поэтому если заглох, карточка сама вернётся к зажиганию.
const Tut=(()=>{let on=false,moved=false,ph=0,t=0,ok=0,shown='',dir=0,steer=0;const el=$('tut'),done=()=>{try{localStorage.setItem('oleg-tut','1')}catch(e){}};
 const seen=()=>{try{return!!localStorage.getItem('oleg-tut')}catch(e){return false}};
 /* k: клавиши, h: что нажать, s: зачем, n: номер шага */
 const KEY=()=>{const V=!!keys.KeyV,g=p.gear;
  if(!p.on)return g==='N'||V?{n:1,k:['X'],h:'Нажми X',s:'Заведи мотор'}:{n:1,k:['V','X'],h:'Зажми V и нажми X',s:'Мотор заглох, заводим снова'};
  if(g==='N')return V?{n:3,k:['V','1'],h:'Держи V и нажми 1',s:'Включи первую передачу'}:{n:2,k:['V'],h:'Зажми V и не отпускай',s:'Это сцепление, без него передача не включится'};
  if(!moved)return V?{n:4,k:['W'],h:'Отпусти V и держи W',s:'Поехали'}:{n:4,k:['W'],h:'Держи W',s:'Это газ'};
  if(ph===0)return{n:5,k:['A','D'],h:'Рули: A и D',s:'Влево и вправо. Держись своей полосы'};
  if(ph===1)return V?{n:6,k:['V','2'],h:g==='2'?'Отпусти V и держи W':'Держи V и нажми 2',s:g==='2'?'Вторая включена':'Вторая передача'}:g==='2'?{n:6,k:['W'],h:'Держи W',s:'Вторая включена'}:p.v<3.4?{n:6,k:['W'],h:'Держи W, разгонись',s:'Скоро вторая передача'}:{n:6,k:['V','2'],h:'Зажми V и нажми 2',s:'Мотор ревёт, пора вторую'};
  return{n:7,k:['S'],h:'Тормози: S или пробел',s:'Перед светофором и людьми'}};
 const TAP=()=>!moved?{n:1,k:[],h:'Держи палец на экране',s:'Это газ'}:ph===0?{n:2,k:[],h:'Веди палец вбок',s:'Это руль'}:{n:3,k:[],h:'Веди палец вниз',s:'Это тормоз'};
 const draw=(q,N)=>{const sig=q.h+q.s+q.k.map(k=>keys[{V:'KeyV',W:'KeyW',S:'KeyS',A:'KeyA',D:'KeyD',X:'KeyX'}[k]]?1:0).join('');if(sig===shown)return;shown=sig;const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};const ks=mk('div','caps');q.k.forEach((k,i)=>{const down=keys['Key'+k];ks.append(mk('kbd',down?'down':'',k))});
  const dots=mk('div','dots');for(let i=1;i<=N;i++)dots.append(mk('i',i<q.n?'was':i===q.n?'now':''));const b=mk('button','',AUTO?'Пропустить':'Пропустить: Enter');b.onclick=()=>T.stop();el.replaceChildren(...q.k.length?[ks]:[],mk('b','',q.h),mk('span','',q.s),dots,...N?[b]:[])};
 const T={get on(){return on},
  start(force){on=(force||!seen())&&!window.__auto&&(force||!window.__noIntro);moved=false;ph=t=ok=steer=0;shown='';el.hidden=true},
  stop(){if(!on)return;on=false;el.hidden=true;done();toast('Езжай к жёлтому столбу. Все клавиши: H',4)},
  hide(){el.hidden=true},
  step(dt){if(!on)return;if(Walk.on||G.ck||G.cop){el.hidden=true;return}t+=dt;G.droneT=max(G.droneT,50);G.msgT=max(G.msgT,25);G.cool=max(G.cool,40);G.bh=0;
   const v=abs(p.v);if(v>1.6)moved=true;if(moved)ok+=dt;
   if(moved&&ph===0){steer+=abs(p.st)>.25?dt:0;if(steer>.35)ph=1}else if(ph===1&&(AUTO||p.gear==='2'&&!keys.KeyV&&p.on&&v>2.5||'34'.includes(p.gear)))ph=2;else if(ph===2&&(AUTO?joy&&joy.y-joy.sy>40:keys.KeyS||keys.ArrowDown||keys.Space)&&(steer=9))ph=3;
   if(ph===3||ok>90){on=false;done();el.hidden=true;toast('Готово, ты умеешь водить Ниссан! Езжай к жёлтому столбу',5);return}
   el.hidden=false;el.classList.toggle('go',moved&&v>1);draw(AUTO?TAP():KEY(),AUTO?3:7)}};
 return T})();
