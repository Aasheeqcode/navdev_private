import {defineConfig} from 'vite';
import {handler} from './api/sports-request.js';
import {enqueue} from './staff/queue.mjs';

import fs from 'node:fs';
import path from 'node:path';

const pages={
 class:['NavDev Class — Tuition, Exam Prep and STEM','Explore tuition, entrance exam preparation and hands-on STEM courses. Try a sample lesson and find a NavDev Class centre.'],
 preschool:['NavDev Preschool — Daycare, Nursery, LKG and UKG','See a day at NavDev Preschool, compare programmes from daycare to UKG and plan a visit with your child.'],
 sports:['NavDev Sports — Coaching, Courts and Turfs','Explore sports coaching for children, find courts and turfs by area, request a slot or discuss school and corporate partnerships.'],
 foundation:['NavDev Foundation — Education and Community Support','Ask about scholarships and learning materials, or volunteer to support children and families with NavDev Foundation.']
};
pages.school=pages.preschool;
function metadata(html,key){
 const page=pages[key];
 return page?html.replace(/<title>.*?<\/title>/,'<title>'+page[0]+'</title>')
 .replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+page[1]+'"/>'):html;
}
function mount(server,preview=false){
 server.middlewares.use('/api/sports-request',handler(enqueue));
 server.middlewares.use((req,res,next)=>{
  const route=req.url.split('?')[0].replace(/\/+$/,'').slice(1);
  if(!route||route==='index.html'||!['GET','HEAD'].includes(req.method))return next();
  if(Object.hasOwn(pages,route)){
   if(preview)req.url='/'+route+'.html';
   return next();
  }
  const navigation=req.headers.accept?.includes('text/html')||(!path.extname(route)&&!/^(@|src\/|node_modules\/|api\/|assets\/)/.test(route));
  if(navigation&&route!=='hairline-programmes.html'&&!route.startsWith('assets/')){
   res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});
   return res.end(fs.readFileSync('public/404.html'));
  }
  next();
 });
}
export default defineConfig({plugins:[{
 name:'navdev-pages',
 configureServer:server=>mount(server),
 configurePreviewServer:server=>mount(server,true),
 transformIndexHtml(html,ctx){
  return metadata(html,(ctx.originalUrl||ctx.path).split('?')[0].replace(/\/+$/,'').slice(1));
 },
 writeBundle({dir}){
  const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
  for(const key of Object.keys(pages))fs.writeFileSync(path.join(dir,key+'.html'),metadata(html,key));
 }
}]});
