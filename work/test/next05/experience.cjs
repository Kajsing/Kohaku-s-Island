const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../..'));
const preview=process.argv.includes('--preview'),url=require('url').pathToFileURL(path.resolve(preview?'test/next05/preview.html':'../outputs/Raeveoen-05/Raeveoen.html')).href;
const main=async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
 try{
 const p=await b.newPage({viewport:{width:1366,height:768}}),errors=[];
 p.setDefaultTimeout(7500);
 p.on('pageerror',err=>{errors.push(err.message);if(errors.length<3)console.log(String(err.stack||err.message).slice(0,200))});
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 await p.addInitScript(()=>{
   const fns=[];let tm=0;
   window.requestAnimationFrame=fn=>fns.push(fn);
   window.runFrames=(n=1,step=142)=>{if(!tm)tm=performance.now();while(n--){tm+=step;for(const f of fns.splice(0))f(tm)}};
 });
 const init=async()=>{await p.goto(url);await p.waitForFunction(()=>window.islandReady,undefined,{polling:100});await p.evaluate(()=>runFrames(3))};
 const frames=async n=>p.evaluate(n=>runFrames(n),n);
 const snap=async n=>p.screenshot({path:'test/next05/'+n+'.jpg',quality:92,animations:'disabled'});
 const key=k=>p.keyboard.press(k);
 const data=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key)));
 const story=()=>p.evaluate(()=>document.querySelector('#chapter').textContent);
 const enter=async i=>{await key('g');await p.locator('#tiles button').nth(i-1).evaluate(x=>x.click());await frames(6)};
 await init();assert.equal(await story(),'En bog og et sandslot');
 await frames(118);await snap('new');
 await frames(61);assert.equal((await data()).builds,1);
 await frames(39);await snap('standing');
 await key('h');await snap('journal');
 assert(await p.locator('#journal').isVisible());await key('Escape');
 await key('2');await frames(180);assert((await data()).boot>=20);
 await enter(16);await frames(156);assert((await data()).crown>=40);
 await snap('crowned');
 await p.reload();await p.waitForFunction(()=>window.islandReady,undefined,{polling:80});
 assert.equal(await story(),'Frokost på afveje');const loaded=await data();assert(loaded.crown!==null&&loaded.boot!==null&&loaded.castle!==null);
 await enter(7);await frames(150);await snap('flotsam');
 await key('h');await snap('memories');await key('Escape');
 await p.addInitScript(()=>{const id='raeveoen.island.05',b=JSON.parse(localStorage.getItem(id));b.seconds=178;b.birth-=86400000*4;localStorage.setItem(id,JSON.stringify(b))});
 await p.reload();await p.waitForFunction(()=>window.islandReady,undefined,{polling:100});await enter(11);await frames(75);
 await snap('palm');
 await key('h');assert((await p.innerText('#fortText')).includes('Havet har'));assert((await p.innerText('#bootText')).includes('blomsterpotte'));await key('Escape');
 for(let [kind,n] of [['aurora',100],['meteor',65],['whale',94],['rain',78]]){
    await key('h');await p.locator('[data-guest="'+kind+'"]').evaluate(x=>x.click());await frames(n);await snap(kind)
 }
 await key('g');await snap('gallery');
 const total=await p.locator('#tiles button').count();
 if(!preview)assert.equal(total,39);
 await p.locator('#showNew').evaluate(x=>x.click());
 assert.equal(await p.locator('#tiles button:not([hidden])').count(),total-35);
 await key('Escape');
 for(let [width,height] of [[2550,800],[1280,720],[817,600],[695,430],[480,730],[375,780],[320,640]]){
   await p.setViewportSize({width,height});await frames(2);await key('h');
   const dims=await p.evaluate(()=>{const d=document.querySelector('#journal');return [d.scrollWidth,d.clientWidth]});if(dims[0]>dims[1]+1)errors.push('Journal width '+width+' '+dims);
   if(width===375)await snap('mobile');
   await key('Escape');await p.mouse.move(width/2,height/2);
   if(width===2550)await snap('wide');
   const span=await p.evaluate(()=>{const l=document.getElementById('choose').getBoundingClientRect(),r=document.getElementById('full').getBoundingClientRect();return [l.left,r.right]});
   if(span[0]<-1||span[1]>width+1)errors.push('UI outside '+width+' '+span)
 }
 assert.deepEqual(errors,[]);console.log('PASS stories',total,'boot, crown, castle, actual reload, virtual day 4, tide, weather previews, journal, responsive tests')
 }finally{await b.close()}
};
main().catch(e=>{console.error(String(e.stack).slice(0,420));process.exitCode=1})
