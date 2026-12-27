import {Photo as ResponsivePhoto} from './system/Photo.jsx';
import {ContactFields,Consent,EnquiryResult,useEnquiry} from './system/enquiry.jsx';
import React,{useState} from 'react';
import {Button} from '@astryxdesign/core/Button';
import './journeys.css';

export function FamilyForm({division,options,initial='',area='',prompt='',topics=[]}){
 const form=useEnquiry(division,JSON.stringify([initial,topics]));
 const {endpoint,status}=form;
 const preschool=division==='Preschool';
 const selectRef=React.useRef(null);
 React.useEffect(()=>{selectRef.current.value=initial||'Help me choose'},[initial]);
 return <form className={'family-form '+(preschool?'ps-form':'')} {...form.formProps}>
  {preschool&&<h3>Plan a preschool visit</h3>}
  <label>{division==='Sports'?'Sport':preschool?'Programme':'Course'}
   <select ref={selectRef} name="Interest" defaultValue={initial||'Help me choose'}>{[...new Set([...options,initial,'Help me choose'].filter(Boolean))].map(v=><option key={v}>{v}</option>)}</select>
  </label>
  <label>Your preferred area<input name="Location" pattern=".*\S.*" defaultValue={area} placeholder="Town or neighbourhood" required/></label>
  <ContactFields/>
  {topics.length>0&&<label className="full">Visit checklist<textarea name="Questions" readOnly value={topics.join('\n')} rows={topics.length+1}/></label>}
  <label className="full">{preschool?'Preferred visit day or question':'What would you like to know?'}<textarea name="Message" defaultValue={prompt} rows="2" placeholder="Fees, timings or availability"/></label>
  <Consent/>
  {!endpoint&&<small className="full">Prepare a message to share. Nothing is sent automatically.</small>}
  <Button type="submit" className="family-send" variant="primary" isDisabled={status==='pending'||status==='sent'} label={endpoint?'Request a callback':'Prepare enquiry'}/>
  <EnquiryResult form={form} site={division}/>
 </form>
}

const examples=[
 ['Maths','A shop cuts a ₹500 price by 20%. What is the new price?',['₹100','₹400','₹480'],1,'10% is ₹50. Double it to find the ₹100 discount. Subtract that from ₹500 and you pay ₹400.','Now try the same discount on ₹750.'],
 ['Physics','A bicycle covers 60 metres in 12 seconds. What is its average speed?',['5 m/s','12 m/s','720 m/s'],0,'Average speed tells us how far the bicycle travels per second. Divide 60 metres by 12 seconds to get 5 m/s.','What changes if the same ride takes 15 seconds?'],
 ['Coding','Start with 2. Double it three times. Where do you finish?',['6','8','16'],2,'Each step uses the previous result. The sequence goes 2 → 4 → 8 → 16. That repeated instruction is a loop.','What would a fourth loop give you?']
];
export function Lesson({enquire}){
 const [index,setIndex]=useState(0),[answer,choose]=useState(null);
 const [topic,question,options,correct,reason,challenge]=examples[index];
 return <section className="try-lesson" id="lesson"><section className="journey-grid">
  <article><small>Try a lesson</small><h2>That moment it <em>clicks.</em></h2><p>Pick a subject and solve one problem together. Can your child explain the answer in their own words?</p>
  <nav aria-label="Sample subjects">{examples.map(([name],i)=><button key={name} aria-pressed={i===index} onClick={()=>{setIndex(i);choose(null)}}>{name}</button>)}</nav></article>
  <article className="lesson-paper"><small>{topic} practice</small><h3>{question}</h3>
   <nav aria-label="Choose an answer">{options.map((v,i)=><button key={v} aria-pressed={i===answer} onClick={()=>choose(i)}>{v}</button>)}</nav>
   <section aria-live="polite">{answer!==null&&<><p><strong>{correct===answer?'Exactly!':'Let’s work it out.'}</strong> {reason}</p><p>{challenge}</p><button className="journey-link" onClick={()=>enquire(topic)}>Ask about {topic.toLowerCase()} classes ↗</button></>}</section>
  </article>
 </section></section>
}

const visit=[
 ['Settling in','Who will welcome my child, and how will you help if goodbye is hard?'],
 ['Food & rest','How do you handle snack time, allergies and naps?'],
 ['Pickup','How do I authorise another adult to collect my child?'],
 ['Updates','How will I hear about new friendships and milestones?']
];
export function VisitPlan({topics,setTopics}){
 return <section className="visit-plan" id="visit-plan"><section className="journey-grid">
 <article className="visit-picture"><ResponsivePhoto loading="lazy" src="/assets/imgCollageSchoolCircleTime.webp" alt="Children together at circle time"/><span aria-hidden="true">✿</span></article>
 <article><small>For your first visit</small><h2>What’s on <em>your mind?</em></h2><p>Choose the questions you’d like to take along. We’ll add them to your visit enquiry.</p>
 {visit.map(([name,text])=><button key={name} aria-pressed={topics.includes(text)} onClick={()=>setTopics(old=>old.includes(text)?old.filter(x=>x!==text):[...old,text])}><strong>{name}</strong>{text}<span aria-hidden="true">{topics.includes(text)?'✓':'+'}</span></button>)}
 <a href="#ps-visit" className="journey-link">Plan my visit {topics.length? '('+topics.length+')':''} ↗</a></article>
 </section></section>
}

const sessions=[
 ['Teamwork','Find space. Make the pass.','Pass to a partner, move into an open space and call for the ball back.','Can they look up before the ball arrives?'],
 ['Precision','Find the sweet spot.','Start with a gentle feed. Aim for a marked area and recover to the centre after each shot.','Can they reset their feet before the next ball?'],
 ['Strategy','Think one move ahead.','Choose a position and look for an undefended piece. Before moving, name the opponent’s best reply.','Can they explain why they chose that move?'],
 ['Agility','Read the line.','Try a non-contact drill. Mirror a partner’s steps along a marked line, then take turns leading.','Can they change direction without losing balance?']
];
export function Training({sports,open}){
 const [i,select]=useState(0);
 const [skill,title,drill,goal]=sessions[i],sport=sports[i];
 return <section id="training" className="training"><section className="journey-grid">
  <article><small>Sample sessions</small><h2>What does <em>practice look like?</em></h2>
  <nav aria-label="Compare sports">{sports.map((s,n)=><button key={s.name} onClick={()=>select(n)} aria-pressed={i===n}>{s.name}</button>)}</nav>
  <section key={i} aria-live="polite"><h3>{title}</h3><p>{drill}</p><p><strong>What to look for</strong><br/>{goal}</p>
  <button className="journey-link" onClick={()=>open('enquiry',0,{sport:sport.name})}>Ask about {sport.name.toLowerCase()} training ↗</button></section></article>
  <figure key={sport.name}><ResponsivePhoto loading="lazy" src={'/assets/sports/'+sport.photo+'.webp'} alt={sport.name}/><figcaption>{skill}</figcaption></figure>
 </section></section>
}
