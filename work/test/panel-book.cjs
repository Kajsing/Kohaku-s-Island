const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve(process.argv[2]||'test/preview04.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1440,height:810}});
 page.setDefaultTimeout(7500);
 const issues=[];page.on('pageerror',e=>{issues.push(e.message);console.log(String(e.stack).slice(0,320))});page.on('request',req=>{if(/^https?:/.test(req.url()))issues.push(req.url())});
 await page.goto(URL);await page.waitForSelector('body[data-ready=true]');
 const diffs=await page.evaluate(()=>{
 const canvas=document.querySelector('canvas'),out=document.createElement('canvas'),ctx=out.getContext('2d',{willReadFrequently:true});
 const click=id=>document.getElementById(id).click(),n=+document.querySelector('#scene').options.length;
 const diff=[];
 const shot=()=>{ctx.drawImage(canvas,0,0,out.width,out.height);return ctx.getImageData(0,0,out.width,out.height).data};
 for(let i=0;i<n;i++){
   const counts=[];
   for(const format of [0,1]){
    click('mark');out.width=canvas.width;out.height=canvas.height;
    const seek=document.querySelector('#seek'),at=seek.value;
    const a=shot();click('old');const b=shot();
    let changes=0;for(let k=0;k<a.length;k+=4)if(Math.abs(a[k]-b[k])+Math.abs(a[k+1]-b[k+1])+Math.abs(a[k+2]-b[k+2])>30)changes++;
    counts.push(changes);
    click('new');if(seek.value!==at)throw Error('clock jumped');
    click('wide')
   }
   diff.push([i+1,...counts]);click('next')
 }
 return diff;
 });
 assert.equal(diffs.length,35);console.log('0.4 changes at selected time',JSON.stringify(diffs));
 fs.writeFileSync('test/panel-pixels.json',JSON.stringify(diffs));
 await page.click('#mark');await page.screenshot({path:'test/panel-desktop.jpg',quality:90});
 await page.keyboard.press('b');assert.equal(await page.getAttribute('#old','aria-pressed'),'true');
 await page.keyboard.press('b');await page.click('#rate');assert.equal(await page.textContent('#rate'),'0,5×');
 await page.click('#restart');await page.waitForFunction(()=>+document.getElementById('seek').value>.18);
 await page.click('#play');await page.selectOption('#scene','21');await page.click('#mark');
 for (let [w,h] of [[320,580],[390,844],[768,1024],[992,540],[1440,810],[2560,720]]){
   await page.setViewportSize({width:w,height:h});
   if(!await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth))issues.push('horizontal clipping at '+w);
   if(w===390)await page.screenshot({path:'test/panel-mobile.jpg',quality:87,fullPage:true});
 }
 assert.deepEqual(issues,[]); console.log('PASS 35 before/after, two ratios, playback, mark, 6 viewport sizes and offline mode.')
}finally{await browser.close()}
})().catch(err=>{console.error(err.message.slice(0,400));process.exitCode=1})
