'use strict';
// From work/: ISLE09_DEV points to the bundled HTML. No files are written.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const html=path.resolve(process.env.ISLE09_DEV||path.join(__dirname,'../../../outputs/Kohakus-Island/Kohakus-Island.html'));

async function observe(browser,{no,guest,at}){
  const page=await browser.newPage({offline:true,serviceWorkers:'block',viewport:{width:800,height:450}});
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  try{
    await page.addInitScript(()=>{
      Date.now=()=>1700000000000;
      const raf=window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame=fn=>{
        if(fn.name==='tick'){window.stepTest=fn;return 0}
        return raf(fn)
      };
    });
    const ready=()=>page.waitForFunction(()=>window.islandReady&&typeof stepTest==='function',null,{timeout:10000});
    await page.goto(pathToFileURL(html).href);await ready();
    if(no!==75&&no!==105){
      await page.evaluate(id=>{
        const birth=Date.now()-2*86400000,book=IslandLife.empty(birth,1);
        if(id===106)IslandLife.complete(book,106,0,birth);
        if(id===51)IslandLife.complete(book,82,0,birth); // house and crown
        book.next=id===106?75:id;
        if(!IslandLife.adopt(localStorage,book))throw Error('Could not prepare island');
      },no);
      await page.reload();await ready()
    }
    if(no>=105)await page.keyboard.press('t');
    if(no===106)await page.keyboard.press('t');
    if(guest){
      await page.keyboard.press('k');
      await page.click('[data-guest="'+guest+'"]',{timeout:5000});
      assert.equal(await page.getAttribute('#time','data-phase'),'3')
    }
    const result=await page.evaluate(({no,guest,at})=>{
      let frame,mask='',now=performance.now()+2000;
      const act=window.playAct,sample=IslandLife.sample,home=window.KaniHome,crown=window.wearKaniCrown;
      window.playAct=(ctx,id,t,clock,o,edition)=>{
        if(!o.track&&o.world)frame={id,t,clock,o,edition};
        return act(ctx,id,t,clock,o,edition)
      };
      // Remove one drawing at a time, keeping the scene, clocks and light fixed.
      IslandLife.sample=(b,s,d,visit,sky)=>sample(b,s,d,mask==='guest'?null:visit,sky);
      window.KaniHome=(ctx,t,o,...rest)=>home(ctx,t,mask==='peg'?{...o,world:{...o.world,crown:-1}}:o,...rest);
      window.wearKaniCrown=(...args)=>{if(mask!=='carried')return crown(...args)};
      const step=(ms=149)=>window.stepTest(now+=ms);
      const until=predicate=>{
        for(let i=0;i<250;i++){step();if(frame&&predicate(frame))return}
        throw Error('Expected frame was not reached for scene index '+no)
      };
      const canvas=document.getElementById('stage'),ctx=canvas.getContext('2d');
      function pixels(hide){
        mask=hide;
        window.dispatchEvent(new Event('resize'));step(0);
        mask='';
        return ctx.getImageData(0,0,canvas.width,guest?200:canvas.height).data
      }
      function difference(before,after){
        let hits=0;
        for(let i=0;i<before.length;i+=4){
          if(Math.abs(before[i]-after[i])>18||Math.abs(before[i+1]-after[i+1])>18||Math.abs(before[i+2]-after[i+2])>18)hits++
        }
        return hits
      }
      if(guest){
        until(f=>!f.o.trip&&f.id===no&&f.t>=at);
        const shown=pixels(''),hidden=pixels('guest'),again=pixels('');
        return {kind:frame.o.world.afterDark,sky:difference(shown,hidden),drift:difference(shown,again)}
      }
      if(no===106){
        // Measure the actual final pose, independently of the walk's endpoint probes.
        until(f=>!f.o.trip&&f.id===no&&f.t>22.8);
        const last=frame,track={},ctx=document.createElement('canvas').getContext('2d');
        act(ctx,no,last.t,last.clock,{...last.o,track},last.edition);
        until(f=>f.o.trip?.origin===no);
        const start=frame.o.trip.a;
        const gaps=Object.fromEntries(['girl','crab','sumi'].map(key=>{
          const a=track[key],b=start[key];
          return [key,Math.hypot(a.x-b.x,a.y-b.y)]
        }));
        return {days:last.o.world.imprintDays,gaps}
      }
      until(f=>f.id===52&&f.o.trip?.story===52&&f.o.trip.age/f.o.trip.seconds>=.3);
      const road=pixels(''),carried=difference(road,pixels('carried')),peg=difference(road,pixels('peg'));
      until(f=>f.id===52&&!f.o.trip&&f.t>.5);
      return {carried,peg,returned:difference(pixels(''),pixels('peg'))}
    },{no,guest,at});
    assert.deepEqual(errors,[]);
    return result
  }finally{await page.close()}
}

(async()=>{
  console.log('Checking',html);
  const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',
    // Keep repeated pixel reads on the same rasterizer throughout the comparison.
    headless:true,args:['--disable-accelerated-2d-canvas','--mute-audio','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
  try{
    // Include an unobstructed beach, then scenes that suppress spontaneous visitors.
    for(const [no,guest,at] of [[0,'lanterns',11],[75,'cometFox',9],[75,'lanterns',11],[105,'cometFox',9],[105,'lanterns',11],
      [2,'lanterns',11],[8,'lanterns',11],[32,'lanterns',16],[54,'lanterns',11],[19,'cometFox',9],[26,'cometFox',9],[106],[51]]){
      const label=guest?guest+' at index '+no:no===106?'return after two days':'crown on walk 52 to 53';
      try{
        const r=await observe(browser,{no,guest,at});
        if(guest){
          assert.equal(r.kind,guest);assert.equal(r.drift,0);
          assert.ok(r.sky>100,'Invitation changed only '+r.sky+' sky pixels')
        }else if(no===106){
          assert.equal(r.days,2);assert.ok(Object.values(r.gaps).every(n=>n<1),JSON.stringify(r.gaps))
        }else{
          assert.ok(r.carried>25&&r.peg===0&&r.returned>25,JSON.stringify(r))
        }
        console.log('PASS',label,r)
      }catch(err){process.exitCode=1;console.error('FAIL',label,err.message)}
    }
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
