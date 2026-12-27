import {EmailDraft} from './contact-links.jsx';
import {attribution} from './journeys';
import React,{useState,useEffect,useRef} from 'react';
import {Button as Action} from '@astryxdesign/core/Button';
import {asset,programmes,branches,gallery,news} from './content';
import {divisionHref} from './division-routes';

export const foundationPage=location.pathname.replace(/\/$/,'')==='/foundation';
const home=foundationPage?'/':'';
export const names=['Class','Preschool','Sports','Foundation'];
const ages=['2–4','5–8','9–12','13–17'];
const cities=branches.map(([name])=>name.split(' · ')[0]);
const CTA=({children,...props})=><Action label={children} size="lg" variant="primary" className="button nd-action" endContent={<span aria-hidden="true">↗</span>} {...props}/>;
const picture=(key,alt='')=><img src={asset(key)} alt={alt} loading="lazy"/>;
const paths=['Tuition & skills','Early learning','Coaching & clubs','Education support'];
export function GroupNav({ta,toggle}){
 const [open,setOpen]=useState(false),[panel,setPanel]=useState('');
 const bar=useRef(null);
 const [query,search]=useState('');
 const labels=ta?['வகுப்புகள்','மழலையர் பள்ளி','விளையாட்டு','அறக்கட்டளை']:names;
 const keywords=['tuition mathematics maths english science coding robotics classes neet jee exam prep stem கணிதம் வகுப்பு பயிற்சி','preschool school daycare nursery lkg ukg early years play group படிப்பு பள்ளி','sports training badminton pickleball volleyball basketball cricket court turf football tennis chess kabaddi coaching கால்பந்து சதுரங்கம் கபடி','foundation scholarship school support volunteer donate education உதவி நன்கொடை'];
 const shown=programmes.map((p,i)=>({...p,i})).filter(({i})=>(labels[i]+' '+paths[i]+' '+keywords[i]).toLowerCase().includes(query.trim().toLowerCase()));
 function close(){setPanel('');setOpen(false);search('')}
 useEffect(()=>{
  const away=e=>{if(!bar.current.contains(e.target))close()};
  const key=e=>{if(e.key==='Escape')close()};
  document.addEventListener('pointerdown',away);document.addEventListener('keydown',key);
  return ()=>{document.removeEventListener('pointerdown',away);document.removeEventListener('keydown',key)};
 },[]);
 const togglePanel=(id,label)=><button type="button" aria-expanded={panel===id} aria-controls={id} onClick={()=>setPanel(panel===id?'':id)}>{label} <span aria-hidden="true">⌄</span></button>;
 return <header className="nav-shell group-bar" ref={bar} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))close()}}>
 <nav className="navbar" aria-label="Main navigation" onClick={e=>{if(e.target.closest('a'))close()}}>
 <a className="brand" href={home||'#home'}><span className="mark">N</span>NavDev</a>
 <button className="mobile-lang" lang={ta?'en':'ta'} onClick={()=>{toggle();close()}}>{ta?'English':'தமிழ்'}</button>
 <button className="mobile-programmes" aria-expanded={panel==='divisions'} aria-controls="divisions" onClick={()=>{close();if(panel!=='divisions')setPanel('divisions')}}>{ta?'பிரிவுகள்':'Programmes'} <span aria-hidden="true">⌄</span></button>
 <button className="menu-toggle" aria-label={open?'Close menu':'Menu'} aria-expanded={open} aria-controls="navigation" onClick={()=>{close();setOpen(!open)}}>
 <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8"><path d={open?'M5 5L19 19M5 19 19 5':'M3 8h18M3 16h18'}/></svg></button>
 <div className={'nav-links '+(open?'open':panel==='divisions'?'quick-programmes':'')} id="navigation">
 {foundationPage&&<a href="#help">{ta?'உதவி':'Get involved'}</a>}
 <a href={home+'#about'}>{ta?'எங்களைப் பற்றி':'About'}</a>
 {togglePanel('divisions',ta?'பிரிவுகள்':'Programmes')}
 <div id="divisions" className="nav-pop" hidden={panel!=='divisions'}>
 <input type="search" aria-label={ta?'பிரிவைத் தேடுங்கள்':'Search programmes'} placeholder={ta?'பாடம் அல்லது விளையாட்டு':'Search by subject or sport'} value={query} onChange={e=>search(e.target.value)}/>
 {shown.map(({id,photo,i})=><a href={divisionHref[id]} key={id}>{picture(photo)}<strong>{labels[i]}</strong><small>{ta?['பாடங்கள் மற்றும் திறன்கள்','ஆரம்பக் கல்வி','பயிற்சி','கல்வி உதவி'][i]:paths[i]}</small></a>)}
 {!shown.length&&<p role="status">{ta?'பொருத்தம் இல்லை':'No match yet. Try the programme finder.'}</p>}
 <a href={home+'#match'}>{ta?'எது பொருத்தம்?':'Help me choose'} ↗</a></div>
 <a href={home+'#locations'}>{ta?'மையங்கள்':'Centres'}</a>
 {togglePanel('community',ta?'சமூகம்':'Community')}
 <div id="community" className="nav-pop" hidden={panel!=='community'}>
 {Object.entries({life:'Life at NavDev',stories:'Parent stories',news:'News & events',faq:'FAQs'}).map(([key,label])=><a key={key} href={home+'#'+key}>{ta?({life:'நவ்தேவ் வாழ்க்கை',stories:'பெற்றோர் அனுபவங்கள்',news:'செய்திகள்',faq:'கேள்விகள்'})[key]:label}</a>)}
 <a href="/foundation#help">{ta?'கல்வி உதவி':'Support & giving'} ↗</a></div>
 <a className="mobile-contact" href="#contact">{ta?'தொடர்பு':'Enquire now'} ↗</a>
 <button className="desktop-lang" onClick={toggle} lang={ta?'en':'ta'}>{ta?'English':'தமிழ்'}</button></div>
 <CTA className="button nd-action nav-trial" href="#contact">{ta?'தொடர்பு':'Enquire now'}</CTA>
 </nav></header>
}

