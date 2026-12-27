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
const photos={
 index:'ClassMentorReviewingCode',class:'ClassSundayMaths',preschool:'SchoolCircleTime',
 sports:'SportsMatchDay',foundation:'FoundationInTheCommunity'
};
const origin=(process.env.VITE_SITE_URL||'https://'+(process.env.VERCEL_PROJECT_PRODUCTION_URL||'navdevprivate.vercel.app')).replace(/\/$/,'');
function metadata(html,key){
 if(!key||key==='index.html')key='index';
 if(key==='school')key='preschool';
 if(!Object.hasOwn(photos,key))return html;
 const title=pages[key]?.[0]||'NavDev Group — Learn · Play · Grow · Give';
 const description=pages[key]?.[1]||"Explore NavDev's classes, preschool, sports coaching and foundation programmes.";
 const image=origin+'/assets/imgCollage'+photos[key]+'.webp';
 const url=origin+'/'+(key==='index'?'':key);
 const data={'@context':'https://schema.org','@type':'WebPage',name:title,description,url,image,
  publisher:{'@type':'EducationalOrganization',name:'NavDev',url:origin+'/'}};
 html=html.replace('</head>',`
 <link rel="canonical" href="${url}">
 <meta property="og:type" content="website">
 <meta property="og:title" content="${title}">
 <meta property="og:description" content="${description}">
 <meta property="og:image" content="${image}">
 <meta property="og:url" content="${url}">
 <meta name="twitter:card" content="summary_large_image">
 <script type="application/ld+json">${JSON.stringify(data)}</script></head>`);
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
  if(ctx.bundle)return html;
  return metadata(html,(ctx.originalUrl||ctx.path).split('?')[0].replace(/\/+$/,'').slice(1));
 },
 writeBundle({dir},bundle){
  const urls=Object.keys(photos).map(key=>'<url><loc>'+origin+'/'+(key==='index'?'':key)+'</loc></url>');
  fs.writeFileSync(path.join(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.join('\n')+'</urlset>');
  const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
  // Start only the current route's module graph while React is booting.
  const chunks=Object.values(bundle).filter(file=>file.type==='chunk');
  const fonts=Object.keys(bundle).filter(file=>/\/(inter|fraunces)-latin-wght-normal-.*\.woff2$/.test(file));
  for(const key of ['index',...Object.keys(pages)]){
   const route=({class:'ClassPage',sports:'SportsPage',preschool:'PreschoolPage',school:'PreschoolPage'})[key]||'GroupPage';
   const page=chunks.find(file=>file.facadeModuleId?.endsWith('/'+route+'.jsx'));
   const hints=fonts.map(file=>'<link rel="preload" as="font" type="font/woff2" crossorigin href="/'+file+'">');
   if(page){
    for(const file of [page.fileName,...page.imports]){
     if(!bundle[file]?.isEntry)hints.push('<link rel="modulepreload" crossorigin href="/'+file+'">');
    }
    for(const file of page.viteMetadata?.importedCss||[]){
     hints.push('<link rel="stylesheet" crossorigin href="/'+file+'">');
    }
   }
   const output=metadata(html,key).replace('</head>',hints.join('\n')+'</head>');
   fs.writeFileSync(path.join(dir,key+'.html'),output);
  }
 }
}]});
