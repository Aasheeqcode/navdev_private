import {createServer} from 'node:http';
import {randomBytes} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {list,update} from './queue.mjs';

const key=randomBytes(24).toString('hex');
const page=readFileSync(new URL('./desk.html',import.meta.url));
const server=createServer(async(req,res)=>{
 res.setHeader('Cache-Control','no-store');
 res.setHeader('Referrer-Policy','no-referrer');
 res.setHeader('X-Frame-Options','DENY');
 const deny=()=>{res.statusCode=403;res.end()};
 if(req.headers.host!=='127.0.0.1:'+server.address().port)return deny();
 if(req.url==='/'&&req.method==='GET'){res.setHeader('Content-Type','text/html; charset=utf-8');return res.end(page)}
 if(req.headers.authorization!=='Bearer '+key||req.url!=='/requests')return deny();
 try{
  if(req.method==='POST'){
   let raw='';
   for await(const chunk of req){raw+=chunk;if(raw.length>2048)return deny()}
   const {reference,status,partnerRef}=JSON.parse(raw);
   if(!update(reference,status,partnerRef))return deny();
  }else if(req.method!=='GET')return deny();
  res.setHeader('Content-Type','application/json');res.end(JSON.stringify(list()));
 }catch{deny()}
});
server.listen(0,'127.0.0.1',()=>console.log('Open this private link on this computer only. Stop with Ctrl+C.\nhttp://127.0.0.1:'+server.address().port+'/#'+key));
