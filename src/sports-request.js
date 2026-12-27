export const games={
 'Football':'Turf','Box cricket':'Turf','Cricket nets':'Practice nets',
 'Pickleball':'Court','Basketball':'Court','Volleyball':'Court'
};
// Chennai catalogue. Public listing sources and verification notes are in SPORTS.md.
export const venues=[
 {id:'mvm',area:'Thiruneermalai',name:'Maharishi Vidya Mandir',street:'12 Theradi Street',sports:['Football','Box cricket','Cricket nets','Pickleball','Basketball','Volleyball']},
 {id:'nathella',area:'Ambattur',name:'Nathella Vidhyodaya',street:'NSC Street, Venkatapuram',sports:['Football','Box cricket','Cricket nets','Pickleball']},
 {id:'sv-high',area:'Arumbakkam',name:'SV High Global School',street:'3rd Street, Vinayakapuram',sports:['Football','Box cricket','Cricket nets']},
 {id:'tavya',area:'Sholinganallur',name:'Tavya Sports Park',street:'International Village School, Classic Farms Avenue',sports:['Football','Box cricket','Cricket nets']},
 {id:'shraddha',area:'Kottivakkam',name:'Shraddha Children’s Academy',street:'SH 49, Valmiki Nagar',sports:['Football','Box cricket']}
];
export function matchVenue(d){
 return venues.find(v=>v.name===d.venue&&v.area===d.area&&v.sports.includes(d.game));
}
export function preferences(d){
 const venue=matchVenue(d);
 if(!venue||!durations.includes(Number(d.duration)))return [];
 const sunday=new Date(d.date+'T00:00:00Z').getUTCDay()===0;
 const first=venue.id==='mvm'&&!sunday?16:6;
 const last=venue.id==='nathella'?23:24;
 return Array.from({length:(last-first)*2},(_,i)=>first*60+i*30)
 .filter(m=>m+Number(d.duration)<=last*60)
 .map(m=>String(Math.floor(m/60)).padStart(2,'0')+':'+(m%60?'30':'00'));
}
export const partners={
 'Companies':['Team sports day','Office league','Weekly employee games'],
 'Schools':['After-school coaching','School tournament','Sports day'],
 'Clubs & communities':['Recurring court hire','Community tournament','Venue partnership']
};
export const durations=[60,90,120,180];
export const dayInIndia=(now=Date.now())=>new Date(now+19800000).toISOString().slice(0,10);
export const startsAt=d=>Date.parse(d.date+'T'+d.time+':00+05:30');

export function problem(d,now=Date.now()){
 if(!d||!['booking','partnership'].includes(d.kind))return 'Choose a request type.';
 if(!d.area?.trim()||d.area.trim().length<2)return 'Enter a city or preferred area.';
 if(d.kind==='booking'){
  if(!matchVenue(d))return 'Choose a venue for this sport and area.';
  if(!preferences(d).includes(d.time))return 'Select a time slot.';
  if(d.game==='Cricket nets'&&d.area==='Sholinganallur'&&Number(d.people)>6)return 'Choose up to six players per net at this venue.';
  if(!/^\d{4}-\d\d-\d\d$/.test(d.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(d.time)||!Number.isFinite(startsAt(d))||dayInIndia(startsAt(d))!==d.date||startsAt(d)<=now)return 'Choose a future date and time in India.';
  if(!durations.includes(Number(d.duration)))return 'Choose a duration.';
 }else{
  if(!Object.hasOwn(partners,d.partner)||!partners[d.partner].includes(d.interest))return 'Choose a partnership.';
  if(!d.email?.trim())return 'Enter a work email address.';
  if(!d.organisation?.trim())return 'Enter your organisation name.';
 }
 if(!/^\d{1,5}$/.test(d.people)||Number(d.people)<1)return 'Enter the expected group size.';
 if(!d.name?.trim())return 'Enter your name.';
 if(!/^(?:\+?91)?[6-9]\d{9}$/.test((d.phone||'').replace(/[\s-]/g,'')))return 'Enter a valid Indian mobile number.';
 if(d.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email))return 'Check the email address.';
 if(d.consent!==true)return 'Please agree to be contacted about your request.';
 return '';
}
