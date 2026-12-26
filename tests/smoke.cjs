const {chromium}=require('playwright'); const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
 for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 const page=await browser.newPage({viewport,reducedMotion:'reduce'});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400&&r.url().startsWith('http://127.0.0.1'))errors.push(r.status()+' '+r.url())});
 await page.goto('http://127.0.0.1:5173',{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);
 assert.equal(await page.title(),'NavDev — Learn · Play · Grow · Give');
 await page.screenshot({path:'/tmp/navdev-'+viewport.width+'.png'});
 const width=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,viewport:innerWidth}));assert(width.scroll<=width.viewport+1,JSON.stringify(width));
 const switcher=page.locator('.programme-switch');
 for(const name of ['School','Sports','Foundation','Class']){await switcher.getByRole('button',{name:new RegExp(name)}).click();assert.equal(await switcher.getByRole('button',{name:new RegExp(name)}).getAttribute('aria-pressed'),'true');assert.equal(await page.locator('.collage-layer.active').count(),1)}
 await switcher.getByRole('button',{name:/Sports/}).click();assert.match(await page.locator('h1').innerText(),/Child’s Sport/);
 await page.locator('.hero-copy .button').click();assert.equal(await page.locator('select[name=programme]').inputValue(),'Sports');
 await page.locator('input[name=name]').fill('Test guardian');await page.locator('input[name=contact]').fill('test@example.com');await page.getByRole('button',{name:/Request a Callback/}).click();assert.match(await page.locator('[role=status]').innerText(),/No message/);
 await page.getByText('Fees & refunds',{exact:true}).click();assert.equal(await page.locator('details').nth(1).getAttribute('open'),'');
 await page.getByRole('button',{name:'Next sport'}).click();assert.equal(await page.locator('.book-info h3').innerText(),'Chess');await page.getByRole('button',{name:'Next sport'}).click();assert.equal(await page.locator('.book-info h3').innerText(),'Tennis');await page.getByRole('button',{name:'Next sport'}).click();assert.equal(await page.locator('.book-info h3').innerText(),'Kabaddi');await page.getByRole('button',{name:'Next sport'}).click();assert.equal(await page.locator('.book-info h3').innerText(),'Football');
 await page.getByRole('button',{name:'View Class programme film preview'}).click();assert.equal(await page.locator('dialog').evaluate(d=>d.open),true);await page.getByRole('button',{name:'Close preview'}).click();
 await page.getByRole('button',{name:'Next gallery photo'}).click();assert.match(await page.locator('.gallery-controls').innerText(),/02 \/ 05/);
 if(viewport.width<810){await page.getByRole('button',{name:/Menu/}).click();assert.equal(await page.locator('#navigation').isVisible(),true);await page.locator('#navigation').getByRole('link',{name:'School'}).click();assert.equal(await page.locator('#navigation').isVisible(),false)}
 await page.evaluate(async()=>{for(const i of document.images)i.loading='eager';await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});
 const broken=await page.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src));assert.deepEqual(broken,[]);
 assert.deepEqual(errors,[]);await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:'/tmp/navdev-full-'+viewport.width+'.png',fullPage:true});
 console.log('PASS '+viewport.width+'px: hero, menu, book, gallery, callback, policies, modal, no overflow, no missing assets or runtime errors');
 await page.close()
 }await browser.close()})().catch(e=>{console.error(e);process.exit(1)});
