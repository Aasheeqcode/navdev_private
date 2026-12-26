const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=process.cwd();
(async()=>{
 const candidates=[process.env.CHROMIUM_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean);
 const executablePath=candidates.find(p=>fs.existsSync(p));
 const b=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport,reducedMotion:'no-preference'}); const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:5218/',{waitUntil:'networkidle'});
  await p.locator('h1').waitFor();await p.waitForFunction(()=>document.documentElement.dataset.intro==='complete');await p.evaluate(()=>document.fonts.ready);
  assert.equal(await p.locator('.astryx-button').count()>0,true);
  const metrics=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,button:getComputedStyle(document.querySelector('.hero-copy button')).backgroundColor}));
  assert(metrics.overflow<=1,JSON.stringify(metrics));
  console.log('Hero',viewport.width,metrics);
  await p.screenshot({path:path.join(root,'design','hero-'+viewport.width+'.png')});
  for(const section of ['about','programmes','catalogue','locations','news','stories','contact']){
    const loc=p.locator('#'+section); await loc.scrollIntoViewIfNeeded();
    await p.waitForFunction(id=>document.getElementById(id).classList.contains('in-view'),section,{timeout:5000});
  }
  await p.locator('.programme-switch').getByRole('button',{name:/Sports/}).click();
  await p.waitForFunction(()=>document.querySelector('h1').textContent.includes('Sport'));
  await p.locator('.hero-copy .button').click();assert.equal(await p.locator('select[name=programme]').inputValue(),'Sports');
  await p.locator('input[name=name]').fill('Demo');await p.locator('input[name=contact]').fill('demo@example.com');await p.getByRole('button',{name:/Request a Callback/}).click();assert.match(await p.locator('#contact p[role=status]').innerText(),/No message/);
  const catalogue=await p.locator('.catalogue-scene').evaluate(e=>({start:e.parentElement.getBoundingClientRect().top+scrollY-Number(e.dataset.pinTop||24),span:Math.round(innerHeight*3.3)}));await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),catalogue.start+catalogue.span*.47);await p.waitForFunction(()=>document.querySelector('.book-stack').dataset.page==='2');
  await p.locator('.hairline-study summary').click();
  const frame=p.frameLocator('iframe[title^="Four NavDev"]');
  await frame.locator('svg').first().waitFor({timeout:5000});
  const paths=await frame.locator('svg path').count();assert(paths>10,'Hairline paths '+paths);
  await p.locator('.hairline-study').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(root,'design','hairline-'+viewport.width+'.png')});
  await p.emulateMedia({reducedMotion:'reduce'});
  await p.waitForFunction(()=>!document.documentElement.classList.contains('motion-ready'),{},{timeout:5000});
  assert.deepEqual(errors,[]);
  console.log('PASS '+viewport.width+' scroll, shared programme switch, Astryx CTA, enquiry, book, Hairline '+paths+' paths, reduced motion');
  await p.close()
 }
 await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
