'use strict';
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright-core');
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||'screen10/sandbox/Screenings.html')).href;
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
 try{
 const errors=[];
 const page=await b.newPage({offline:true,viewport:{width:1540,height:940}});
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,200))});
 page.on('console',e=>{if(e.type()==='error')console.error(e.text().slice(0,360))});
 page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const shot=async n=>page.screenshot({path:path.join(__dirname,'player-'+n+'.jpg'),quality:92,fullPage:false});
 page.setDefaultTimeout(45000);
 await page.goto(url);await page.waitForFunction(()=>document.querySelector('#load')?.hidden);
 assert.equal(await page.locator('#chapter option').count(),153);
 assert.equal(await page.locator('#notes article').count(),8);
 const rug=await page.evaluate(()=>{
  const ctx=document.querySelector('#screen1').getContext('2d');
  const data=ctx.getImageData(522,462,209,108).data;
  let red=0;for(let i=0;i<data.length;i+=4)if(data[i]>155&&data[i+1]<106&&data[i+2]<112)red++;
  return red
 });
 assert(rug>70,'Fourth Cup should show the red blanket and teacups. Visible red pixels '+rug);
 await shot('opening');
 await page.click('#both');await page.click('#closeup');await shot('both');
 await page.click('#play');await page.waitForTimeout(1400);await page.click('#play');
 assert(await page.evaluate(()=>frame)>720);
 await page.click('#overall');await page.click('#tour');await page.click('#per');await page.click('#about');await shot('about');await page.keyboard.press('Escape');
 await page.selectOption('#caption','4');
 await page.click('#closeup');await page.click('#revised');
 await page.evaluate(()=>window.checkAll=()=>{
   for(let n=0;n<max;n++){
    jump(n,6);
    if(limit()>part().scene.frames){frame=part().scene.frames+2;draw(true)}
    frame=limit()-1;draw(true)
   }
 });
 if(process.argv[2]){
   await page.click('#both');await page.evaluate(()=>window.checkAll());
   assert.equal(await page.locator('#notes article button').count(),16);
   await page.click('#changed');await page.locator('#notes article button').first().click();
   await page.click('#revised')
 }else{await page.evaluate(()=>{for(const n of [0,5,8,35,49,116,132,142,151,152])jump(n,11)})}
 await page.selectOption('#chapter','151');await shot('wide');
 await page.setViewportSize({width:390,height:844});await page.selectOption('#chapter','2');await shot('phone');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.click('#first');await page.click('#both');await page.click('#tour');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);console.log('PASS offline screenings viewer')
 }finally{await b.close()}
})().catch(err=>{console.error(err.stack?.slice(0,700));process.exitCode=1})
