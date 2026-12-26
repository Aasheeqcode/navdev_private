const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const executablePath=[process.env.CHROMIUM_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean).find(p=>fs.existsSync(p));
 const b=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
 const origin='http://127.0.0.1:5218';
 const routes=[['Class','/class','.class-division'],['Preschool','/preschool','.preschool-division'],['Sports','/sports','.sports-division']];
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport,reducedMotion:'reduce'});const errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()>=400&&r.url().startsWith(origin))errors.push(r.status()+' '+r.url())});
  for(const [label,route,selector] of routes){
   await p.goto(origin+'/',{waitUntil:'domcontentloaded'});
   await p.locator('.nav-shell').waitFor();if(viewport.width<810)await p.getByRole('button',{name:'Menu',exact:true}).click();
   const nav=p.locator('.nav-shell').getByRole('link',{name:label,exact:true});assert.equal(await nav.getAttribute('href'),route);
   await nav.click();await p.waitForURL(origin+route);await p.locator(selector).waitFor({timeout:15000});
   assert.equal(await p.locator('#navdev-preloader').count(),0);
   await p.reload({waitUntil:'domcontentloaded'});await p.locator(selector).waitFor({timeout:15000});
   assert.match(await p.title(),new RegExp(label,'i'));await p.evaluate(()=>document.fonts.ready);
   await p.evaluate(async()=>{for(const i of document.images)i.loading='eager';await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});
   const metrics=await p.evaluate(()=>({heading:document.querySelector('h1')?.textContent,overflow:document.documentElement.scrollWidth-innerWidth,broken:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.getAttribute('src'))}));
   console.log(label,viewport.width,metrics);assert(metrics.heading,'missing h1');assert(metrics.overflow<=2,'horizontal overflow');assert.deepEqual(metrics.broken,[]);
   await p.screenshot({path:path.join(process.cwd(),'design','division-'+label.toLowerCase()+'-'+viewport.width+'.png')});
   const back=p.locator(selector+' a[href="/"], '+selector+' a[href="/#home"]').first();assert(await back.count(),'missing link to Org');await back.click();await p.waitForURL(url=>url.pathname==='/');await p.locator('.collage-hero').waitFor();
   console.log('PASS',label,viewport.width,'Org link, direct reload, images and home return');
  }
  assert.deepEqual(errors,[]);await p.close();
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
