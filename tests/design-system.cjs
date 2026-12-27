const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const origin=process.env.NAVDEV_TEST_URL||'http://127.0.0.1:4173/';
(async()=>{
 const browser=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:process.platform==='win32'?{channel:'msedge'}:{});
 try{

 const p=await browser.newPage({viewport:{width:390,height:844}});
 const errors=[];
 p.on('pageerror',error=>errors.push(error.message));
 const go=async(route='')=>{
  await p.goto(new URL(route,origin).href,{waitUntil:'networkidle'});
  await p.waitForSelector('footer',{state:'attached'});
 };
 p.setDefaultTimeout(10000);
await p.emulateMedia({reducedMotion:'reduce'});
for(const path of ['','class','preschool','sports','foundation']){
 await go(path);
 const menu=p.locator('.group-bar .menu-toggle,.ndc-menu,.sp-menu,.ps-menu-toggle').first();
 await menu.click();assert.equal(await menu.getAttribute('aria-expanded'),'true');await p.keyboard.press('Escape');assert.equal(await menu.getAttribute('aria-expanded'),'false');
 if(!path){await p.locator('.dispatches button').first().click();await p.waitForSelector('.dispatch[open]');await p.keyboard.press('Escape');await p.waitForSelector('.dispatch[open]',{state:'hidden'});}
 if(path==='class'||path==='sports'){
 await p.locator('.guide-option').first().click();await p.locator('.guide-ask').click();
 assert.ok((await p.locator('dialog[open] textarea[name=Message]').inputValue()).length>15);
 }
 let form=p.locator('form.family-form,#contact form').first();
 if(!path)await form.locator('[name=Programme]').selectOption({index:1});
 for(const [key,value] of Object.entries({Name:'Example',Phone:'9876543210',Location:'Test area'}))await form.locator('[name='+key+']').fill(value);
 await form.locator('[name=Consent]').check();
 const submit=form.locator('button[type=submit]');
 assert.match(await submit.innerText(),/Prepare enquiry/i);
 await submit.click();
 assert.ok((await form.locator('a.email-draft').getAttribute('href')).startsWith('mailto:'));
 await form.locator('[name=Name]').fill('Edited');assert.equal(await form.locator('a.email-draft').count(),0);
 await p.keyboard.press('Escape');assert.equal(await p.locator('dialog[open]').count(),0);
 console.log(path||'home','passed')
}
await p.emulateMedia({reducedMotion:'no-preference'});await go();await p.waitForSelector('.collage-stage[data-drag=ready]');await p.locator('.collage-stage').focus();await p.keyboard.press('ArrowRight');await p.waitForTimeout(600);assert.ok(Number(await p.locator('.collage-stage').getAttribute('data-pan-x'))<0);await p.keyboard.press('Home');await p.waitForTimeout(600);assert.equal(Number(await p.locator('.collage-stage').getAttribute('data-pan-x')),0);
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
