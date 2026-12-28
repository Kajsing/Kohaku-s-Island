const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve('../outputs/Raeveoen-03/Dommerbogen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try {
 const page=await browser.newPage({viewport:{width:1366,height:768}});
 page.setDefaultTimeout(5000);
 const issues=[];page.on('pageerror',e=>issues.push(e.message));page.on('request',req=>{if(/^https?:/.test(req.url()))issues.push(req.url())});
 await page.goto(URL);
 const ready=i=>page.waitForFunction(i=>document.body.dataset.loaded===String(i),i);
 for(let i=16;i<=35;i++){
   await ready(i);
   assert.equal(await page.locator('#frames canvas').count(),9);
   assert.deepEqual(await page.evaluate(()=>[sheet.naturalWidth,sheet.naturalHeight]),[1536,1296]);
   if(i===16||i===30)await page.screenshot({path:'test/book'+i+'.jpg',quality:90});
   await page.keyboard.press('ArrowRight')
 }
 await ready(16);
 await page.click('#hero');await page.keyboard.press('ArrowRight');assert((await page.textContent('#time')).includes(' s'));await page.keyboard.press('Escape');
 await page.click('nav button:nth-child(11)');await ready(26);
 await page.click('#frames button:nth-child(4)');await page.keyboard.press('ArrowLeft'); assert(await page.locator('dialog').isVisible());await page.click('#close');
 for (let [w,h] of [[320,580],[390,844],[768,1024],[992,540],[1440,810],[2560,720]]){
   await page.setViewportSize({width:w,height:h});
   if(w<950){await page.selectOption('#choose','18');await ready(34)}
   const over=await page.evaluate(()=>[innerWidth,document.documentElement.scrollWidth,...Array.from(document.querySelectorAll('body *')).filter(e=>e.getBoundingClientRect().right>innerWidth+0.5).map(e=>[e.localName,e.className,e.getBoundingClientRect().right]).slice(0,8)]);console.log(over);if(over[0]!==over[1])issues.push(over)
   if(w===390)await page.screenshot({path:'test/bookMobile.jpg',quality:88});
 }
 assert.deepEqual(issues,[]); console.log('PASS 20 image sheets and chapters, enlarged images, controls, offline and six viewport sizes.')
}finally{await browser.close()}
})().catch(err=>{console.error(err.message.slice(0,480));process.exitCode=1})
