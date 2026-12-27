import {useLayoutEffect} from 'react';

export function useOpeningIntro(){
 useLayoutEffect(()=>{
  const curtain=document.getElementById('navdev-preloader');
  if(!curtain)return;
  const html=document.documentElement;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const started=performance.now();
  html.dataset.introStarted=String(started);
  const running=[];
  const events=['wheel','pointerdown','keydown','touchmove'];
  let timer;
  function finish(){
   clearTimeout(timer);
   events.forEach(event=>window.removeEventListener(event,finish));
   reduced.removeEventListener('change',finish);
   running.forEach(animation=>animation.cancel());
   curtain.remove();
   html.dataset.intro='complete';
   html.dataset.introEnded=String(performance.now());
  }
  if(!curtain.animate||reduced.matches||document.referrer.startsWith(location.origin+'/')||location.hash||scrollY>20){
   finish();return;
  }
  // Let the brand dissolve while the headline is already in place.
  html.dataset.intro='logo';
  curtain.style.pointerEvents='none';
  const ease='cubic-bezier(.22,.72,.2,1)';
  const play=(el,frames,duration,delay=0)=>{
   if(el)running.push(el.animate(frames,{duration,delay,easing:ease,fill:'both'}));
  };
  play(curtain.querySelector('span'),[{opacity:1},{opacity:0,transform:'translateY(-8px)'}],245,70);
  play(curtain,[{opacity:1},{opacity:0}],320,110);
  play(document.querySelector('.hero-copy'),[{opacity:.68,translate:'0 12px'},{opacity:1,translate:'0 0'}],520,130);
  document.querySelectorAll('.collage-layer.active .collage-photo:not(.world-extra) img').forEach((img,i)=>{
   play(img,[{opacity:.35,transform:'scale(1.06)'},{opacity:1,transform:'scale(1)'}],650,110+i*42);
  });
  events.forEach(event=>window.addEventListener(event,finish,{passive:true}));
  reduced.addEventListener('change',finish);
  timer=setTimeout(finish,1040);
  return finish;
 },[]);
}
