const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../..'));
const preview=process.argv.includes('--preview'),url=require('url').pathToFileURL(path.resolve(preview?'test/next06/dev.html':'../outputs/Raeveoen-06/Raeveoen.html')).href;
const main=async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
 try{
 const p=await b.newPage({viewport:{width:1366,height:768},acceptDownloads:true,offline:true}),errors=[];
 p.setDefaultTimeout(7500);
 p.on('pageerror',err=>{errors.push(err.message);if(errors.length<3)console.log(String(err.stack||err.message).slice(0,200))});
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const key=k=>p.keyboard.press(k),click=async id=>p.locator(id).evaluate(x=>x.click());
 const data=()=>p.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key)));
 const story=()=>p.evaluate(()=>document.querySelector('#chapter').textContent);
 const snap=async n=>p.screenshot({path:'test/next06/'+n+'.jpg',quality:92,animations:'disabled'});
 await p.addInitScript(()=>{
   const real=Date.now.bind(Date);window.days=0;Date.now=()=>real()+Math.floor(days*86400000);
   const fns=[];let tm=0;
   window.requestAnimationFrame=fn=>fns.push(fn);
   window.runFrames=(n=1,step=142)=>{if(!tm)tm=performance.now();while(n--){tm+=step;for(const f of fns.splice(0))f(tm)}};
 });
 const init=async()=>{await p.goto(url);await p.waitForFunction(()=>window.islandReady,undefined,{polling:100});await p.evaluate(()=>runFrames(3))};
 const frames=async n=>p.evaluate(n=>runFrames(n),n);
 const tab=n=>click('[data-tab="'+n+'"]');
 const enter=async i=>{await key('g');await p.locator('#tiles button').nth(i-1).evaluate(x=>x.click());await frames(6)};
 const download=async(id,name)=>{
   const [f]=await Promise.all([p.waitForEvent('download'),click(id)]);await f.saveAs('test/next06/'+name);return fs.readFileSync('test/next06/'+name)
 };
 await init();assert.equal(await story(),'Huset, der løb om kap');
 await frames(70);await snap('first');await key('h');await snap('home');
 await tab(1);await snap('stamps');await tab(2);await snap('empty');
 assert(await p.locator('#noLetters').isVisible());
 await p.setViewportSize({width:360,height:720});await tab(1);await snap('mobile');await tab(0);await snap('small-home');
 await p.setViewportSize({width:1366,height:814});await key('Escape');
 await frames(98);assert((await data()).shell>22);
 const ns=await p.evaluate(()=>reel.length);if(preview&&ns<45){
  const done=await p.evaluate(()=>{const v=IslandLife.empty();v.seconds=36;v.shell=0;v.boat=2;v.glow=3;v.letterAt=Date.now()-86400000*5;v.stories=9;return v});
  await key('h');await click('#transfer summary');
  const buf=Buffer.from(JSON.stringify(done));await p.setInputFiles('#islandFile',{name:'old.json',mimeType:'application/json',buffer:buf});
  await p.waitForSelector('#confirmIsland');await click('#confirmIsland');
  await p.evaluate(()=>{for(const r of Strandkort.cards)if(r[0]>reel.length)r[0]=39});await key('h');await tab(2);await snap('card');
  assert.deepEqual(errors,[]);console.log('PASS preliminary viewer');return
 }
 assert.equal(ns,45);await frames(40);await snap('shell');
 await enter(42);await frames(184);assert((await data()).boat>43);
 await key('h');await snap('firstday');
 assert(await p.locator('#letters').isVisible());
 await key('Escape');await p.evaluate(()=>{window.days=7.1});await key('h');await tab(2);
 assert.equal(await p.locator('#cardIndex').textContent(),'Kort 7 af 7');
 await snap('card');await p.setViewportSize({width:330,height:610});await snap('tiny-card');await p.setViewportSize({width:1400,height:840});
 for(let i=7;i>=1;i--){
   const buf=await download('#saveCard','post'+i+'.png');assert.deepEqual([buf.readUInt32BE(16),buf.readUInt32BE(20)],[1600,1050]);if(i>1)await click('#older')
 }
 await click('#transfer summary');const v=JSON.parse((await download('#saveIsland','export.json')).toString());
 assert(v.letterAt>0&&v.shell>0&&v.boat>0&&v.next===42);
 const choose=async o=>{await p.setInputFiles('#islandFile',{name:'trip.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(o))})};
 await choose({...v,boat:-3});await p.waitForFunction(()=>document.querySelector('#copyText').textContent.includes('uændret'),null,{polling:100});
 await choose({...v,stories:60});await p.waitForSelector('#confirmIsland');await click('#cancelIsland');assert((await data()).stories<60);
 await choose({...v,stories:32});await p.waitForSelector('#confirmIsland');await click('#confirmIsland');await frames(5);
 assert.equal((await data()).stories,32);await p.reload();await p.waitForFunction(()=>window.islandReady,null,{polling:60});assert.equal(await story(),await p.evaluate(()=>reel[42].name));
 await enter(44);await frames(184);assert((await data()).glow>0);
 await enter(36);await frames(179);assert((await data()).builds>0);
 await key('2');await frames(182);assert((await data()).boot>=20);
 await enter(16);await frames(156);assert((await data()).crown>=40);
 await key('h');await tab(0);await snap('island');await tab(1);await snap('full');await key('Escape');
 await enter(39);await frames(75);await snap('harbor');
 await p.addInitScript(()=>{localStorage.removeItem('raeveoen.island.06');localStorage.setItem('raeveoen.island.05',JSON.stringify({schema:5,birth:Date.now()-86400000*4,offset:8,seconds:190,stories:27,boot:22,crown:63,castle:117,builds:1}))});
 await p.reload();await p.waitForFunction(()=>window.islandReady,null,{polling:100});
 const imported=await data();assert.equal(imported.boot,22);assert.equal(imported.stories,27);assert.equal(imported.letterAt,null);assert.equal(imported.schema,6);
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.island.05')).schema),5);
 assert.deepEqual(errors,[]);console.log('PASS 45 stories, journal, 7 illustrated PNGs, milestones, migration, validated transfer, re-open and continue offline.')
 }finally{await b.close()}
};
main().catch(e=>{console.error(e);process.exitCode=1});
