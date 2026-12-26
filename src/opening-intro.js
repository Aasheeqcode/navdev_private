import {useLayoutEffect} from 'react';
import {gsap} from 'gsap';

export function useOpeningIntro(){
  useLayoutEffect(()=>{
    const curtain=document.getElementById('navdev-preloader'),root=document.getElementById('root');
    const hero=document.getElementById('home'),stage=hero?.querySelector('.collage-stage');
    if(!curtain||!root||!hero||!stage)return;
    const html=document.documentElement;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    // Deep links and restored scroll positions should open where the visitor asked.
    if(reduce.matches||(location.hash&&location.hash!=='#home')||scrollY>20){
      curtain.remove();html.dataset.intro='complete';return;
    }
    const photos=[...stage.querySelectorAll('.collage-layer.active .collage-photo:not(.world-extra)')];
    const chrome=[document.querySelector('.navdev-main>.nav-shell'),...hero.querySelectorAll('.hero-top,.hero-copy,.hero-footer,.collage-index,.collage-registration,.ghost-word,.world-ghost,.world-extra')].filter(Boolean);
    const logo=curtain.querySelector('span');
    const originalBackground=getComputedStyle(hero).backgroundColor;
    const cream=getComputedStyle(curtain).backgroundColor;
    const minimumHold=1000,started=performance.now();
    let timeline=null,finished=false,timeout=0,holdTimer=0,skipTimer=0,watchdog=0;
    const wasInert=root.inert;
    function finish(){
      if(finished)return;
      finished=true;clearTimeout(timeout);clearTimeout(holdTimer);clearTimeout(skipTimer);clearTimeout(watchdog);timeline?.kill();
      gsap.set(photos,{clearProps:'transform,opacity'});
      gsap.set(chrome,{clearProps:'opacity'});
      gsap.set(hero,{clearProps:'backgroundColor'});
      gsap.set(stage,{clearProps:'overflow'});
      root.inert=wasInert;curtain.remove();html.dataset.introEnded=String(performance.now());html.dataset.intro='complete';
      window.removeEventListener('scroll',onScroll);window.removeEventListener('wheel',requestFinish);
      window.removeEventListener('touchmove',requestFinish);window.removeEventListener('keydown',onKey);
      curtain.removeEventListener('pointerdown',requestFinish);reduce.removeEventListener('change',onReduce);
    }
    function requestFinish(){
      const remaining=minimumHold-(performance.now()-started);
      if(remaining<=0)finish();
      else if(!skipTimer)skipTimer=window.setTimeout(finish,remaining);
    }
    const onScroll=()=>{if(scrollY>20)requestFinish()};
    const onKey=e=>{if(e.key==='Escape'||e.key==='Tab'||e.key==='PageDown'||e.key==='ArrowDown'||e.key==='End')finish()};
    const onReduce=()=>{if(reduce.matches)finish()};
    html.dataset.intro='waiting';html.dataset.introStarted=String(started);root.inert=true;
    gsap.set(hero,{backgroundColor:cream});gsap.set(stage,{overflow:'visible'});watchdog=window.setTimeout(finish,6000);
    gsap.set(photos,{y:()=>-(stage.clientHeight+120),opacity:0});
    gsap.set(chrome,{opacity:0});
    window.addEventListener('scroll',onScroll,{passive:true});
    window.addEventListener('wheel',requestFinish,{passive:true});
    window.addEventListener('touchmove',requestFinish,{passive:true});
    window.addEventListener('keydown',onKey);
    curtain.addEventListener('pointerdown',requestFinish);
    reduce.addEventListener('change',onReduce);
    // Wait briefly for the actual hero photography and brand font, but never
    // block a visitor with slow or broken resources.
    const ready=Promise.allSettled([...photos.map(photo=>photo.querySelector('img')?.decode()),document.fonts?.ready]);
    const capped=new Promise(resolve=>{timeout=window.setTimeout(resolve,650)});
    const hold=new Promise(resolve=>{holdTimer=window.setTimeout(resolve,Math.max(0,minimumHold-(performance.now()-started)))});
    Promise.all([Promise.race([ready,capped]),hold]).then(()=>{
      if(finished)return;clearTimeout(timeout);
      html.dataset.intro='logo';
      timeline=gsap.timeline({onComplete:finish});
      timeline.to(logo,{opacity:0,y:-10,duration:.42,ease:'power2.inOut'},0);
      timeline.to(curtain,{opacity:0,duration:.36,ease:'power2.inOut'},.28);
      timeline.call(()=>{html.dataset.intro='photos'},[],.43);
      timeline.to(photos,{y:0,opacity:1,duration:.58,stagger:.17,ease:'power3.out',clearProps:'transform,opacity'},.47);
      timeline.to(hero,{backgroundColor:originalBackground,duration:.52,ease:'power2.inOut'},1.77);
      timeline.to(chrome,{opacity:1,duration:.5,ease:'power2.out'},1.91);
      // Compress the choreography to two seconds; the one-second hold is separate.
      timeline.timeScale(timeline.duration()/2);
    });
    return finish;
  },[]);
}