export function Manifesto({ta}){
 return <section id="about" className="section group-belief" data-motion="blend">
 <div className="wrap">
 <h2>{ta?'ஒவ்வொரு குழந்தைக்கும் ஆராயும் சுதந்திரம்,':'Every child deserves the freedom to explore,'} {picture(programmes[1].hero[2][0])} {ta?'கற்கும் நம்பிக்கை,':'the confidence to learn,'} {picture(programmes[0].hero[2][0])} {ta?'விளையாட இடம்,':'the space to play'} {picture(programmes[2].photo)} <em>{ta?'வளர வாய்ப்பு வேண்டும்.':'and the chance to grow.'}</em></h2>
 <a className="group-link" href="#why">{ta?'எங்கள் அணுகுமுறை':'Our approach'} ↓</a></div></section>
}

export function Match({ta,enquire}){
 const [age,setAge]=useState(''),[interest,setInterest]=useState(''),[city,setCity]=useState('');
 const [step,setStep]=useState(0);
 const interests=ta?['பள்ளிக்கு முன் கற்றல்','பள்ளிப் பாடங்கள்','நிரலாக்கம்','பேச்சுத்திறன்','விளையாட்டு','கல்வி உதவி']:['Early learning','School subjects','Coding & technology','Communication','Sports & fitness','School support'];
 const index=[1,0,0,0,2,3][interest];
 const choice=programmes[index];
 const questions=ta?['குழந்தையின் வயது என்ன?','எதில் ஆர்வம் உள்ளது?','எந்த நகரம்?']:['How old is your child?','What would they like to explore?','Where are you looking?'];
 const options=[ages,interests,[...cities,ta?'வேறு ஊர்':'Somewhere else']];
 const answers=[age,interest,city];
 const change=[setAge,setInterest,setCity];
 const details=[age,interests[interest],city].filter(Boolean);
 const ref=useRef(null);
 function go(n){
  setStep(n);
  requestAnimationFrame(()=>{
   const heading=ref.current;
   heading?.focus({preventScroll:true});
   if(heading && heading.getBoundingClientRect().top<100) heading.closest('.match-body').scrollIntoView({block:'start'});
  });
 }
 return <section className="section match" id="match" data-motion="blend"><div className="wrap group-split">
 <div className="match-intro">
  <p className="overline">{ta?'வழிகாட்டி':'Programme finder'}</p>
  <h2>{ta?'உங்கள் குழந்தைக்கு எது பொருத்தம்?':<>Find the <em>right fit.</em></>}</h2>
  <div className="snapshots" aria-hidden="true">
   {[programmes[1].hero[0][0],programmes[0].hero[0][0],gallery[1][0]].map((photo,i)=><div key={photo}>{picture(photo)}</div>)}
   <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"><path d="M4 60 Q43 82 47 42 C52 -6 6 26 40 40 Q67 53 92 12 M66 16l27-6-3 27"/></svg>
  </div>
 </div>
 <div className="match-body">
 <div className="steps" role="progressbar" aria-label="Programme finder" aria-valuenow={step} aria-valuemin={0} aria-valuemax={3}>{[0,1,2].map(n=><i key={n} className={step>=n?'lit':''}/>)}</div>
 {step===3&&<p className="overline">{details.join(' · ')}</p>}
 <h3 ref={ref} tabIndex="-1">{step===3?'NavDev '+names[index]:questions[step]}</h3>
 {step<3?<div className="choices" key={step}>{options[step].map((o,i)=>{
 const value=step===1?i:o;
 return <button key={o} aria-pressed={answers[step]===value} onClick={()=>{change[step](value);go(step+1)}}><span>{o}</span><span aria-hidden="true">↗</span></button>})}</div>:
 <><p>{ta?'வயதுத் தகுதி, இடம் மற்றும் நேரத்தை மையத்துடன் உறுதி செய்யவும்.':('Check age eligibility and availability '+(cities.includes(city)?'in '+city:'near you')+'.')}</p>
 <div className="actions"><CTA href={divisionHref[choice.id]}>{ta?'மேலும் அறிய':'Explore '+names[index]}</CTA>
 <button className="group-link" onClick={()=>enquire(choice.label,{age,city:cities.includes(city)?city:'',questions:interests[interest]})}>{ta?'விசாரிக்க':'Ask the team'} ↗</button></div></>}
 {step>0&&<button className="back" onClick={()=>go(step-1)}>← {ta?'பின்செல்':'Back'}</button>}
 </div></div></section>
}

