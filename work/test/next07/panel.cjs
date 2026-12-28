const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const preview=process.argv.includes('--preview'),url=require('node:url').pathToFileURL(path.resolve(preview?'live07/test/preview.html':'../outputs/Raeveoen-07/Dommerpanelet.html')).href;
const dest='test/next07/';
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const errors=[];
 try{
 const pg=await browser.newPage({viewport:{width:1600,height:940}});
 pg.setDefaultTimeout(7500);
 pg.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,320))});
 pg.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const key=k=>pg.keyboard.press(k),ready=async()=>pg.waitForFunction(()=>document.body.dataset.ready==='true');
 await pg.goto(url);await ready();
 const info=await pg.evaluate(()=>[show.stories.length,show.judges.length,show.segments.length,show.tracks.map(a=>a.length),show.trail.map(a=>a[0])]);
 console.log(info);assert.deepEqual(info.slice(0,3),[70,5,138]);
 assert.equal(await pg.locator('#cards article').count(),5);
 assert.equal(await pg.locator('#texts option').count(),6);
 if(!preview)assert(info[3].every(n=>n>=70));
 await pg.screenshot({path:dest+'jury.jpg'});
 await pg.click('#current');assert.equal(await pg.locator('.jump').count(),5);
 await pg.click('#list');assert.equal(await pg.locator('#grid button').count(),70);
 await pg.locator('#filters button').filter({hasText:'Nye historier'}).click();assert.equal(await pg.locator('#grid button:visible').count(),15);
 await pg.locator('#grid button').nth(2).click();await pg.waitForTimeout(100);
 await pg.click('#pairBtn');await pg.click('#pairLens');
 await pg.locator('#pairRoles button').last().click();assert.equal(await pg.locator('#pairRoles button').count(),5);
 await pg.locator('#pairSeek').evaluate(el=>{el.value=470;el.dispatchEvent(new Event('input'))});
 await pg.screenshot({path:dest+'pair.jpg'});
 await pg.evaluate(()=>{
   const c=document.querySelector('#pairChoice'),s=document.querySelector('#pairSeek');
   for(let i=0;i<70;i++){
     c.value=i;c.dispatchEvent(new Event('change'));
     for(const m of [.53,.982]){s.value=m*+s.max;s.dispatchEvent(new Event('input'))}
   }
 });
 assert.deepEqual(errors,[]);await key('Escape');
 await pg.click('#method');const widths=await pg.locator('#how img').evaluateAll(imgs=>imgs.map(im=>im.naturalWidth));assert.deepEqual(widths,[1440,1440,1440]);await key('Escape');
 await pg.click('#memBtn');assert.equal(await pg.locator('#trail>div').count(),12);
 await pg.locator('#trail button').nth(1).click();await pg.waitForTimeout(150);
 if(!preview){
  for(let i=0;i<5;i++){
    await pg.selectOption('#texts',String(i));
    assert(await pg.evaluate(i=>{
      const c=show.tracks[i][0],el=document.querySelector('#progress');
      el.value=(c[0]+c[1])*.015;el.dispatchEvent(new Event('input'));
      return document.querySelector('#caption').textContent===c[2]
    },i))
  }
 }
 for(const width of [320,390,760,1400]){
    await pg.setViewportSize({width,height:width>500?840:690});await pg.waitForTimeout(160);
    const check=await pg.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);
    console.log(width,check);if(width===320)await pg.screenshot({path:dest+'jury-phone.jpg'});assert(check[1]-check[0]<4);
 }
 assert.deepEqual(errors,[]);console.log('PASS 70 paired stories, zoom, detailed notes, gallery, mobile and timeline')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,650));process.exitCode=1})
