'use strict';
// Крупная карточка по центру: как завести машину и тронуться. Первый раз (часы стоят, дроны и звонки ждут) и потом, если игрок долго не может завестись или тронуться.
// Как только машина поехала, карточка исчезает. Остальные подсказки обычные, сверху.
// Шаг выбирается по тому, что сейчас с машиной, поэтому если заглох, карточка сама вернётся к зажиганию.
const Tut=(()=>{let on=false,help=false,bad=0,was=1,shown='';const el=$('tut'),done=()=>{try{localStorage.setItem('oleg-tut','1')}catch(e){}};
 const seen=()=>{try{return!!localStorage.getItem('oleg-tut')}catch(e){return false}};
 /* k: клавиши, h: что нажать, s: зачем, n: номер шага */
 const KEY=()=>{const V=clutchKey(),g=p.gear;
  if(!p.on)return{n:1,k:['X'],h:'Нажми X',s:on||p.off?'Заведи мотор':'Мотор заглох, заводим снова'};
  if(g==='N')return{n:2,k:['Shift','W'],h:'Зажми Shift и нажми W',s:'Включи первую передачу'};
  return V?{n:2,k:['W'],h:'Отпусти Shift и держи W',s:'Поехали'}:{n:2,k:['W'],h:'Держи W',s:'Это газ'}};
 const TAP=()=>({n:1,k:[],h:'Держи палец на экране',s:'Это газ'});
 const held=k=>k==='Shift'?clutchKey():keys['Key'+k];
 const draw=(q,N)=>{const sig=q.h+q.s+q.k.map(k=>held(k)?1:0).join('');if(sig===shown)return;shown=sig;const mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};const ks=mk('div','caps');q.k.forEach((k,i)=>{const down=held(k);ks.append(mk('kbd',down?'down':'',k))});
  const dots=mk('div','dots');for(let i=1;i<=N;i++)dots.append(mk('i',i<q.n?'was':i===q.n?'now':''));const b=mk('button','',help?'Убрать: Enter':AUTO?'Пропустить':'Пропустить: Enter');b.onclick=()=>T.stop();el.replaceChildren(...q.k.length?[ks]:[],mk('b','',q.h),mk('span','',q.s),dots,...N?[b]:[])};
 /* копим «не получается»: мотор заглох и стоит, газ жмут, а машина ни с места */
 const stuck=dt=>{const v=abs(p.v);if(v>2){bad=0;was=p.on;return false}if(was&&!p.on&&!p.off)bad+=3;was=p.on;if(!p.on&&!p.off)bad+=dt;if(keys.KeyW||keys.ArrowUp)bad+=v<.4&&!p.crank?dt*2.5:0;return bad>9};
 const T={get on(){return on},get card(){return on||help},
  start(force){on=(force||!seen())&&!window.__auto&&(force||!window.__noIntro);help=false;bad=0;was=p.on;shown='';el.hidden=true},
  stop(){if(on){on=false;done();toast('Езжай к жёлтому столбу. Все клавиши: H',4)}help=false;bad=-20;el.hidden=true},
  hide(){el.hidden=true},
  step(dt){if(!on&&!help){if(AUTO||window.__auto||Walk.on||G.ck||G.cop||G.sil===1||!stuck(dt))return;help=true;shown=''}
   if(Walk.on||G.ck||G.cop||todoA){el.hidden=true;return}if(on){G.droneT=max(G.droneT,50);G.msgT=max(G.msgT,25);G.cool=max(G.cool,40);G.bh=0}
   if(abs(p.v)>1.6){if(on){on=false;done();toast('Поехали! Езжай к жёлтому столбу',4)}help=false;bad=0;el.hidden=true;return}
   el.hidden=false;draw(AUTO?TAP():KEY(),AUTO?1:2)}};
 return T})();
