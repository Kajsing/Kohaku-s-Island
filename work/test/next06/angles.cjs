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
 for(let [width,height] of [[1280,720],[1280,360]]){
   await page.setViewportSize({width,height});await wait(250);
   const report=await page.evaluate(async({width,height})=>{
     const img=document.getElementById('stage');
     const c=img.getContext('2d');
     const start=performance.now();
     let records=[],counter=0,stack=0,total=0;
     const save=CanvasRenderingContext2D.prototype.save,restore=CanvasRenderingContext2D.prototype.restore;
     CanvasRenderingContext2D.prototype.save=function(){stack++;return save.call(this)};
     CanvasRenderingContext2D.prototype.restore=function(){stack--;return restore.call(this)};
     for(const s of [...reel,...moments]){
       const {id,still,seconds}=s;
       const times=[0,...Array.from({length:15},(_,i)=>(i+1)*seconds/16),still??seconds/2,seconds-.001];
       const witness=[];
       for(let j=0;j<times.length;j++){
         const t=times[j],book=IslandLife.empty(1000000000);book.seconds=80+id*17;book.boot=8;book.crown=33;book.castle=book.seconds-5;
         const world=IslandLife.sample(book,book.seconds,book.birth+4*86400000);
         illustrate(id,t,t+id*13,{world,day:+(j%3===0),night:+(j%3===1),sunset:+(j%3===2)},j%3);
         if(!Number.isFinite(c.getTransform().a)||stack!==0||Math.abs(c.globalAlpha-1)>.0001||c.globalCompositeOperation!=='source-over')throw Error('state leak in '+id+' at '+t+' '+stack+' '+c.globalAlpha+' '+c.globalCompositeOperation);
         counter++;
         if(j%6===0){
           // Probe the actors on the sand, avoiding sky above the new silhouette.
           const a=c.getImageData(img.width*.109,img.height*.49,Math.floor(.79*img.width),Math.floor(.33*img.height)).data;
           witness.push(a.reduce((n,x)=>n+x,0));
         }
         if(j===0)await new Promise(r=>requestAnimationFrame(r))
       }
       if(new Set(witness).size<2)throw Error('Frame stuck '+s.name);
       records.push(s.name);total+=seconds
     }
     CanvasRenderingContext2D.prototype.save=save;CanvasRenderingContext2D.prototype.restore=restore;
     return {width:img.width,height:img.height,count:records.length,counter,total,ms:Math.round(performance.now()-start)};
   },{width,height});
   console.log(report)
 }
 await page.goto(URL);await page.reload();await page.waitForFunction(()=>window.islandReady);
 await page.addInitScript(()=>{});await wait(350);
 for(const [w,h,pts] of [[1280,360,[[342,64],[446,223],[793,343],[979,65],[661,226]]],[1280,720,[[265,134],[299,401],[726,695],[848,166],[849,519]]]]){
   await page.setViewportSize({width:w,height:h});await wait(230);
   await page.evaluate(()=>{window.touched=new Set();window.islandHook??=window.touchIsland;window.touchIsland=(...args)=>{if(args[8]!==.3)throw new Error('click at incorrect scale');window.touched.add(args[1]);window.islandHook(...args)}});
   for(const [x,y] of pts){await page.mouse.click(x,y);await wait(409)}
   const names=await page.evaluate(()=>Array.from(window.touched));console.log('Clicks',w,h,names);
   assert.equal(names.length,5);
   const [file]=await Promise.all([page.waitForEvent('download',{timeout:8000}),key('p')]);
   await file.saveAs('test/next06/photo-'+h+'.png');
   const img=fs.readFileSync('test/next06/photo-'+h+'.png');assert(img.readUInt32BE(16)===w&&img.readUInt32BE(20)===h);
 }
 await key('l');assert.equal(await page.locator('#shuffle').getAttribute('aria-pressed'),'true');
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
