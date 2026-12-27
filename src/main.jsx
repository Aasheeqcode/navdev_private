import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {Button as AstryxButton} from '@astryxdesign/core/Button';
import {Theme} from '@astryxdesign/core/theme';
import '@astryxdesign/core/reset.css';
import '@astryxdesign/core/astryx.css';
import {themes,defaultThemeSlug} from './astryx-themes.js';
import {useSectionMotion} from './motion.jsx';
import {PageMotion,useCarouselTiles,revealTiles} from './tile-motion.js';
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
import './site-motion.css';
import './programme-finder.css';
import './reading.css';
import {IconButton} from '@astryxdesign/core/IconButton';
import {NavDevFooter} from './navdev-footer.jsx';
import {ParentStories} from './section-showcase.jsx';
import {asset,programmes,gallery,sports,athletes} from './content';

const Arrow=({direction='right'})=><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={direction==='left'?'M19 12H5m7-7-7 7 7 7':'M5 12h14m-7-7 7 7-7 7'}/></svg>;
import './group.css';
import './mobile.css';
import {GroupNav,Manifesto,Match,Approach,Foundation,Locations,Updates,FAQ,Enquiry,names,foundationPage} from './group.jsx';
const pad=n=>String(n).padStart(2,'0');
function Button({children,className='',...props}){return <AstryxButton label={String(children)} variant="primary" size="lg" endContent={<Arrow/>} className={'button nd-action '+className} {...props}/>}
const slides=[
 {id:'group',label:'NavDev',title:'One childhood.',line:'A world of possibilities.',desc:'Find preschool, tuition, sports and school support for your child.',hero:[programmes[1].hero[2],programmes[2].hero[1],programmes[0].hero[2]],photo:programmes[0].photo},
 ...programmes.map((p,i)=>({...p,label:names[i],title:['Curiosity becomes confidence.','Little steps. Big discoveries.','More than a game.','A chance to learn.'][i],desc:['Explore school tuition, exam preparation, robotics and coding.','Explore a preschool day filled with stories, play and discovery.','Try football, tennis, chess or kabaddi with a coach.','Help children stay in school with books, uniforms and support for fees.'][i]}))
];
const tamilSlides=[
 ['ஒரு குழந்தைப் பருவம்.','எண்ணற்ற வாய்ப்புகள்.','ஆரம்பக் கல்வி, பயிற்சி வகுப்புகள், விளையாட்டு மற்றும் சமூக ஆதரவு.'],
 ['ஆர்வம் தரும் நம்பிக்கை.','','கணிதம், அறிவியல், நிரலாக்கம் மற்றும் ஆங்கிலப் பயிற்சி.'],
 ['சிறிய அடிகள். பெரிய கண்டுபிடிப்புகள்.','','கதைகள் மற்றும் விளையாட்டுகள் வழியாகக் கற்போம்.'],
 ['விளையாட்டைத் தாண்டி.','','கால்பந்து, டென்னிஸ், சதுரங்கம் மற்றும் கபடி மூலம் குழு உணர்வை வளர்ப்போம்.'],
 ['வாய்ப்புகள் மாற்றத்தைத் தரும்.','','குழந்தைகளின் கல்வி, உணவு மற்றும் பள்ளிப் பொருட்களுக்கு உதவுங்கள்.']
];
function Hero({ta}){
 const [active,setActive]=useState(0), [paused,setPaused]=useState(false), [manual,setManual]=useState(false);
 const canvas=useRef(null),swipe=useRef(null);
 function navigate(step){
  setActive(i=>(i+step+slides.length)%slides.length);setManual(true);
 }
 function beginSwipe(e){
  swipe.current=!touchExplore&&e.touches.length===1?e.touches[0]:null;
 }
 function finishSwipe(e){
  const start=swipe.current,end=e.changedTouches[0];swipe.current=null;
  if(!start||!end||touchExplore)return;
  const dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(dy)*1.5)navigate(dx<0?1:-1);
 }
 useCarouselTiles(canvas,active);
 const [touchExplore,setTouchExplore]=useState(false);
 const world=useHeroCollage(canvas,active,touchExplore,()=>setManual(true));
 const selected=slides[active];
 useEffect(()=>{
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const hero=canvas.current.closest('.hero');
  let timer, visible=false;
  function sync(){
   clearInterval(timer);
   if(!visible || document.hidden || paused || manual || mq.matches)return;
   timer=setInterval(()=>setActive(i=>(i+1)%slides.length),9000);
  }
  if(!window.IntersectionObserver)return;
  const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()});
  observer.observe(hero);
  document.addEventListener('visibilitychange',sync);
  mq.addEventListener('change',sync);
  return()=>{clearInterval(timer);observer.disconnect();document.removeEventListener('visibilitychange',sync);mq.removeEventListener('change',sync)};
 },[paused,manual]);
 const extras=[
  [['imgCarouselAnnualDayParentsInTheFrontRow','Community day'],['imgCarouselLibraryHourGrade4','Library hour'],['imgCarouselFoundationMealDrive','Community meal']],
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
 return <section id="home" data-motion="shared" className="hero dark collage-hero" data-orbit={manual?"paused":"playing"} aria-label="Explore NavDev programmes" onFocus={e=>{if(e.target.matches(":focus-visible"))setPaused(true)}} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}>
 <div className="hero-nav-reserve" aria-hidden="true"/><div className="hero-masthead">
 <div className="hero-top">
  <button className="world-toggle" aria-label={touchExplore?'Finish exploring':'Move photos'} aria-pressed={touchExplore} onClick={()=>{setTouchExplore(v=>!v);setManual(true)}}>
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={touchExplore?'m4 12 5 5L20 6':'M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4'}/></svg>
  </button>
  <button className="world-reset" aria-label="Recenter photos" onClick={world.reset}>
   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/></svg>
  </button>
 </div>
 <div ref={canvas} onTouchStart={beginSwipe} onTouchEnd={finishSwipe} onTouchCancel={()=>{swipe.current=null}} className={'collage-stage'+(touchExplore?' touch-exploring':'')} tabIndex={0} role="region" aria-label="Explorable photo collage. Drag to pan in any direction or use arrow keys. Home resets the view."><div className="collage-world" aria-hidden="true">
 <div className="ghost-word">{['Together','Learn','Play','Grow','Give'][active]}<br/>NavDev</div><div className="world-ghost world-ghost-left">Learn<br/>NavDev</div><div className="world-ghost world-ghost-right">Play<br/>NavDev</div><div className="world-ghost world-ghost-above">Grow<br/>NavDev</div><div className="world-ghost world-ghost-below">Give<br/>NavDev</div>
 {slides.map((p,index)=><div className={'collage-layer '+p.id+(active===index?' active':'')} key={p.id} >
 {collageFor(p,index).map(([name,caption],j)=><figure className={'collage-photo photo-'+j} key={name+'-'+j}><img src={asset(name)} alt="" loading={index===active?'eager':'lazy'} fetchPriority={index===active&&j<3?'high':'auto'} decoding="async"/></figure>)}
 {worldTiles(p,index).map(t=><figure key={t.key} className="collage-photo world-extra" style={{'--tile-left':t.left+'%','--tile-top':t.top+'%','--tile-width':t.width+'%','--tile-height':t.height+'%','--rot':t.rot+'deg'}}><img src={asset(t.item[0])} alt="" loading="lazy" fetchPriority="low" decoding="async"/></figure>)}
 </div>)}
 <span className="collage-registration" aria-hidden="true">+</span></div></div>
 <div className="hero-copy" data-slide={selected.id} key={selected.id}>
  <p className="overline">{active===0?'NavDev Group':'NavDev '+selected.label}</p>
  <h1>{ta?tamilSlides[active][0]:selected.title}{!active&&<em>{ta?tamilSlides[0][1]:selected.line}</em>}</h1>
  <p className="hero-desc">{ta?tamilSlides[active][2]:selected.desc}</p>
  <div className="actions"><Button href={active?divisionHref[selected.id]:'#match'}>{ta?'மேலும் அறிய':(active?'Explore '+selected.label:'Find a programme')}</Button>
  <a href="#locations" className="group-link">{ta?'மையங்கள்':'Find a centre'} ↗</a></div>
 </div>
 <div className="hero-footer"><button className="mobile-slide-arrow" aria-label="Previous slide" onClick={()=>navigate(-1)}><Arrow direction="left"/></button><div className="programme-switch" aria-label="Select collage programme" role="group">
 {slides.map((p,i)=><button key={p.id} className={active===i?'current':''} aria-pressed={active===i} aria-label={i?p.label:"NavDev Group"} onClick={()=>{setActive(i);setManual(true)}}><span>{i?p.label:'Group'}</span></button>)}</div>
 <button className="mobile-slide-arrow" aria-label="Next slide" onClick={()=>navigate(1)}><Arrow/></button>
 <button className="pause" aria-label={manual?'Play collage slideshow':'Pause collage slideshow'} onClick={()=>{setPaused(false);setManual(v=>!v)}}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={manual?'M6 3v18l15-9z':'M6 4h4v16H6zm8 0h4v16h-4z'}/></svg></button>
 </div>
 </div></section>
}

