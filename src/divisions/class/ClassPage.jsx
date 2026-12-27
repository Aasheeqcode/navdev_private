import {ContactLinks} from '../../contact-links.jsx';
import {Lesson,FamilyForm} from '../../journeys';
import React,{useEffect,useRef,useState} from 'react';
import './class.css';

const asset=(name)=>'/assets/class/'+name+'.webp';
const filters=['All programmes','School tuition','Entrance prep','STEM & skills'];
const courses=[
  {name:'Grades 1–9',category:'School tuition',label:'SCHOOL FOUNDATIONS',desc:'Read a word problem, draw it and explain the steps in your own words.',facts:'Grades 1–9 · Ask about subjects for your grade',img:'studio'},
  {name:'10th Tuition',category:'School tuition',label:'SCHOOL ACADEMICS',desc:'Turn chapter revision into a plan for solving board-style questions.',facts:'Grade 10 · Core subjects · Guided practice',img:'tuition10'},
  {name:'11th Tuition',category:'School tuition',label:'HIGHER SECONDARY',desc:'Connect new ideas in higher secondary to what you already know.',facts:'Grade 11 · Concept building · Study plan',img:'tuition11'},
  {name:'12th Tuition',category:'School tuition',label:'BOARD PREPARATION',desc:'Structured revision, practice and exam readiness.',facts:'Grade 12 · Revision plan · Exam practice',img:'tuition12'},
  {name:'Robotics',category:'STEM & skills',label:'STEM & TECHNOLOGY',desc:'Design a working model, test it and improve one part at a time.',facts:'Hands-on STEM · Build, test and iterate',img:'stem'},
  {name:'Coding',category:'STEM & skills',label:'TECHNOLOGY SKILLS',desc:'Write a loop, trace its output and fix a bug in a small project.',facts:'Beginner-friendly · Logic · Projects',img:'coding'},
  {name:'NEET Preparation',category:'Entrance prep',label:'COMPETITIVE EXAMS',desc:'Build concepts for medical entrance preparation.',facts:'Biology · Physics · Chemistry practice',img:'neet'},
  {name:'JEE Preparation',category:'Entrance prep',label:'COMPETITIVE EXAMS',desc:'Strengthen physics, chemistry and mathematics.',facts:'Maths · Physics · Chemistry problem-solving',img:'tuition12'}
];
const benefits=[
  ['01','Small-group attention','More room to ask, practise and understand.'],
  ['02','Consistent progress','Clear goals and meaningful feedback.'],
  ['03','Skills for tomorrow','Academic confidence meets practical thinking.']
];

