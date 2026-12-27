import React,{useRef,useEffect} from 'react';
import {Button as AstryxButton} from '@astryxdesign/core/Button';

export const Arrow=({direction='right'})=><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={direction==='left'?'M19 12H5m7-7-7 7 7 7':'M5 12h14m-7-7 7 7-7 7'}/></svg>;

export function CTA({children,className='',endContent=<span aria-hidden="true">↗</span>,...props}){
 return <AstryxButton size="lg" variant="primary" label={children} className={('button nd-action '+className).trim()} endContent={endContent} {...props}/>;
}

export function Action({children,href,type='button',...props}){
 return href?<a {...props} href={href}>{children}</a>:<button {...props} type={type}>{children}</button>;
}

export function Modal({open,onDismiss,children,...props}){
 const ref=useRef(null);
 useEffect(()=>{
  const dialog=ref.current;
  if(open&&!dialog.open)dialog.showModal();
  if(!open&&dialog.open)dialog.close();
 },[open]);
 return <dialog {...props} ref={ref} onCancel={event=>{event.preventDefault();onDismiss()}}
  onClick={event=>{if(event.target===event.currentTarget)onDismiss()}}>
  {children}
 </dialog>;
}

export function Copyright({brand='NavDev',rights=true}){
 return <>© {new Date().getFullYear()} {brand}{rights&&'. All rights reserved.'}</>;
}

export function MenuToggle({open,controls,onToggle,className,children,ta=false}){
 const label=ta?(open?'மூடு':'பட்டி'):(open?'Close':'Menu');
 return <button type="button" className={className} aria-expanded={open}
   aria-label={children?label:undefined} aria-controls={controls} onClick={onToggle}>
  {children??label}
 </button>;
}

export function useTamilPreference(){
 const [ta,setTa]=React.useState(()=>{
  try{return localStorage.getItem('navdev-language')==='ta'}catch{return false}
 });
 useEffect(()=>{
  try{localStorage.setItem('navdev-language',ta?'ta':'en')}catch{}
 },[ta]);
 return [ta,setTa];
}
