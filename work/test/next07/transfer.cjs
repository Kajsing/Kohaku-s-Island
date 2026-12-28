'use strict';
const {chromium}=require('playwright-core');
const fs=require('node:fs');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const html=path.resolve(__dirname,'../../../outputs/Raeveoen-07/Raeveoen.html');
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
const defaults={shell:null,boat:null,glow:null,letterAt:null,next:null,friends:0,met:null};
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
    const state=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('raeveoen.island.07')));
    const open=async()=>{
      await page.waitForFunction(()=>window.islandReady);
      await page.keyboard.press('h');
      await page.click('#transfer summary');
      await page.waitForSelector('#saveIsland');
    };
    const download=async name=>{
      const [d]=await Promise.all([page.waitForEvent('download'),page.click('#saveIsland')]);
      assert.equal(d.suggestedFilename(),'Raeveoen - mine minder.json');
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
      assert.ok(msg.includes(source.stories+' historier.')&&msg.includes('erstatter'));
      assert.deepEqual(await state(),before);
      return before;
    };
    const adopt=async(name,source)=>{
      const before=await preview(name,source);
      await page.click('#confirmIsland');
      await page.waitForSelector('#journal',{state:'hidden'});
      // Revision is a local replacement counter, never restored from a file.
      const expected={...defaults,...source,schema:7,revision:before.revision+1};
      assert.deepEqual(await state(),expected);
      await open();
      const first=await download(name+'-saved');
      assert.ok(first.seconds>=expected.seconds&&first.seconds-expected.seconds<5);
      assert.deepEqual(first,{...expected,seconds:first.seconds});
      await page.reload();
      await open();
      assert.deepEqual(await state(),first);
      const second=await download(name+'-reloaded');
      // Active time can advance between loading the page and opening the journal.
      assert.ok(second.seconds>=first.seconds&&second.seconds-first.seconds<5);
      assert.deepEqual(second,{...first,seconds:second.seconds});
      assert.ok((await page.textContent('#ageLine')).includes(source.stories+' HISTORIER'));
      pass(name+' confirmed, exported, reloaded and re-exported');
      return second;
    };
    data('v5',v5);data('v6',v6);data('v7',v7);
    await page.goto(pathToFileURL(html).href);
    await open();
    const original=await adopt('v7',v7);
    const saved=await state();
    for(const [name,value] of Object.entries({
      truncated:'{"schema":7',oversized:JSON.stringify(v7).padEnd(2048,' '),unknown:{...v7,schema:8},
      badFriend:{...v7,friends:32768},missingDate:{...v7,met:null},badNext:{...v6,next:45},
      badLetter:{...v6,letterAt:null},badCastle:{...v5,castle:900}
    })){
      await choose(data(name,value));
      await page.waitForFunction(()=>document.querySelector('#copyText').textContent.includes('uændret'));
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
    await adopt('v7-reloaded',original);
    assert.deepEqual(report.external,[]);
    assert.deepEqual(report.errors,[]);
    pass('no external requests or page errors');
  }finally{await browser.close()}
}
run().catch(err=>{report.failure=err.stack;console.error(err);process.exitCode=1})
  .finally(()=>data('report',{...report,end:new Date()}));
