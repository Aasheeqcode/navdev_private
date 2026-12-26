const { chromium }=require('playwright');const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const delay=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 const executablePath=[process.env.CHROMIUM_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean).find(p=>fs.existsSync(p));
 const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
 for(const vp of [{width:1440,height:900},{width:390,height:844}]){
  const p=await browser.newPage({viewport:vp,reducedMotion:'no-preference'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:5218/',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);await p.waitForFunction(()=>document.querySelector('.catalogue-scene').dataset.catalogueMotion==='active');
  const schoolTop=await p.locator('#school').evaluate(e=>e.getBoundingClientRect().top+scrollY);await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),schoolTop+28);await delay(900);
  const stack=await p.evaluate(()=>{const a=document.getElementById('class'),b=document.getElementById('school');const x=b.getBoundingClientRect().left+10,y=b.getBoundingClientRect().top+10;return{a:a.getBoundingClientRect().top,b:b.getBoundingClientRect().top,sticky:getComputedStyle(a).position,z:[getComputedStyle(a).zIndex,getComputedStyle(b).zIndex],onTop:document.elementFromPoint(x,y)?.closest('.service')?.id}});
  console.log('Stack',vp.width,stack);assert.equal(stack.sticky,'sticky');assert(Math.abs(stack.a-stack.b)<10);assert.equal(stack.onTop,'school');await p.screenshot({path:path.join(process.cwd(),'design','sticky-stack-'+vp.width+'.png')});
  const geometry=await p.locator('.catalogue-scene').evaluate(e=>({start:e.parentElement.getBoundingClientRect().top+scrollY-24,pin:e.parentElement.classList.contains('pin-spacer'),span:Math.round(innerHeight*3.3)}));assert(geometry.pin);
  const go=async fraction=>{await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),geometry.start+geometry.span*fraction);await delay(900);return await p.locator('.book-stack').evaluate(e=>({page:+e.dataset.page,turn:+e.dataset.turn,angle:e.style.getPropertyValue('--flip-angle')}))};
  const a=await go(.03);const firstBar=await p.locator('.athlete').first().evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).m42);assert(firstBar<-50,'bars must begin above');
  const b=await go(.47);const landed=await p.locator('.athlete').first().evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).m42);assert(Math.abs(landed)<2,'bar landed');
  console.log('Flip mid',vp.width,b);assert.equal(b.page,2);assert(+b.turn>0&&+b.turn<1);await p.screenshot({path:path.join(process.cwd(),'design','sports-page-turn-'+vp.width+'.png')});
  const c=await go(.72);assert.equal(c.page,3);const d=await go(.985);assert.equal(d.page,4);console.log('Auto pages',a.page,b.page,c.page,d.page);
  assert.equal(await p.getByRole('button',{name:'Next sport',exact:true}).count(),0);
  await p.locator('#news').scrollIntoViewIfNeeded();await delay(950);
  const arc=p.locator('.news-arc');const transforms=await arc.locator('.arc-card').evaluateAll(cards=>cards.map(e=>getComputedStyle(e).transform));assert(new Set(transforms).size>=3);
  await p.getByRole('button',{name:'Next news',exact:true}).click();
  await p.waitForFunction(()=>document.querySelector('.news-arc').dataset.active==='2');await delay(350);
  await p.screenshot({path:path.join(process.cwd(),'design','curved-news-'+vp.width+'.png')});
  assert.deepEqual(errors,[]);console.log('PASS',vp.width,'stack overlay, sports drop, four scroll pages and curved news, no runtime errors');
  await p.close();
 }
 const reduced=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
 await reduced.goto('http://127.0.0.1:5218/',{waitUntil:'networkidle'});assert.equal(await reduced.locator('.catalogue-static .static-spread:visible').count(),4);assert.equal(await reduced.locator('.catalogue-scene:visible').count(),0);console.log('PASS reduced motion: all four sports accessible without pinned motion.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
