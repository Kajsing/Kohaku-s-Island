// Observe the browser with a real wall clock and untouched playback loop.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core');
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||process.env.ISLE09_DEV||'../outputs/Kohakus-Island/Kohakus-Island.html')).href;
const file=path.join(__dirname,'autoplay-'+(process.argv[3]||'pilot')+'.json');
(async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--mute-audio','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
 const errors=[];
 try{
 const p=await b.newPage({offline:true,serviceWorkers:'block',viewport:{width:1600,height:900}});
 p.on('pageerror',e=>errors.push(e.message.slice(0,200)));p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 await p.goto(url);await p.waitForFunction(()=>window.islandReady);
 await p.evaluate(()=>{
   const ch=document.getElementById('chapter'),t=performance.now(),seen=[];
   window.realStats={elapsed:0,seen,ticks:0,hidden:0,maxGap:0,gaps:[]};
   let previous=t,old='';
   const draw=()=>{
     const now=performance.now(),s=window.realStats;
     s.ticks++;s.elapsed=(now-t)/1000;
     if(now-previous>90)s.gaps.push({at:s.elapsed,gap:now-previous,chapter:ch.textContent,from:old});
     s.maxGap=Math.max(s.maxGap,now-previous);previous=now;
     if(document.hidden)s.hidden++;
     const title=ch.textContent;
     if(title!==old){
       old=title;const story=reel.find(r=>r.name===title);
       seen.push({chapter:story?.number||0,title,time:s.elapsed,ticks:s.ticks});
       if(story?.number===1){s.end=true;return}
     }
     requestAnimationFrame(draw)
   };draw()
 });
 const start=Date.now();
 for(;;){
   const out=await p.evaluate(()=>({...window.realStats,book:JSON.parse(localStorage.getItem(IslandLife.key))}));
   fs.writeFileSync(file,JSON.stringify({...out,errors},null,1));
   if(out.end){
      const ids=out.seen.map(s=>s.chapter).filter(Boolean);
      assert.deepEqual(ids,Array.from({length:16},(_,i)=>(i+75)%90+1));
      assert.equal(out.seen.length,31);
      assert(out.seen.filter((_,i)=>i%2).every(s=>['A Walk for Three','A Walk with Kani'].includes(s.title)));
      assert.equal(out.book.schema,9);assert.equal(out.book.nightbook,32767);
      assert.equal(out.book.reef,0);assert.equal(out.book.shoreAt,null);assert.equal(out.book.rituals,0);
      assert(out.book.crown>0&&out.book.crown<out.book.seconds);
      assert(out.book.nestAt>=start&&out.book.nestAt<=Date.now());
      assert.equal(out.book.stories,15);assert.equal(out.book.next,0);
      assert.equal(out.book.friends,0);assert.equal(out.book.met,null);assert.equal(out.hidden,0);
      assert.deepEqual(errors,[]);console.log('PASS Edge real time',out.elapsed,'s, frames requested',out.ticks,'gap',out.maxGap,'ms, stories and walks',out.seen.length);break
   }
   assert(Date.now()-start<550000);assert.deepEqual(errors,[]);
   await p.waitForTimeout(7000)
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err.stack.slice(0,430));process.exitCode=1})