// Figma's word-level entrance tracks are composed with static text structure.
function Words({text,delay=0,duration=400,step=0,distance=8,blur=0}){
 return <span className="ndc-words"><span className="ndc-sr">{text}</span>{text.split(' ').map((word,index)=><React.Fragment key={index}>{index>0?' ':null}<span aria-hidden="true" className="ndc-word" style={{'--ndc-word-delay':(delay+index*step)+'ms','--ndc-word-duration':duration+'ms','--ndc-word-distance':distance+'px','--ndc-word-blur':blur+'px'}}>{word}</span></React.Fragment>)}</span>;
}
function HeadlineWords({text,delay=160,duration=201,step=105,distance=20,blur=5}){
 return <Words {...{text,delay,duration,step,distance,blur}}/>;
}
function Header({openPanel}){
 const [menu,setMenu]=useState(false);
 const nav=[['Home','#class-home'],['Courses','#class-courses'],['Centres','#class-centres'],['About','#class-about'],['Contact','#class-contact']];
 return <header className="ndc-nav ndc-reveal ndc-in" data-node-id="46:29">
   <a className="ndc-brand" href="/" aria-label="NavDev Class — return to NavDev Group"><span className="ndc-mark"><Words text="N"/></span><span><Words text="NavDev Class" delay={30} duration={263} step={137}/></span></a>
   <button className="ndc-menu" type="button" aria-expanded={menu} aria-controls="ndc-nav-links" onClick={()=>setMenu(v=>!v)}>{menu?'Close':'Menu'}</button>
   <nav id="ndc-nav-links" aria-label="NavDev Class navigation" className={menu?'ndc-navlinks ndc-menu-open':'ndc-navlinks'}>
     {nav.map(([label,href],i)=><a key={href} href={href} onClick={()=>setMenu(false)}><Words text={label} delay={60+30*i}/></a>)}
     <a className="ndc-group-mobile" href="/">NavDev Group ↗</a>
   </nav>
   <div className="ndc-nav-actions">


    <button type="button" className="ndc-btn ndc-gold ndc-nav-cta" onClick={()=>openPanel('enquiry')}>Enquire Now</button>
   </div>
 </header>;
}
function CourseCard({course,index,onSelect}){
 return <article className="ndc-course">
  <button type="button" onClick={()=>onSelect(course)} className="ndc-course-btn" aria-label={'Explore '+course.name}>
   <div className="ndc-course-photo"><img style={{'--ndc-image-delay':(180+index*100)+'ms'}} loading="lazy" src={asset(course.img)} alt=""/></div>
   <div className="ndc-course-body">
    <div className="ndc-course-label">{course.label}</div><h3>{course.name}</h3><p>{course.desc}</p>
    <div className="ndc-course-bottom"><span>{course.facts}</span><span className="ndc-card-link">Explore programme <span aria-hidden="true">→</span></span></div>
   </div>
  </button>
 </article>;
}
function ClassDialog({panel,course,close,openPanel}){
 const ref=useRef(null);
 useEffect(()=>{if(panel){if(!ref.current.open)ref.current.showModal()}else if(ref.current.open)ref.current.close()},[panel,course]);
 const title=panel==='course'?course?.name:panel==='centre'?'Explore centre support':panel==='faq'?'FAQs & policies':panel==='application'?'Application process':'Contact NavDev Class';
 return <dialog className="ndc-dialog" ref={ref} onClose={close} aria-labelledby="ndc-dialog-title" onClick={e=>{if(e.target===ref.current)close()}}>
   <div className="ndc-dialog-inner">
    <button type="button" aria-label="Close dialog" className="ndc-dialog-close" onClick={close}>×</button>
    <p className="ndc-kicker">NavDev Class</p><h2 id="ndc-dialog-title">{title}</h2>
    {panel==='course'&&course&&<>
      <img className="ndc-dialog-image" src={asset(course.img)} alt=""/>
      <p className="ndc-dialog-label">{course.label}</p><p>{course.desc}</p><p><strong>{course.facts}</strong></p>
      <div className="ndc-dialog-block"><h3>What you’ll work on</h3><p>{course.name==='Coding'?'Try writing instructions for a simple game. Test what happens when the score changes.':course.name==='Robotics'?'Break a design into parts. Predict what will move and compare the result with your plan.':course.category==='Entrance prep'?'Work through a timed question, compare methods and review the distractors that led to mistakes.':'Start with a worked example, tackle a similar question independently and explain the reasoning.'}</p></div>
      <div className="ndc-dialog-block"><h3>Your next steps</h3><p>Ask our team about fit, timings and available batches. Confirm current fees and available places before applying.</p></div>
      <button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry',course)}>Enquire about {course.name}</button>
    </>}
    {panel==='centre'&&<>
      <img className="ndc-dialog-image" src={asset('centre')} alt="NavDev learning space"/>
      <p>Clear schedules, dedicated learning areas and support from the centre team.</p>
      <div className="ndc-dialog-block"><h3>Programme availability</h3><p>Ask about grade fit, programme options and batch timings before you visit. Centre addresses and schedules are pending confirmation.</p></div>
      <button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry')}>Ask about availability</button>
    </>}
    {panel==='enquiry'&&<FamilyForm division="Class" initial={course?.name} options={courses.map(c=>c.name)}/>}
    {panel==='faq'&&<><div className="ndc-dialog-block"><h3>What are the fees and batch timings?</h3><p>Please confirm programme availability, fees and schedules with the admissions team.</p></div><div className="ndc-dialog-block"><h3>Privacy and application policy</h3><p>Only share your contact details here. Ask the centre for its application process before providing student records.</p></div><button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry')}>Talk to our team</button></>}
    {panel==='application'&&<><p>Choose a programme and check available batches with the admissions team. An enquiry is not a confirmed admission.</p><button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry',course)}>Explore admission options</button></>}
   </div>
 </dialog>;
}
export default function ClassPage(){
 const [filter,setFilter]=useState(filters[0]),[panel,setPanel]=useState(null),[course,setCourse]=useState(null);
 const root=useRef(null);
 const openPanel=(next,selectedCourse=null)=>{setCourse(selectedCourse);setPanel(next)};
 const close=()=>{setPanel(null);setCourse(null)};
 useEffect(()=>{

   if(!root.current)return;
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ndc-in');observer.unobserve(entry.target)}}),{threshold:0.08});
   root.current.querySelectorAll('.ndc-reveal:not(.ndc-in)').forEach(el=>observer.observe(el));
   return()=>observer.disconnect();
 },[]);
 return <div ref={root} className="class-division">
  <a className="ndc-skip" href="#class-main">Skip to content</a>
  <Header openPanel={openPanel}/>
  <main id="class-main">
   <section className="ndc-hero ndc-reveal ndc-in" id="class-home" data-node-id="46:26">
    <div className="ndc-hero-image" aria-hidden="true"><img src={asset('studio')} alt="" fetchPriority="high"/></div>
    <div className="ndc-hero-overlay" aria-hidden="true"/>
    <div className="division-nav-space" aria-hidden="true"/>
    <div className="ndc-hero-inner">
     <div className="ndc-hero-copy">
      <p className="ndc-kicker ndc-hero-kicker">NavDev Class</p>
      <h1><HeadlineWords text="From “why?”" delay={0} duration={228} step={123} distance={24} blur={8}/><br/><HeadlineWords text="to “I get it.”" delay={369} duration={228} step={123} distance={24} blur={8}/></h1>
      <p className="ndc-hero-desc"><Words text="Build understanding one problem at a time, from school maths to entrance exams and coding." delay={220} duration={100} step={52} distance={20} blur={5}/></p>
      <div className="ndc-hero-actions"><a className="ndc-btn ndc-gold ndc-scale-in" style={{'--ndc-scale-delay':'480ms'}} href="#lesson">Try a lesson</a><button className="ndc-btn ndc-outline ndc-scale-in" style={{'--ndc-scale-delay':'580ms'}} type="button" onClick={()=>openPanel('enquiry')}>Enquire now</button></div>
      <p className="ndc-hero-meta">Grades 1–12 <span>·</span> JEE &amp; NEET <span>·</span> Robotics &amp; Coding</p>
     </div>
     <div className="ndc-collage" aria-label="NavDev Class learning environments">
      <figure className="ndc-photo ndc-photo-stem"><div className="ndc-photo-in"><img src={asset('stem')} alt="Students collaborating on a STEM project"/></div></figure>
      <figure className="ndc-photo ndc-photo-coding"><div className="ndc-photo-in"><img src={asset('coding')} alt="Students learning programming together"/></div></figure>
      <figure className="ndc-photo ndc-photo-centre"><div className="ndc-photo-in"><img src={asset('centre')} alt="A welcoming NavDev learning centre"/></div></figure>
     </div>
    </div>
   </section>
   <div className="ndc-ribbon" aria-label="Admissions information">
    <div className="ndc-ribbon-track"><span>SCHOOL TUITION</span><span aria-hidden="true">✦</span><span>NEET &amp; JEE</span><span aria-hidden="true">✦</span><span>ROBOTICS</span><span aria-hidden="true">✦</span><span>CODING</span><span aria-hidden="true">✦</span></div>
   </div>
   <section className="ndc-intro ndc-reveal" id="class-about" data-node-id="46:51">
    <div className="ndc-wrap"><p className="ndc-kicker">Our approach</p>
     <div className="ndc-intro-grid">
      <h2><HeadlineWords text="Beyond the"/><br/><HeadlineWords text="right answer." delay={475}/></h2>
      <div className="ndc-intro-copy"><p>Getting a sum right is a start. Can your child spot the same idea in a new question, explain each step and catch a mistake? That’s the understanding we work towards.</p><div className="ndc-gold-rule"/><p className="ndc-muted">Bring a recent question they found difficult. It’s a good place to start a conversation with a teacher.</p></div>
     </div>
    </div>
   </section>
   <Lesson enquire={name=>openPanel('enquiry',{name})}/>
   <section className="ndc-catalogue ndc-reveal" id="class-courses" data-node-id="46:57">
    <div className="ndc-wrap">
     <p className="ndc-kicker">Browse by Subject</p>
     <div className="ndc-catalogue-title"><h2><HeadlineWords text="Explore our programmes" delay={120} duration={304} step={158}/></h2>{filter!==filters[0]&&<button type="button" className="ndc-view-all" onClick={()=>setFilter(filters[0])}>View all programmes <span aria-hidden="true">→</span></button>}</div>
     <p className="ndc-muted">A focused selection of academic support and future-ready skills.</p>
     <div className="ndc-filters" aria-label="Filter programmes">{filters.map(name=><button className={filter===name?'ndc-filter ndc-active':'ndc-filter'} type="button" key={name} aria-pressed={filter===name} onClick={()=>setFilter(name)}>{name}</button>)}</div>
     <div className="ndc-grid">{courses.map((c,index)=>(filter===filters[0]||filter===c.category)&&<CourseCard key={c.name} course={c} index={index} onSelect={selected=>openPanel('course',selected)}/>)}</div>
    </div>
   </section>
   <section className="ndc-promise ndc-reveal" data-node-id="46:119">
    <div className="ndc-wrap ndc-promise-grid"><div><p className="ndc-kicker ndc-gold-kicker">THE NAVDEV APPROACH</p><h2><HeadlineWords text="More than marks." delay={180} duration={172} step={90}/><br/><HeadlineWords text="Confidence that lasts." delay={450} duration={172} step={90}/></h2></div>
    <div className="ndc-benefits">{benefits.map(([no,title,desc])=><article key={no}><span>{no}</span><div className="ndc-gold-rule"/><h3>{title}</h3><p>{desc}</p></article>)}</div></div>
   </section>
   <section className="ndc-centre ndc-reveal" id="class-centres">
    <div className="ndc-wrap ndc-centre-grid">
     <div><p className="ndc-kicker">LEARNING, CLOSER TO HOME</p><h2><HeadlineWords text="Plan a centre visit" duration={242} step={126}/></h2><p className="ndc-muted">Explore available programmes and speak with the team about batches, schedules and fees.</p>
      <div className="ndc-centre-panel"><h3>Visit a NavDev Class centre</h3><p>Ask about programme availability, timings and admission support at your preferred location.</p><button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('centre')}>Explore centres</button></div>
     </div>
     <button className="ndc-centre-photo" type="button" aria-label="Explore NavDev learning centres" onClick={()=>openPanel('centre')}><img src={asset('centre')} loading="lazy" alt="Students working together in a bright learning studio"/></button>
    </div>
   </section>
   <section className="ndc-enquiry ndc-reveal" id="class-contact"><div className="ndc-wrap ndc-enquiry-grid"><div><h2><HeadlineWords text="Let’s find the right programme for your child." delay={180} duration={134} step={69}/></h2><p>Tell us what you’re looking for. Our team can help you choose the next step.</p></div><button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry')}>Talk to our team</button></div></section>
  </main>
  <footer className="ndc-footer"><div className="ndc-wrap">
   <div className="ndc-footer-grid"><div className="ndc-footer-brand"><a href="/">NavDev Class</a><p>Learn better. Build confidence. Go further.</p><a href="/" className="ndc-group-link">← NavDev Group</a></div>
    <div><h3>Explore</h3><a href="#class-courses">Courses</a><a href="#class-centres">Centres</a><a href="#class-about">About NavDev</a></div>
    <div><h3>Admissions</h3><button onClick={()=>openPanel('enquiry')}>Enquire</button><button onClick={()=>openPanel('application')}>Application process</button><button onClick={()=>openPanel('enquiry')}>Fee information</button></div>
    <div><h3>Support</h3><a href="#class-contact">Contact</a><button onClick={()=>openPanel('faq')}>FAQs</button></div>
    <div><h3>Try it</h3><a href="#lesson">Sample lesson</a></div>
   </div><ContactLinks site="class"/><div className="ndc-footer-legal"><p>© {new Date().getFullYear()} NavDev Class. All rights reserved.</p><p>Tuition, entrance preparation and STEM.</p></div>
  </div></footer>
  <ClassDialog panel={panel} course={course} close={close} openPanel={openPanel}/>
 </div>;
}
