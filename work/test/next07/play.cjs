const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||'test/next07/pilot.html')).href;
const dest='test/next07/';
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const errors=[];
 try{
 const pg=await browser.newPage({viewport:{width:1366,height:850},acceptDownloads:true});
 pg.setDefaultTimeout(7500);
 pg.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,170))});
 pg.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const key=k=>pg.keyboard.press(k),ready=async()=>pg.waitForFunction(()=>window.islandReady);
 await pg.goto(url);await ready();
 const sizes=await pg.evaluate(()=>[reel.length,moments.length,reel.slice(45).map(o=>o.number)]);console.log(sizes);assert.deepEqual(sizes,[60,10,Array.from({length:15},(_,i)=>46+i)]);
 await key('v');assert.equal(await pg.locator('#spreads button').count(),15);assert(await pg.locator('#savePrint').isHidden());
 await pg.screenshot({path:dest+'visitor.jpg'});await pg.click('#spreads button:nth-child(3)');await pg.click('#revisit');
 await pg.waitForTimeout(330);
 await key('g');await pg.click('#showNew');assert.equal(await pg.locator('#tiles button:visible').count(),15);
 await pg.screenshot({path:dest+'gallery.jpg'});await key('Escape');
 await pg.evaluate(()=>{let b=IslandLife.empty(Date.now()-86400000*5,7);for(let i=45;i<60;i++)IslandLife.complete(b,i,0,b.birth);b.seconds=912;IslandLife.adopt(localStorage,b)});
 await pg.reload();await ready();await key('v');assert.equal(await pg.locator('#spreads button.seen').count(),15);
 assert.equal(await pg.locator('#bondTitle').textContent(),'Her hører jeg til');
 for(let i=0;i<15;i++){
   await pg.locator('#spreads button').nth(i).click();
   assert((await pg.locator('#albumCaption').textContent()).length>15);
   const p=pg.waitForEvent('download');await pg.click('#savePrint');const file=await p;
   assert(file.suggestedFilename().endsWith((46+i)+'.png'));
   const buf=fs.readFileSync(await file.path());assert(buf.length>90000);assert.equal(buf.readUInt32BE(16),1600);assert.equal(buf.readUInt32BE(20),1060)
 }
 await pg.screenshot({path:dest+'friends.jpg'});
 for(const width of [320,390,760,1400]){
    await pg.setViewportSize({width,height:width>500?840:690});await pg.waitForTimeout(150);
    const check=await pg.evaluate(()=>{let j=document.getElementById('journal');j.scrollTop=0;return [j.clientWidth,j.scrollWidth,j.scrollHeight]});
    console.log(width,check);if(width===320)await pg.screenshot({path:dest+'phone.jpg'});assert(check[1]-check[0]<4)
 }
 for(const kind of ['cometFox','lanterns']){
   await pg.click('[data-guest="'+kind+'"]');await pg.waitForTimeout(200);assert.equal(await pg.locator('#time').getAttribute('data-phase'),'3');await key('v')
 }
 assert.deepEqual(errors,[]);console.log('PASS 15 pages, saved PNG, invitations, gallery and mobile')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,850));process.exitCode=1})
