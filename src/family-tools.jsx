import {Photo as ResponsivePhoto} from './system/Photo.jsx';
import React,{useState,useEffect} from 'react';
import './family-tools.css';

import {guides} from './guide-content.js';
export function QuestionGuide({site,enquire}){
 const [chosen,select]=useState([]);
 const guide=guides[site];
 return <section id="first-questions" className={'family-guide guide-'+site} aria-labelledby="guide-title">
  <div className="guide-layout">
   <figure><ResponsivePhoto src={'/assets/'+guide.photo+'.webp'} loading={location.hash==='#first-questions'?'eager':'lazy'} alt=""/></figure>
   <div className="guide-body">
    <small>{guide.label}</small>
    <h2 id="guide-title">{guide.title}</h2>
    <p>Pick the questions you want to include in your enquiry.</p>
    {guide.options.map(([name,question])=>{
     const picked=chosen.includes(question);
     return <button key={name} className="guide-option" aria-pressed={picked} onClick={()=>select(list=>picked?list.filter(q=>q!==question):[...list,question])}>
      <span><strong>{name}</strong>{question}</span><i aria-hidden="true">{picked?'✓':'+'}</i>
     </button>;
    })}
    <button className="guide-ask" onClick={()=>enquire(chosen.join('\n'))}>{guide.cta}{chosen.length?' ('+chosen.length+')':''} ↗</button>
   </div>
  </div>
 </section>
}

export function QuickAction({href,children}){
 const [show,setShow]=useState(false);
 useEffect(()=>{
  const mobile=matchMedia('(max-width: 760px)');
  const avoid=[...document.querySelectorAll('footer,form,#sports-turf,#partnerships,'+href)];
  let frame;
  function check(){
   frame=0;
   setShow(mobile.matches&&scrollY>innerHeight*.8&&!avoid.some(el=>{
    const r=el.getBoundingClientRect();
    return r.height>0&&r.top<innerHeight&&r.bottom>0;
   }));
  }
  function queue(){if(!frame)frame=requestAnimationFrame(check)}
  check();
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('scroll',queue);window.removeEventListener('resize',queue)};
 },[href]);
 return show?<a className="quick-family" href={href}>{children}<span aria-hidden="true">↗</span></a>:null;
}