function Gallery(){
 const [shift,setShift]=useState(0);
 const [selected,setSelected]=useState(null);
 const viewer=useRef(null);
 const images=gallery.map((_,i)=>gallery[(i+shift)%gallery.length]);
 const step=delta=>setSelected(i=>(i+gallery.length+delta)%gallery.length);
 return <div className="gallery">
  <div className="gallery-cards" aria-label="NavDev photo collection">
   {images.map(([name,caption],i)=><figure key={name} className={'gallery-card g-'+i}>
    <img src={asset(name)} alt={caption} loading="lazy"/>
    <figcaption>{caption}</figcaption>
    <button className="gallery-open" aria-label={'Enlarge '+caption} onClick={()=>{
      setSelected((i+shift)%gallery.length);viewer.current.showModal();
    }}/>
   </figure>)}
  </div>
  <div className="gallery-controls">
   <button aria-label="Previous gallery photo" onClick={()=>setShift(s=>(s+gallery.length-1)%gallery.length)}><Arrow direction="left"/></button>
   <span>{pad(shift+1)} / {pad(gallery.length)}</span>
   <button aria-label="Next gallery photo" onClick={()=>setShift(s=>(s+1)%gallery.length)}><Arrow/></button>
  </div>
  <dialog className="photo-viewer" ref={viewer} aria-label="NavDev photographs" onClose={()=>setSelected(null)}
   onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}
   onKeyDown={e=>{if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)}}>
   <button className="viewer-close" onClick={()=>viewer.current.close()} aria-label="Close photograph">&times;</button>
   {selected!==null&&<>
    <figure key={selected}><img src={asset(gallery[selected][0])} alt={gallery[selected][1]}/></figure>
    <div className="gallery-controls">
     <button aria-label="Previous photograph" onClick={()=>step(-1)}><Arrow direction="left"/></button>
     <p aria-live="polite">{pad(selected+1)} / {pad(gallery.length)} &nbsp; {gallery[selected][1]}</p>
     <button aria-label="Next photograph" onClick={()=>step(1)}><Arrow/></button>
    </div>
   </>}
  </dialog>
  </div>}
