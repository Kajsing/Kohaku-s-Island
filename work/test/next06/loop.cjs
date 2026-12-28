const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve(process.argv[2]||'Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const errors=[];
try {
 const page=await browser.newPage({viewport:{width:896,height:process.argv[3]==='normal'?504:252}});
 page.on('pageerror',err=>errors.push(err.message));page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 await page.addInitScript(()=>{
   const real=window.requestAnimationFrame.bind(window);
   window.requestAnimationFrame=cb=>{if(cb.name==='tick'){window.advance=cb;return 0}return real(cb)};
 });
 await page.goto(URL);await page.waitForFunction(()=>window.islandReady);
 await page.evaluate(()=>{
   window.testTime=performance.now();
   const real=playAct;
   window.trips=[];window.historyLog=[];window.count=0;window.routeLog=[];
   window.playAct=function(...args){
     let [c,i,t,clock,o]=args;
     if(c.canvas.width>1&&o.trip&&window.routeLog.at(-1)!==o.trip){
       window.routeLog.push(o.trip);const a=o.trip.a,b=o.trip.b;
       window.trips.push([i,Math.round(a.girl.x),Math.round(b.girl.x),o.trip.seconds,o.trip.jumpOff])
     }
     if(c.canvas.width>1&&!o.trip&&window.historyLog.at(-1)!==i)window.historyLog.push(i);
     return real(...args)
   };
   window.simStep=async howMany=>{
    for(let i=0;i<howMany;i++){
      window.advance(window.testTime+=149);window.count++;
      if(i%18===0){await new Promise(r=>requestAnimationFrame(r));}
    }
    return {frames:count,hist:historyLog.length,trips:trips.length}
   }
 });
 for(let i=0;i<29;i++){
   const r=await page.evaluate(()=>simStep(380));console.log(JSON.stringify(r));if(r.hist>=46)break;
 }
 const result=await page.evaluate(()=>({historyLog,trips,count,total:reel.reduce((s,a)=>s+a.seconds,0),newTime:reel.slice(39).reduce((s,a)=>s+a.seconds,0)}));
 fs.writeFileSync((process.argv[3]==='normal'?'test/next06/route06-normal.json':'test/next06/route06.json'),JSON.stringify(result,null,2));
 assert.deepEqual(result.historyLog.slice(0,46),Array.from({length:46},(_,i)=>(i+39)%45));
 assert(result.trips.length>=29);
 assert.equal(result.total,1042);assert.equal(result.newTime,151);
 const diary=await page.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key)));
 assert(diary.boot>0&&diary.crown>0&&diary.castle>0&&diary.stories>=45&&diary.shell>0&&diary.boat>0&&diary.glow>0);
 console.log('History persisted', diary.stories,diary.builds,diary.seconds);
 await page.keyboard.press('l');const more=await page.evaluate(()=>simStep(490));
 const seen=await page.evaluate(()=>historyLog.slice(45));assert(seen.some(v=>v>=45));
 assert.equal(errors.length,0);console.log('PASS ordered playback + transitions + Øliv, seconds',result.total,result.newTime,JSON.stringify(more))
} finally{await browser.close()}
})()
