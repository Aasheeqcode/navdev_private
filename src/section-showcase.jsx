import React,{useLayoutEffect,useRef,useState} from 'react';
import {gsap} from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {asset,sports,athletes,news,stories} from './content';
gsap.registerPlugin(ScrollTrigger);

const pad=n=>String(n).padStart(2,'0');
const Icon=({left=false})=><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={left?'M19 12H5m7-7-7 7 7 7':'M5 12h14m-7-7 7 7-7 7'}/></svg>;
function SportPhoto({sport}){
  return <figure className="book-photo">{sport.photo?<img src={asset(sport.photo)} alt="" loading="lazy"/>:null}<figcaption>{sport.caption}</figcaption></figure>;
}
function SportText({sport,index}){
  return <div className="book-info"><p className="eyebrow">{pad(index+1)} / {pad(sports.length)}</p><h3>{sport.name}</h3><p>{sport.desc}</p><ul>{sport.facts.map(f=><li key={f}>{f}</li>)}</ul></div>;
}

export function ScrollSportsBook({enquire}){
  const scene=useRef(null),book=useRef(null);
  const [frame,setFrame]=useState({from:0,to:1,visible:0});
  const frameRef=useRef(frame);
  useLayoutEffect(()=>{
    if(!scene.current||!book.current)return;
    const el=scene.current,stack=book.current;
    const mm=gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)',()=>{
      const bars=[...el.querySelectorAll('.athlete')];
      const clock={page:0};
      const apply=()=>{
        const pos=gsap.utils.clamp(0,sports.length-1,clock.page);
        const settled=pos>=sports.length-1-.002;
        const from=settled?sports.length-1:Math.floor(pos),to=settled?from:from+1;
        const f=settled?0:pos-from,visible=f>=.5?to:from;
        const old=frameRef.current;
        if(old.from!==from||old.to!==to||old.visible!==visible){const next={from,to,visible};frameRef.current=next;setFrame(next)}
        stack.style.setProperty('--flip-angle',(-180*f).toFixed(2)+'deg');
        stack.dataset.page=String(visible+1);
        stack.dataset.turn=f.toFixed(3);
      };
      el.dataset.catalogueMotion='active';
      gsap.set(bars,{y:()=>-Math.min(innerHeight,600),opacity:0});
      const landing=gsap.to(bars,{y:0,opacity:1,duration:.7,ease:'power3.out',paused:true,onStart:()=>{el.dataset.barsLanding='running'},onComplete:()=>{el.dataset.barsLanding='landed'}});
      el.dataset.barsLanding='waiting';
      ScrollTrigger.create({trigger:el,start:'top 80%',once:true,onEnter:()=>landing.play()});
      const tl=gsap.timeline({scrollTrigger:{
        trigger:el,start:()=>{const top=innerWidth<=810?84:96;el.dataset.pinTop=String(top);return 'top top+='+top},end:()=>'+='+Math.round(innerHeight*3.3),
        pin:true,pinSpacing:true,scrub:.45,invalidateOnRefresh:true,anticipatePin:1,
      }});
      tl.to(clock,{page:sports.length-1,duration:3.2,ease:'none',onUpdate:apply},0);
      apply();
      return()=>{delete el.dataset.catalogueMotion;delete el.dataset.barsLanding;stack.style.removeProperty('--flip-angle');stack.dataset.page='1';const next={from:0,to:1,visible:0};frameRef.current=next;setFrame(next)};
    });
    const ready=()=>ScrollTrigger.refresh(true);
    document.fonts?.ready.then(ready).catch(()=>{});
    return()=>mm.revert();
  },[]);
  const {from,to,visible}=frame;
  return <section id="catalogue" data-motion="catalogue" className="catalogue section scroll-catalogue">
    <div className="wrap">
      <div className="section-center"><p className="eyebrow">Sports catalogue</p><h2>Explore the Sports Catalogue</h2><p className="catalogue-intro">Scroll to turn the playbook.</p></div>
      <div className="catalogue-scene" ref={scene}>
        <div className="athlete-wall" aria-hidden="true">{athletes.map(([name,img,h],i)=><figure key={name} className={'athlete athlete-'+i} style={{'--height':h+'px'}}><img src={asset(img)} alt="" loading="lazy"/><figcaption>{name}</figcaption></figure>)}</div>
        <div className="book">
          <div className="book-stack" ref={book} data-page="1" aria-hidden="true">
            <div className="book-base"><SportPhoto sport={sports[from]}/><SportText sport={sports[to]} index={to}/></div>
            {from!==to&&<div className="book-turn-sheet">
              <div className="sheet-face sheet-front"><SportText sport={sports[from]} index={from}/></div>
              <div className="sheet-face sheet-back"><SportPhoto sport={sports[to]}/></div>
            </div>}
            <div className="book-spine" aria-hidden="true"/>
          </div>
          <div className="book-footer"><span className="book-page-count" aria-live="polite">Page {pad(visible+1)} / {pad(sports.length)} · {sports[visible].name}</span><button className="text-link" onClick={()=>enquire('Sports')}>Ask About a Trial</button></div>
          <div className="book-progress" aria-hidden="true">{sports.map((sport,i)=><span key={sport.name} className={i<=visible?'read':''}/>)}</div>
          <p className="book-hint">Keep scrolling to turn the next page.</p>
          <ul className="visually-hidden">{sports.map(s=><li key={s.name}>{s.name}: {s.desc} {s.facts.join('. ')}</li>)}</ul>
        </div>
      </div>
      <div className="catalogue-static" aria-label="Sports catalogue, no animation">{sports.map((s,i)=><article className="static-spread" key={s.name}><SportPhoto sport={s}/><SportText sport={s} index={i}/></article>)}<button className="text-link" onClick={()=>enquire('Sports')}>Ask About a Trial</button></div>
    </div>
  </section>;
}

