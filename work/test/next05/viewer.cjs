const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve(process.argv[2]||'Raeveoen.html')).href;
const testname=process.argv[3]||'demo';
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
let errors=[],requests=[];
try{
 const page=await browser.newPage({viewport:{width:1440,height:810}});
 page.on('pageerror',e=>{errors.push(e.message);console.log(e)});page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 page.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
 const wait=ms=>page.waitForTimeout(ms),key=k=>page.keyboard.press(k);
 const shot=n=>page.screenshot({path:'test/'+testname+'-'+n+'.png'});
 const state=()=>page.evaluate(()=>({scene:document.getElementById('chapter').textContent,night:document.getElementById('time').dataset.phase,muted:document.getElementById('mute').dataset.active,full:!!document.fullscreenElement,play:document.getElementById('pause').getAttribute('aria-label'),visible:parseFloat(getComputedStyle(document.getElementById('ui')).opacity)>.95,tiles:document.querySelectorAll('#tiles button').length}));
 await page.goto(URL);await page.waitForFunction(()=>window.islandReady);
 console.log('Initial',await state());await wait(1280);await page.mouse.move(259,311);
 await wait(340);await shot('controls');
 await key('Space');await key('g');await wait(360);await shot('gallery');
 assert.equal((await state()).scene,'En bog og et sandslot');assert.equal((await state()).tiles,39);assert.equal(await page.locator('#tiles button:visible').count(),39);await page.click('#showNew');assert.equal(await page.locator('#tiles button:visible').count(),4);await page.click('#showAll');assert.equal(await page.locator('#tiles button:visible').count(),39);console.log('Gallery',await state());
 await page.locator('#tiles button').nth(10).click();await wait(560);assert.equal((await state()).scene,'En lur i solen');
 await key('ArrowRight');assert.equal((await state()).scene,'Luftpost');await key('ArrowLeft');assert.equal((await state()).scene,'En lur i solen');
 await key('d');await key('d');await key('d');await key('m');await wait(1600);console.log('Audio and light change',await state());assert.equal((await state()).muted,'true');assert.equal((await state()).night,'3');
 await key('f');await wait(560);assert((await state()).full);await key('f');await wait(500);assert(!(await state()).full);
 await key('m');await page.mouse.move(58,171);await wait(3100);console.log('After fade',await state());assert(!(await state()).visible);
 await page.setViewportSize({width:390,height:844});await key('g');await wait(320);await shot('portrait');
 await key('g');await page.setViewportSize({width:1200,height:507});await key('1');await wait(2400);await shot('wide');
 await page.goto(URL+'#saver');await page.reload();await page.waitForFunction(()=>window.islandReady);await key('g');await key('m');await page.mouse.move(5,6);await wait(360);console.log('Saver',await state());assert(!(await state()).visible);assert.equal((await state()).tiles,0);
 assert.equal(requests.length,0);assert.equal(errors.length,0);
 console.log('PASS: offline, play, chapter navigation, gallery, sound state, light, fullscreen, hide, saver mode')
}finally{await browser.close()}
})()
