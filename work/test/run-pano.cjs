const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve(process.argv[2]||'Raeveoen.html')).href;
const sess=process.argv[3]||'long';
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const issues=[];
 try{
 const page=await browser.newPage({viewport:{width:1920,height:540}});
 page.on('pageerror',e=>{issues.push(e.message);console.log(e)});page.on('console',e=>{if(e.type()==='error')issues.push(e.text())});
 page.on('request',req=>{if(/^https?:/.test(req.url()))issues.push(req.url())});
 await page.addInitScript(()=>{
   const real=window.requestAnimationFrame;
   let t=-1,count=0;
   window.requestAnimationFrame=cb=>real.call(window,now=>{
     if(cb.name==='tick'){if(t>0){const v=now-t;window.testMaxGap=Math.max(window.testMaxGap||0,v)}t=now;window.testFrames=++count}
     cb(now)
   });
   const orig=CanvasRenderingContext2D.prototype.drawImage;
   CanvasRenderingContext2D.prototype.drawImage=function(...args){
     if(this.canvas.id==='stage'&&args[0] instanceof HTMLImageElement)window.testImages=(window.testImages||0)+1;
     return orig.apply(this,args)
   }
 });
 await page.goto(URL);await page.waitForFunction(()=>window.islandReady);
 const all=await page.evaluate(()=>reel);assert.equal(all.length,15);assert.equal(all.reduce((s,r)=>s+r.seconds,0),360);
 const start=Date.now();const changes=[];let last='';
 for(let i=0;i<17;i++){
   await page.waitForFunction(last=>document.getElementById('chapter').textContent!==last,last,{timeout:49000,polling:300});
   const data=await page.evaluate(()=>[document.getElementById('chapter').textContent,window.testFrames,window.testImages,window.testMaxGap,Math.round(performance.memory.usedJSHeapSize/1048576)]);
   const age=Number(((Date.now()-start)/1000).toFixed(2));
   last=data[0];console.log(age,data.join(' · '));changes.push([age,...data]);
   if(i<16)assert.equal(last,all[i%15].name);
   if(i===15){await page.keyboard.press('l');assert.equal(await page.locator('#shuffle').getAttribute('aria-pressed'),'true')}
   if(i===16)assert(await page.evaluate(title=>moments.some(x=>x.name===title),last))
 }
 assert.equal(issues.length,0);fs.writeFileSync('test/'+sess+'-changes.json',JSON.stringify({changes,issues},null,2));console.log('PASS full loop + island mode')
 }finally{await browser.close()}
})()
