import {useEffect} from 'react';
import {flushSync} from 'react-dom';

export function changeWithSharedElements(change) {
  if (typeof document.startViewTransition === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    try { document.startViewTransition(() => flushSync(change)); return; } catch {}
  }
  change();
}

export function useSectionMotion(){
  useEffect(()=>{
    const root=document.documentElement, reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const sections=[...document.querySelectorAll('[data-motion]')];
    if(reduce.matches || !('IntersectionObserver' in window)) return;
    root.classList.add('motion-ready');
    let frame=0;
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(entry.isIntersecting){entry.target.classList.add('in-view');observer.unobserve(entry.target);}
      }
    },{threshold:0.07,rootMargin:'0px 0px -4% 0px'});
    sections.forEach(s=>observer.observe(s));
    const update=()=>{
      frame=0;
      for(const section of sections){
        if(section.dataset.motion!=='push-back')continue;
        const bounds=section.getBoundingClientRect();
        const progress=Math.max(0,Math.min(1,(innerHeight-bounds.top)/(innerHeight+bounds.height)));
        section.style.setProperty('--scroll-progress',progress.toFixed(3));
      }
    };
    const request=()=>{if(!frame)frame=requestAnimationFrame(update)};
    const reduced=()=>{
      if(reduce.matches){root.classList.remove('motion-ready');observer.disconnect();sections.forEach(s=>s.classList.add('in-view'));}
    };
    addEventListener('scroll',request,{passive:true});addEventListener('resize',request);reduce.addEventListener('change',reduced);update();
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);removeEventListener('scroll',request);removeEventListener('resize',request);reduce.removeEventListener('change',reduced);root.classList.remove('motion-ready')};
  },[]);
}
