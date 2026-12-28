const {chromium}=require('playwright-core'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const url=file=>require('node:url').pathToFileURL(path.resolve(file)).href;
const target=url('../outputs/Raeveoen-06/Dommerpanelet.html');
const errors=[],samples=require('./closeups.json').clips;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try {
 const p=await browser.newPage({offline:true,viewport:{width:1540,height:1040}});
 p.setDefaultTimeout(7500);
 p.on('pageerror',err=>errors.push(String(err.stack||err).slice(0,200)));
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const shot=name=>p.screenshot({path:'live06/test/detail-'+name+'.jpg',quality:90});
 await p.goto(target);await p.waitForSelector('body[data-ready=true]');
 await p.click('#list');await p.locator('#filters button').filter({hasText:'Gensyn'}).click();
 const list=p.locator('#grid button:not([hidden])');
 assert.equal(await list.count(),samples.length);
 const ids=await list.evaluateAll(els=>els.map(e=>Number(e.getAttribute('aria-label').slice(0,2))));
 assert.deepEqual(ids,samples.map(s=>s.n));
 await list.first().click();
 await p.waitForSelector('#pairAgain');
 for(let i=0;i<samples.length;i++){
   const s=samples[i];
   assert.equal(await p.inputValue('#pairChoice'),String(s.n-1));
   assert.equal(await p.getAttribute('#pairLens','aria-pressed'),'true');
   for(const [j,n] of s.notes.entries()){
     const v=await p.evaluate(j=>{
       const q=s=>document.querySelector(s);
       document.querySelectorAll('#pairRoles button')[j].click();
       q('#againJump').click();
       q('#pairPlay').click();
       return {time:Number(q('#pairSeek').value),note:q('#pairAgain p').textContent,role:q('#againTitle').textContent,ok:q('#pairAgain').hidden===false,zoom:q('#pairLens').getAttribute('aria-pressed')}
     },j);
     assert.equal(v.note,n.opinion);
     assert.equal(v.time,Math.max(0,Math.round((n.at-2.25)*30)));
     assert(v.ok&&v.zoom==='true'&&v.role.includes(['Billedet','Bevægelserne','Publikum','Langtidsindtryk'][j]))
   }
   if(s.n===5||s.n===19||s.n===48){
     await p.evaluate(at=>{const el=document.querySelector('#pairSeek');el.value=String(Math.round(at*30));el.dispatchEvent(new Event('input'))},s.notes[3].at);
     await shot('ch'+s.n)
   }
   await p.click('#againNext')
 }
 assert.equal(await p.inputValue('#pairChoice'),String(samples[0].n-1));
 for(const [w,h] of [[320,680],[390,824],[760,400],[1024,768],[1600,450],[1440,840]]){
   await p.setViewportSize({width:w,height:h});await p.waitForTimeout(100);
   const v=await p.evaluate(()=>{const el=document.querySelector('#twins');return el.scrollWidth-el.clientWidth});
   assert(v<=1,[w,h,v].join(','))
 }
 const untested=Array.from({length:51},(_,i)=>i).find(i=>!ids.includes(i+1));
 await p.selectOption('#pairChoice',String(untested));
 assert(!await p.isVisible('#pairAgain'));assert.equal(await p.textContent('#pairAgain p'),'');
 await p.keyboard.press('Escape');
 await p.click('#list');assert.equal(await list.count(),51);
 await p.keyboard.press('Escape');await p.click('#method');assert((await p.textContent('#how')).includes('Gensyn'));
 assert.deepEqual(errors,[]);
 console.log('PASS',samples.length,'follow-up clips with',samples.length*4,'role/time/zoom checks, six sizes and chapter filters')
} finally {await browser.close()}
})().catch(err=>{console.error(String(err.stack||err).slice(0,750),errors);process.exitCode=1})
