const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve('../outputs/Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
let errors=[],requests=[];
try{
 const page=await browser.newPage({viewport:{width:5120,height:1440},acceptDownloads:true});
 page.on('pageerror',e=>errors.push(e.message));page.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
 await page.addInitScript(()=>{
   const real=window.requestAnimationFrame;
   const orig=CanvasRenderingContext2D.prototype.drawImage;
   window.images=[];
   CanvasRenderingContext2D.prototype.drawImage=function(...args){
     if(this.canvas.id==='stage'&&args[0] instanceof HTMLImageElement){
       const now=performance.now(); if(!window.images.length||now-window.images[window.images.length-1]>11)window.images.push(now)
     }
     return orig.apply(this,args)
   }
 });
 const wait=t=>page.waitForTimeout(t);
 async function sample(){
   await wait(1350);await page.evaluate(()=>window.images=[]);await wait(5500);
   let stats=await page.evaluate(()=>{
    let c=document.getElementById('stage');
    let r=c.getBoundingClientRect();
    let delta=images.slice(1).map((v,i)=>v-images[i]).sort((a,b)=>a-b);
    return {viewport:[innerWidth,innerHeight],css:[r.width,r.height],actual:[c.width,c.height],
      dpr:window.devicePixelRatio,images:images.length,meanRate:(images.length-1)*1000/(images.at(-1)-images[0]),median:delta[Math.floor(delta.length/2)],p95:delta[Math.floor(delta.length*.95)]}
   });console.log(JSON.stringify(stats));assert(stats.images>8);return stats;
 }
 await page.goto(URL);await page.waitForFunction(()=>window.islandReady);
 let full=await sample(); assert.deepEqual(full.actual,[5120,1440]);
 await page.keyboard.press('Space');await wait(500);
 const [photo]=await Promise.all([page.waitForEvent('download',{timeout:14000}),page.keyboard.press('p')]);
 await photo.saveAs('test/monitor-photo.png');
 let data=fs.readFileSync('test/monitor-photo.png');assert.equal(data.readUInt32BE(16),5120);assert.equal(data.readUInt32BE(20),1440);
 console.log('P fullscreen WQHD ultrawide success',data.length);
 await page.keyboard.press('Space');await page.keyboard.press('d');await page.keyboard.press('d');await page.keyboard.press('d');
 await page.keyboard.press('5');
 await sample();
 await page.setViewportSize({width:2560,height:1440});let secondary=await sample();
 assert.deepEqual(secondary.actual,[2560,1440]);
 await page.setViewportSize({width:5120,height:1440});
 await page.goto(URL+'#saver');await page.reload();await page.waitForFunction(()=>window.islandReady);
 let wide=await sample();assert.deepEqual(wide.actual,[3840,1080]);
 assert.equal(requests.length,0);assert.equal(errors.length,0);
 console.log('PASS');
}finally{await browser.close()}
})()
