import React,{useLayoutEffect,useRef,useState} from 'react';
import {stories} from './content';
import {Arrow} from './system/ui.jsx';

export function ParentStories(){
  const row=useRef(null),pausedRef=useRef(false),[paused,setPaused]=useState(false);
  const direction=useRef(1),resumeAt=useRef(0);
  const move=(delta)=>{
    const el=row.current;if(!el)return;
    const a=el.children[0],b=el.children[1],step=b?b.offsetLeft-a.offsetLeft:a.offsetWidth;
    el.scrollBy({left:step*delta,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  };
  const manual=delta=>{resumeAt.current=Date.now()+6500;move(delta)};
  useLayoutEffect(()=>{
    const el=row.current;if(!el)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    let visible=false,hover=false,focused=false;
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:.4});
    observer.observe(el);
    const enter=e=>{if(e.pointerType==='mouse')hover=true},leave=()=>{hover=false};
    const focus=()=>{focused=true},blur=e=>{if(!el.contains(e.relatedTarget))focused=false};
    const interact=()=>{resumeAt.current=Date.now()+6500};
    el.addEventListener('pointerenter',enter);el.addEventListener('pointerleave',leave);
    el.addEventListener('focusin',focus);el.addEventListener('focusout',blur);
    el.addEventListener('pointerdown',interact,{passive:true});el.addEventListener('wheel',interact,{passive:true});
    const timer=setInterval(()=>{
      if(!visible||hover||focused||pausedRef.current||reduced.matches||document.hidden||Date.now()<resumeAt.current)return;
      const end=el.scrollWidth-el.clientWidth;
      if(end<2)return;
      if(el.scrollLeft>=end-4)direction.current=-1;
      if(el.scrollLeft<=4)direction.current=1;
      move(direction.current);
    },4000);
    return()=>{clearInterval(timer);observer.disconnect();el.removeEventListener('pointerenter',enter);el.removeEventListener('pointerleave',leave);el.removeEventListener('focusin',focus);el.removeEventListener('focusout',blur);el.removeEventListener('pointerdown',interact);el.removeEventListener('wheel',interact)};
  },[]);
  const toggle=()=>{const next=!pausedRef.current;pausedRef.current=next;setPaused(next);if(!next)resumeAt.current=0};
  return <section id="stories" data-motion="blend" className="section royal">
    <div className="wrap">
      <div className="section-heading"><div><p className="eyebrow">Parent stories</p><h2>In their words.</h2></div>
        <div className="row-controls story-controls">
          <button className="story-pause" type="button" aria-label={paused?'Play parent stories':'Pause parent stories'} onClick={toggle}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={paused?'M6 3v18l15-9z':'M6 4h4v16H6zm8 0h4v16h-4z'}/></svg></button>
          <button type="button" aria-label="Previous parent stories" onClick={()=>manual(-1)}><Arrow direction="left"/></button>
          <button type="button" aria-label="Next parent stories" onClick={()=>manual(1)}><Arrow/></button>
        </div>
      </div>
      <div className="scroll-row story-row" ref={row} role="region" tabIndex={0} aria-label="Parent stories, scroll horizontally or use arrow keys" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();manual(e.key==='ArrowLeft'?-1:1)}}}>
        {stories.map(([quote,name,from])=><figure className="testimonial" key={name}><blockquote>"{quote}"</blockquote><figcaption><span className="avatar" aria-hidden="true">{name.split(' ').map(n=>n[0]).join('')}</span><span><strong>{name}</strong><small>{from}</small></span></figcaption></figure>)}
      </div>
      <p className="demo-note">Sample parent stories.</p>
    </div>
  </section>;
}
