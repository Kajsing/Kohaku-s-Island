const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve(process.argv[2]||'../outputs/Raeveoen-06/Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 page.setDefaultTimeout(5000);
 const issues=[];page.on('pageerror',e=>issues.push(e.message));page.on('request',req=>{if(/^https?:/.test(req.url()))issues.push(req.url())});
 const wait=ms=>page.waitForTimeout(ms),key=k=>page.keyboard.press(k);
 const size=()=>page.inputValue('#actorRange');
 const waitPaint=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 await page.addInitScript(()=>{
   const real=HTMLCanvasElement.prototype.getContext;
   HTMLCanvasElement.prototype.getContext=function(type,opts){
      return real.call(this,type,type==='2d'?{...opts,willReadFrequently:true}:opts)
   }
 });
 await page.goto(URL);await page.waitForFunction(()=>window.islandReady);
 await wait(970);await key('Space');await wait(250);
 const screenshot=async suffix=>await page.screenshot({path:'test/next06/slider06-'+suffix+'.png'});
 const pixels=()=>page.evaluate(()=>document.querySelector('#stage').toDataURL().slice(-80000));
 const hash=()=>page.evaluate(()=>{let canvas=document.querySelector('#stage'),c=canvas.getContext('2d');const u=c.getImageData(0,0,canvas.width,canvas.height).data;let h=0;for(let i=0;i<u.length;i+=7)h=(Math.imul(h,31)+u[i])>>>0;return h});
 assert.equal(await size(),'30');const h=await hash();
 await key('-');await waitPaint();assert.equal(await size(),'25');assert.notEqual(h,await hash());
 await key('+');await waitPaint();assert.equal(await size(),'30');assert.equal(h,await hash());
 await key('=');await waitPaint();assert.equal(await size(),'35');
 await key('0');await waitPaint();assert.equal(await size(),'30');assert.equal(h,await hash());
 await page.click('#sizeButton');await wait(1440);await screenshot('desktop');
 await page.click('#smaller');assert.equal(await size(),'25');
 await page.click('#larger');assert.equal(await size(),'30');
 await page.locator('#actorRange').focus();await key('Home');assert.equal(await size(),'20');
 await key('ArrowRight');assert.equal(await size(),'25');
 await key('End');assert.equal(await size(),'100');await waitPaint();assert.notEqual(h,await hash());
 await page.click('#resetSize');await waitPaint();assert.equal(await size(),'30');assert.equal(h,await hash());
 console.log('PASS controls, reset reproduced identical frame.');
 await key('Escape');assert.equal(await page.isVisible('#sizePanel'),false);
 await key('g');assert(await page.isVisible('#gallery'));await page.click('#sizeButton');assert(!(await page.isVisible('#gallery')));
 await page.mouse.click(100,112);assert(!(await page.isVisible('#sizePanel')));
 for(let width of [1440,1024,691,690,500,425,390,360,340,320]){
   await page.setViewportSize({width,height:800});await wait(100);
   const coords=await page.evaluate(()=>[...document.querySelectorAll('#ui>button')].map(e=>e.getBoundingClientRect()).filter(r=>!!r.width).map(r=>[r.left,r.right]));
   const list=[width,coords[0][0],coords.at(-1)[1]]; console.log(JSON.stringify(list));
   if(coords[0][0]<-.5||coords.at(-1)[1]>width+.5)issues.push('Overflow '+width);
   if(width===390){await page.click('#sizeButton');await screenshot('mobile');await page.click('#sizeButton')}
 }
 await page.goto(URL+'#studio');await page.reload();await page.waitForFunction(()=>window.islandReady);
 for(const [width,height] of [[1280,720],[1280,360]]){
   await page.setViewportSize({width,height});await wait(150);
   let count=await page.evaluate(async()=>{
    let n=0;
    for(const scale of [.2,.30,.75,1]) for(const record of [...reel,...moments]){
      for(let t of [record.still??record.seconds/2,record.seconds*.35]){
       illustrate(record.id,t,t+record.id*13,1+record.id%3,0,scale);n++;
      }
      if(record.id%4===0)await new Promise(r=>requestAnimationFrame(r))
    }
    return n
   });console.log('Sampled',width,height,count,'frames')
 }
 assert.deepEqual(issues,[]);console.log('PASS');
}finally{await browser.close()}
})()
