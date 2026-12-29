'use strict';
const {chromium}=require('playwright-core');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const input=process.argv[2]||process.env.ISLE09_DEV;
const html=input?path.resolve(input):path.resolve(__dirname,'../../../outputs/Kohakus-Island/Kohakus-Island.html');
const dir=path.join(__dirname,'import');
fs.mkdirSync(dir,{recursive:true});
const data=(name,value)=>{
  const file=path.join(dir,name+'.json');
  fs.writeFileSync(file,typeof value==='string'?value:JSON.stringify(value,null,2),'utf8');
  return file;
};
const v5={schema:5,birth:1700000000000,offset:28,seconds:823.125,stories:39,boot:31.5,crown:64,castle:753.25,builds:3};
const v6={...v5,schema:6,revision:82,birth:1700000009000,offset:5,seconds:1268.75,stories:52,
  shell:811,boat:912,glow:984.5,letterAt:1700020000000,next:44};
const v7={...v6,schema:7,revision:210,birth:1700000019000,offset:22,seconds:1773.25,stories:97,
  friends:32767,met:1700040000000,next:59};
const v8={...v7,schema:8,revision:350,birth:1700000029000,seconds:2591.5,stories:126,
  reef:32767,shoreAt:1700090000000,next:74};
const v9={...v8,schema:9,revision:526,birth:1700000042000,seconds:3678.125,stories:166,
  nightbook:32767,nestAt:1700100000000,rituals:31,imprintAt:1700120000000,waveAt:1700110000000,next:89};
const defaults={nightbook:0,nestAt:null,rituals:0,imprintAt:null,waveAt:null,shell:null,boat:null,glow:null,letterAt:null,next:null,friends:0,met:null,reef:0,shoreAt:null};
const report={start:new Date(),sha256:createHash('sha256').update(fs.readFileSync(html)).digest('hex'),
  passed:[],external:[],errors:[]};
