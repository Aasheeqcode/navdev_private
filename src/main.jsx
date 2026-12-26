import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Button as AstryxButton} from '@astryxdesign/core/Button';
import {Theme} from '@astryxdesign/core/theme';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {themes,defaultThemeSlug} from './astryx-themes.js';
import {useSectionMotion,changeWithSharedElements} from './motion.jsx';
import {useHeroCollage} from './hero-gsap.js';
import {useOpeningIntro} from './opening-intro.js';
import {divisionRoute,divisionHref} from './division-routes.jsx';
import '@fontsource-variable/inter';
import '@fontsource-variable/fraunces';
import './styles.css';
import './motion.css';
import './hero-collage.css';
import './hero-world.css';
import './section-choreography.css';
import './editorial-finish.css';
import {NavDevFooter} from './navdev-footer.jsx';
import {ScrollSportsBook,CurvedNews,ParentStories} from './section-showcase.jsx';
import {asset,programmes,gallery,sports,athletes,branches,news,stories,policies} from './content';

const Arrow=({direction='right'})=><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={direction==='left'?'M19 12H5m7-7-7 7 7 7':'M5 12h14m-7-7 7 7-7 7'}/></svg>;
const Label=({children})=><p className="eyebrow">{children}</p>;
const pad=n=>String(n).padStart(2,'0');
function Button({children,className='',...props}){return <AstryxButton label={String(children)} variant="primary" size="lg" className={'button '+className} {...props}/>}
function Nav(){
 const [open,setOpen]=useState(false),[floating,setFloating]=useState(false),shell=useRef(null);
 useEffect(()=>{
  const node=shell.current,hero=document.getElementById('home'),main=node?.closest('main');if(!node||!hero||!main)return;
  let tick=0;
  const update=()=>{tick=0;const fixed=hero.getBoundingClientRect().bottom<=0;setFloating(fixed);if(!fixed&&!node.classList.contains('is-floating'))main.style.setProperty('--hero-nav-height',node.offsetHeight+'px')};
  const schedule=()=>{if(!tick)tick=requestAnimationFrame(update)};
  const observer=new ResizeObserver(schedule);observer.observe(node);observer.observe(hero);
  window.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule);update();
  return()=>{observer.disconnect();cancelAnimationFrame(tick);window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);main.style.removeProperty('--hero-nav-height')};
 },[]);
 return <header ref={shell} className={'nav-shell '+(floating?'is-floating ':'')+(open?'menu-open':'')}><nav aria-label="Main navigation" className="navbar"><a className="brand" href="#home" aria-label="NavDev home" onClick={()=>setOpen(false)}><span className="mark">N</span>NavDev</a><button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button><div id="navigation" className={'nav-links '+(open?'open':'')}><a href="#home" onClick={()=>setOpen(false)}>Home</a>{programmes.map(p=><a key={p.id} href={divisionHref[p.id]||'#'+p.id} onClick={()=>setOpen(false)}>{p.id==='school'?'Preschool':p.label}</a>)}<a href="#about" onClick={()=>setOpen(false)}>About Us</a></div><a href="#contact" className="nav-trial" onClick={()=>setOpen(false)}>Free Trial</a></nav></header>}
