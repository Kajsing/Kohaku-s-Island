// Compare the real paired browser output at the annotated improvements.
// Repeated identical before/after frames must not be reported as visual changes.
const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'../..'));
const preview=process.argv.includes('--preview');
const url=require('node:url').pathToFileURL(path.resolve(preview?'live09/test/preview.html':process.argv[2]||'../outputs/Raeveoen-09/Dommerpanelet.html')).href;
const dest=preview?'test/next09/preview-changes/':'test/next09/changes/';
(async()=>{
 // Keep the visual audit deterministic. Accelerated 2D rendering can round
 // colours differently across two canvases even on an identical pilot.
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--disable-accelerated-2d-canvas']});
 const errors=[];
 try{
 const pg=await browser.newPage({viewport:{width:1366,height:812}});
 pg.on('pageerror',e=>errors.push(e.message));
 pg.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 await pg.goto(url);await pg.waitForFunction(()=>document.body.dataset.ready==='true');
 await pg.click('#pairBtn');
 // A separate drawing can replay the newer art at the pilot clock. A later
 // sunrise or ripple alone is not evidence that the scene itself was edited.
 await pg.evaluate(async()=>{
   const stages=await Promise.all(backgrounds.map(async url=>{const img=new Image();img.src=url;await img.decode();return img}));
   const make=()=>{const el=document.createElement('canvas');el.width=1280;el.height=720;return el};
   const snap=make(),layer=make(),canvas=make(),ctx=canvas.getContext('2d',{alpha:false});
   const paint=projection(ctx,layer.getContext('2d'),snap,stages);
   const paired=earlierCut.map(a=>{
     const b=show.segments.find(v=>v.n===a.n&&!!v.route===!!a.route);
     return {...a,route:b?.route?{...b.route,seconds:a.route.seconds}:a.route};
   });
   window.atPilotClock=(n,f)=>{
     const idx=paired.findIndex(v=>v.n===n&&!v.route);
     const first=paired[idx],i=f>=first.frames&&paired[idx+1]?.n===n?idx+1:idx;
     const s=paired[i],local=Math.min(s.frames-1,f-(i===idx?0:first.frames));
     if(i>0&&local<9){
       const before=paired[i-1];paint(before,before.frames-1,false);
       snap.getContext('2d').drawImage(canvas,0,0)
     }
     paint(s,local);return ctx.getImageData(0,0,canvas.width,canvas.height).data
   }
 });
 const edited=await pg.evaluate(()=>show.stories.filter(s=>s.change).map(s=>[s.fixID,s.n,s.title,s.fixAt]));
 if(preview&&!edited.length){
   // Before any changes are made, use the actual frames of the pilot for
   // a parity check. This does not constitute a visual audit of corrections.
   if(!await pg.evaluate(()=>show.sameCut)){
     console.log('NOT_TESTED preview differs from pilot and there are no annotated changes');
     return
   }
   const results=await pg.evaluate(()=>{
     const choose=document.getElementById('pairChoice'),seek=document.getElementById('pairSeek');
     const pair=['oldStage','newStage'].map(id=>document.getElementById(id).getContext('2d'));
     const diffs=[];let count=0;
     for(const [i,r] of show.stories.entries()){
       choose.value=i;choose.dispatchEvent(new Event('change'));
       for(const f of new Set([Math.floor(r.frames*.54),r.frames+(r.arrival?2:-1),1])){
         seek.value=f;seek.dispatchEvent(new Event('input'));
         const [a,b]=pair.map(c=>new Uint32Array(c.getImageData(0,0,c.canvas.width,c.canvas.height).data.buffer));
         for(let j=0;j<a.length;j++)if(a[j]!==b[j]){diffs.push([r.n,f]);break}
         if([1,5,11,30,61,108,111,113,121].includes(r.n)){
           const aligned=new Uint32Array(window.atPilotClock(r.n,f).buffer);
           for(let j=0;j<a.length;j++)if(a[j]!==aligned[j]){diffs.push([r.n,f,'aligned']);break}
         }
         count++
       }
     }
     return {count,diffs}
   });
   assert.deepEqual(errors,[]);assert.deepEqual(results.diffs,[]);
   console.log('PASS',results.count,'matching pilot frames. NOT_TESTED improvements without annotated changes.');
   return
 }
 fs.mkdirSync(dest,{recursive:true});
 const report=[];
 for(const [id,n,title,at] of edited){
   const out=await pg.evaluate(([n,at])=>{
      const c=document.getElementById('pairChoice'),s=document.getElementById('pairSeek');
      c.value=n-1;c.dispatchEvent(new Event('change'));
      const canvases=['oldStage','newStage'].map(id=>document.getElementById(id));
      const d=document.createElement('canvas');d.width=1920;d.height=540;
      const ctx=d.getContext('2d',{alpha:false});
      let best=-1,frame,max=0,displayPixels=0;
      const r=show.stories[n-1];
      const shifted=r.first!==r.again.first||r.arrival!==r.again.arrival||
        earlierCut.find(z=>z.n===n).book.seconds!==show.segments.find(z=>z.n===n).book.seconds;
      const difference=(a,b)=>{
        let count=0,cost=0;
        for(let i=0;i<a.length;i+=4){
          const delta=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);
          if(delta>20){count++;cost+=delta}
        }
        return {count,cost}
      };
      for(const dt of [0,-.55,.55,-1.2,1.2]){
        s.value=Math.round((at+dt)*show.fps);s.dispatchEvent(new Event('input'));
        const [a,b]=canvases.map(v=>v.getContext('2d').getImageData(0,0,v.width,v.height).data);
        const display=difference(a,b);
        const {count,cost}=shifted?difference(a,window.atPilotClock(n,+s.value)):display;
        if(cost>best){
          displayPixels=display.count;
          best=cost;max=count;frame=+s.value;canvases.forEach((v,j)=>ctx.drawImage(v,960*j,0,960,540))
        }
      }
      return {at:frame/show.fps,cost:best,pixels:max,displayPixels,shifted,jpeg:d.toDataURL('image/jpeg',.97).split(',')[1]}
   },[n,at]);
   const {jpeg,...diff}=out;fs.writeFileSync(dest+id+'.jpg',Buffer.from(jpeg,'base64'));
   report.push({id,n,title,requested:at,...diff})
 }
 fs.writeFileSync(dest+'audit.json',JSON.stringify(report,null,2));
 console.log('Chapters tested',report.length,'No change',report.filter(r=>!r.pixels||!r.displayPixels).map(r=>r.id));
 assert.deepEqual(errors,[]);assert(report.length>0&&report.every(r=>r.pixels>0&&r.displayPixels>0))
 }finally{await browser.close()}
})().catch(err=>{console.error(err.stack.slice(0,470));process.exitCode=1})
