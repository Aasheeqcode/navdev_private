import {ContactLinks} from '../../contact-links.jsx';
import {Booking,Partnerships} from './SportsServices';
import {Training,FamilyForm} from '../../journeys';
import React,{useEffect,useRef,useState} from 'react';
import {Button as AstryxButton} from '@astryxdesign/core/Button';
import './sports.css';

const image=(name,ext='webp')=>import.meta.env.BASE_URL+'assets/sports/'+name+'.'+ext;
const sports=[
 {name:'Football',tag:'TEAM SPORT',age:'06–17',levels:'Foundation · Development · Competitive',photo:'imgFullBleedFieldPhotography',intro:'First touches, quick passes, big team moments.',description:'Learn to pass, find space and play as a team.'},
 {name:'Tennis',tag:'RACKET SPORT',age:'07–17',levels:'Foundation · Development',photo:'imgOnTheTennisCourtPhoto',intro:'Footwork, timing and the next point.',description:'Practise footwork, timing and serving.'},
 {name:'Chess',tag:'MIND SPORT',age:'06–17',levels:'Beginner · Intermediate · Competitive',photo:'imgCollagePhoto1',intro:'Practise openings, tactics and endgames.',description:'Practise openings, tactics and endgames.'},
 {name:'Kabaddi',tag:'TEAM SPORT',age:'09–17',levels:'Foundation · Development',photo:'imgKabaddiActionPhoto',intro:'Practise footwork, raiding and team defence.',description:'Practise footwork, raiding and team defence.'}
];

const academy=[['imgCoachingInActionPhoto','COACHING IN ACTION'],['imgOnTheTennisCourtPhoto','ON THE TENNIS COURT'],['imgThinkingAheadPhoto','THINKING AHEAD']];
const strips=['imgRonaldoInspirationStrip','imgSaniaMirzaInspirationStrip','imgGukeshInspirationStrip','imgPraggnanandhaaInspirationStrip','imgKabaddiAthleteInspirationStrip','imgPVSindhuInspirationStrip','imgNeerajChopraInspirationStrip','imgMaryKomInspirationStrip'];


