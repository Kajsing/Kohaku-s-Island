'use strict';
// Migrate both stored islands and files obtained through a real save dialog.
// Danish builds 0.5–0.8 are optional local archives. Their fixtures also run
// in a fresh checkout. Both 0.9 exports are versioned and required.
const {run,open,folder,assert}=require('./browser.cjs');
const path=require('node:path'),fs=require('node:fs'),{pathToFileURL}=require('node:url');
const root=path.resolve(__dirname,'../../../../outputs');
const v5={schema:5,birth:1700000000000,offset:28,seconds:823.125,stories:39,boot:31.5,crown:64,castle:753.25,builds:3};
const v6={...v5,schema:6,revision:82,birth:1700000009000,offset:5,seconds:1268.75,stories:52,
  shell:811,boat:912,glow:984.5,letterAt:1700020000000,next:44};
const v7={...v6,schema:7,revision:210,birth:1700000019000,offset:22,seconds:1773.25,stories:97,
  friends:32767,met:1700040000000,next:59};
const v8={...v7,schema:8,revision:350,birth:1700000029000,seconds:2591.5,stories:126,
  reef:32767,shoreAt:1700090000000,next:74};
const v9={...v8,schema:9,revision:526,birth:1700000042000,seconds:3678.125,stories:166,
  nightbook:32767,nestAt:1700100000000,rituals:31,imprintAt:1700120000000,waveAt:1700110000000,next:89};
