const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {gzipSync}=require('node:zlib');
const fs=require('node:fs');
const path=require('node:path');
const origin=process.env.NAVDEV_TEST_URL||'http://127.0.0.1:4173/';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:process.platform==='win32'?{channel:'msedge'}:{});
 try{
 for(const route of ['','class','preschool','sports','foundation']){
  const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  await p.addInitScript(()=>{performance.setResourceTimingBufferSize(1000);new PerformanceObserver(list=>{window.lastPaint=list.getEntries().at(-1).startTime}).observe({type:'largest-contentful-paint',buffered:true})});
  await p.goto(new URL(route,origin).href,{waitUntil:'networkidle'});
  await p.waitForSelector('footer',{state:'attached'});
  await p.evaluate(()=>document.fonts.ready);
  await p.waitForTimeout(450);
  const stats=await p.evaluate(()=>{
   const entries=performance.getEntriesByType('resource');
   return {files:[...new Set(entries.map(r=>new URL(r.name).pathname).filter(s=>/\.(css|js)$/.test(s)))],KB:Math.round(entries.reduce((n,r)=>n+r.encodedBodySize,0)/1000),LCP:Math.round(window.lastPaint||0)};
  });
  const {files,...metrics}=stats;
  const zip=ext=>Math.round(files.filter(f=>f.endsWith(ext)).reduce((n,f)=>n+gzipSync(fs.readFileSync(path.join('dist',f))).length,0)/1000);
  console.log(route||'home',{...metrics,jsGzipKB:zip('.js'),cssGzipKB:zip('.css')});
  for(const width of [390,320,820,1366]){
   await p.setViewportSize({width,height:844});await p.waitForTimeout(125);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' overflow '+width);
   if(process.env.SHOTS&&[390,1366].includes(width))await p.screenshot({path:path.join(process.env.SHOTS,(route||'home')+width+'.png')});
  }
  assert.deepEqual(errors,[]);
  await p.close();
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
