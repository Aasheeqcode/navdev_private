import React,{useEffect,useRef,useState} from 'react';
import {games,partners,durations,dayInIndia,problem,startsAt,venues,matchVenue} from '../../sports-request.js';
import './sports-services.css';

const cover=name=>'/assets/sports/'+name+'.webp';
const partnerCopy={
 'Companies':['Corporate sports','Get the whole office playing.','Plan a one-day tournament, an interdepartmental league or weekly games for colleagues of different abilities.','imgCollagePhoto2'],
 'Schools':['School programmes','More time on the field.','Build a coaching programme around the school timetable, plan a sports day or bring neighbouring schools together for a tournament.','imgCoachingInActionPhoto'],
 'Clubs & communities':['Local partnerships','Give your group a home ground.','Find a regular slot for your club, host a community competition or discuss making your facility available for local games.','imgTurfAtBlueHour']
};
const labels={'Companies':'Corporate','Schools':'Schools','Clubs & communities':'Clubs & communities'};
function initial(kind){
 return {kind,game:'Football',area:'',venue:'',date:dayInIndia(Date.now()+86400000),time:'',duration:'60',people:'',name:'',phone:'',email:'',notes:'',consent:false,organisation:'',partner:'Companies',interest:partners.Companies[0]};
}
const indiaTime=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true});
function summary(d){
 if(d.kind==='partnership')return [d.organisation,d.interest,d.area,d.people+' participants'];
 const start=startsAt(d);
 const day=new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',weekday:'short',month:'short',day:'numeric',year:'numeric'});
 return [d.game+' · '+games[d.game], [d.venue,d.area].filter(Boolean).join(', '),day.format(start)+' · '+indiaTime.format(start)+' – '+indiaTime.format(start+Number(d.duration)*60000)+' IST',d.duration+' min'+(d.people?' · '+d.people+' players':'')];
}
function Ticket({data}){return <ul className="sv-ticket">{summary(data).map((line,i)=><li key={i}>{line}</li>)}</ul>}
function SlotPicker({d,change}){
 const [feed,setFeed]=useState(null);
 const id=matchVenue(d)?.id;
 const query=new URLSearchParams({venueId:id,game:d.game,date:d.date,duration:d.duration}).toString();
 useEffect(()=>{
  if(!d.date)return;
  const controller=new AbortController();
  fetch('/api/sports-request?'+query,{signal:controller.signal}).then(res=>res.ok?res.json():Promise.reject())
   .then(data=>setFeed({...data,query})).catch(()=>{if(!controller.signal.aborted)setFeed({query,error:true})});
  return ()=>controller.abort();
 },[query,d.date]);
 if(!d.date||d.date<dayInIndia())return <p role="alert">Choose today or a future date.</p>;
 if(feed?.query!==query)return <p role="status">Loading times…</p>;
 if(feed.error)return <p role="alert">Couldn’t load times. Try changing the date.</p>;
 const slots=feed.times.filter(time=>startsAt({...d,time})>Date.now());
 const selected=startsAt(d);
 return <section className="sv-slots">
  <p className="sv-count">{feed.live?'Start times':'Preferred start times'} · IST</p>
  {!feed.live&&<p className="sv-note">These are request times. NavDev checks availability with the venue.</p>}
  {slots.length?<section className="sv-hours">{slots.map(time=><button key={time} type="button" aria-pressed={d.time===time} onClick={()=>change({time})}>{indiaTime.format(startsAt({...d,time}))}</button>)}</section>:<p role="status">No times for this date and duration. Try another day.</p>}
  {d.time&&<p className="sv-count" role="status">{indiaTime.format(selected)} – {indiaTime.format(selected+Number(d.duration)*60000)} IST</p>}
 </section>
}
function Request({kind}){
 const booking=kind==='booking';
 const anchor=booking?'sports-turf':'partnerships';
 const [expanded,expand]=useState(()=>location.hash==='#'+anchor);
 useEffect(()=>{
  const jump=()=>{if(location.hash==='#'+anchor)expand(true)};
  const activate=e=>{if(e.target.closest('a')?.hash==='#'+anchor)expand(true)};
  window.addEventListener('hashchange',jump);
  document.addEventListener('click',activate);
  return ()=>{window.removeEventListener('hashchange',jump);document.removeEventListener('click',activate)};
 },[anchor]);
 const [d,set]=useState(()=>initial(kind)),[review,setReview]=useState(false),[receipt,done]=useState(null);
 const [stage,stageTo]=useState(0);
 const [busy,setBusy]=useState(false),[error,fail]=useState('');
 const form=useRef(null),lock=useRef(false),key=useRef('');
 const [area,filter]=useState('');
 const available=venues.filter(v=>v.sports.includes(d.game));
 const matches=available.filter(v=>!area||v.area===area);
 const [tag,title,copy,photo]=partnerCopy[d.partner];
 function change(values){
  if(lock.current)return;
  set(prev=>({...prev,...values}));fail('');key.current='';
 }
 function field(name,label,extra={}){
  return <label>{label}<input name={name} value={d[name]} maxLength={120} required {...extra} onChange={e=>change({[name]:e.target.value})}/></label>
 }
 function picker(name,label,items){
  return <label>{label}<select name={name} value={d[name]} onChange={e=>change({[name]:e.target.value})}>{items.map(item=><option key={item} value={item}>{name==='duration'?item+' min':item}</option>)}</select></label>
 }
 function focus(){
  requestAnimationFrame(()=>{const h=form.current?.querySelector('h3');h?.focus({preventScroll:true});if(h&& (h.getBoundingClientRect().top<90||h.getBoundingClientRect().top>innerHeight*.55))form.current.scrollIntoView({block:'start'})})
 }
 async function submit(e){
  e.preventDefault();
  if(lock.current)return;
  if(booking&&!review&&stage<2){
   if(stage===0&&!matchVenue(d)){fail('Select a venue to continue.');return}
   if(stage===1&&(!d.time||!(startsAt(d)>Date.now()))){fail('Select a future start time.');return}
   stageTo(stage+1);fail('');focus();return;
  }
  const issue=problem(d);
  if(issue){setReview(false);if(booking&&startsAt(d)<=Date.now())stageTo(1);fail(issue);focus();return}
  if(!review){setReview(true);focus();return}
  lock.current=true;setBusy(true);fail('');
  try{
   key.current ||= Array.from(crypto.getRandomValues(new Uint8Array(16)),v=>v.toString(16).padStart(2,'0')).join('');
   const {kind,name,phone,area,people,consent}=d;
   const request={kind,name,phone,area,people,consent,key:key.current,website:e.currentTarget.elements.website.value,
    ...(booking?{game:d.game,venue:d.venue,date:d.date,time:d.time,duration:d.duration}:
      {email:d.email,notes:d.notes,organisation:d.organisation,partner:d.partner,interest:d.interest})};
   const res=await fetch('/api/sports-request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(request),signal:AbortSignal.timeout(15000)});
   const result=await res.json();
   if(!res.ok||!result.reference){if(res.status===409){stageTo(1);setReview(false);set(prev=>({...prev,time:''}));focus()}fail(result.error||'We could not verify receipt. Please retry.');return}
   done(result);focus();
  }catch{fail('No receipt yet. Check your connection and retry.')}
  finally{lock.current=false;setBusy(false)}
 }
 return <section className={'sv-service '+(booking?'sv-book':'sv-partner')} id={booking?'sports-turf':'partnerships'}>
  <section className={'sv-layout sp-container'+(expanded?' is-open':' is-invite')}>
   <article className="sv-story">
    <p className="sv-tag">{booking?'Turf & court bookings':'School & corporate partnerships'}</p>
    <h2>{booking?<>Your team. <em>Your time.</em></>:<>Bring your <em>team.</em></>}</h2>
    {booking?<p>Getting friends together for a match? Choose a sport, explore Chennai venues and request a time. We’ll check the price and availability for you.</p>:
     <nav aria-label="Partnership type">{Object.keys(partners).map(name=><button key={name} type="button" disabled={busy} aria-pressed={d.partner===name} onClick={()=>{
      if(name===d.partner)return;
      if(receipt){set({...initial(kind),partner:name,interest:partners[name][0]});done(null);key.current=''}
      else change({partner:name,interest:partners[name][0]});
      setReview(false);fail('');
     }}>{labels[name]}</button>)}</nav>}
    <figure key={booking?games[d.game]:d.partner}>
     <img loading="lazy" src={cover(booking?(games[d.game]==='Court'?'imgOnTheTennisCourtPhoto':'imgTurfAtBlueHour'):photo)} alt=""/>
     {expanded&&<figcaption>{booking?d.game+' / '+games[d.game]:tag}</figcaption>}
    </figure>
    {!booking&&<section aria-live="polite"><h3>{title}</h3><p>{copy}</p></section>}
    {!expanded&&<button className="sv-invite-cta" aria-controls={anchor+'-form'} onClick={()=>{expand(true);focus()}}>{booking?'Find a turf or court':'Discuss a partnership'} <span aria-hidden="true">↗</span></button>}
   </article>
   <form id={anchor+'-form'} hidden={!expanded} className="sv-panel" ref={form} onSubmit={submit}>
    <input tabIndex="-1" autoComplete="off" name="website" style={{display:"none"}} aria-hidden="true"/>
    {receipt?<section className="sv-result" role="status">
     <small>{receipt.local?'Local preview':'NavDev Sports'} · {receipt.reference}</small>
     <h3 tabIndex="-1">{receipt.local?'Saved on this computer.':'Request received.'}</h3>
     <Ticket data={d}/>
     <p>{receipt.local?'Saved in the local staff desk only. No live request was sent.':booking?'NavDev will check availability and contact you with a quote.':'Our team will contact you to discuss your plans.'}</p>
     {booking&&<p><strong>Your slot is not confirmed yet.</strong></p>}
     <button className="sv-next" type="button" onClick={()=>{set(initial(kind));stageTo(0);filter('');done(null);setReview(false);key.current='';focus()}}>New request ↗</button>
    </section>:<>
     <small>{booking?'0'+(review?4:stage+1)+' / 04 · Chennai':review?'02 / Review':'01 / '+tag}</small>
     <h3 tabIndex="-1">{review?'Check your details':booking?['Find a venue','Pick a time','Your details'][stage]:'Tell us your plans'}</h3>
     {booking&&stage>0&&!review&&<button type="button" className="sv-edit" onClick={()=>{stageTo(stage-1);fail('');focus()}}>← {stage===1?'Change venue':'Change time'}</button>}
     {review?<section className="sv-review"><Ticket data={d}/><p>{d.name} · {d.phone}</p><p>{d.email}</p><p>{d.notes}</p>
      <button type="button" disabled={busy} className="sv-edit" onClick={()=>{setReview(false);fail('');focus()}}>← Edit details</button></section>:booking&&stage===0?<section>
       <fieldset><label>Sport<select name="game" value={d.game} onChange={e=>{const game=e.target.value;if(!venues.some(v=>v.area===area&&v.sports.includes(game)))filter('');change({game,area:'',venue:'',time:''})}}>{Object.keys(games).map(g=><option key={g}>{g}</option>)}</select></label>
        <label>Area<select name="area" value={area} onChange={e=>{filter(e.target.value);change({area:'',venue:'',time:''})}}><option value="">All Chennai</option>{available.map(v=><option key={v.id}>{v.area}</option>)}</select></label>
       </fieldset>
       <p className="sv-count" role="status">{matches.length} {matches.length===1?'venue':'venues'} for {d.game.toLowerCase()}</p>
       <section className="sv-venues" aria-label="Venue options">{matches.map(v=><button type="button" aria-pressed={d.venue===v.name} key={v.id} onClick={()=>change({venue:v.name,area:v.area,time:''})}>
        <span><strong>{v.name}</strong>{v.area} · {v.street}</span><b aria-hidden="true">{d.venue===v.name?'✓':'↗'}</b>
       </button>)}</section>
      </section>:booking&&stage===1?<section>
       <p className="sv-count">{d.game} · {d.venue}, {d.area}</p>
       <fieldset><label>Date<input type="date" name="date" required min={dayInIndia()} value={d.date} onChange={e=>change({date:e.target.value,time:''})}/></label>
       <label>Duration<select name="duration" value={d.duration} onChange={e=>change({duration:e.target.value,time:''})}>{durations.map(n=><option key={n} value={n}>{n} min</option>)}</select></label></fieldset>
       <SlotPicker d={d} change={change}/>
      </section>:<>
      {booking&&<Ticket data={d}/>}
      <fieldset>
       {booking?<>
       {field('people','Players',{type:'number',min:1,max:99999,placeholder:'How many?'})}
       </>:
       <>{field('organisation',d.partner==='Companies'?'Company name':d.partner==='Schools'?'School name':'Group or venue name')}
       {field('area','City or area')}{picker('interest','Interested in',partners[d.partner])}
       {field('people','Expected participants',{type:'number',min:1,max:99999})}</>}
       {field('name','Contact name',{autoComplete:'name'})}
       {field('phone','Mobile number',{type:'tel',autoComplete:'tel',placeholder:'+91'})}
       {!booking&&field('email','Work email',{type:'email',autoComplete:'email',className:'sv-wide'})}
       {!booking&&<label className="sv-wide">Goals and preferred dates (optional)<textarea rows="2" name="notes" maxLength={600} value={d.notes} onChange={e=>change({notes:e.target.value})}/></label>}
       <label className="sv-consent"><input required type="checkbox" checked={d.consent} onChange={e=>change({consent:e.target.checked})}/>NavDev may contact me about this request.</label>
      </fieldset></>}
     <p className="sv-note">{booking?'No payment now. We’ll confirm the venue, price and time with you.':'We’ll use these details to discuss your plans.'}</p>
     {(import.meta.env.DEV||location.hostname==='127.0.0.1'||location.hostname==='localhost')&&(review||!booking||stage===2)&&<p className="sv-note">Local preview · Use sample details only.</p>}
     {error&&<p role="alert">{error}</p>}
     <button key={review?'submit':stage} type="submit" disabled={busy||(booking&&!review&&((stage===0&&!d.venue)||(stage===1&&!d.time)))} className="sv-next">{busy?'Sending…':review?booking?'Send booking request':'Send partnership request':booking&&stage===0?'Choose date & time':booking&&stage===1?'Continue':'Review request'} <span aria-hidden="true">↗</span></button>
    </>}
   </form>
  </section>
 </section>
}
export function Booking(){return <Request kind="booking"/>}
export function Partnerships(){return <Request kind="partnership"/>}
