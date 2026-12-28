const {chromium}=require('playwright-core'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const preview=process.argv.includes('--preview');
const url=file=>require('node:url').pathToFileURL(path.resolve(file)).href;
const target=url(preview?'live06/test/preview.html':'../outputs/Raeveoen-06/Dommerpanelet.html');
const errors=[];
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try {
 const p=await browser.newPage({offline:true,viewport:{width:1540,height:940},hasTouch:true});
 p.setDefaultTimeout(7500);
 p.on('pageerror',err=>errors.push(String(err.stack||err).slice(0,200)));
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const selected=async()=>p.getAttribute('#pairLens','aria-pressed');
 const shot=name=>p.screenshot({path:'live06/test/lens-'+name+'.jpg',quality:92});
 const seek=(chapter,t)=>p.evaluate(([chapter,t])=>{
   const select=document.querySelector('#pairChoice'),input=document.querySelector('#pairSeek');
   select.value=String(chapter-1);select.dispatchEvent(new Event('change'));
   input.value=Math.round(t*30);input.dispatchEvent(new Event('input'));
 },[chapter,t]);
 await p.goto(target);await p.waitForSelector('body[data-ready=true]');await p.click('#pairBtn');
 await seek(5,16.3);
 const origins=()=>p.evaluate(()=>[...document.querySelectorAll('.pairView canvas')].map(e=>e.style.transformOrigin));
 const times=()=>p.evaluate(()=>[...document.querySelectorAll('.pairView canvas')].map(e=>e.dataset.frame));
 const before=await times();assert.equal(await selected(),'false');
 await p.click('#pairLens');assert.equal(await selected(),'true');assert.deepEqual(await times(),before);
 await shot('reply');
 const o=await origins();assert(o[0].includes('%')&&o[0]===o[1]);
 const center=async id=>{let q=await p.locator(id).boundingBox();return {x:q.x+.5*q.width,y:q.y+.5*q.height}};
 let r=await center('.pairPics>div:first-child .pairView');
 await p.mouse.move(r.x,r.y);await p.mouse.down();
 await p.mouse.move(r.x+120,r.y+90,{steps:5});await p.mouse.up();
 await p.waitForTimeout(300);
 assert.deepEqual(await times(),before,'drag should not play');
 const d=await origins();assert(d[0]===d[1]&&d[0]!==o[0]);assert(await p.isVisible('#trackLens'));
 await p.locator('#oldStage').focus();await p.keyboard.press('ArrowRight');
 const e=await origins();assert(e[0]===e[1]&&e[0]!==d[0]);
 await p.keyboard.press('Home');assert.deepEqual(await origins(),o);
 await p.keyboard.press('ArrowUp');assert(await p.isVisible('#trackLens'));
 await p.click('#trackLens');assert.deepEqual(await origins(),o);
 const active=await p.evaluate(()=>document.activeElement.id);assert.equal(active,'pairLens');
 await p.mouse.click(r.x,r.y);await p.waitForFunction(()=>+document.getElementById('pairSeek').value>493);
 await p.click('#pairPlay');
 const dims=()=>p.evaluate(()=>{
   const el=document.getElementById('twins');
   return [el.clientWidth,el.scrollWidth,...[...el.querySelectorAll('canvas')].map(c=>{
     const v=c.parentElement.getBoundingClientRect(),r=c.getBoundingClientRect();
     return Math.abs(v.width/v.height-16/9)<.002&&Math.abs(show.lensScale[+document.querySelector('#pairChoice').value]*v.width-r.width)<.1&&
       r.left<=v.left+.1&&r.right>=v.right-.1&&r.top<=v.top+.1&&r.bottom>=v.bottom-.1
   })]
 });
 await seek(48,14);await shot('pancake');
 for(const [width,height] of [[320,680],[390,824],[601,500],[760,400],[1024,768],[1600,450],[1440,840]]){
   await p.setViewportSize({width,height});await p.waitForTimeout(120);
   const v=await dims();
   assert(v[1]<=v[0]+1&&v[2]&&v[3],JSON.stringify({width,height,v}));
   if(width===390){
     await shot('phone');const xy=await center('.pairPics>div:first-child .pairView');
     const cdp=await p.context().newCDPSession(p);
     const touch=(type,x,y)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y}]});
     const old=await times(),org=await origins();
     await touch('touchStart',xy.x,xy.y);
     await touch('touchMove',xy.x+63,xy.y-42);
     await touch('touchEnd',0,0);
     await p.waitForTimeout(250);assert.deepEqual(old,await times());
     const a=await origins();assert(a[0]!==org[0]&&a[0]===a[1]);
     await seek(19,12);assert(!(await p.isVisible('#trackLens')))
   }
 }
 await shot('captain');
 const positions=await p.evaluate(()=>{
   let frames=0,worst=0,min=100,max=0;
   for(const path of show.focus){
     let prev;
     for(const [f,x,y] of path){
       if(!Number.isFinite(x+y)||x<0||x>100||y<0||y>100)throw Error('Invalid origin');
       min=Math.min(min,x,y);max=Math.max(max,x,y);
       if(prev)worst=Math.max(worst,Math.hypot(x-prev[0],y-prev[1]));prev=[x,y];frames++
     }
   }
   return {frames,worst,min,max,chapters:show.focus.length}
 });
 assert.equal(positions.chapters,51);
 await p.keyboard.press('Escape');await p.waitForSelector('#twins:not([open])',{state:'attached'});
 await p.click('#pairBtn');assert.equal(await selected(),'false');assert(!await p.isVisible('#lensHelp'));
 assert.deepEqual(errors,[]);
 console.log('PASS synchronized zoom in 7 sizes. Pan with pointer, touch, keyboard, reset, track and close. No extra playback.',JSON.stringify(positions))
} finally {await browser.close()}
})().catch(err=>{console.error(String(err.stack||err).slice(0,750),errors);process.exitCode=1})