export function Approach({ta}){
 const [active,setActive]=useState(0);
 const photos=[programmes[0].photo,programmes[0].hero[2][0],programmes[2].hero[1][0],gallery[4][0],programmes[1].hero[1][0],programmes[3].hero[0][0]];
 const icons=[
 'M12 2v20M2 12h20M5 5l14 14M5 19 19 5',
 'M12 7 Q8 3 2 5v14q6-2 10 2 4-4 10-2V5q-6-2-10 2v14',
 'M2 18l7-8 5 4 8-10M14 4h8v8',
 'M12 21 3 12C-2 3 8 0 12 7 16 0 26 3 21 12Z',
 'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6',
 'M12 22V11Q11 2 2 3q0 10 10 10M12 18q0-10 10-10 0 10-10 10'
 ];
 const items=ta?['தனிப்பட்ட கவனம்','செயல்வழிக் கற்றல்','தன்னம்பிக்கை','பெற்றோர் பங்கேற்பு','பாதுகாப்பு','சம வாய்ப்பு']:['Individual attention','Learning by doing','Confidence to try again','Parents as partners','Safety and wellbeing','Access to education'];
 const copy=ta?['உங்கள் குழந்தை எங்கே உதவி தேடுகிறது எனப் பேசுங்கள்.','கதைகள், சோதனைகள், விளையாட்டுகள் மூலம் கற்போம்.','தவறுகளிலிருந்து கற்றுக்கொண்டு மீண்டும் முயற்சிப்போம்.','வீட்டிலும் கற்றலைத் தொடர ஆசிரியரிடம் பேசுங்கள்.','மையத்தின் பாதுகாப்பு நடைமுறைகளை அறியுங்கள்.','கல்வி உதவி பற்றி அறக்கட்டளையிடம் கேளுங்கள்.']:['Start with the question your child was too shy to ask in class.','A story to act out, a circuit to build, a new pass to practise.','A missed shot is a chance to adjust and try again.','Talk with a teacher about what to practise at home.','Before your first visit, ask who supervises each session and how pickup works.','Explore scholarships and learning materials with the Foundation.'];
 return <section id="why" className="section approach" data-motion="blend"><div className="wrap why-layout">
  <div className="why-art" aria-hidden="true">
   <div className="why-photo">{photos.map((key,i)=><img key={key} className={Math.max(active,0)===i?'shown':''} loading="lazy" src={asset(key)} alt=""/>)}</div>
   <svg className="why-star" viewBox="0 0 100 100">{Array.from({length:12},(_,i)=><rect key={i} x="44" y="1" width="12" height="50" rx="3" transform={'rotate('+i*30+' 50 50)'}/>)}</svg>
   <svg className="why-loop" viewBox="0 0 220 130" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"><path d="M7 101 C76 139 119 22 68 35 C5 52 94 176 211 12 M168 19L213 9 206 51"/></svg>
  </div>
  <div className="why-content">
   <h2>{ta?'நவ்தேவ் ஏன்?':<>Why <em>NavDev?</em></>}</h2>
   <div className="why-list">{items.map((title,i)=><div key={i} className={i===active?'chosen':''}>
    <h3><button aria-expanded={i===active} aria-controls={'reason-'+i} onClick={()=>setActive(active===i?-1:i)}>
     <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icons[i]}/></svg>{title}<span aria-hidden="true">+</span>
    </button></h3>
    <div id={'reason-'+i} aria-hidden={i!==active}><p>{copy[i]}</p></div>
   </div>)}</div>
  </div>
 </div></section>
}

