'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||process.env.ISLE09_DEV||'../outputs/Kohakus-Island/Kohakus-Island.html')).href;
const numbers=(first,n=15)=>Array.from({length:n},(_,i)=>i+first);
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,
   args:['--mute-audio','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
 const errors=[];
 try{
  const pg=await browser.newPage({offline:true,serviceWorkers:'block',viewport:{width:1280,height:720},acceptDownloads:true});
  pg.setDefaultTimeout(12000);
  pg.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,170))});
  pg.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  const key=k=>pg.keyboard.press(k),ready=()=>pg.waitForFunction(()=>window.islandReady);
  const photo=name=>pg.screenshot({path:path.join(__dirname,name+'.jpg')});
  const state=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.island.09')));
  const checkVolume=async(first,count,title)=>{
    await pg.waitForSelector('#journal[open] #friendPage');
    assert.deepEqual(await pg.locator('#spreads button').allTextContents(),numbers(first).map(String));
    assert.equal(await pg.locator('#spreads button.seen').count(),count);
    assert.equal(await pg.textContent('#bondStage'),(first===76?'KANI’S SCRAPBOOK':first===61?'THE REEF':'SUMI’S SCRAPBOOK')+'　·　'+count+' OF 15 MEMORIES');
    assert.equal(await pg.textContent('#bondTitle'),title);
    assert.equal(await pg.textContent('#volumes'),first===76?'Friends ↗':first===61?'Kani’s Scrapbook ↗':'The Reef ↗');
    assert.equal(await pg.isVisible('#savePrint'),count!==0);
  };
  await pg.goto(url);await ready();
  const [stories,moments]=await pg.evaluate(()=>[reel.map(o=>[o.number,o.name]),window.moments.map(o=>[o.id,o.name])]);
  assert.deepEqual(stories.map(([n])=>n),numbers(1,90));
  assert.deepEqual(moments.map(([id])=>id),numbers(90,20));
  const names=stories.map(([,name])=>name),rests=moments.slice(10,15).map(([,name])=>name),rituals=moments.slice(15).map(([,name])=>name);
  assert.deepEqual(rituals,['Doing the Wave','Three Prints in the Sand','Just Five Minutes','Just Like You','A Light in the Window']);
  assert.deepEqual(rests,['One More Page','A Sunny Snooze','The Last Breeze','How Deep Is It?','A View of the Sea']);
  const chapter=async title=>assert.equal(await pg.textContent('#chapter'),title);
  await chapter(names[75]);
  await key('v');await checkVolume(46,0,'A Wave from the Water');await photo('visitor');
  await pg.click('#spreads button:nth-child(3)');await pg.click('#revisit');await chapter(names[47]);
  await key('r');await checkVolume(61,0,'At the Cave Entrance');await photo('reef-visitor');
  await pg.click('#spreads button:nth-child(10)');await pg.click('#revisit');await chapter(names[69]);
  // Hit the cave itself from both camera layouts at the same island coordinate.
  await pg.mouse.click(1520*1280/1920,674*720/1080);
  await checkVolume(61,0,'At the Cave Entrance');
  await key('Escape');await pg.setViewportSize({width:1600,height:450});
  await pg.waitForSelector('#stage.pano');
  const scale=Math.max(1600/2172,450/611);
  await pg.mouse.click(800+(1520-960)*.565625*scale,225+(674*.565625+65-362)*scale);
  await checkVolume(61,0,'At the Cave Entrance');
  await pg.click('#stillReef');await chapter(rests[0]);
  for(let i=1;i<=5;i++){
    await key('j');await chapter(rests[i%5]);
    await pg.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  }
  await key('k');await checkVolume(76,0,'While Kohaku Sleeps');await photo('kani-visitor');
  await pg.click('#spreads button:nth-child(4)');await pg.click('#revisit');await chapter(names[78]);
  await key('k');await pg.click('#rituals');await chapter(rituals[0]);
  for(let i=1;i<=5;i++){
    await key('t');await chapter(rituals[i%5]);
    await pg.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  }
  await key('n');await chapter(names[75]);
  assert.deepEqual(await state().then(b=>[b.schema,b.friends,b.reef,b.nightbook,b.stories,b.shoreAt,b.nestAt,b.rituals,b.waveAt,b.imprintAt]),[9,0,0,0,0,null,null,0,null,null]);
  await pg.setViewportSize({width:1366,height:850});
  await key('g');
  const tiles=()=>pg.locator('#tiles button:visible em').allTextContents();
  assert.deepEqual((await tiles()).map(Number),numbers(1,90));
  await pg.click('#showNew');assert.deepEqual((await tiles()).map(Number),numbers(76));
  await photo('gallery');await pg.locator('#tiles button:visible').last().click();await chapter(names[89]);
  await key('ArrowRight');await chapter(names[0]);
  await key('l');await key('n');await chapter(names[75]);
  assert.equal(await pg.getAttribute('#shuffle','aria-pressed'),'false');
  console.log('PASS V, R, K, N, cave on both layouts, J and T loops with wraparound, 90 gallery entries');
  // Open sparse volumes with different masks. Seen and unseen slots must not leak across volumes.
  assert(await pg.evaluate(()=>{
    const b=IslandLife.empty(Date.now()-86400000*2,5);
    for(const i of [45,46,48,59,61,72,76,80,87])IslandLife.complete(b,i,0,b.birth);
    b.seconds=410;return IslandLife.adopt(localStorage,b)
  }));
  await pg.reload();await ready();await chapter(names[88]);
  await key('r');await checkVolume(61,2,'Room for Two');
  assert.deepEqual(await pg.locator('#spreads button.seen').allTextContents(),['62','73']);
  await pg.locator('#spreads button').first().click();
  assert(await pg.isHidden('#savePrint'));
  assert.equal(await pg.textContent('#revisit'),'Watch 61');
  await pg.click('#volumes');await checkVolume(76,3,'Curtains from Kohaku');
  assert.deepEqual(await pg.locator('#spreads button.seen').allTextContents(),['77','81','88']);
  await pg.locator('#spreads button').first().click();assert.equal(await pg.textContent('#revisit'),'Watch 76');
  await pg.click('#volumes');await checkVolume(46,4,'Three on the Beach');
  assert.deepEqual(await pg.locator('#spreads button.seen').allTextContents(),['46','47','49','60']);
  assert.equal(await pg.textContent('#revisit'),'Replay 46');
  await pg.click('#volumes');await checkVolume(61,2,'Room for Two');
  await key('Escape');
  await pg.setViewportSize({width:1280,height:720});await pg.waitForSelector('#stage:not(.pano)');
  await pg.mouse.click(1258*1280/1920,665*720/1080);
  await checkVolume(76,3,'Curtains from Kohaku');
  await key('Escape');await pg.setViewportSize({width:1600,height:450});
  await pg.waitForSelector('#stage.pano');
  await pg.mouse.click(800+(1258-960)*.565625*scale,225+(665*.565625+65-362)*scale);
  await checkVolume(76,3,'Curtains from Kohaku');await key('Escape');
  await pg.setViewportSize({width:1366,height:850});
  console.log('PASS three separate volumes, locked downloads and house on both layouts');
  // Preload a five-day return visit. Playback and unlocks are tested separately in loop.cjs.
  assert(await pg.evaluate(()=>{
    const b=IslandLife.empty(Date.now()-86400000*5,7);
    for(let i=45;i<90;i++)IslandLife.complete(b,i,0,b.birth);
    b.seconds=912;return IslandLife.adopt(localStorage,b)
  }));
  await pg.reload();await ready();
  const prints=new Set(),captions=new Set();
  await key('v');
  for(const [first,title,photoName] of [[46,'This Is Where I Belong','friends'],[61,'A Seat for Everyone','reef'],[76,'A Light in the Window','kani']]){
    if(first>46)await pg.click('#volumes');
    await checkVolume(first,15,title);
    await pg.locator('#spreads button').first().click();
    await key('ArrowLeft');assert.equal(await pg.getAttribute('#revisit','data-scene'),String(first+14));
    await key('ArrowRight');assert.equal(await pg.getAttribute('#revisit','data-scene'),String(first));
    for(const n of numbers(first)){
      await pg.locator('#spreads button').nth(n-first).click();
      assert.equal(await pg.textContent('#spreads button[aria-pressed=true]'),String(n));
      assert.equal(await pg.textContent('#revisit'),'Replay '+n);
      const caption=await pg.textContent('#albumCaption');
      assert(caption.startsWith(names[n-1]+' · '));
      const note=caption.slice(names[n-1].length+3);
      assert(note.length>15&&!note.includes('Watch to the end'));captions.add(note);
      const [file]=await Promise.all([pg.waitForEvent('download'),pg.click('#savePrint')]);
      assert.equal(file.suggestedFilename(),"Kohaku's Island - "+(first===76?"Kani's":"Sumi's")+' Memory '+n+'.png');
      const buf=fs.readFileSync(await file.path());
      assert(buf.length>90000);assert.equal(buf.toString('hex',0,8),'89504e470d0a1a0a');
      assert.equal(buf.readUInt32BE(16),1600);assert.equal(buf.readUInt32BE(20),1060);
      prints.add(createHash('sha256').update(buf).digest('hex'));
    }
    await photo(photoName);
    for(const width of [320,390,760,1400]){
      await pg.setViewportSize({width,height:width>500?840:690});
      const check=await pg.evaluate(()=>{let j=document.getElementById('journal');j.scrollTop=0;return [j.clientWidth,j.scrollWidth,j.scrollHeight]});
      console.log(first,width,check);if(width===320)await photo(first===76?'phone-kani':first===61?'phone-reef':'phone');assert(check[1]-check[0]<4);
    }
  }
  assert.equal(prints.size,45);assert.equal(captions.size,45);
  await pg.click('#volumes');await checkVolume(46,15,'This Is Where I Belong');
  for(const kind of ['cometFox','lanterns']){
    await pg.click('[data-guest="'+kind+'"]');assert.equal(await pg.getAttribute('#time','data-phase'),'3');await key('v');
  }
  await key('Escape');await key('r');await checkVolume(61,15,'A Seat for Everyone');
  assert.deepEqual(errors,[]);console.log('PASS 45 distinct memories, exported PNG, invitations, gallery and mobile');
  // A separate, throwaway browser. Advance only the animation loop and
  // jump the test calendar on reload. No call to IslandLife.complete here.
  const second=await browser.newPage({offline:true,serviceWorkers:'block',viewport:{width:720,height:405}});
  second.on('pageerror',e=>errors.push(e.message));
  second.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  const day=86400000,epoch=1700000000000;
  await second.addInitScript(({epoch,day})=>{
    Date.now=()=>epoch+day*Number(sessionStorage.getItem('trialDays')||0);
    const real=requestAnimationFrame.bind(window);
    window.requestAnimationFrame=step=>{
      if(step.name==='tick'){window.stepTest=step;return 0}
      return real(step)
    };
  },{epoch,day});
  const startup=async()=>{
    await second.waitForFunction(()=>window.islandReady&&typeof stepTest==='function');
    await second.evaluate(()=>{
      window.testClock=performance.now();stepTest(testClock);
      const old=playAct;
      window.playAct=function(...args){
        let [ctx,no,age,seconds,env]=args;
        if(!env.trip&&ctx.canvas.width>1&&env.world){
          const {home,imprintDays,waveDays}=env.world;
          window.lastShot={no,age,home,imprintDays,waveDays}
        }
        return old(...args)
      }
    });
  };
  const finish=number=>second.evaluate(async id=>{
    const title=document.getElementById('chapter').textContent;
    for(let i=0;i<240;i++){
      stepTest(window.testClock+=149);
      if(document.getElementById('chapter').textContent!==title)break;
      if(i%18===0)await new Promise(r=>requestAnimationFrame(r))
    }
    const b=JSON.parse(localStorage.getItem(IslandLife.key));
    if(lastShot.no!==id)throw Error('wrong episode '+lastShot.no+' instead of '+id);
    return {b,shot:lastShot}
  },number-1);
  await second.goto(url);await startup();
  const first=await finish(76);
  assert.equal(first.b.nightbook,1);assert.equal(first.b.nestAt,epoch);
  for(let n=0;n<5;n++){
    await second.keyboard.press('t');
    const {b,shot}=await finish(106+n);
    assert.equal(b.rituals,(2<<n)-1);assert.equal(shot.home,1);
    assert.equal(b.waveAt,epoch);assert.equal(b.imprintAt,n===0?null:epoch);
    assert.equal(b.stories,1);assert.equal(b.next,76);
  }
  for(const days of [1,2,5]){
    await second.evaluate(d=>sessionStorage.setItem('trialDays',String(d)),days);
    await second.reload();await startup();
    for(let n=0;n<2;n++){
      await second.keyboard.press('t');
      const {b,shot}=await finish(106+n);
      assert.equal(shot.home,days===5?5:days+1);
      assert.equal(shot.waveDays,days);assert.equal(shot.imprintDays,days);
      assert.equal(b.waveAt,epoch);assert.equal(b.imprintAt,epoch);
      assert.equal(b.stories,1);assert.equal(b.next,76);assert.equal(b.rituals,31);
    }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS simulated browser playback of all five traditions and returns at 1, 2 and 5 days');
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,1200));process.exitCode=1})
