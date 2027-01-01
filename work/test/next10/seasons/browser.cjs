// Pass a self-contained HTML path or set ISLE10_DEV. No shared profile.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const {chromium}=require('playwright-core');
const html=path.resolve(process.argv[2]||process.env.ISLE10_DEV||'Kohakus-Island-1.0.html');
const url=pathToFileURL(html).href;
(async()=>{
 assert(fs.existsSync(html),'Build the 1.0 HTML before testing');
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--mute-audio']});
 try{
   const page=await browser.newPage({offline:true,serviceWorkers:'block',viewport:{width:1440,height:810}});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
   page.setDefaultTimeout(12000);
   const ready=()=>page.waitForFunction(()=>window.islandReady);
   await page.goto(url);await ready();
   const months=await page.evaluate(()=>Array.from({length:12},(_,m)=>IslandYear.season('auto',new Date(2026,m,15).getTime())));
   assert.deepEqual(months,['winter','winter','spring','spring','spring','summer','summer','summer','autumn','autumn','autumn','winter']);
   const key=s=>page.keyboard.press(s);
   await key('Space');await key('s');
   const change=async season=>{
     await page.locator('#season').selectOption(season);
     await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
     assert.equal(await page.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.settings.10')).season),season);
   };
   for(const [w,h] of [[1440,810],[1800,600]]){
     await page.setViewportSize({width:w,height:h});
     const samples=[];
     for(const season of ['spring','summer','autumn','winter','spring']){
       await change(season);
       samples.push(await page.evaluate(()=>{
         const cv=document.getElementById('stage');
         const wide=cv.width/cv.height>2;
         const x=wide?.322:.17,y=wide?.251:.175;
         // Keep sampling off the player canvas. Repeated pixel reads on it
         // can cause Chrome to switch rasterization backends during a test.
         const c=new OffscreenCanvas(25,25).getContext('2d',{willReadFrequently:true});
         c.drawImage(cv,-Math.floor(cv.width*x),-Math.floor(cv.height*y));
         const stamp=c.getImageData(0,0,25,25).data;
         return [0,1,2].map(k=>Math.round(stamp.reduce((s,n,i)=>s+(i%4===k?n:0),0)/625))
       }));
     }
     console.log(w,h,'tree RGB samples',samples);
     assert.deepEqual(samples[0],samples.at(-1));
     assert.equal(new Set(samples.map(String)).size,4);
   }
   await change('autumn');await key('Escape');
   await page.reload();await ready();await key('s');
   assert.equal(await page.inputValue('#season'),'autumn');
   await change('auto');await key('Escape');
   assert.deepEqual(errors,[]);
   console.log('PASS calendar, season changes while paused, both cameras, persistence and offline playback')
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
