'use strict';
// Радио в машине: плейлист YouTube маленьким видимым плеером в углу. Работает только на обычном сайте.
// Страница Claude и открытый с диска файл плеер не пускают, там клавиша M открывает плейлист во вкладке.
const YT=(()=>{const ID='PLfmqD6-bV6wc',can=/^https?:$/.test(location.protocol)&&!/claude/i.test(location.hostname);let f=null,on=false;
 const cmd=(func,...args)=>{if(f&&f.contentWindow)f.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),'https://www.youtube.com')},vol=()=>cmd('setVolume',Math.round(100*SET.mus*SET.vol));
 return{can,get on(){return on},vol,
  /* Олег сел в машину: включаем с первого трека или продолжаем */
  play(){if(!can)return;on=true;Cab.radio(true,'плейлист');if(f){f.hidden=false;cmd('playVideo');return}
   f=document.createElement('iframe');f.id='yt';f.title='Радио: плейлист YouTube';f.allow='autoplay; encrypted-media';f.referrerPolicy='strict-origin-when-cross-origin';f.src='https://www.youtube.com/embed/videoseries?list='+ID+'&index=0&autoplay=1&loop=1&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin);f.onload=()=>{for(const t of[300,1200,3000])setTimeout(vol,t)};document.body.append(f)},
  pause(){if(!f||!on)return;on=false;cmd('pauseVideo');Cab.radio(false)},hide(){this.pause();if(f)f.hidden=true},
  toggle(){on?this.pause():this.play()}}})();
