'use strict';
// Test a real export from the archived Danish player in an isolated profile.
const {chromium}=require('playwright-core');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url');
const release=name=>pathToFileURL(path.resolve(__dirname,'../../../outputs',name)).href;
const current=process.env.ISLE09_DEV?pathToFileURL(path.resolve(process.env.ISLE09_DEV)).href:
  release('Kohakus-Island/Kohakus-Island.html');

(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--mute-audio']});
 const errors=[];
 try{
  async function visit(url){
    const page=await browser.newPage({offline:true,serviceWorkers:'block',acceptDownloads:true});
    page.setDefaultTimeout(12000);
    page.on('pageerror',e=>errors.push(e.message));
    page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
    await page.goto(url);await page.waitForFunction(()=>window.islandReady);
    return page;
  }
  const download=async(page,action)=>{
    const [item]=await Promise.all([page.waitForEvent('download'),action()]);
    return {name:item.suggestedFilename(),buffer:fs.readFileSync(await item.path())};
  };
  const original=await visit(release('Raeveoen-09/Raeveoen.html'));
  assert.equal(await original.getAttribute('html','lang'),'da');
  await original.evaluate(()=>{
    const book=IslandLife.empty(Date.now()-10*86400000,7);
    for(let i=0;i<110;i++){
      book.seconds+=30;
      IslandLife.complete(book,i,0,book.birth+i*30000);
    }
    if(!IslandLife.adopt(localStorage,book))throw Error('Could not seed the Danish player');
  });
  await original.reload();await original.waitForFunction(()=>window.islandReady);
  await original.keyboard.press('h');await original.click('#transfer summary');
  const copy=await download(original,()=>original.click('#saveIsland'));
  const before=JSON.parse(copy.buffer);
  assert.deepEqual([before.stories,before.friends,before.reef,before.nightbook,before.rituals],[90,32767,32767,32767,31]);
  await original.close();

  const page=await visit(current);
  const key=k=>page.keyboard.press(k);
  assert.equal(await page.getAttribute('html','lang'),'en');
  assert.equal(await page.title(),'Kohaku’s Island 0.9 · While Kohaku Sleeps');
  const names=await page.evaluate(()=>reel.concat(moments).map(s=>s.name));
  assert.equal(new Set(names).size,110);
  assert.equal(await page.textContent('#chapter'),'Is She Asleep Yet?');
  const photo=await download(page,()=>key('p'));
  assert.equal(photo.name,"Kohaku's Island - Is She Asleep Yet.png");
  await key('h');
  assert.deepEqual(await page.locator('#bookTabs button').allInnerTexts(),['Beach','Beach Mail','Postcards','Friends']);
  await page.getByText('Take your island with you',{exact:true}).click();
  await page.setInputFiles('#islandFile',{...copy,mimeType:'application/json'});
  const use=page.getByRole('button',{name:'Use this island'});
  await use.waitFor();
  assert.match(await page.textContent('#copyText'),/90 stories.*replace your current island/);
  await use.click();
  const after=await page.evaluate(()=>JSON.parse(localStorage.getItem(IslandLife.key)));
  assert.deepEqual(after,{...before,revision:1});
  await page.reload();await page.waitForFunction(()=>window.islandReady);
  assert.equal(await page.textContent('#chapter'),names[before.next]);
  await key('h');
  const cards=new Set();
  for(let n=7;n>0;n--){
    const number=String(n).padStart(2,'0');
    assert.equal(await page.textContent('#cardIndex'),'Card '+n+' of 7');
    assert((await page.getAttribute('#postcard','aria-label')).startsWith('Postcard '+number+' · '));
    cards.add(await page.textContent('#inscription'));
    const card=await download(page,()=>page.getByRole('button',{name:'Save postcard'}).click());
    assert.equal(card.name,"Kohaku's Island - Postcard "+number+' - Kani.png');
    assert.deepEqual([card.buffer.readUInt32BE(16),card.buffer.readUInt32BE(20)],[1600,1050]);
    if(n>1)await page.click('#older');
  }
  assert.equal(cards.size,7);
  await page.click('#guide summary');
  for(const width of [320,390,580,1280]){
    await page.setViewportSize({width,height:width<580?720:900});
    for(const i of [0,1,2,3]){
      await page.click('#bookTabs button[data-tab="'+i+'"]');
      const overflow=await page.locator('#journal').evaluate(e=>e.scrollWidth-e.clientWidth);
      assert.equal(overflow,0,'Page '+i+' overflows at '+width+'px');
      if(width===320||width===1280)await page.locator('#journal').screenshot({path:path.join(__dirname,'en-'+i+'-'+width+'.jpg')});
    }
  }
  const labels=await page.evaluate(()=>Array.from(document.querySelectorAll('[title],[aria-label]'),
    e=>e.title||e.getAttribute('aria-label')).join(' ')+' '+document.body.innerText);
  assert.doesNotMatch([labels,...names,...cards].join(' '),/[æøå]|\b(?:Raeveoen|Strandpost|Postkort|Venner|Minder)\b/i);
  assert.deepEqual(errors,[]);
  console.log('PASS Danish 0.9 export into English, 110 titles, 7 postcard downloads, photo and four book layouts');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
