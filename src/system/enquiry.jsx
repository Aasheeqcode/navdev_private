import React,{useCallback,useEffect,useRef,useState} from 'react';
import {EmailDraft} from '../contact-links.jsx';

const endpoint=import.meta.env.VITE_ENQUIRY_ENDPOINT;
export function attribution(){
 const params=new URLSearchParams(location.search);
 return {Source:location.pathname,Campaign:params.get('utm_campaign')||'',Channel:params.get('utm_source')||''};
}

export function useEnquiry(division,context){
 const [status,setStatus]=useState('');
 const [draft,setDraft]=useState('');
 const version=useRef(0);
 const reset=useCallback(()=>{
  version.current++;
  setStatus('');
  setDraft('');
 },[]);
 useEffect(reset,[context,reset]);
 async function submit(event){
  event.preventDefault();
  if(status==='pending'||status==='sent')return;
  const fields=Object.fromEntries(new FormData(event.currentTarget));
  const data=division?{Programme:division,...fields}:fields;
  if(!endpoint){
   setDraft(Object.entries(data).filter(([key,value])=>value&&key!=='Consent')
    .map(([key,value])=>key+': '+value).join('\n'));
   setStatus('ready');
   return;
  }
  const request=++version.current;
  setStatus('pending');
  try{
   const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
    body:JSON.stringify({...data,...attribution()})});
   if(!response.ok||response.headers.get('content-type')?.includes('text/html'))throw Error();
   if(version.current===request)setStatus('sent');
  }catch{
   if(version.current===request)setStatus('error');
  }
 }
 async function copy(){
  const request=version.current;
  try{
   await navigator.clipboard.writeText(draft);
   if(version.current===request)setStatus('copied');
  }catch{if(version.current===request)setStatus('select')}
 }
 return {status,draft,endpoint,copy,formProps:{onSubmit:submit,onChange:reset,'aria-busy':status==='pending'}};
}

export function ContactFields({ta=false}){
 return <>
  <label>{ta?'பெயர்':'Your name'}<input name="Name" pattern=".*\S.*" placeholder={ta?'முழுப் பெயர்':'Full name'} required autoComplete="name"/></label>
  <label>{ta?'தொலைபேசி எண்':'Mobile number'}<input type="tel" name="Phone" autoComplete="tel" pattern="[+]?(?:[0-9] *){7,15}" maxLength={22} placeholder="+91 98765 43210" title={ta?'7 முதல் 15 இலக்கங்கள்':'Enter 7 to 15 digits, with an optional country code'} required/></label>
 </>;
}
export function Consent({ta=false,width='full'}){
 return <label className={width+' permission'}><input name="Consent" type="checkbox" value="Yes" required/>{ta?'இந்த விசாரணை பற்றி என்னைத் தொடர்புகொள்ள ஒப்புக்கொள்கிறேன்.':'I agree to be contacted about this enquiry.'}</label>;
}
const messages={
 ready:['Draft ready. Send it from your email app or copy it to share.','செய்தி தயார். மின்னஞ்சல் மூலம் அனுப்பவும்.'],
 pending:['Sending…','அனுப்பப்படுகிறது…'], sent:['Enquiry sent.','விசாரணை அனுப்பப்பட்டது.'],
 error:['Unable to send. Please try again.','அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'],
 copied:['Copied.','நகலெடுக்கப்பட்டது.'],select:['Select the message above and copy it.','செய்தியைத் தேர்ந்தெடுத்து நகலெடுக்கவும்.']
};
export function EnquiryResult({form,site,ta=false,group=false}){
 const {status,draft,copy}=form;
 const Status=group?'p':'small',Box=group?'div':'section',width=group?'wide':'full';
 return <>
  {draft&&<Box className={width}>
   <textarea aria-label={ta?'செய்தி':'Enquiry draft'} readOnly rows="6" value={draft} onFocus={event=>event.target.select()}/>
   <EmailDraft site={site} draft={draft} ta={ta}/>
   <button type="button" className={group?'group-link':undefined} onClick={copy}>{ta?'நகலெடு':'Copy message'}</button>
  </Box>}
  <Status className={width} role="status">{messages[status]?.[ta?1:0]}</Status>
 </>;
}
