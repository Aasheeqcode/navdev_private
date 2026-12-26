const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const executablePath=[process.env.CHROMIUM_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean).find(p=>fs.existsSync(p));
 const browser=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await browser.newPage({viewport,reducedMotion:'no-preference'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:5218/',{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);
  const footer=p.locator('.navdev-footer');
  await p.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));await p.waitForTimeout(850);
  await p.screenshot({path:path.join(process.cwd(),'design','footer-'+viewport.width+'.png'),timeout:60000});
  await p.waitForFunction(()=>document.querySelector('.nav-shell').classList.contains('is-floating'));
  const sticky=await p.locator('.nav-shell').evaluate(e=>({position:getComputedStyle(e).position,top:e.getBoundingClientRect().top,radius:parseFloat(getComputedStyle(e.querySelector('.navbar')).borderTopLeftRadius)}));assert.equal(sticky.position,'fixed');assert(sticky.top<=12);assert(sticky.radius>100);
  const metrics=await footer.evaluate(e=>({radius:parseFloat(getComputedStyle(e).borderTopLeftRadius),width:e.getBoundingClientRect().width,viewport:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,wordmark:e.querySelector('svg').getBoundingClientRect().width,links:[...e.querySelectorAll('a[href^="#"]')].map(a=>!!document.querySelector(a.getAttribute('href')))}));
  console.log('Footer',viewport.width,metrics);assert(metrics.radius>=26);assert(metrics.overflow<=1);assert(metrics.wordmark>viewport.width*.8);assert(metrics.links.every(Boolean));
  await footer.getByRole('link',{name:'Back to top'}).click();await p.waitForFunction(()=>scrollY<80);await p.waitForFunction(()=>!document.querySelector('.nav-shell').classList.contains('is-floating'));assert.equal(await p.locator('.nav-shell').evaluate(e=>getComputedStyle(e).position),'absolute');
  await footer.getByRole('link',{name:'Sports',exact:true}).click();await p.waitForFunction(()=>location.hash==='#sports');
  const geometry=await p.locator('.catalogue-scene').evaluate(e=>({start:e.parentElement.getBoundingClientRect().top+scrollY-Number(e.dataset.pinTop||24),span:Math.round(innerHeight*3.3)}));
  await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),geometry.start+geometry.span*.05);await p.waitForTimeout(950);
  assert.equal(await p.locator('.book-stack').getAttribute('data-page'),'1');
  await p.screenshot({path:path.join(process.cwd(),'design','notebook-'+viewport.width+'.png'),timeout:60000});
  assert.deepEqual(errors,[]);console.log('PASS',viewport.width,'footer navigation, responsive wordmark, physical notebook');
  await p.close();
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)})