function FoundationHome({ta,enquire}){
 const [route,setRoute]=useState(()=>location.hash==='#volunteer'?2:0);
 useEffect(()=>{
  function follow(){if(location.hash==='#volunteer'){setRoute(2);document.getElementById('help')?.scrollIntoView()}}
  follow();window.addEventListener('hashchange',follow);
  return ()=>window.removeEventListener('hashchange',follow);
 },[]);
 const t=(en,tm)=>ta?tm:en;
 const routes=[
  [t('For families','குடும்பங்களுக்கு'),t('Help with school costs','கல்விச் செலவு உதவி'),t('Ask about scholarships, books or uniforms in your area. Start with your town and the type of support you need.','உங்கள் பகுதியில் கல்வி உதவித்தொகை, புத்தகங்கள் அல்லது சீருடை பற்றி கேளுங்கள்.'),t('Check which programmes are open and who can apply.','விண்ணப்பிக்கத் தகுதி மற்றும் காலத்தை அறியுங்கள்.'),t('Ask how to submit documents privately for review.','ஆவணங்களைப் பாதுகாப்பாகச் சமர்ப்பிக்கும் வழியைக் கேளுங்கள்.'),t('Ask about support','உதவி கேட்க'),0],
  [t('For donors','நன்கொடையாளர்களுக்கு'),t('Donate for free education','இலவசக் கல்விக்கு உதவுங்கள்'),t('A set of textbooks, a school uniform or a contribution towards fees can make the next term possible.','பாடப்புத்தகங்கள், சீருடை அல்லது கட்டண உதவி வழங்கலாம்.'),t('Ask which campaigns are active and how funds will be used.','தற்போதைய தேவை மற்றும் நிதிப் பயன்பாட்டைக் கேளுங்கள்.'),t('Confirm the official donation channel and receipt process before giving.','நன்கொடை வழி மற்றும் ரசீது முறையை உறுதிப்படுத்துங்கள்.'),t('Ask about donating','நன்கொடை பற்றி கேட்க'),2],
  [t('For volunteers','தன்னார்வலர்களுக்கு'),t('Share what you know','உங்கள் திறனைப் பகிருங்கள்'),t('Tell us about a skill you can share, the languages you speak and the time you have available.','உங்கள் திறன்கள், மொழிகள், நேரம் பற்றி தெரிவியுங்கள்.'),t('Check which local projects need help.','உதவி தேவைப்படும் திட்டங்களை அறியுங்கள்.'),t('Discuss orientation and safeguarding before joining an activity.','செயல்பாட்டுக்கு முன் பாதுகாப்பு நடைமுறைகளை அறியுங்கள்.'),t('Offer your time','தன்னார்வப் பணி'),1]
 ];
 const [label,title,copy,first,next,action,photo]=routes[route];
 function show(i){setRoute(i);document.getElementById('help').scrollIntoView({block:'start'})}
 return <section className="foundation-home">
  <section className="fund-intro" id="giving"><section className="wrap journey-grid">
   <article><small>NavDev Foundation</small><h1>{t(<>Education for all. <em>Opportunities for every child.</em></>,'அனைவருக்கும் கல்வி. ஒவ்வொரு குழந்தைக்கும் வாய்ப்புகள்.')}</h1>
   <p>{t('A child’s place in the classroom shouldn’t depend on the cost of a uniform or a set of books.','கல்விச் செலவு குழந்தையின் கற்றலுக்குத் தடையாக இருக்கக் கூடாது.')}</p>
   <section className="actions"><CTA onClick={()=>show(0)}>{t('Find support','உதவி பெற')}</CTA><button className="group-link" onClick={()=>show(1)}>{t('Give support','உதவி வழங்க')} ↘</button></section></article>
   <figure>{picture(programmes[3].photo)}{picture(gallery[3][0])}</figure>
  </section></section>
  <section id="help" className="fund-help"><section className="wrap">
   <nav aria-label="Foundation interests">{routes.map(([name],i)=><button key={name} aria-pressed={route===i} onClick={()=>setRoute(i)}>{name}</button>)}</nav>
   <section className="journey-grid" key={route}><figure>{picture(programmes[3].hero[photo][0])}</figure>
   <article aria-live="polite"><small>{label}</small><h2>{title}</h2><p>{copy}</p><ol><li>{first}</li><li>{next}</li></ol>
   <CTA onClick={()=>enquire('Foundation',{questions:action+' — '+title})}>{action}</CTA></article></section>
  </section></section>
  <section className="fund-trust"><section className="wrap journey-grid"><h2>{t('Before you share anything.','விவரங்களைப் பகிரும் முன்.')}</h2><article>
  {[[t('Does an enquiry guarantee support?','உதவி உறுதியா?'),t('No. Eligibility, funding and available places need to be confirmed by the Foundation.','தகுதி மற்றும் நிதி இருப்பை அறக்கட்டளை உறுதிப்படுத்த வேண்டும்.')],
  [t('What should I share here?','என்ன பகிரலாம்?'),t('Use an adult’s contact details and a brief question. Leave out children’s names, ID numbers, financial records and documents.','பெரியவரின் தொடர்புத் தகவல் மட்டும் போதும். குழந்தையின் பெயர், அடையாள எண் அல்லது ஆவணங்களைச் சேர்க்க வேண்டாம்.')],
  [t('Can I donate on this page?','இங்கு நன்கொடை செலுத்தலாமா?'),t('This page accepts enquiries only. Ask for the registered organisation name, a verified payment link and details of how to receive a receipt.','இங்கு பணம் செலுத்த முடியாது. அதிகாரப்பூர்வ வழி மற்றும் ரசீது பற்றி கேளுங்கள்.')]].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </article></section></section>
 </section>
}

export function Foundation({ta,enquire}){
 if(foundationPage)return <FoundationHome ta={ta} enquire={enquire}/>;
 return <><section className="giving dark" id="giving">
 {picture('imgCarouselFoundationMealDrive')}
 <div className="wrap"><p className="overline">NavDev Foundation</p>
 {React.createElement(foundationPage?'h1':'h2',null,ta?'திறமை எங்கும் உள்ளது. வாய்ப்பும் அப்படியே இருக்கட்டும்.':<>Talent is everywhere.<br/><em>Opportunity should be too.</em></>)}
 <p>{ta?'கல்வி உதவித்தொகை, சீருடை மற்றும் கற்றல் பொருட்கள் மூலம் குழந்தைகளுக்கு உதவுங்கள்.':'A uniform, a school kit or help with fees can keep a child learning. Discover how to get support or take part.'}</p>
 <div className="actions"><CTA href={foundationPage?'#help':'/foundation'}>{ta?'மேலும் அறிய':foundationPage?'How to help':'Meet the Foundation'}</CTA>
 {!foundationPage&&<a className="group-link" href="/foundation#volunteer">{ta?'தன்னார்வலர்':'Volunteer'} ↗</a>}</div></div>
 </section>

 </>
}

export function Locations({ta,enquire}){
 const [query,setQuery]=useState('');
 const results=branches.filter(b=>b.join(' ').toLowerCase().includes(query.trim().toLowerCase()));
 return <section className="section dark places" id="locations" data-motion="blend"><div className="wrap group-split">
 <div><h2>{ta?'உங்கள் அருகில்.':'Find a centre.'}</h2>
 <label>{ta?'நகரம் அல்லது அஞ்சல் குறியீடு':'Search by city, area or PIN code'}<input type="search" placeholder="Chennai, Adyar, 600020…" value={query} onChange={e=>setQuery(e.target.value)}/></label>
 <p className="note">{ta?'மாதிரி இடங்கள். வருகைக்கு முன் முகவரியை உறுதி செய்யவும்.':'Sample locations · Confirm before visiting.'}</p></div>
 <div>{results.map(([name,address])=><details key={name}><summary>{name}</summary><p>{address}</p><div className="actions">
 <a className="group-link" target="_blank" rel="noreferrer" href={'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(name.replace(' · ', ', '))}>{ta?'வரைபடம்':'View area on map'} ↗</a>
 <button className="group-link" onClick={()=>enquire('',{city:name.split(' · ')[0],questions:name})}>{ta?'நேரில் வர':'Ask about a visit'} ↗</button>
 </div></details>)}
 {!results.length&&<><p>{ta?'பொருத்தமான மையம் இல்லை.':'No matching centre in this directory.'}</p><button className="group-link" onClick={()=>enquire('',{city:query})}>{ta?'விசாரிக்க':'Ask about your area'} ↗</button></>}</div>
 </div></section>
}

export function Updates({ta}){
 const [index,setIndex]=useState(0);
 const dialog=useRef(null);
 const photos=[programmes[2].hero[1][0],gallery[4][0],programmes[0].hero[0][0],programmes[3].hero[2][0]];
 const titles=ta?['விளையாட்டு நாள்','பெற்றோர் ஆசிரியர் சந்திப்பு','நிரலாக்கக் குழு','கல்வி உதவித்தொகை செய்திகள்']:['Annual sports day','Parent–teacher fair','Coding club for Grades 6–9','Scholarship updates'];
 const tags=ta?['14 ஜனவரி','02 பிப்ரவரி','தொடக்கம்','அறக்கட்டளை']:news.map(item=>item[0]);
 const descriptions=ta?['ஓட்டப்பந்தயம், சதுரங்கம் மற்றும் கபடி போட்டிகளில் குடும்பத்தினருடன் பங்கேற்கலாம்.','மாணவர்களின் படைப்புகளைப் பார்த்து ஆசிரியர்களுடன் உரையாடலாம்.','6 முதல் 9 ஆம் வகுப்பு மாணவர்கள் ஒரு செயலியை உருவாக்கக் கற்கலாம்.','கல்வி உதவித்தொகை மற்றும் விண்ணப்ப முறை பற்றி அறக்கட்டளையிடம் கேளுங்கள்.']:news.map((item,i)=>i===3?'Ask the Foundation team about available scholarships and how to apply.':item[2]);
 return <section className="section updates" id="news" data-motion="blend"><div className="wrap">
 <h2>{ta?'நவ்தேவ் நிகழ்வுகள்':'News & events.'}</h2>
 <p className="note">{ta?'மாதிரி நிகழ்வுகள். தேதிகள் உறுதிப்படுத்தப்படவில்லை.':'Sample events · Dates to be confirmed.'}</p>
 <div className="dispatches">{news.map(([tag,title],i)=><button key={title} onClick={()=>{setIndex(i);dialog.current.showModal()}}>
 {picture(photos[i])}<small>{tags[i]}</small><strong>{titles[i]}</strong><span aria-hidden="true">↗</span></button>)}</div>
 <dialog ref={dialog} className="dispatch"><button aria-label="Close" onClick={()=>dialog.current.close()}>×</button>
 {picture(photos[index])}<p>{ta?'மாதிரி நிகழ்வு':'Sample event'} · {tags[index]}</p><h3>{titles[index]}</h3><p>{descriptions[index]}</p></dialog>
 </div></section>
}
const faqs=[
 ['Where should we start?','Try the programme finder, then ask the relevant team about age groups and the right starting level.','எங்கு தொடங்குவது?','வழிகாட்டியைப் பயன்படுத்தி வயதுத் தகுதியை உறுதி செய்யுங்கள்.'],
 ['Can we visit or try a class?','Choose a programme and location in the enquiry form. Ask about trial dates, fees and what to bring. A visit needs confirmation from the centre.','நேரில் வர முடியுமா?','பிரிவையும் இடத்தையும் தேர்வு செய்து மையத்திடம் நேரத்தை உறுதி செய்யுங்கள்.'],
 ['What are the fees?','Fees depend on the centre and programme. Request a written breakdown including materials, equipment and refund terms before enrolling.','கட்டணம் எவ்வளவு?','கட்டணம் மையம் மற்றும் வகுப்பைப் பொறுத்தது. சேரும் முன் முழு விவரங்களையும் கேளுங்கள்.'],
 ['Can my child join more than one programme?','You can enquire about more than one. Each division confirms its own places and timetable.','ஒன்றுக்கும் மேற்பட்ட வகுப்புகளில் சேரலாமா?','ஒவ்வொரு பிரிவிலும் நேரம் மற்றும் இடத்தைத் தனியாக உறுதி செய்யவும்.'],
 ['Is financial support available?','Contact NavDev Foundation to ask about scholarship eligibility and learning materials.','கல்வி உதவி கிடைக்குமா?','கல்வி உதவித்தொகைக்கு நவ்தேவ் அறக்கட்டளையை அணுகவும்.']
];
export function FAQ({ta}){
 return <section className="section questions" id="faq" data-motion="blend"><div className="wrap group-split"><div><h2>{ta?'பெற்றோர் கேட்கும் கேள்விகள்':'Questions parents ask.'}</h2></div>
 <div>{faqs.map(q=><details key={q[0]}><summary>{q[ta?2:0]}</summary><p>{q[ta?3:1]}</p></details>)}</div></div></section>
}

export function Enquiry({ta,lead,setLead}){
 const [status,setStatus]=useState('');
 const [draft,setDraft]=useState('');
 const endpoint=import.meta.env.VITE_ENQUIRY_ENDPOINT;
 useEffect(()=>{setDraft('');setStatus('')},[lead]);
 async function submit(e){
   e.preventDefault();
   if(status==='pending'||status==='sent')return;
   const data={...Object.fromEntries(new FormData(e.currentTarget)),...(endpoint?attribution():{})};
   if(!endpoint){
     setStatus('ready');
   setDraft(Object.entries(data).filter(([,v])=>v).map(([k,v])=>k+': '+v).join('\n'));return;
   }
   setStatus('pending');
   try{
     const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
     if(!response.ok||response.headers.get('content-type')?.includes('text/html'))throw Error();
     setStatus('sent');
   }catch{setStatus('error')}
 }
 return <section id="contact" className="section dark enquire" data-motion="blend"><div className="wrap group-split">
 <div><p className="overline">{ta?'தொடர்புக்கு':foundationPage?'NavDev Foundation':'Talk to NavDev'}</p>
 <h2>{ta?'உங்கள் குழந்தையின் அடுத்த படி.':foundationPage?'How can we help?':<>Let’s find what makes your child <em>shine.</em></>}</h2>
 <p>{endpoint?(ta?'எப்போது பேசலாம் என்று தெரிவிக்கவும்.':'Tell us when to reach you and what you’d like to explore.'):(ta?'விசாரணையைத் தயாரித்து நகலெடுக்கலாம். இந்தப் பக்கம் தகவல்களை அனுப்பாது.':'Prepare a message to share. Nothing is sent automatically.')}</p></div>
 <form onSubmit={submit} onChange={()=>{setDraft('');setStatus('')}}>
 <label>{ta?'பெயர்':'Your name'}<input name="Name" pattern=".*\S.*" placeholder={ta?'முழுப் பெயர்':'Full name'} required autoComplete="name"/></label>
 <label>{ta?'தொலைபேசி எண்':'Mobile number'}<input type="tel" name="Phone" autoComplete="tel" pattern="[+]?(?:[0-9] *){7,15}" maxLength={22} placeholder="+91 98765 43210" title="Enter 7 to 15 digits, with an optional country code" required/></label>
 {foundationPage?<input type="hidden" name="Programme" value="Foundation"/>:<> <label>{ta?'பிரிவு':'Programme'}<select name="Programme" value={lead.programme||''} required onChange={e=>setLead({...lead,programme:e.target.value})}><option value="">{ta?'தேர்வு செய்க':'Choose a division'}</option>{programmes.map((p,i)=><option key={p.id} value={names[i]}>{names[i]}</option>)}</select></label>
 <label>{ta?'வயது':'Age group'}<select name="Age" value={lead.age||''} onChange={e=>setLead({...lead,age:e.target.value})}><option value="">{ta?'விருப்பம்':'Optional'}</option>{ages.map(age=><option key={age}>{age}</option>)}</select></label></>}
 <label>{ta?'நகரம்':'City or area'}<input name="Location" placeholder={ta?'நகரம் அல்லது பகுதி':'Town or neighbourhood'} value={lead.city||''} onChange={e=>setLead({...lead,city:e.target.value})}/></label>
 <label>{ta?'அழைக்க ஏற்ற நேரம்':'Best time to call'}<input name="Callback" placeholder={ta?'மாலை 5 மணிக்குப் பிறகு':'After 5 pm'}/></label>
 <label className="wide">{ta?'உங்கள் கேள்வி':'What would you like to ask?'}<textarea name="Message" placeholder={ta?'கட்டணம் அல்லது நேரம்':'Fees, timings or availability'} rows="2" value={lead.questions||''} onChange={e=>setLead({...lead,questions:e.target.value})}/></label>
 <label className="wide permission"><input name="Consent" type="checkbox" value="Yes" required/>{ta?'இந்த விசாரணை பற்றி என்னைத் தொடர்புகொள்ள ஒப்புக்கொள்கிறேன்.':'I agree to be contacted about this enquiry.'}</label>
 <CTA type="submit" isDisabled={status==='pending'||status==='sent'} isLoading={status==='pending'}>{endpoint?(ta?'அழைக்கக் கோருங்கள்':'Request a callback'):(ta?'செய்தியைத் தயாரிக்க':'Prepare enquiry')}</CTA>
 {draft&&<div className="wide"><textarea aria-label="Enquiry draft" readOnly rows="6" value={draft} onFocus={e=>e.target.select()}/><EmailDraft site={foundationPage?'foundation':'org'} draft={draft} ta={ta}/><button className="group-link" type="button" onClick={async()=>{try{await navigator.clipboard.writeText(draft);setStatus('copied')}catch{setStatus('select')}}}>{ta?'நகலெடு':'Copy message'}</button></div>}
 <p className="wide" role="status">{{ready:ta?'செய்தி தயார். மின்னஞ்சல் மூலம் அனுப்பவும்.':'Draft ready. Send it from your email app or copy it to share.',pending:'Sending…',sent:'Request sent.',error:'Unable to send. Please try again.',copied:'Copied.',select:'Select the message above and copy it.'}[status]}</p>
 </form></div></section>
}
