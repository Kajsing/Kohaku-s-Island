const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../..'));
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||'night06/candidate/Raeveoen.html')).href;
const main=async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
 const c=await b.newContext({viewport:{width:1366,height:768},acceptDownloads:true,offline:true}),errors=[];
 const init=async()=>{const p=await c.newPage();p.setDefaultTimeout(7500);
 p.on('pageerror',err=>{errors.push(err.message);if(errors.length<3)console.log(String(err.stack||err.message).slice(0,200))});
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 await p.goto(url);await p.waitForFunction(()=>window.islandReady);return p};
 const raw=p=>p.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key)));
 const move=async(p,x)=>{
   await p.keyboard.press('h');await p.click('#transfer summary');
   await p.setInputFiles('#islandFile',{name:'old.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(x))});await p.click('#confirmIsland');await p.waitForTimeout(100)
 };
 try{
 const a=await init(),stale=await init(),ancient=await raw(a);
 const m={...ancient,birth:Date.now()-86400000*8,seconds:244,stories:13,boat:43,letterAt:Date.now()-86400000*7,shell:22,next:42};
 await move(a,m);const first=await raw(a);
 await a.close();await stale.waitForTimeout(200);await stale.close();
 const p=await init(),second=await raw(p);assert.equal(second.stories,13);assert.equal(second.birth,m.birth);assert.equal(second.letterAt,m.letterAt);
 assert(first.revision>0&&first.revision===second.revision);
 await p.keyboard.press('h');await p.click('[data-tab="2"]');await p.focus('#older');
 for(let i=0;i<6;i++)await p.keyboard.press('ArrowLeft');
 assert.equal(await p.textContent('#cardIndex'),'Kort 1 af 7');assert.equal(await p.evaluate(()=>document.activeElement.id),'newer');
 for(let i=0;i<6;i++)await p.keyboard.press('ArrowRight');assert.equal(await p.textContent('#cardIndex'),'Kort 7 af 7');
 await p.click('#closeBook');await p.mouse.move(20,25);await p.waitForTimeout(280);
 await p.click('#next');const name=await p.innerText('#chapter');await p.keyboard.press('Space');
 assert.equal(await p.innerText('#chapter'),name);assert.match(await p.getAttribute('#pause','aria-label'),/^Afspil/);
 await p.keyboard.press('Space');await p.click('#memory');await p.click('#closeBook');await p.keyboard.press('Space');
 assert(!await p.isVisible('#journal'));assert.match(await p.getAttribute('#pause','aria-label'),/^Afspil/);
 await p.keyboard.press('Space');await p.focus('#next');await p.keyboard.press('Tab');await p.keyboard.press('Shift+Tab');
 await p.keyboard.press('Space');assert.notEqual(await p.innerText('#chapter'),name);
 await p.setViewportSize({width:650,height:350});await p.hover('#memory');await p.waitForTimeout(700);
 const tip=await p.evaluate(()=>{const b=document.querySelector('#memory');return {top:parseFloat(getComputedStyle(b,'::after').top),box:b.getBoundingClientRect().height}});
 assert(tip.top>=tip.box,JSON.stringify(tip));
 await p.screenshot({path:'test/next06/top-tip.jpg',quality:90});
 const old=await init();const before=await raw(old);
 await move(p,{...m,seconds:30,stories:2,shell:null,boat:null,letterAt:null,next:41});
 await p.close();await old.waitForTimeout(240);await old.close();const re=await init();const after=await raw(re);
 assert.equal(after.birth,before.birth);assert.notEqual(after.revision,before.revision);assert.equal(after.stories,2);assert.equal(after.boat,null);assert(after.seconds<35);
 assert.deepEqual(errors,[]);console.log('PASS intentional imports survived both stale tabs, including older copy of same island. Keyboard, pointer, post limits and compact hints pass.');
 }finally{await b.close()}
};
main().catch(e=>{console.error(e);process.exitCode=1});