function Hero({enquire}){
 const [active,setActive]=useState(0), [paused,setPaused]=useState(false), [manual,setManual]=useState(false);
 const canvas=useRef(null);
 const [touchExplore,setTouchExplore]=useState(false);
 const world=useHeroCollage(canvas,active,touchExplore,()=>setManual(true));
 const selected=programmes[active];
 useEffect(()=>{const mq=matchMedia('(prefers-reduced-motion: reduce)'); if(paused||manual||mq.matches)return;const timer=setInterval(()=>setActive(i=>(i+1)%programmes.length),6500);return()=>clearInterval(timer)},[paused,manual]);
 const extras=[
  [['imgCarouselFoundersFirstEveningClass','Evening class'],['imgCarouselLibraryHourGrade4','Library hour'],['imgCarouselAnnualDayParentsInTheFrontRow','Community day']],
  [['imgCarouselLibraryHourGrade4','Learning together'],['imgCarouselAnnualDayParentsInTheFrontRow','Family day'],['imgCarouselFoundersFirstEveningClass','NavDev community']],
  [['imgCarouselASaturdayOnTheFootballGround','Football ground'],['imgBarKabaddi','Kabaddi'],['imgBarSaniaMirza','Tennis inspiration']],
  [['imgCarouselFoundationMealDrive','Community meal drive'],['imgCarouselAnnualDayParentsInTheFrontRow','Families together'],['imgCarouselLibraryHourGrade4','Learning and opportunity']]
 ];
 function collageFor(p,index){
  return [...p.hero,[p.photo,p.heading],...extras[index]];
 }
 function worldTiles(p,index){
   const primary=new Set(collageFor(p,index).map(v=>v[0]));
   const all=[...programmes.flatMap(item=>[...item.hero,[item.photo,item.heading]]),...gallery,...athletes.map(item=>[item[1],item[0]]),...sports.filter(item=>item.photo).map(item=>[item.photo,item.name])];
   const pool=[...new Map(all.filter(v=>!primary.has(v[0])).map(v=>[v[0],v])).values()];
   const sectors=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
   const variants=[[12,7,25,35,-3],[52,25,20,44,3],[25,67,31,29,-2]];
   return sectors.flatMap(([x,y],n)=>variants.map(([tx,ty,w,h,rot],j)=>{
     const item=pool[(n*3+j+index*5)%pool.length];
     return {item,key:n+'-'+j,left:x*100+tx+(n%2)*3,top:y*100+ty,width:w,height:h,rot};
   }));
 }
 return <section id="home" data-motion="shared" className="hero dark collage-hero" aria-label="Explore NavDev programmes" onPointerLeave={()=>setPaused(false)} onPointerEnter={()=>setPaused(true)} onFocus={()=>setPaused(true)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}>
 <div className="hero-nav-reserve" aria-hidden="true"/><div className="hero-masthead">
 <div className="hero-top"><div className="world-hint"><span className="desktop-world-hint">Drag to explore the photo world</span><span className="touch-world-hint">{touchExplore?'Drag the photographs':'Explore the photo world'}</span><button className="world-toggle" aria-pressed={touchExplore} onClick={()=>{setTouchExplore(v=>!v);setManual(true)}}>{touchExplore?'Done':'Explore'}</button></div><div className="world-controls"><span className="world-map" aria-hidden="true"><span/></span><button className="world-reset" type="button" onClick={world.reset}>Reset view</button></div></div>
 <div ref={canvas} className={'collage-stage'+(touchExplore?' touch-exploring':'')} tabIndex={0} role="region" aria-label="Explorable photo collage. Drag to pan in any direction or use arrow keys. Home resets the view."><div className="collage-world" aria-hidden="true">
 <div className="ghost-word">NavDev<br/>NavDev<br/>NavDev</div><div className="world-ghost world-ghost-left">Learn<br/>NavDev</div><div className="world-ghost world-ghost-right">Play<br/>NavDev</div><div className="world-ghost world-ghost-above">Grow<br/>NavDev</div><div className="world-ghost world-ghost-below">Give<br/>NavDev</div>
 {programmes.map((p,index)=><div className={'collage-layer '+p.id+(active===index?' active':'')} key={p.id} >
 {collageFor(p,index).map(([name,caption],j)=><figure className={'collage-photo photo-'+j} key={name+'-'+j}><img src={asset(name)} alt="" loading={index===0?'eager':'lazy'} decoding="async"/>{j<3&&<figcaption>{caption}</figcaption>}</figure>)}
 {worldTiles(p,index).map(t=><figure key={t.key} className="collage-photo world-extra" style={{'--tile-left':t.left+'%','--tile-top':t.top+'%','--tile-width':t.width+'%','--tile-height':t.height+'%','--rot':t.rot+'deg'}}><img src={asset(t.item[0])} alt="" loading={index===active?'eager':'lazy'} decoding="async"/></figure>)}
 <div className="collage-index">{pad(index+1)}<span>/ 04</span></div></div>)}
 <span className="collage-registration" aria-hidden="true">+</span></div></div>
 <div className="hero-copy" key={selected.id}><h1>{selected.title}</h1><p className="hero-desc">{selected.desc}</p><Button onClick={()=>enquire(selected.label)}>{selected.id==='class'?'Ask About a Free Trial':selected.cta}</Button></div>
 <div className="hero-footer"><div><Label>Choose a programme</Label><div className="programme-switch" aria-label="Select collage programme">{programmes.map((p,i)=><button key={p.id} className={active===i?'current':''} aria-pressed={active===i} onClick={()=>changeWithSharedElements(()=>{setActive(i);setManual(true)})}><small>{pad(i+1)}</small>{p.label}</button>)}</div></div><button className="pause" aria-label={manual?'Play collage slideshow':'Pause collage slideshow'} onClick={()=>setManual(v=>!v)}>{manual?'Play':'Pause'}</button><a className="scroll-link" href="#programmes">Explore programmes</a></div>
 </div></section>
}
function Gallery(){const [shift,setShift]=useState(0);let images=gallery.map((_,i)=>gallery[(i+shift)%gallery.length]);return <div className="gallery"><div className="gallery-cards" aria-label="NavDev photo collection">{images.map(([name,caption],i)=><figure key={name} className={'gallery-card g-'+i}><img src={asset(name)} alt={caption} loading="lazy"/><figcaption>{caption}</figcaption></figure>)}</div><div className="gallery-controls"><button aria-label="Previous gallery photo" onClick={()=>setShift(s=>(s+4)%5)}><Arrow direction="left"/></button><span>{pad(shift+1)} / 05</span><button aria-label="Next gallery photo" onClick={()=>setShift(s=>(s+1)%5)}><Arrow/></button></div><details className="hairline-study"><summary>Explore an interactive programme sketch</summary><iframe title="Four NavDev programme notebooks, interactive Hairline drawing" src={import.meta.env.BASE_URL+'hairline-programmes.html'} loading="lazy" sandbox="allow-scripts"/></details></div>}
function About(){return <section id="about" data-motion="push-back" className="section about"><div className="wrap about-grid"><div><Label>About NavDev</Label><h2>Learning, Play and Support for Families</h2><p>Explore tuition, preschool and sports coaching in one place. Through the NavDev Foundation, families can also learn about help with school costs and supplies.</p><a className="button outline" href="#programmes">Explore Programmes</a></div><Gallery/></div></section>}
function Programmes({enquire}){const [film,setFilm]=useState(null);const dialog=useRef(null);useEffect(()=>{if(film&&!dialog.current.open)dialog.current.showModal()},[film]);return <section id="programmes" data-motion="takeover" className="section dark programmes"><div className="wrap"><Label>Programmes</Label><h2>Find the Right Programme</h2><div className="services programme-stack">{programmes.map((p,i)=><article id={p.id} className="service" data-motion="expand" key={p.id}><div className="service-photo"><img className="service-img" src={asset(p.photo)} alt={p.heading} loading="lazy"/><span className="service-overlay"/><button className="film-trigger" aria-label={'View '+p.label+' programme film preview'} onClick={()=>setFilm(p)}><img src={asset('imgPlayButton','svg')} alt=""/><img className="play-icon" src={asset('imgPlayIcon','svg')} alt=""/></button><span className="service-badge">{p.label}</span></div><div className="service-copy"><Label>{pad(i+1)}: {p.label}</Label><h3>{p.heading}</h3><p>{p.body}</p><ul>{p.facts.map(f=><li key={f}>{f}</li>)}</ul><Button onClick={()=>enquire(p.label)}>{p.cta}</Button></div></article>)}</div></div>
 <dialog ref={dialog} onClose={()=>setFilm(null)} className="film-dialog">{film&&<><button className="close" aria-label="Close preview" onClick={()=>dialog.current.close()}>×</button><img src={asset(film.photo)} alt={film.heading}/><h3>{film.heading}</h3><p>The programme film has not been supplied yet. This is the image from the design prototype.</p><Button onClick={()=>{dialog.current.close();enquire(film.label)}}>{film.cta}</Button></>}</dialog></section>}
