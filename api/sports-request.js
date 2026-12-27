import {problem,games,matchVenue,venues,preferences,dayInIndia} from '../src/sports-request.js';

async function slots(venueId,game,date,duration,live){
 const venue=venues.find(v=>v.id===venueId&&v.sports.includes(game));
 if(!venue||!/^\d{4}-\d\d-\d\d$/.test(date)||date<dayInIndia())return {times:[],live:false};
 const choices=preferences({venue:venue.name,area:venue.area,game,date,duration});
 if(!live||!process.env.NAVDEV_SLOTS_URL||!choices.length)return {times:choices,live:false};
 const url=new URL(process.env.NAVDEV_SLOTS_URL);
 if(url.protocol!=='https:')throw Error();
 for(const [k,v] of Object.entries({venueId,game,date,duration}))url.searchParams.set(k,v);
 const token=process.env.NAVDEV_SLOTS_TOKEN;
 const r=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(6000),headers:token?{Authorization:'Bearer '+token}:{}});
 if(!r.ok)throw Error();
 const {times}=await r.json();
 if(!Array.isArray(times))throw Error();
 return {times:choices.filter(t=>times.includes(t)),live:true};
}

export function handler(save,live=false){
 return async (req,res)=>{
  res.setHeader('Cache-Control','no-store');
  const respond=(code,object)=>{res.statusCode=code;res.setHeader('Content-Type','application/json');res.end(JSON.stringify(object))};
  if(req.method==='GET'){
   const p=new URL(req.url,'http://localhost').searchParams;
   try{return respond(200,await slots(p.get('venueId'),p.get('game'),p.get('date'),p.get('duration'),live))}
   catch{return respond(503,{})}
  }
  if(req.method!=='POST')return respond(405,{});
  if(!/^application\/json\b/i.test(req.headers['content-type']||''))return respond(415,{});
  if(req.headers['sec-fetch-site']==='cross-site')return respond(403,{});
  if(live&&!process.env.NAVDEV_SPORTS_WEBHOOK)return respond(503,{error:'Online requests are not connected yet. Your details have not been sent.'});
  let data;
  try{
   data=req.body;
   if(data===undefined){
    let raw='';
    req.setEncoding('utf8');
    for await(const chunk of req){raw+=chunk;if(raw.length>8192)return respond(413,{})}
    data=JSON.parse(raw);
   }
   if(typeof data==='string')data=JSON.parse(data);
   if(!data||data.website||!/^([a-f0-9]{32})$/.test(data.key))return respond(400,{});
   const fields=['kind','name','phone','email','area','people','notes',...(data.kind==='booking'?['game','date','time','duration','venue']:['partner','interest','organisation'])];
   const clean={consent:data.consent};
   for(const k of fields){
    const v=data[k]??'';
    if(typeof v!=='string'||v.length>(k==='notes'?600:120))return respond(400,{});
    clean[k]=v.trim();
   }
   const error=problem(clean);
   if(error)return respond(422,{error});
   data={...clean,reference:'ND-'+data.key.slice(0,16).toUpperCase(),created:new Date().toISOString(),status:'Pending',...(clean.kind==='booking'?{venueId:matchVenue(clean).id,facility:games[clean.game],timezone:'Asia/Kolkata',fulfilment:'ArenaZ — manual review'}:{})};
  }catch{return respond(400,{})}
  try{
   if(data.kind==='booking'){
    const current=await slots(data.venueId,data.game,data.date,data.duration,live);
    if(!current.times.includes(data.time))return respond(409,{error:'Please select another time. This slot is no longer listed.'});
   }
   const local=await save(data);
   return respond(201,{reference:data.reference,local:!!local});
  }catch{return respond(503,{error:'We could not verify receipt. Keep your details here and retry with the same reference.'})}
 }
}

export default handler(async record=>{
 const url=process.env.NAVDEV_SPORTS_WEBHOOK;
 if(!url||new URL(url).protocol!=='https:')throw Error();
 const token=process.env.NAVDEV_SPORTS_TOKEN;
 const result=await fetch(url,{method:'POST',redirect:'error',signal:AbortSignal.timeout(8000),
  headers:{'Content-Type':'application/json','Idempotency-Key':record.reference,...(token?{Authorization:'Bearer '+token}:{})},
  body:JSON.stringify(record)});
 if(!result.ok||result.headers.get('content-type')?.includes('text/html'))throw Error();
},true);
