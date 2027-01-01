'use strict';
const {open,run,folder,assert}=require('./browser.cjs');
const path=require('node:path'),fs=require('node:fs');
run('controls',async({create,pass,report})=>{
  const p=await create(1920,1080);
  const key=k=>p.keyboard.press(k),click=q=>p.click(q);
  const shot=name=>p.screenshot({path:path.join(folder,name+'.jpg'),quality:90});
  const chapter=()=>p.textContent('#chapter');
  const get=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.settings.10')));
  async function png(name,action,w,h){
    const [download]=await Promise.all([p.waitForEvent('download'),action()]);
    assert(download.suggestedFilename().startsWith("Kohaku's Island - "));
    const filename=path.join(folder,name+'.png');await download.saveAs(filename);
    const data=fs.readFileSync(filename);
    assert.equal(data.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    assert.deepEqual([data.readUInt32BE(16),data.readUInt32BE(20)],[w,h]);assert(data.length>10000)
  }
  await open(p);
  assert.deepEqual(await p.evaluate(()=>[reel.length,moments.length,reel[90].name,document.documentElement.lang]),[100,25,'Someone’s Watching','en']);
  assert.equal(await chapter(),'Someone’s Watching');
  await p.evaluate(()=>step());
  await key('s');await p.waitForSelector('#sizePanel');
  assert.equal(await p.textContent('#sizeValue'),'30%');
  await click('#larger');await p.selectOption('#season','autumn');await p.selectOption('#pace','lively');await p.check('#eco');
  await key('Escape');await p.waitForFunction(()=>!document.activeElement.closest('#sizePanel'));
  await key('d');await key('d');
  const prefs={size:35,season:'autumn',pace:'lively',light:2,eco:true};
  assert.deepEqual(await get(),prefs);
  await p.reload();await p.waitForFunction(()=>window.islandReady);
  await key('s');
  assert.deepEqual(await p.evaluate(()=>[document.getElementById('actorRange').value,document.getElementById('season').value,
    document.getElementById('pace').value,document.getElementById('eco').checked,document.getElementById('time').dataset.phase]),['35','autumn','lively',true,'2']);
  const speed=await p.evaluate(()=>{
    let count=0;const actual=window.playAct;
    window.playAct=function(...args){
      if(args[0].canvas.width>1){
        count++;
        if(args[4].season!=='autumn'||args[4].actorScale!==.35||args[4].sunset!==1)throw Error('Settings missing in renderer');
      }
      return actual(...args)
    };
    for(let i=0;i<60;i++)step(1000/60);
    window.playAct=actual;
    return [count,document.getElementById('stage').width]
  });
  assert.deepEqual(speed,[20,1280]);
  await p.setViewportSize({width:3000,height:1000});
  await p.waitForFunction(()=>document.getElementById('stage').width===2304);
  await p.uncheck('#eco');
  await p.waitForFunction(()=>document.getElementById('stage').width>2304);
  await click('#resetSize');await key('Escape');
  assert.equal((await get()).size,30);
  pass('Saved preferences reach the renderer, with 20 energy-saving updates in 60 ticks and both canvas caps');
  await p.setViewportSize({width:1280,height:720});await p.waitForFunction(()=>document.getElementById('stage').width===1280);
  await p.evaluate(()=>{step();step();step();step()});
  await png('photo',()=>key('p'),1280,720);
  const seen=[];
  for(const name of ['A Place for You','Just a Crumb','Following the Prints','Three Slow Breaths','A Little Too Much Magic','A Place for You']){
    await key('y');assert.equal(await chapter(),name);seen.push(name);
    await p.evaluate(()=>{for(let i=0;i<8;i++)step()})
  }
  for(const [letter,start] of [['j',10],['t',15]])for(let i=0;i<5;i++){
    await key(letter);assert.equal(await chapter(),await p.evaluate(index=>moments[index].name,start+i));
    await p.evaluate(()=>{for(let i=0;i<6;i++)step()})
  }
  await key('n');assert.equal(await chapter(),'Someone’s Watching');
  await key('h');await click('#picnic [data-scene="100"]');
  assert.equal(await chapter(),'The Fourth Cup');
  await key('h');await click('#together');assert.equal(await chapter(),'Just a Crumb');
  pass('Photo download, N and Y shortcuts, all J and T visits and journal links');
  await p.evaluate(()=>{
    const m=IslandLife.empty(Date.now()-100*86400000-10000,7);
    for(let i=0;i<100;i++){m.seconds+=40;IslandLife.complete(m,i,0,m.birth+i*1e6)}
    m.lastVisit=Date.now()-4*86400000;
    IslandLife.adopt(localStorage,m)
  });
  await p.reload();await p.waitForFunction(()=>window.islandReady);
  assert.equal(await chapter(),'A Place for You');
  await key('h');
  assert.equal(await p.textContent('#teaCount'),'10 / 10');
  assert.match(await p.textContent('#welcomeText'),/missed you.*hundred days/i);
  await click('#bookTabs [data-tab="2"]');
  assert.equal(await p.textContent('#cardIndex'),'Card 7 of 7');
  await png('postcard',()=>click('#saveCard'),1600,1050);
  await click('#bookTabs [data-tab="3"]');
  for(let i=0;i<3;i++){
    assert.equal(await p.locator('#spreads button.seen').count(),15);
    await png('album-'+i,()=>click('#savePrint'),1600,1060);
    await click('#volumes')
  }
  await key('Escape');
  pass('100-day greeting, ten picnic marks, 45 memories, postcard and album downloads');
  await key('g');await p.waitForSelector('#tiles button');
  assert.equal(await p.locator('#tiles button').count(),100);
  await click('#showNew');assert.equal(await p.locator('#tiles button:visible').count(),10);
  const failures=report.layoutProblems=[];
  const measure=async selector=>{
    const result=await p.locator(selector).evaluate(el=>{
      const r=el.getBoundingClientRect();
      // Toolbar scrollWidth also counts invisible hover labels. Check actual
      // visible controls individually, including the first and last buttons.
      const controls=Array.from(el.querySelectorAll(':scope>button')).map(b=>b.getBoundingClientRect()).filter(b=>b.width);
      const overflowX=el.id==='ui'?Math.max(0,...controls.flatMap(b=>[r.left-b.left,b.right-r.right])):el.scrollWidth-el.clientWidth;
      return {id:el.id,screen:[innerWidth,innerHeight],left:r.left,top:r.top,right:r.right,bottom:r.bottom,overflowX}
    });
    const [width,height]=result.screen;
    if(result.left< -1||result.top< -1||result.right>width+1||result.bottom>height+1||result.overflowX>1)failures.push(result)
  };
  for(const [width,height] of [[1280,720],[320,568],[360,740],[390,824],[568,320],[768,460],[900,500],[1024,600],[1920,1080]]){
    await p.setViewportSize({width,height});await p.waitForTimeout(330);await p.evaluate(()=>step());
    await measure('#gallery');await measure('#tiles');await measure('#ui');
    if(width<=568)await shot('gallery-'+width);
    await key('Escape');
    await key('s');await p.waitForTimeout(270);
    await measure('#sizePanel');
    if(width<=568||width===900||width===1280)await shot('settings-'+width);
    await key('Escape');await key('h');
    for(let i=0;i<4;i++){await click('#bookTabs [data-tab="'+i+'"]');await measure('#journal')}
    if(width<=568)await shot('journal-'+width);
    await key('Escape');await key('g');await click('#showNew')
  }
  await click('#tiles button:nth-child(100)');
  assert.equal(await chapter(),'The Fourth Cup');
  assert.deepEqual(failures,[]);
  pass('Gallery, settings, playback controls and four journal tabs fit nine viewports');
}).catch(e=>{console.error(e.stack.slice(0,1800));process.exitCode=1});
