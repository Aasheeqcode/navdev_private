// Serve the included production build, without installing npm dependencies.
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('./dist/',import.meta.url));
const port=Number(process.env.PORT||4173);
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.avif':'image/avif','.gif':'image/gif','.woff':'font/woff','.ttf':'font/ttf','.otf':'font/otf','.json':'application/json'};
http.createServer(async(req,res)=>{
 try{
  const url=new URL(req.url,'http://localhost');const pathname=url.pathname.replace(/\/+$/,'')||'/';
  const pageRoutes=new Set(['/','/class','/preschool','/school','/sports','/foundation']);
  if(/^\/(class|school|preschool|sports|foundation|index)\.html$/.test(pathname)){
   res.writeHead(308,{Location:(pathname==='/index.html'?'/':pathname.slice(0,-5))+url.search});res.end();return;
  }
  const target=path.resolve(base,'.'+decodeURIComponent(pathname==='/'?'/index.html':pageRoutes.has(pathname)?pathname+'.html':url.pathname));
  if(!target.startsWith(path.resolve(base)+path.sep)){res.writeHead(403);res.end('Forbidden');return;}
  const content=await fs.readFile(target);
  res.writeHead(pathname==='/404.html'?404:200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(content);
 }catch{res.writeHead(404,{'Content-Type':'text/html; charset=utf-8'});res.end(await fs.readFile(path.join(base,'404.html')).catch(()=>'Not found'));}
}).listen(port,'127.0.0.1',()=>console.log('NavDev preview: http://127.0.0.1:'+port+' (Ctrl+C to stop)'));
