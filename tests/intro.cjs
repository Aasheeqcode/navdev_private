const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
(async()=>{
 const executablePath=[process.env.CHROMIUM_PATH,'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].filter(Boolean).find(p=>fs.existsSync(p));
 const b=await chromium.launch({headless:true,...(executablePath?{executablePath}:{}),args:['--no-sandbox']});
 for(const vp of [{width:1440,height:900},{width:390,height:844}]){
  const p=await b.newPage({viewport:vp,reducedMotion:'no-preference'}),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto('http://127.0.0.1:5218/',{waitUntil:'domcontentloaded'});
  const cover=p.locator('#navdev-preloader');
  const color=await cover.evaluate(e=>({bg:getComputedStyle(e).backgroundColor,fg:getComputedStyle(e).color,text:e.innerText}));
  assert.equal(color.bg,'rgb(245, 239, 224)');assert.equal(color.fg,'rgb(11, 27, 63)');assert.equal(color.text,'NAVDEV');
  await p.screenshot({path:path.join(process.cwd(),'design','intro-logo-'+vp.width+'.png')});
  await p.waitForFunction(()=>{const e=document.querySelector('#navdev-preloader span');return e&&+getComputedStyle(e).opacity<.98});
  const dwell=await p.evaluate(()=>performance.now()-Number(document.documentElement.dataset.introStarted));assert(dwell>=1000,'wordmark faded too early: '+dwell);console.log('Minimum wordmark hold',vp.width,Math.round(dwell),'ms');
  await p.waitForFunction(()=>document.documentElement.dataset.intro==='photos');
  const seq=await p.waitForFunction(()=>{const figures=[...document.querySelectorAll('.collage-layer.active .collage-photo:not(.world-extra)')];const states=figures.map(e=>({opacity:+getComputedStyle(e).opacity,y:new DOMMatrix(getComputedStyle(e).transform).m42}));return states[0].opacity>.2&&states[6].opacity<.1?states:false});
  assert.equal(await p.locator('#home').evaluate(e=>getComputedStyle(e).backgroundColor),'rgb(245, 239, 224)');assert.equal(await p.locator('.collage-stage').evaluate(e=>getComputedStyle(e).overflow),'visible');console.log('Stagger on cream',vp.width,await seq.jsonValue());await p.screenshot({path:path.join(process.cwd(),'design','intro-photo-drop-'+vp.width+'.png')});
  await p.waitForFunction(()=>document.documentElement.dataset.intro==='complete');
  const total=await p.evaluate(()=>Number(document.documentElement.dataset.introEnded)-Number(document.documentElement.dataset.introStarted));assert(total>=2900&&total<4400,'expected roughly 3 second complete opening: '+total);console.log('Total opening',vp.width,Math.round(total),'ms');assert.equal(await cover.count(),0);assert.equal(await p.locator('.collage-stage').evaluate(e=>getComputedStyle(e).overflow),'hidden');assert.equal(await p.locator('#root').evaluate(e=>e.inert),false);
  const settled=await p.locator('.collage-layer.active .collage-photo:not(.world-extra)').evaluateAll(figures=>figures.map(e=>({opacity:+getComputedStyle(e).opacity,y:new DOMMatrix(getComputedStyle(e).transform).m42,inline:e.style.transform})));
  assert(settled.every(s=>s.opacity===1&&Math.abs(s.y)<1&&!s.inline));
  await p.screenshot({path:path.join(process.cwd(),'design','intro-final-'+vp.width+'.png')});
  const stage=p.locator('.collage-stage');await stage.focus();await p.keyboard.press('ArrowLeft');await p.waitForFunction(()=>Math.abs(+document.querySelector('.collage-stage').dataset.panX)>20);
  await p.keyboard.press('Home');await p.waitForFunction(()=>Math.abs(+document.querySelector('.collage-stage').dataset.panX)<2);
  assert.deepEqual(errors,[]);console.log('PASS intro, photo sequence, original rotation, pan and reset',vp.width);await p.close();
 }
 for(const [suffix,reducedMotion] of [['','reduce'],['#contact','no-preference']]){
  const p=await b.newPage({viewport:{width:390,height:844},reducedMotion});await p.goto('http://127.0.0.1:5218/'+suffix,{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.documentElement.dataset.intro==='complete');assert.equal(await p.locator('#navdev-preloader').count(),0);await p.close();
 }
 const p=await b.newPage({viewport:{width:1440,height:900}});await p.goto('http://127.0.0.1:5218/',{waitUntil:'domcontentloaded'});await p.waitForFunction(()=>document.documentElement.dataset.intro==='waiting'||document.documentElement.dataset.intro==='logo');await p.keyboard.press('Escape');await p.waitForFunction(()=>document.documentElement.dataset.intro==='complete');assert.equal(await p.locator('#root').evaluate(e=>e.inert),false);
 console.log('PASS reduced motion, deep links, skip and interactivity');await b.close();
})().catch(e=>{console.error(e);process.exit(1)})
