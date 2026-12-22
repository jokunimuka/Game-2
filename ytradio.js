'use strict';
// Радио в машине: плейлист YouTube маленьким видимым плеером в углу. Работает только на обычном сайте.
// Страница Claude и открытый с диска файл плеер не пускают, там клавиша M открывает плейлист во вкладке.
// В маленьком плеере YouTube своего ползунка громкости нет, поэтому над ним стоит наш (#ytV). Громкость треков хранится в SET.yt.
const YT=(()=>{const ID='PLfmqD6-bV6wc',HOST='https://www.youtube.com',can=/^https?:$/.test(location.protocol)&&!/claude/i.test(location.hostname);let f=null,on=false,ready=false,hello=0;
 const send=o=>{if(f&&f.contentWindow)f.contentWindow.postMessage(JSON.stringify(o),HOST)},cmd=(func,...args)=>send({event:'command',func,args}),vol=()=>cmd('setVolume',Math.round(100*SET.yt*SET.vol));
 const mark=v=>{on=v;Cab.radio(v,'плейлист')},bar=v=>{$('ytV').hidden=!v};
 /* плеер отвечает только после приветствия 'listening': повторяем, пока не ответит, и сразу ставим громкость */
 const greet=()=>{clearInterval(hello);let n=0;hello=setInterval(()=>{if(ready||n++>120)clearInterval(hello);else send({event:'listening',id:'yt',channel:'widget'})},250)};
 addEventListener('message',e=>{if(!f||e.source!==f.contentWindow||e.origin!==HOST)return;let d;try{d=JSON.parse(e.data)}catch(q){return}if(!ready){ready=true;clearInterval(hello);vol()}if(d.event==='onReady')vol();const s=d.info&&typeof d.info==='object'?d.info.playerState:undefined;if(s===1&&!on){if(f.hidden)cmd('pauseVideo');else mark(true)}else if(s===1)vol1();else if(s===2&&on)mark(false)});
 /* первый запуск трека: плеер мог вспомнить свою прошлую громкость */let first=1;const vol1=()=>{if(first){first=0;vol()}};
 /* щелчок по плееру забирает клавиатуру, возвращаем её рулю */
 addEventListener('blur',()=>setTimeout(()=>{if(f&&document.activeElement===f){f.blur();window.focus()}},60));
 return{can,get on(){return on},vol,
  /* Олег сел в машину: включаем с первого трека или продолжаем */
  play(){if(!can)return;mark(true);bar(1);if(f){f.hidden=false;vol();cmd('playVideo');return}
   f=document.createElement('iframe');f.id='yt';f.title='Радио: плейлист YouTube';f.allow='autoplay; encrypted-media';f.referrerPolicy='strict-origin-when-cross-origin';f.src=HOST+'/embed/videoseries?list='+ID+'&index=0&autoplay=1&loop=1&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin);f.onload=()=>{greet();for(const t of[300,1200,3000])setTimeout(vol,t)};document.body.append(f)},
  pause(){if(!f||!on)return;mark(false);cmd('pauseVideo')},hide(){this.pause();if(f)f.hidden=true;bar(0)},
  toggle(){on?this.pause():this.play()}}})();
/* ползунок над плеером: мышь, палец или колесо; после движения клавиши снова рулят */
{const s=$('ytS'),set=v=>{SET.yt=clamp(v,0,100)/100;Sets.apply();Sets.draw()};s.oninput=()=>set(+s.value);s.onchange=()=>s.blur();s.onpointerup=()=>s.blur();$('ytV').addEventListener('wheel',e=>{e.preventDefault();set(Math.round(SET.yt*100)-sign(e.deltaY)*5)},{passive:false})}