const v10={...v9,schema:10,revision:713,birth:1700000050000,stories:176,picnic:1023,lastVisit:1700600000000,next:99};
const defaults={revision:0,nightbook:0,nestAt:null,rituals:0,imprintAt:null,waveAt:null,shell:null,boat:null,glow:null,letterAt:null,next:null,friends:0,met:null,reef:0,shoreAt:null,picnic:0};
const key=n=>'raeveoen.island.'+String(n).padStart(2,'0');
const state=p=>p.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.island.10')));
const transfer=async p=>{
  await p.keyboard.press('h');
  await p.click('#transfer summary');
  await p.waitForSelector('#saveIsland')
};
const download=async(p,name,legacy=false)=>{
  const [d]=await Promise.all([p.waitForEvent('download'),p.click('#saveIsland')]);
  if(!legacy)assert.equal(d.suggestedFilename(),"Kohaku's Island - My Memories.json");
  const file=path.join(folder,name+'.json');
  await d.saveAs(file);
  return JSON.parse(fs.readFileSync(file,'utf8'))
};
const assertLastVisit=(record,source,revision)=>{
  assert(Number.isSafeInteger(record.lastVisit)&&Math.abs(Date.now()-record.lastVisit)<60000);
  assert.deepEqual(record,{...defaults,...source,schema:10,lastVisit:record.lastVisit,revision})
};
run('transfer',async({create,pass,report})=>{
  const sources={};
  for(const [name,v] of Object.entries({v5,v6,v7,v8,v9,english9:v9})){
    const edition=name==='english9'?'Kohakus-Island/Kohakus-Island.html':'Raeveoen-0'+v.schema+'/Raeveoen.html';
    const old=path.join(root,edition);
    if(v.schema<9&&!fs.existsSync(old)){sources[name]=v;console.log('No optional local archive, using fixture',name);continue}
    const p=await create(1100,840);
    await p.addInitScript(([k,record])=>localStorage.setItem(k,JSON.stringify(record)),[key(v.schema),v]);
    await open(p,pathToFileURL(old).href);
    if(v.schema===5){
      sources[name]=await p.evaluate(k=>JSON.parse(localStorage.getItem(k)),key(5));
      assert.deepEqual(sources[name],v);pass('Read 0.5 local storage from the original build')
    }else{
      await transfer(p);sources[name]=await download(p,'source-'+name,true);
      assert.deepEqual(sources[name],v);pass('Downloaded from '+edition)
    }
    await p.context().close()
  }
  sources.v10=v10;
  const legacy={};
  for(const name of ['v5','v6','v7','v8','v9']){
    const v=sources[name];
    legacy[key(v.schema)]=JSON.stringify(v);
    if(v.schema>=6)legacy['raeveoen.opened.0'+v.schema]=JSON.stringify([v.birth,7,v.revision]);
    const p=await create(1100,840);
    await p.addInitScript(data=>{for(const [k,s] of Object.entries(data))localStorage.setItem(k,s)},legacy);
    await open(p);
    assertLastVisit(await state(p),v,v.revision||0);
    assert.deepEqual(await p.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(legacy)),legacy);
    assert.equal(await p.textContent('#chapter'),'A Place for You');
    assert.equal(await p.locator('#memory.hasLetter').count(),0);
    await p.evaluate(()=>{for(let i=0;i<180;i++)step()});
    const expected=await p.evaluate(id=>reel[id].name,v.next??90);
    assert.equal(await p.textContent('#chapter'),expected);
    assert.equal((await state(p)).stories,v.stories);
    await p.context().close();
    pass('Migrated storage schema '+v.schema+' with age, history, postcard status and resume point intact')
  }
  const p=await create(1100,840);
  await open(p);await transfer(p);
  const stale=await p.context().newPage();
  await open(stale);await transfer(stale);
  const data=(name,value)=>{
    const file=path.join(folder,name+'.json');
    fs.writeFileSync(file,typeof value==='string'?value:JSON.stringify(value),'utf8');
    return file
  };
  async function choose(file){
    const [chooser]=await Promise.all([p.waitForEvent('filechooser'),p.click('#readIsland')]);
    await chooser.setFiles(file)
  }
  let original;
  for(const [name,v] of Object.entries(sources)){
    const prior=await state(p);
    const file=v.schema>=6&&v.schema<=9&&fs.existsSync(path.join(folder,'source-'+name+'.json'))?path.join(folder,'source-'+name+'.json'):data('fixture-'+name,v);
    await choose(file);
    await p.waitForSelector('#confirmIsland');
    assert.match(await p.textContent('#copyText'),new RegExp(v.stories+' stories.+replace your current island'));
    assert.deepEqual(await state(p),prior);
    await p.click('#confirmIsland');
    await p.waitForSelector('#journal',{state:'hidden'});
    const revision=prior.revision+1;
    const saved=await state(p);assertLastVisit(saved,v,revision);
    if(name==='v5'){
      await stale.waitForFunction(()=>document.querySelector('#whereSaved').textContent.includes('another tab'));
      await stale.goto('about:blank');await stale.close();
      assert.deepEqual(await state(p),saved);pass('A stale tab cannot replace the imported island')
    }
    await transfer(p);
    assert.deepEqual(await download(p,name+'-saved'),saved);
    assert.equal(await p.textContent('#teaCount'),(v.schema===10?10:0)+' / 10');
    const chapter=await p.evaluate(id=>reel[id].name,v.next??90);
    assert.equal(await p.textContent('#chapter'),chapter);
    await p.reload();await p.waitForFunction(()=>window.islandReady);
    await transfer(p);
    const again=await download(p,name+'-reloaded');
    assertLastVisit(again,v,revision);
    assert.deepEqual(await state(p),again);
    assert.equal(await p.textContent('#chapter'),chapter);
    original=again;
    pass(name+' confirmed, exported, reopened and exported again')
  }
  const bad={
    broken:'{"schema":10',empty:'',oversized:JSON.stringify(v10).padEnd(2048,' '),unknown:{...v10,schema:11},
    missingPicnic:{...v10,picnic:undefined},fraction:{...v10,picnic:.25},negative:{...v10,picnic:-1},overflow:{...v10,picnic:1024},
    stringMask:{...v10,picnic:'2'},missingVisit:{...v10,lastVisit:undefined},futureVisit:{...v10,lastVisit:Date.now()+3*86400000},
    badVisit:{...v10,lastVisit:'1659000000000'},badEnd:{...v10,next:100},badNineEnd:{...v9,next:90},
    badNight:{...v9,nightbook:32768},missingNest:{...v9,nestAt:null},emptyNight:{...v9,nightbook:0},
    badRitual:{...v9,rituals:32},missingWave:{...v9,waveAt:null},missingImprint:{...v9,imprintAt:null},
    badReef:{...v8,reef:32768},missingShore:{...v8,shoreAt:null},emptyReef:{...v8,reef:0},
    badEightEnd:{...v8,next:75},badSevenEnd:{...v7,next:60},badFriend:{...v7,friends:32768},missingDate:{...v7,met:null},
    badNext:{...v6,next:45},badLetter:{...v6,letterAt:null},badCastle:{...v5,castle:900}
  };
  for(const [name,v] of Object.entries(bad)){
    await choose(data('bad-'+name,v));
    await p.waitForFunction(()=>document.querySelector('#copyText').textContent.includes('unchanged'));
    assert(!await p.isVisible('#confirmIsland'),name);
    assert.deepEqual(await state(p),original,name);
  }
  await choose(data('cancel',v5));await p.click('#cancelIsland');
  assert(!await p.isVisible('#confirmIsland'));
  assert.deepEqual(await state(p),original);
  assert.deepEqual(await download(p,'after-cancellation'),original);
  pass('Rejected '+Object.keys(bad).length+' invalid files and cancelled a valid import without changing the saved copy')
}).catch(e=>{console.error(e.stack.slice(0,1700));process.exitCode=1});