function Locations(){return <section id="locations" data-motion="blend" className="section dark"><div className="wrap"><Label>Locations</Label><h2>Find a NavDev Centre</h2><p>Check centre locations and opening hours.</p><div className="branch-grid">{branches.map(([city,address],i)=><article className="branch" key={city}><div aria-hidden="true" className={'map map-'+i}><img className="map-park" src={asset('imgEllipse','svg')} alt=""/><span className="road r1"/><span className="road r2"/><span className="road r3"/><img className="map-pin" src={asset('imgEllipse1','svg')} alt=""/></div><div className="branch-info"><h3>{city}</h3><p>{address}</p><p className="small">Mon to Sat · 8 am to 7 pm</p><a href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address)} target="_blank" rel="noreferrer">Get directions</a></div></article>)}</div><p className="demo-note">Locations and hours are from the design prototype; confirm before visiting.</p></div></section>}
function Contact({programme,setProgramme}){const [submitted,setSubmitted]=useState(false);function submit(e){e.preventDefault();setSubmitted(true)}return <section id="contact" data-motion="expand" className="section"><div className="wrap contact-grid"><div><Label>Policy & terms</Label><h2>Policies and Terms</h2><div className="policies">{policies.map(([title,body],i)=><details key={title} open={i===0||undefined}><summary>{title}</summary><p>{body}</p></details>)}</div></div><div><Label>Contact us</Label><h2>Ask About a Free Trial</h2><form onSubmit={submit} onChange={()=>setSubmitted(false)}><label>Parent or guardian name<input name="name" autoComplete="name" placeholder="Your name" required/></label><label>Phone or email<input name="contact" placeholder="Phone number or email address" required/></label><label>Programme of interest<select name="programme" value={programme} onChange={e=>setProgramme(e.target.value)} required><option value="">Select a programme</option>{programmes.map(p=><option key={p.id}>{p.label}</option>)}</select></label><label>Questions or preferred times<textarea name="questions" rows="4" placeholder="How can we help?"/></label><Button type="submit">Request a Callback</Button><p className="demo-note" role="status">{submitted?'Demo request validated. No message or personal information has been sent.':'Frontend preview only. No enquiry is sent or stored.'}</p></form></div></div></section>}
function App(){useSectionMotion();useOpeningIntro();const [programme,setProgramme]=useState('');const enquire=label=>{setProgramme(label);document.getElementById('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});history.replaceState(null,'','#contact')};return <><a className="skip-link" href="#about">Skip to content</a><main className="navdev-main"><Nav/><Hero enquire={enquire}/><About/><Programmes enquire={enquire}/><ScrollSportsBook enquire={enquire}/><Locations/><CurvedNews/><ParentStories/><Contact programme={programme} setProgramme={setProgramme}/></main><NavDevFooter/></>}
const division=divisionRoute();
if(division){
  document.getElementById('navdev-preloader')?.remove();
  document.documentElement.dataset.division=division.id;
  document.title=division.title+' | NavDev';
  document.querySelector('meta[name="description"]')?.setAttribute('content',division.description);
}
const DivisionPage=division?.Page;
createRoot(document.getElementById('root')).render(<Theme theme={themes[defaultThemeSlug]}>
  {division?<div className="navdev-division-shell"><React.Suspense fallback={<main className="division-loading" role="status">Loading {division.title}...</main>}><DivisionPage/></React.Suspense></div>:<div className="navdev-theme"><App/></div>}
</Theme>);