const pass=message=>{console.log(message);report.passed.push(message)};
async function run(){
  const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless:true,args:['--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
  try{
    const ctx=await browser.newContext({offline:true,serviceWorkers:'block',acceptDownloads:true,viewport:{width:1100,height:840}});
    await ctx.route(/^https?:/i,route=>{report.external.push(route.request().url());return route.abort()});
    const page=await ctx.newPage();
    page.setDefaultTimeout(7500);
    page.on('pageerror',err=>report.errors.push(err.message));
    const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.island.09')));
    const legacy=()=>page.evaluate(()=>['island.05','island.06','island.07','island.08','opened.08'].map(
      suffix=>localStorage.getItem('raeveoen.'+suffix)));
    const chapter=async index=>{
      assert.deepEqual(await page.evaluate(()=>[reel.length,document.getElementById('chapter').textContent]),
        [90,await page.evaluate(i=>reel[i].name,index)]);
    };
    const open=async()=>{
      await page.waitForFunction(()=>window.islandReady);
      await page.keyboard.press('h');
      await page.click('#transfer summary');
      await page.waitForSelector('#saveIsland');
    };
    const download=async name=>{
      const start=Date.now();
      const events=report.downloads??=[];
      const item={name,at:new Date(start)};events.push(item);
      await page.evaluate(()=>{
        window.transferTrace=[];
        if(window.tracedReturns)return;
        window.tracedReturns=true;
        document.addEventListener('click',e=>{window.transferTrace.push([e.target.id,performance.now(),e.isTrusted])},true);
        const fire=HTMLAnchorElement.prototype.click;
        HTMLAnchorElement.prototype.click=function(...args){
          window.transferTrace.push(['anchor',this.download,performance.now(),this.href.startsWith('blob:')]);
          return fire.apply(this,args)
        }
      });
      const [d]=await Promise.all([page.waitForEvent('download'),page.click('#saveIsland')]).finally(async()=>{
        item.ms=Date.now()-start;
        item.trace=await page.evaluate(()=>window.transferTrace)
      });
      assert.equal(d.suggestedFilename(),"Kohaku's Island - My Memories.json");
      const file=path.join(dir,name+'.json');
      await d.saveAs(file);
      return JSON.parse(fs.readFileSync(file,'utf8'));
    };
    const choose=async file=>{
      const [chooser]=await Promise.all([page.waitForEvent('filechooser'),page.click('#readIsland')]);
      await chooser.setFiles(file);
    };
    const preview=async(name,source)=>{
      const before=await state();
      await choose(path.join(dir,name+'.json'));
      await page.waitForSelector('#confirmIsland');
      const msg=await page.textContent('#copyText');
      assert.ok(msg.includes(source.stories+' stories.')&&msg.includes('replace your current island'));
      assert.deepEqual(await state(),before);
      return before;
    };
    const adopt=async(name,source)=>{
      const before=await preview(name,source);
      await page.click('#confirmIsland');
      await page.waitForSelector('#journal',{state:'hidden'});
      // Revision is a local replacement counter, never restored from a file.
      const expected={...defaults,...source,schema:9,revision:before.revision+1};
      assert.deepEqual(await state(),expected);
      await chapter(source.next??75);
      await open();
      const first=await download(name+'-saved');
      assert.ok(first.seconds>=expected.seconds&&first.seconds-expected.seconds<5);
      assert.deepEqual(first,{...expected,seconds:first.seconds});
      await page.reload();
      await open();
      await chapter(source.next??75);
      assert.deepEqual(await state(),first);
      const second=await download(name+'-reloaded');
      // Active time can advance between loading the page and opening the journal.
      assert.ok(second.seconds>=first.seconds&&second.seconds-first.seconds<5);
      assert.deepEqual(second,{...first,seconds:second.seconds});
      assert.ok((await page.textContent('#ageLine')).includes(source.stories+' STORIES'));
      pass(name+' confirmed, exported, reloaded and re-exported');
      return second;
    };
    data('v5',v5);data('v6',v6);data('v7',v7);data('v8',v8);data('v9',v9);
    // Populate this ephemeral context only. A reload must use 09 even though older keys remain.
    const prior=[v5,v6,v7,v8,[v8.birth,7,v8.revision]].map(v=>JSON.stringify(v));
    await page.addInitScript(records=>{
      if(!localStorage.getItem('raeveoen.island.09')){
        ['island.05','island.06','island.07','island.08','opened.08'].forEach((suffix,i)=>
          localStorage.setItem('raeveoen.'+suffix,records[i]));
      }
    },prior);
    await page.goto(pathToFileURL(html).href);
    await open();
    await chapter(74);
    assert.deepEqual(await state(),{...defaults,...v8,schema:9});
    assert.deepEqual(await legacy(),prior);
    assert.equal(await page.locator('#memory.hasLetter').count(),0);
    assert.equal(await page.locator('#spreads button.seen').count(),0);
    assert.equal(await page.textContent('#bondTitle'),'While Kohaku Sleeps');
    await page.click('#volumes');
    assert.equal(await page.locator('#spreads button.seen').count(),15);
    await page.click('#volumes');
    assert.equal(await page.locator('#spreads button.seen').count(),15);
    assert.equal(await page.textContent('#bondTitle'),'A Seat for Everyone');
    await page.click('#volumes');
    assert.equal(await page.locator('#spreads button.seen').count(),0);
    assert.equal(await page.textContent('#bondTitle'),'While Kohaku Sleeps');
    pass('stored 08 with 30 memories opened at 75, read postcards preserved, nightbook empty');
    const stale=await ctx.newPage();
    stale.on('pageerror',err=>report.errors.push(err.message));
    stale.setDefaultTimeout(7500);
    await stale.goto(pathToFileURL(html).href);
    await stale.waitForFunction(()=>window.islandReady);
    await stale.keyboard.press('v');
    assert.equal(await stale.locator('#spreads button.seen').count(),15);
    const original=await adopt('v9',v9);
    const saved=await state();
    await stale.waitForFunction(()=>document.querySelector('#whereSaved').textContent.includes('another tab'));
    // A real pagehide on the old tab must leave the newly confirmed island intact.
    await stale.goto('about:blank');await stale.close();
    assert.deepEqual(await state(),saved);
    assert.deepEqual(await download('after-stale-tab'),original);
    pass('stale tab received replacement notice and could not overwrite the imported island on exit');
    for(const [name,value] of Object.entries({
      truncated:'{"schema":8',oversized:JSON.stringify(v8).padEnd(2048,' '),unknown:{...v9,schema:10},
      badNight:{...v9,nightbook:32768},missingNest:{...v9,nestAt:null},emptyNight:{...v9,nightbook:0},
      fractionalNight:{...v9,nightbook:1.75},futureNest:{...v9,nestAt:Date.now()+3*86400000},
      missingNight:{...v9,nightbook:undefined},badNineEnd:{...v9,next:90},badRitual:{...v9,rituals:32},
      missingWave:{...v9,waveAt:null},missingImprint:{...v9,imprintAt:null},emptyWave:{...v9,rituals:30},
      emptyImprint:{...v9,rituals:29},futureWave:{...v9,waveAt:Date.now()+3*86400000},
      badReef:{...v8,reef:32768},missingShore:{...v8,shoreAt:null},emptyReef:{...v8,reef:0},
      fractionalReef:{...v8,reef:1.75},futureShore:{...v8,shoreAt:Date.now()+3*86400000},
      missingReef:{...v8,reef:undefined},badEnd:{...v8,next:75},badSevenEnd:{...v7,next:60},
      badFriend:{...v7,friends:32768},missingDate:{...v7,met:null},badNext:{...v6,next:45},
      badLetter:{...v6,letterAt:null},badCastle:{...v5,castle:900}
    })){
      await choose(data(name,value));
      await page.waitForFunction(()=>document.querySelector('#copyText').textContent.includes('unchanged'));
      assert.equal(await page.isVisible('#confirmIsland'),false);
      assert.deepEqual(await state(),saved);
      assert.deepEqual(await download(name+'-unchanged'),original);
      pass(name+' rejected, storage and export unchanged');
    }
    await preview('v5',v5);
    await page.click('#cancelIsland');
    assert.equal(await page.isVisible('#confirmIsland'),false);
    assert.deepEqual(await state(),saved);
    assert.deepEqual(await download('cancelled'),original);
    pass('cancelled import unchanged');
    await adopt('v5',v5);
    await adopt('v6',v6);
    const old=await adopt('v7',v7);
    assert.deepEqual([old.reef,old.shoreAt,old.friends,old.met],[0,null,v7.friends,v7.met]);
    const reef=await adopt('v8',v8);
    assert.deepEqual([reef.nightbook,reef.nestAt,reef.rituals,reef.waveAt,reef.imprintAt],[0,null,0,null,null]);
    await adopt('v9-reloaded',original);
    assert.deepEqual(await legacy(),prior);
    pass('all five legacy records byte-for-byte unchanged');
    assert.deepEqual(report.external,[]);
    assert.deepEqual(report.errors,[]);
    pass('no external requests or page errors');
  }finally{await browser.close()}
}
run().catch(err=>{report.failure=err.stack;console.error(err);process.exitCode=1})
  .finally(()=>{if(report.failure)data('failure-'+Date.now(),report);data('report',{...report,end:new Date()})});
