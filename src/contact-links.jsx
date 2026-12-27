import React from 'react';

export function contactEmail(site){
 const key=site.toUpperCase();
 return import.meta.env['VITE_'+key+'_EMAIL']||'navdev'+site.toLowerCase()+'@gmail.com';
}
export function ContactLinks({site}){
 const phone=import.meta.env['VITE_'+site.toUpperCase()+'_PHONE']||import.meta.env.VITE_PUBLIC_PHONE;
 const number=phone?.replace(/[\s().-]/g,'');
 const email=contactEmail(site);
 return <div className="public-contact">
  <a href={'mailto:'+email}>{email}</a>
  {/^\+?\d{7,15}$/.test(number)&&<a href={'tel:'+number}>{phone}</a>}
 </div>;
}
export function EmailDraft({site,draft,ta=false}){
 return <a className="email-draft" href={'mailto:'+contactEmail(site)+'?subject='+encodeURIComponent('NavDev enquiry')+'&body='+encodeURIComponent(draft)}>{ta?'மின்னஞ்சலில் திறக்கவும்':'Open in email app'} ↗</a>;
}
