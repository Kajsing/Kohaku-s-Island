'use strict';
const {chromium}=require('playwright-core'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||'../outputs/Raeveoen-08/Raeveoen.html')).href;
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
  const state=()=>pg.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.island.08')));
  const checkVolume=async(first,count,title)=>{
    await pg.waitForSelector('#journal[open] #friendPage');
    assert.deepEqual(await pg.locator('#spreads button').allTextContents(),numbers(first).map(String));
    assert.equal(await pg.locator('#spreads button.seen').count(),count);
    assert.equal(await pg.textContent('#bondStage'),(first===61?'REVET':'SUMIS BOG')+'　·　'+count+' AF 15 MINDER');
    assert.equal(await pg.textContent('#bondTitle'),title);
    assert.equal(await pg.textContent('#volumes'),first===61?'Venskabet ↗':'Revet ↗');
    assert.equal(await pg.isVisible('#savePrint'),count!==0);
  };
  await pg.goto(url);await ready();
  const [stories,moments]=await pg.evaluate(()=>[reel.map(o=>[o.number,o.name]),window.moments.map(o=>[o.id,o.name])]);
  assert.deepEqual(stories.map(([n])=>n),numbers(1,75));
  assert.deepEqual(moments.map(([id])=>id),numbers(75,15));
  const names=stories.map(([,name])=>name),rests=moments.slice(10).map(([,name])=>name);
  assert.deepEqual(rests,['En side mere','En lur i solen','Den sidste brise','Hvor dybt er her?','Med udsigt til havet']);
  const chapter=async title=>assert.equal(await pg.textContent('#chapter'),title);
  await chapter(names[60]);
  await key('v');await checkVolume(46,0,'Et vink fra vandet');await photo('visitor');
  await pg.click('#spreads button:nth-child(3)');await pg.click('#revisit');await chapter(names[47]);
  await key('r');await checkVolume(61,0,'Ved hulens indgang');await photo('reef-visitor');
  await pg.click('#spreads button:nth-child(10)');await pg.click('#revisit');await chapter(names[69]);
  // Hit the cave itself from both camera layouts at the same island coordinate.
  await pg.mouse.click(1520*1280/1920,674*720/1080);
  await checkVolume(61,0,'Ved hulens indgang');
  await key('Escape');await pg.setViewportSize({width:1600,height:450});
  await pg.waitForSelector('#stage.pano');
  const scale=Math.max(1600/2172,450/611);
  await pg.mouse.click(800+(1520-960)*.565625*scale,225+(674*.565625+65-362)*scale);
  await checkVolume(61,0,'Ved hulens indgang');
  await pg.click('#stillReef');await chapter(rests[0]);
  for(let i=1;i<=5;i++){
    await key('j');await chapter(rests[i%5]);
    await pg.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))));
  }
  await key('n');await chapter(names[60]);
  assert.deepEqual(await state().then(b=>[b.schema,b.friends,b.reef,b.stories,b.shoreAt]),[8,0,0,0,null]);
  await pg.setViewportSize({width:1366,height:850});
  await key('g');
  const tiles=()=>pg.locator('#tiles button:visible em').allTextContents();
  assert.deepEqual((await tiles()).map(Number),numbers(1,75));
  await pg.click('#showNew');assert.deepEqual((await tiles()).map(Number),numbers(61));
  await photo('gallery');await pg.locator('#tiles button:visible').last().click();await chapter(names[74]);
  await key('ArrowRight');await chapter(names[0]);
  await key('l');await key('n');await chapter(names[60]);
  assert.equal(await pg.getAttribute('#shuffle','aria-pressed'),'false');
  console.log('PASS V, R, N, cave on both layouts, five quiet visits and wraparound, 75 gallery entries');
  // Open sparse volumes with different masks. Seen and unseen slots must not leak across volumes.
  assert(await pg.evaluate(()=>{
    const b=IslandLife.empty(Date.now()-86400000*2,5);
    for(const i of [45,46,48,59,61,72])IslandLife.complete(b,i,0,b.birth);
    b.seconds=410;return IslandLife.adopt(localStorage,b)
  }));
  await pg.reload();await ready();await chapter(names[73]);
  await key('r');await checkVolume(61,2,'Plads til to');
  assert.deepEqual(await pg.locator('#spreads button.seen').allTextContents(),['62','73']);
  await pg.locator('#spreads button').first().click();
  assert(await pg.isHidden('#savePrint'));
  assert.equal(await pg.textContent('#revisit'),'Se nr. 61');
  await pg.click('#volumes');await checkVolume(46,4,'Tre på stranden');
  assert.deepEqual(await pg.locator('#spreads button.seen').allTextContents(),['46','47','49','60']);
  assert.equal(await pg.textContent('#revisit'),'Gense nr. 46');
  await pg.click('#volumes');await checkVolume(61,2,'Plads til to');
  await key('Escape');
  console.log('PASS two seats, disjoint saved pages and locked downloads');
  // Preload a five-day return visit. Playback and unlocks are tested separately in loop.cjs.
  assert(await pg.evaluate(()=>{
    const b=IslandLife.empty(Date.now()-86400000*5,7);
    for(let i=45;i<75;i++)IslandLife.complete(b,i,0,b.birth);
    b.seconds=912;return IslandLife.adopt(localStorage,b)
  }));
  await pg.reload();await ready();
  const prints=new Set(),captions=new Set();
  await key('v');
  for(const [first,title,photoName] of [[46,'Her hører jeg til','friends'],[61,'En plads til hver','reef']]){
    if(first===61)await pg.click('#volumes');
    await checkVolume(first,15,title);
    await pg.locator('#spreads button').first().click();
    await key('ArrowLeft');assert.equal(await pg.getAttribute('#revisit','data-scene'),String(first+14));
    await key('ArrowRight');assert.equal(await pg.getAttribute('#revisit','data-scene'),String(first));
    for(const n of numbers(first)){
      await pg.locator('#spreads button').nth(n-first).click();
      assert.equal(await pg.textContent('#spreads button[aria-pressed=true]'),String(n));
      assert.equal(await pg.textContent('#revisit'),'Gense nr. '+n);
      const caption=await pg.textContent('#albumCaption');
      assert(caption.startsWith(names[n-1]+' · '));
      const note=caption.slice(names[n-1].length+3);
      assert(note.length>15&&!note.includes('Se historien til ende'));captions.add(note);
      const [file]=await Promise.all([pg.waitForEvent('download'),pg.click('#savePrint')]);
      assert.equal(file.suggestedFilename(),'Ræveøen - Sumis minde '+n+'.png');
      const buf=fs.readFileSync(await file.path());
      assert(buf.length>90000);assert.equal(buf.toString('hex',0,8),'89504e470d0a1a0a');
      assert.equal(buf.readUInt32BE(16),1600);assert.equal(buf.readUInt32BE(20),1060);
      prints.add(createHash('sha256').update(buf).digest('hex'));
    }
    await photo(photoName);
    for(const width of [320,390,760,1400]){
      await pg.setViewportSize({width,height:width>500?840:690});
      const check=await pg.evaluate(()=>{let j=document.getElementById('journal');j.scrollTop=0;return [j.clientWidth,j.scrollWidth,j.scrollHeight]});
      console.log(first,width,check);if(width===320)await photo(first===61?'phone-reef':'phone');assert(check[1]-check[0]<4);
    }
  }
  assert.equal(prints.size,30);assert.equal(captions.size,30);
  await pg.click('#volumes');await checkVolume(46,15,'Her hører jeg til');
  for(const kind of ['cometFox','lanterns']){
    await pg.click('[data-guest="'+kind+'"]');assert.equal(await pg.getAttribute('#time','data-phase'),'3');await key('v');
  }
  await key('Escape');await key('r');await checkVolume(61,15,'En plads til hver');
  assert.deepEqual(errors,[]);console.log('PASS 30 distinct memories, exported PNG, invitations, gallery and mobile');
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,1200));process.exitCode=1})
