const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve(process.argv[2]||'Raeveoen.html')).href;
const main=async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 let errors=[],requests=[];
 try{
 const page=await browser.newPage({viewport:{width:1280,height:720},acceptDownloads:true});
 page.on('pageerror',e=>{errors.push(e.message);console.log(e)});page.on('console',e=>{if(e.type()==='error')errors.push(e.text())});
 page.on('request',req=>{if(/^https?:/.test(req.url()))requests.push(req.url())});
 const wait=ms=>page.waitForTimeout(ms),key=k=>page.keyboard.press(k);
 await page.goto(URL+'#studio');await page.waitForFunction(()=>window.islandReady);
 const records=await page.evaluate(()=>[...reel,...moments]);assert.equal(records.length,51);
 await page.goto(URL);await page.reload();await page.waitForFunction(()=>window.islandReady);
 await page.addInitScript(()=>{});await wait(350);
 for(const [w,h,pts] of [[1280,360,[[342,64],[446,223],[793,343],[979,65],[661,226]]],[1280,720,[[265,134],[299,401],[726,695],[848,166],[849,519]]]]){
   await page.setViewportSize({width:w,height:h});await wait(230);
   await page.evaluate(()=>{window.touched=new Set();window.islandHook??=window.touchIsland;window.touchIsland=(...args)=>{if(args[8]!==.3)throw new Error('click at incorrect scale');window.touched.add(args[1]);window.islandHook(...args)}});
   for(const [x,y] of pts){console.log(x,y,await page.evaluate(([x,y])=>{const el=document.elementFromPoint(x,y);return [el?.id,el?.parentElement?.id,document.querySelector("#ui").getBoundingClientRect().toJSON()]},[x,y]));await page.mouse.click(x,y);await wait(409);console.log(await page.evaluate(()=>[...touched]))}
   const names=await page.evaluate(()=>Array.from(window.touched));console.log('Clicks',w,h,names);
   assert.equal(names.length,5);
   const [file]=await Promise.all([page.waitForEvent('download',{timeout:8000}),key('p')]);
   await file.saveAs('test/next06/photo-'+h+'.png');
   const img=fs.readFileSync('test/next06/photo-'+h+'.png');assert(img.readUInt32BE(16)===w&&img.readUInt32BE(20)===h);
 }
 return;await key('l');assert.equal(await page.locator('#shuffle').getAttribute('aria-pressed'),'true');
 await key('l');assert.equal(await page.locator('#shuffle').getAttribute('aria-pressed'),'false');
 for(let i=44;i>=0;i--){
   await key('g');if(i<15)await page.click('#showAll');await page.locator('#tiles button').nth(i).click({timeout:4000});
   assert.equal(await page.locator('#chapter').textContent(),records[i].name)
 }
 console.log('All 45 chapter buttons and PNG export confirmed.');
 assert.equal(requests.length,0);assert.equal(errors.length,0);console.log('PASS');
 }finally{await browser.close()}
};
main().catch(e=>{console.error(e);process.exitCode=1});
