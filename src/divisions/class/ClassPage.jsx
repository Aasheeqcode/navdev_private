import React,{useEffect,useRef,useState} from 'react';
import './class.css';

const asset=(name)=>'/assets/class/'+name+'.webp';
const filters=['All programmes','School tuition','Entrance prep','STEM & skills'];
const courses=[
  {name:'10th Tuition',category:'School tuition',label:'SCHOOL ACADEMICS',desc:'Build strong foundations for board examinations.',facts:'Grade 10 · Core subjects · Guided practice',img:'tuition10'},
  {name:'11th Tuition',category:'School tuition',label:'HIGHER SECONDARY',desc:'Make the transition to higher-secondary subjects.',facts:'Grade 11 · Concept building · Study plan',img:'tuition11'},
  {name:'12th Tuition',category:'School tuition',label:'BOARD PREPARATION',desc:'Structured revision, practice and exam readiness.',facts:'Grade 12 · Revision plan · Exam practice',img:'tuition12'},
  {name:'Robotics',category:'STEM & skills',label:'STEM & TECHNOLOGY',desc:'Explore engineering through practical STEM projects.',facts:'Hands-on STEM · Build, test and iterate',img:'stem'},
  {name:'Coding',category:'STEM & skills',label:'TECHNOLOGY SKILLS',desc:'Learn computational thinking and programming basics.',facts:'Beginner-friendly · Logic · Projects',img:'coding'},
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
    <div className="ndc-language"><span><Words text="EN" delay={210}/></span><span aria-hidden="true">|</span><button type="button" lang="ta" onClick={()=>openPanel('language')}><Words text="தமிழ்" delay={347}/></button></div>
    <button type="button" className="ndc-signin" onClick={()=>openPanel('signin')}><Words text="Sign In" delay={240} duration={263} step={137}/></button>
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
 const ref=useRef(null),[selected,setSelected]=useState(course?.name||''),[ready,setReady]=useState(false);
 useEffect(()=>{if(panel){setSelected(course?.name||'');setReady(false);if(!ref.current.open)ref.current.showModal()}else if(ref.current.open)ref.current.close()},[panel,course]);
 const title=panel==='course'?course?.name:panel==='centre'?'Explore centre support':panel==='language'?'Tamil language':panel==='signin'?'Parent sign-in':panel==='faq'?'FAQs & policies':panel==='application'?'Application process':'Contact NavDev Class';
 return <dialog className="ndc-dialog" ref={ref} onClose={close} aria-labelledby="ndc-dialog-title" onClick={e=>{if(e.target===ref.current)close()}}>
   <div className="ndc-dialog-inner">
    <button type="button" aria-label="Close dialog" className="ndc-dialog-close" onClick={close}>×</button>
    <p className="ndc-kicker">NavDev Class</p><h2 id="ndc-dialog-title">{title}</h2>
    {panel==='course'&&course&&<>
      <img className="ndc-dialog-image" src={asset(course.img)} alt=""/>
      <p className="ndc-dialog-label">{course.label}</p><p>{course.desc}</p><p><strong>{course.facts}</strong></p>
      <div className="ndc-dialog-block"><h3>What you’ll work on</h3><p>Build core concepts through guided lessons, focused practice and progress check-ins.</p></div>
      <div className="ndc-dialog-block"><h3>Your next steps</h3><p>Ask our team about fit, timings and available batches. Fees and batch availability are not confirmed in this preview.</p></div>
      <button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry',course)}>Enquire about {course.name}</button>
    </>}
    {panel==='centre'&&<>
      <img className="ndc-dialog-image" src={asset('centre')} alt="NavDev learning space"/>
      <p>Clear schedules, dedicated learning areas and support from the centre team.</p>
      <div className="ndc-dialog-block"><h3>Programme availability</h3><p>Ask about grade fit, programme options and batch timings before you visit. Centre addresses and schedules are pending confirmation.</p></div>
      <button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry')}>Ask about availability</button>
    </>}
    {panel==='enquiry'&&<>
      <p>Tell us which programme or grade you’re exploring and the centre you prefer.</p>
      <form className="ndc-form" onSubmit={e=>{e.preventDefault();setReady(true)}}>
       <label>Programme<select aria-label="Programme" name="programme" required value={selected} onChange={e=>{setSelected(e.target.value);setReady(false)}}><option value="">Choose a programme</option>{courses.map(c=><option key={c.name}>{c.name}</option>)}<option>Not sure yet</option></select></label>
       <label>Preferred location <span>(optional)</span><input placeholder="Enter your preferred area" onChange={()=>setReady(false)}/></label>
       <label>Preferred timings <span>(optional)</span><input placeholder="e.g. weekday evenings" onChange={()=>setReady(false)}/></label>
       <button className="ndc-btn ndc-gold" type="submit">Preview enquiry</button>
       <small>This is a frontend preview. No enquiry is sent or stored.</small>
       {ready&&<p className="ndc-form-status" role="status">Your {selected} enquiry preview is ready. It has not been sent. The admissions service must be connected before submission.</p>}
      </form>
    </>}
    {panel==='signin'&&<><p>The parent portal is not connected in this frontend preview. No credentials are collected.</p><button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry')}>Ask about admissions</button></>}
    {panel==='language'&&<p>The English preview is available. A complete Tamil version requires approved translated programme content.</p>}
    {panel==='faq'&&<><div className="ndc-dialog-block"><h3>What are the fees and batch timings?</h3><p>Please confirm programme availability, fees and schedules with the admissions team.</p></div><div className="ndc-dialog-block"><h3>Privacy and application policy</h3><p>This preview does not send, store, or process admissions or payment information.</p></div><button type="button" className="ndc-btn ndc-gold" onClick={()=>openPanel('enquiry')}>Talk to our team</button></>}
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
   document.title='NavDev Class — Tuition, Exam Prep and STEM';
   if(!root.current)return;
   const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ndc-in');observer.unobserve(entry.target)}}),{threshold:0.08});
   root.current.querySelectorAll('.ndc-reveal:not(.ndc-in)').forEach(el=>observer.observe(el));
   return()=>observer.disconnect();
 },[]);
 return <div ref={root} className="class-division">
  <a className="ndc-skip" href="#class-main">Skip to content</a>
  <main id="class-main">
   <section className="ndc-hero ndc-reveal ndc-in" id="class-home" data-node-id="46:26">
    <div className="ndc-hero-image" aria-hidden="true"><img src={asset('studio')} alt="" fetchPriority="high"/></div>
    <div className="ndc-hero-overlay" aria-hidden="true"/>
    <Header openPanel={openPanel}/>
    <div className="ndc-hero-inner">
     <div className="ndc-hero-copy">
      <p className="ndc-kicker ndc-hero-kicker">NavDev Class</p>
      <h1><HeadlineWords text="Tuition, Exam Prep" delay={0} duration={228} step={123} distance={24} blur={8}/><br/><HeadlineWords text="and STEM" delay={369} duration={228} step={123} distance={24} blur={8}/></h1>
      <p className="ndc-hero-desc"><Words text="Explore small-group tuition, NEET and JEE prep, robotics and coding." delay={220} duration={100} step={52} distance={20} blur={5}/></p>
      <div className="ndc-hero-actions"><a className="ndc-btn ndc-gold ndc-scale-in" style={{'--ndc-scale-delay':'480ms'}} href="#class-courses">Explore courses</a><button className="ndc-btn ndc-outline ndc-scale-in" style={{'--ndc-scale-delay':'580ms'}} type="button" onClick={()=>openPanel('enquiry')}>Enquire now</button></div>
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
    <div className="ndc-ribbon-track"><span>ADMISSIONS OPEN</span><span aria-hidden="true">✦</span><span>EXPLORE OUR PROGRAMMES</span><span aria-hidden="true">✦</span><span>ENQUIRE FOR FEES &amp; BATCHES</span><span aria-hidden="true">✦</span><span>FIND YOUR NEAREST CENTRE</span><span aria-hidden="true">✦</span></div>
   </div>
   <section className="ndc-intro ndc-reveal" id="class-about" data-node-id="46:51">
    <div className="ndc-wrap"><p className="ndc-kicker">About the Classes</p>
     <div className="ndc-intro-grid">
      <h2><HeadlineWords text="What Your Child"/><br/><HeadlineWords text="Can Study" delay={475}/></h2>
      <div className="ndc-intro-copy"><p>From everyday school subjects to ambitious entrance goals, NavDev Class helps students build strong foundations, ask better questions and make steady progress.</p><div className="ndc-gold-rule"/><p className="ndc-muted">Clear explanations. Thoughtful practice. Support that follows the student.</p></div>
     </div>
    </div>
   </section>
   <section className="ndc-catalogue ndc-reveal" id="class-courses" data-node-id="46:57">
    <div className="ndc-wrap">
     <p className="ndc-kicker">Browse by Subject</p>
     <div className="ndc-catalogue-title"><h2><HeadlineWords text="Explore our programmes" delay={120} duration={304} step={158}/></h2><button type="button" className="ndc-view-all" onClick={()=>setFilter(filters[0])}>View all programmes <span aria-hidden="true">→</span></button></div>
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
     <div><p className="ndc-kicker">LEARNING, CLOSER TO HOME</p><h2><HeadlineWords text="Find your nearest centre" duration={242} step={126}/></h2><p className="ndc-muted">Explore available programmes and speak with the team about batches, schedules and fees.</p>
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
    <div><h3>Support</h3><a href="#class-contact">Contact</a><button onClick={()=>openPanel('faq')}>FAQs</button><button onClick={()=>openPanel('faq')}>Policies</button></div>
    <div><h3>Language</h3><span>English</span><button lang="ta" onClick={()=>openPanel('language')}>தமிழ்</button></div>
   </div><div className="ndc-footer-legal"><p>© NavDev Class. All rights reserved.</p><p>Confirm programme availability, fees and any ratings before publication.</p></div>
  </div></footer>
  <ClassDialog panel={panel} course={course} close={close} openPanel={openPanel}/>
 </div>;
}