export function CurvedNews(){
  const row=useRef(null),[active,setActive]=useState(1);
  const activeRef=useRef(1);
  const scrollToCard=(i,behavior='smooth')=>{
    const el=row.current,card=el?.children[Math.max(0,Math.min(news.length-1,i))];if(!card)return;
    const target=card.offsetLeft-el.clientWidth/2+card.offsetWidth/2;
    el.scrollTo({left:target,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':behavior});
  };
  useLayoutEffect(()=>{
    const el=row.current;if(!el)return;
    const cards=[...el.children],reduce=matchMedia('(prefers-reduced-motion: reduce)');
    let tick=0;
    function draw(){
      tick=0;const centre=el.scrollLeft+el.clientWidth/2;
      let nearest=0,dist=Infinity;
      cards.forEach((card,i)=>{
        const d=card.offsetLeft+card.offsetWidth/2-centre, u=gsap.utils.clamp(-2,2,d/(card.offsetWidth+22));
        if(Math.abs(d)<dist){dist=Math.abs(d);nearest=i}
        const arc=reduce.matches?0:Math.min(75,Math.abs(u)*Math.abs(u)*20);
        gsap.set(card,{rotation:reduce.matches?0:u*5.5,y:arc,scale:reduce.matches?1:1-Math.min(.13,Math.abs(u)*.055),transformOrigin:'center center'});
      });
      if(nearest!==activeRef.current){activeRef.current=nearest;setActive(nearest)}
      el.dataset.active=String(nearest);
    }
    const request=()=>{if(!tick)tick=requestAnimationFrame(draw)};
    el.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',request);reduce.addEventListener('change',request);
    scrollToCard(1,'instant');draw();
    return()=>{cancelAnimationFrame(tick);el.removeEventListener('scroll',request);window.removeEventListener('resize',request);reduce.removeEventListener('change',request);gsap.set(cards,{clearProps:'transform'})};
  },[]);
  return <section id="news" data-motion="blend" className="section curved-news">
    <div className="wrap"><div className="section-heading"><div><p className="eyebrow">News &amp; events</p><h2>News and Events</h2></div><div className="row-controls curve-controls"><button type="button" aria-label="Previous news" disabled={active===0} onClick={()=>scrollToCard(active-1)}><Icon left/></button><button type="button" aria-label="Next news" disabled={active===news.length-1} onClick={()=>scrollToCard(active+1)}><Icon/></button></div></div></div>
    <div className="news-arc" ref={row} role="region" tabIndex={0} aria-label="Curved news carousel, scroll horizontally or use arrow keys" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();scrollToCard(active+(e.key==='ArrowLeft'?-1:1))}}}>
      {news.map(([date,title,desc,caption],i)=><article className="news-card arc-card" key={title}><div className={'news-placeholder n'+i}><span>{pad(i+1)}</span><small>Photo: {caption}</small></div><div className="arc-card-copy"><p className="eyebrow">{date}</p><h3>{title}</h3><p>{desc}</p></div></article>)}
    </div>
    <div className="wrap arc-caption"><span aria-live="polite">Event {pad(active+1)} of {pad(news.length)}</span><p className="demo-note">Sample event content from the design, pending confirmation.</p></div>
  </section>;
}


// A native horizontal track, with gentle automatic advance while visible.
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
          <button type="button" aria-label="Previous parent stories" onClick={()=>manual(-1)}><Icon left/></button>
          <button type="button" aria-label="Next parent stories" onClick={()=>manual(1)}><Icon/></button>
        </div>
      </div>
      <div className="scroll-row story-row" ref={row} role="region" tabIndex={0} aria-label="Parent stories, scroll horizontally or use arrow keys" onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();manual(e.key==='ArrowLeft'?-1:1)}}}>
        {stories.map(([quote,name,from])=><figure className="testimonial" key={name}><blockquote>"{quote}"</blockquote><figcaption><span className="avatar" aria-hidden="true">{name.split(' ').map(n=>n[0]).join('')}</span><span><strong>{name}</strong><small>{from}</small></span></figcaption></figure>)}
      </div>
      <p className="demo-note">Sample parent stories.</p>
    </div>
  </section>;
}