function Photo({name,alt='',className='',eager=false}){return <img className={className} src={image(name)} alt={alt} loading={eager?'eager':'lazy'} decoding={eager?'sync':'async'}/>;}
function Small({children}){return <p className="sp-eyebrow">{children}</p>}
function Action({children,href,onClick,kind='primary',type='button'}){const cls='sp-action sp-'+kind;return href?<a className={cls} href={href}>{children}</a>:<button className={cls} type={type} onClick={onClick}>{children}</button>;}
function EdgeControls({track,label}){function move(direction){const el=track.current;if(!el)return;const card=el.firstElementChild;const gap=parseFloat(getComputedStyle(el).gap)||18;el.scrollBy({left:direction*((card?.getBoundingClientRect().width||el.clientWidth*.85)+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}return <div className="sp-edge-controls"><span>SCROLL TO EXPLORE</span><button type="button" onClick={()=>move(-1)} aria-label={'Previous '+label}>←</button><button type="button" onClick={()=>move(1)} aria-label={'Next '+label}>→</button></div>}
function SiteNav({open,lang,toggleLang}){const [menu,setMenu]=useState(false);return <nav className="sp-nav" aria-label="Sports navigation">
 <a className="sp-brand" href="/" aria-label="NavDev Group home"><span className="sp-monogram" aria-hidden="true">N</span>NavDev Sports</a>
 <button type="button" className="mobile-lang" lang={lang?'en':'ta'} aria-label={lang?'Switch to English':'தமிழ்'} onClick={()=>{toggleLang();setMenu(false)}}>{lang?'English':'தமிழ்'}</button>
 <button type="button" className="sp-menu" aria-expanded={menu} aria-controls="sports-links" onClick={()=>setMenu(v=>!v)}>{menu?'Close':'Menu'} <span aria-hidden="true">{menu?'×':'☰'}</span></button>
 <div className={'sp-links'+(menu?' sp-menu-open':'')} id="sports-links">
 {[[lang?'பயிற்சி':'Coaching','#training'],[lang?'விளையாட்டு':'Sports','#sports-catalogue'],[lang?'மையங்கள்':'Centres','#sports-centres'],[lang?'மைதானங்கள்':'Venues','#sports-turf'],[lang?'கூட்டாண்மை':'Partner with us','#partnerships']].map(([label,href])=><a key={label} href={href} onClick={()=>setMenu(false)}>{label}</a>)}
 <button type="button" onClick={()=>{toggleLang();setMenu(false)}} className="sp-nav-text" aria-label={lang?'Switch to English':'Show Tamil introduction'}>{lang?'English':'EN / தமிழ்'}</button>

 <button className="sp-action sp-primary" onClick={()=>{setMenu(false);open('enquiry')}}>{lang?'தொடர்பு':'Talk to us'} ↗</button>
 </div>
 </nav>}
function Hero({open,selected,lang,setLang}){
 return <>
 <SiteNav open={open} lang={lang} toggleLang={()=>setLang(v=>!v)}/>
 <header id="sports-home" className="sp-hero">
  <Photo name="imgFullBleedFieldPhotography" className="sp-hero-bg" eager/>
  <div className="sp-hero-wash" aria-hidden="true"/>
  <div className="division-nav-space" aria-hidden="true"/>
  <div className="sp-container sp-hero-content">
   <div className="sp-hero-copy" lang={lang?'ta':'en'}><p className="sp-hero-kicker">{lang?'சென்னையில் விளையாட்டுப் பயிற்சி':'Youth coaching in Chennai'}</p>
    <h1><span>{lang?'விளையாடத்':'Find their'}</span><span>{lang?'தயாரா?':'game.'}</span></h1>
    <p>{lang?'உங்கள் குழந்தைக்குப் பிடித்த விளையாட்டைக் கண்டறியுங்கள். சென்னையில் பயிற்சியைத் தொடங்குங்கள்.':'A first serve. A clever pass. A move they spotted on their own. Help your child discover a sport they’ll want to play again.'}</p>
    <div className="sp-action-row"><Action href="#training">{lang?'பயிற்சி':'See a practice session'} <span aria-hidden="true">↓</span></Action><a className="sp-text-cta" href="#sports-catalogue">{lang?'விளையாட்டுகள்':'Explore sports'} <span aria-hidden="true">↗</span></a></div>
    {lang&&<p className="sp-lang-note">The remaining catalogue and sample programme details are in English.</p>}
   </div>
   <div className="sp-contact-sheet" aria-label="Sports photography">
   {[['imgCollagePhoto1','At the chessboard'],['imgCollagePhoto2','Match day'],['imgFullBleedFieldPhotography','Football practice']].map(([name,caption],index)=><figure key={name} className={'sp-contact-photo sp-contact-'+index}><div className="sp-contact-photo-inner"><Photo name={name} alt={caption} eager/></div></figure>)}
   </div>
   <div className="sp-spotlight-wrap"><p>Explore coaching by sport</p><div className="sp-spotlights">{sports.map((sport,index)=><button key={sport.name} className={index===selected?'is-current':''} onClick={()=>open('sport',index)}><small>{String(index+1).padStart(2,'0')}</small><span>{sport.name}</span><b aria-hidden="true">↗</b></button>)}</div></div>
  </div>
 </header>
 </>;
}
function About({open}){const track=useRef(null);return <section className="sp-section sp-surface" id="sports-about"><div className="sp-container"><Small>Our approach</Small><h2>Room to be a beginner.</h2><div className="sp-about-grid"><div className="sp-about-copy"><h3>Start where they are.</h3><p>A child who has never held a racket needs a different challenge from one who already rallies. Tell us what they’ve tried and what they enjoy. We’ll help you choose a group.</p><Action onClick={()=>open('about')}>How coaching works ↗</Action></div><div className="sp-carousel-wrap"><div className="sp-carousel sp-academy-track" ref={track} aria-label="Academy photographs" tabIndex={0}>{academy.map(([photo,label],index)=><figure key={photo}><Photo name={photo} alt={label.toLowerCase()}/><figcaption>{String(index+1).padStart(2,'0')} · {label}</figcaption></figure>)}</div><EdgeControls track={track} label="academy photograph"/></div></div></div></section>}
function Catalogue({open,spread,setSpread}){const start=spread*2;const dragStart=useRef(null);return <section id="sports-catalogue" className="sp-section sp-cream"><div className="sp-container">
 <div className="sp-section-heading"><div><Small>Coaching programmes</Small><h2>The sports playbook.</h2></div><p>Turn the pages to compare age groups and training levels. Select a sport for details.</p></div>
 <div className="sp-book-stage"><div className="sp-athlete-rail sp-rail-left" aria-hidden="true">{strips.slice(0,4).map((name,i)=><Photo name={name} key={name} className={'sp-rail-photo sp-rail-'+i}/>)}</div>
 <div className="sp-book" key={spread} onPointerDown={e=>{dragStart.current=e.clientX}} onPointerUp={e=>{if(dragStart.current!==null&&Math.abs(e.clientX-dragStart.current)>45){setSpread(e.clientX<dragStart.current?1:0)}dragStart.current=null}}><div className="sp-book-binding" aria-hidden="true"/>{sports.slice(start,start+2).map((sport,i)=><button className="sp-book-page" key={sport.name} onClick={()=>open('sport',start+i)} aria-label={'View '+sport.name+' programme'}><Photo name={sport.photo} alt={''}/><Small>{String(start+i+1).padStart(2,'0')} · {sport.tag}</Small><h3>{sport.name}</h3><p>{sport.intro}</p></button>)}</div>
 <div className="sp-athlete-rail sp-rail-right" aria-hidden="true">{strips.slice(4).map((name,i)=><Photo name={name} key={name} className={'sp-rail-photo sp-rail-'+(3-i)}/>)}</div></div>
 <div className="sp-book-controls"><Action kind="outline" onClick={()=>setSpread(s=>1-s)}>{spread?'Previous spread ←':'Open the playbook ↗'}</Action><span aria-live="polite">SPREAD 0{spread+1} · 02</span></div>
 </div></section>}
function CentreSection({open}){
 return <section className="sp-turf" id="sports-centres"><section className="sp-container sp-turf-grid">
 <article><Small>Before you join</Small><h2>Practice that fits your week.</h2>
 <p>Tell us your area, preferred days and playing experience. Ask which local group suits your child and what to bring for a first session.</p>
 <Action kind="cream" onClick={()=>open('enquiry')}>Ask about a centre ↗</Action>
 <section className="sport-questions">
 {['Which group is right for a beginner?','Are there camps or events coming up?','Can I enquire about a turf or court?'].map((q,i)=><details key={q}><summary>{q}</summary><p>{['Share what your child has tried so far. Ask the coach about group size, player levels and a trial before choosing a batch.','Ask about dates, age groups, equipment and registration for your preferred sport.','Choose your sport, venue and preferred time. NavDev will check the price and confirm the slot with you.'][i]}</p>{i===2?<a className="journey-link" href="#sports-turf">Book a venue ↗</a>:<button className="journey-link" onClick={()=>open('enquiry',0,{prompt:q})}>Ask the team ↗</button>}</details>)}
 </section></article><Photo name="imgTurfAtBlueHour" alt="A playing field at dusk"/>
 </section></section>
}
function Footer({open}){return <footer className="sp-footer" id="sports-contact"><div className="sp-container"><Small>CONTACT NAVDEV SPORTS</Small><h2>Still choosing?</h2><p>Tell us what your child enjoys and which days work for your family.</p><Action kind="cream" onClick={()=>open('enquiry')}>Contact the team ↗</Action><div className="sp-footer-grid"><div><Small>EXPLORE</Small><a href="#sports-about">About</a><a href="#sports-catalogue">Sports catalogue</a><a href="#sports-centres">Centres</a></div><div><Small>ON THE FIELD</Small><a href="#training">Practice sessions</a><a href="#sports-turf">Book a turf or court</a><a href="#partnerships">Partner with us</a></div><div><Small>SUPPORT</Small><button onClick={()=>open('enquiry')}>Contact and enquiry</button><button onClick={()=>open('privacy')}>Privacy and terms</button></div><div><a href="/" className="sp-footer-brand">NavDev Sports</a><Small>A NAVDEV GROUP PROGRAMME</Small><a href="/">Return to NavDev Group ↗</a></div></div><ContactLinks site="sports"/><small>© {new Date().getFullYear()} NavDev Sports</small></div></footer>}

function DetailDialog({detail,open,close}){const ref=useRef(null);useEffect(()=>{const d=ref.current;if(detail&&!d.open)d.showModal();if(!detail&&d.open)d.close()},[detail]);const kind=detail?.kind,index=detail?.index||0,sport=sports[index];
 let title='',body=null;
 if(kind==='sport'){title=sport.name;body=<><Photo name={sport.photo} className="sp-dialog-photo" alt=""/><p>{sport.description}</p><dl className="sp-facts"><div><dt>Age groups</dt><dd>Ages {sport.age}</dd></div><div><dt>Training levels</dt><dd>{sport.levels}</dd></div></dl><p>Confirm age eligibility, venue and timings with the centre.</p><Action onClick={()=>open('enquiry',0,{sport:sport.name})}>Enquire about {sport.name} ↗</Action></>}
 if(kind==='about'){title='About NavDev Sports';body=<><Photo name="imgCoachingInActionPhoto" className="sp-dialog-photo" alt=""/><p>We help children find a sport they look forward to playing, and give parents a clear view of their progress.</p><dl className="sp-facts"><div><dt>01 / Our story</dt><dd>NavDev Sports brings coaching, centres and family support into one academy experience.</dd></div><div><dt>02 / Our vision</dt><dd>Make quality sports coaching easier for every child to access.</dd></div><div><dt>03 / Our mission</dt><dd>Teach skills in age-appropriate groups, build confidence and make progress visible to families.</dd></div></dl><Action onClick={()=>open('enquiry')}>Explore training ↗</Action></>}
 if(kind==='enquiry'){title='Talk to the academy';body=<FamilyForm division="Sports" options={sports.map(s=>s.name)} initial={detail.extra.sport} prompt={detail.extra.prompt}/>}
 if(kind==='privacy'){title='Privacy & terms';body=<><p>Use an adult’s contact details for enquiries. Ask for the centre’s terms before registering or paying any fees.</p></>}
 return <dialog ref={ref} className="sp-dialog" onCancel={e=>{e.preventDefault();close()}} onClose={close} onClick={e=>{if(e.target===ref.current)close()}} aria-labelledby="sp-dialog-title"><div className="sp-dialog-inner"><button className="sp-dialog-close" onClick={close} type="button" aria-label="Close dialog">×</button><Small>NavDev Sports</Small><h2 id="sp-dialog-title">{title}</h2>{body}</div></dialog>
}

export default function SportsPage(){const [detail,setDetail]=useState(null),[spotlight,setSpotlight]=useState(null),[spread,setSpread]=useState(0),[lang,setLang]=useState(()=>{try{return localStorage.getItem('navdev-language')==='ta'}catch{return false}});
 useEffect(()=>{try{localStorage.setItem('navdev-language',lang?'ta':'en')}catch{}},[lang]);
 const open=(kind,index=0,extra={})=>{if(kind==='sport'){setSpotlight(index);setSpread(Math.floor(index/2))}setDetail({kind,index,extra})};const close=()=>setDetail(null);

 useEffect(()=>{const section=document.getElementById(location.hash.slice(1));if(section)requestAnimationFrame(()=>section.scrollIntoView({behavior:'instant'}))},[]);
 return <div className="sports-division"><a className="sp-skip" href="#training">Skip to sports content</a><Hero open={open} selected={spotlight} lang={lang} setLang={setLang}/><main><Training sports={sports} open={open}/><About open={open}/><Catalogue open={open} spread={spread} setSpread={setSpread}/><CentreSection open={open}/><Booking/><Partnerships/></main><Footer open={open}/><DetailDialog detail={detail} open={open} close={close}/></div>
}