const pathways={
  class:{name:'Class',hint:'Tuition & skills',title:'Small-group tuition',detail:'Explore school tuition, JEE and NEET preparation, robotics and coding.',link:'Explore classes'},
  school:{name:'Preschool',hint:'Early learning',title:'Learning through play',detail:'See how stories, art and play shape a preschool day, then plan your visit.',link:'Visit preschool'},
  sports:{name:'Sports',hint:'Coaching & training',title:'Find a sport to try',detail:'Compare football, tennis, chess and kabaddi coaching. Find a group that fits.',link:'Explore sports'},
  foundation:{link:'Explore Foundation',name:'Foundation',hint:'School support',title:'Help a child stay in school',detail:'Explore scholarships and school supplies, or find a way to volunteer.'}
};

function Programmes({ta,enquire}){
  const fromHash=()=>programmes.findIndex(item=>'#'+item.id===location.hash);
  const [active,setActive]=useState(()=>Math.max(0,fromHash()));
  const [photo,setPhoto]=useState(0);
  const picture=useRef(null);
  const [backdrop,setBackdrop]=useState(null);
  const item=programmes[active];
  const info={...pathways[item.id]};
  if(ta)Object.assign(info,{title:tamilSlides[active+1][0],detail:tamilSlides[active+1][2],link:'மேலும் அறிய'});
  const photographs=[[item.photo,info.title],...item.hero];
  const [source,caption]=photographs[photo];
  const route=divisionHref[item.id];
  useEffect(()=>{
    function followLink(){
      const index=fromHash();
      if(index>=0){setActive(index);setPhoto(0)}
    }
    window.addEventListener('hashchange',followLink);
    return ()=>window.removeEventListener('hashchange',followLink);
  },[]);
  useEffect(()=>{
    const image=picture.current;
    let motion;
    function show(){
      if(!image.naturalWidth)return;
      motion=revealTiles(image);
      if(motion)motion.onfinish=()=>setBackdrop(source);
      else setBackdrop(source);
    }
    if(image.complete)show();
    else image.addEventListener('load',show,{once:true});
    return ()=>{image.removeEventListener('load',show);motion?.cancel()};
  },[source]);
  function select(i){
    if(i===active)return;
    setActive(i);setPhoto(0);
    history.replaceState(history.state,'','#'+programmes[i].id);
  }
  function advance(delta){
    setPhoto(i=>(i+delta+photographs.length)%photographs.length);
  }
  return <section className="section dark finder" id="programmes" aria-labelledby="finder-title" data-motion="blend">
    {programmes.map(p=><span key={p.id} id={p.id} className="finder-anchor" aria-hidden="true"/>)}
    <div className="wrap finder-layout">
      <div className="finder-index">
        <p className="finder-kicker">{ta?'எங்கள் பிரிவுகள்':'Our programmes'}</p>
        <h2 id="finder-title">{ta?'நான்கு பாதைகள். ஒரே நோக்கம்.':<>Four paths. <em>One purpose.</em></>}</h2>
        <div className="finder-options" role="group" aria-label="Choose a programme">
          {programmes.map((p,i)=><button type="button" className="finder-option" key={p.id}
            aria-pressed={active===i} aria-controls="finder-feature" onClick={()=>select(i)}>
            <small>{pad(i+1)}</small>
            <span>{ta?['வகுப்புகள்','மழலையர் பள்ளி','விளையாட்டு','அறக்கட்டளை'][i]:pathways[p.id].name}</span>
            <small>{ta?['பாடங்கள்','ஆரம்பக் கல்வி','பயிற்சி','கல்வி உதவி'][i]:pathways[p.id].hint}</small>
            <Arrow/>
          </button>)}
        </div>
      </div>
      <article className="finder-feature" id="finder-feature" aria-label={info.name}>
        <div className="finder-images">
          {backdrop && backdrop!==source && <img className="finder-previous" src={asset(backdrop)} alt=""/>}
          <img ref={picture} key={source} src={asset(source)} alt={caption} decoding="async"/>
        </div>
        <div className="finder-photos" role="group" aria-label={info.name+' photos'}>
          <span aria-live="polite">{pad(photo+1)} / {pad(photographs.length)}</span>
          <IconButton label="Previous photo" icon={<Arrow direction="left"/>} onClick={()=>advance(-1)} size="lg" variant="ghost"/>
          <IconButton label="Next photo" icon={<Arrow/>} onClick={()=>advance(1)} size="lg" variant="ghost"/>
        </div>
        <div className="finder-description">
          <div aria-live="polite" aria-atomic="true">
            <h3 key={item.id}>{info.title}</h3>
            <p>{info.detail}</p>
          </div>
          <div className="finder-actions">
            {route&&<Button href={route}>{info.link}</Button>}
            <Button variant={route?'secondary':'primary'} className={route?'finder-secondary':''}
              onClick={()=>enquire(item.label)}>{ta?'விசாரிக்க':'Enquire now'}</Button>
          </div>
        </div>
      </article>
    </div>
  </section>
}
function App(){
 useSectionMotion();useOpeningIntro();
 const [ta,setTa]=useState(()=>{try{return localStorage.getItem('navdev-language')==='ta'}catch{return false}});
 const [lead,setLead]=useState({programme:foundationPage?'Foundation':''});
 useEffect(()=>{
  document.documentElement.lang=ta?'ta':'en';
  try{localStorage.setItem('navdev-language',ta?'ta':'en')}catch{}
 },[ta]);

 function enquire(label,values={}){
  setLead({programme:label==='School'?'Preschool':label,...values});
  document.getElementById('contact').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
  history.replaceState(null,'','#contact');
 }
 return <>
  <a className="skip-link" href={foundationPage?'#help':'#about'}>Skip to content</a>
  <main className="navdev-main group-home" lang={ta?'ta':'en'}>
   <GroupNav ta={ta} toggle={()=>setTa(!ta)}/>
   {foundationPage?<Foundation ta={ta} enquire={enquire}/>:<>
    <Hero ta={ta}/>
    <Manifesto ta={ta}/>
    <Programmes ta={ta} enquire={enquire}/>
    <Match ta={ta} enquire={enquire}/>
    <Approach ta={ta}/>
    <section id="life" className="section about" data-motion="push-back"><div className="wrap about-grid">
     <div><h2>{ta?'சிறிய தருணங்கள். பெரிய மாற்றங்கள்.':'Life at NavDev.'}</h2>
     <p>{ta?'வகுப்பறை முதல் விளையாட்டு மைதானம் வரை.':'A first question in class. A Saturday on the pitch. A parent cheering from the front row.'}</p>
     <Button href="#news">{ta?'நிகழ்வுகள்':'What’s happening'}</Button></div><Gallery/></div></section>
    <Foundation ta={ta} enquire={enquire}/>
    <ParentStories/>
    <Locations ta={ta} enquire={enquire}/>
    <Updates ta={ta}/>
    <FAQ ta={ta}/>
   </>}
   <Enquiry ta={ta} lead={lead} setLead={setLead}/>
  </main>
  <NavDevFooter site={foundationPage?"foundation":"org"}/>
 </>
}

const division=divisionRoute();
if(foundationPage){
 document.getElementById('navdev-preloader')?.remove();
 document.documentElement.dataset.division='foundation';
}
if(division){
  document.getElementById('navdev-preloader')?.remove();
  document.documentElement.dataset.division=division.id;

}
const DivisionPage=division?.Page;
createRoot(document.getElementById('root')).render(<Theme theme={themes[defaultThemeSlug]}>
  {division?<div className="navdev-division-shell"><React.Suspense fallback={<main className="division-loading" role="status">Loading {division.title}...</main>}><DivisionPage/><PageMotion/></React.Suspense></div>:<div className="navdev-theme"><App/><PageMotion/></div>}
</Theme>);
