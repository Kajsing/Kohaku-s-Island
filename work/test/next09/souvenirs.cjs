const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core');
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||process.env.ISLE09_DEV||'../outputs/Kohakus-Island/Kohakus-Island.html')).href;
const out='test/next09/';
(async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--mute-audio']});
 try{
 const w=await b.newPage({offline:true,viewport:{width:1600,height:1040}});
 const log=[];w.on('pageerror',e=>log.push(e.message));
 await w.goto(url);await w.waitForFunction(()=>window.islandReady);
 await w.evaluate(()=>{
  let m=IslandLife.empty(Date.now()-10*86400000,4);
  for(let n=0;n<90;n++){m.seconds+=25;IslandLife.complete(m,n,0,m.birth+n*1e6)}
  IslandLife.adopt(localStorage,m)
 });
 await w.reload();await w.waitForFunction(()=>window.islandReady);
 await w.keyboard.press('k');
 await w.waitForSelector('#journal[open]');
 for(let [width,height,k] of [[1600,1040,89],[1280,720,90],[390,824,80],[320,600,82],[768,460,76]]){
   await w.setViewportSize({width,height});
   await w.getByRole('button',{name:new RegExp('^'+k+' · ')}).first().click();
   await w.evaluate(()=>document.getElementById('journal').scrollTop=0);
   const report=await w.evaluate(()=>{
    let el=document.querySelector('#journal');
    return [el.clientWidth,el.scrollWidth,el.clientHeight,el.scrollHeight,document.querySelector('#albumCaption').textContent]
   });console.log(width,report);assert(report[0]>=report[1]);
   await w.locator('#journal').screenshot({path:out+'souvenir'+width+'.jpg',quality:94})
 }
 await w.keyboard.press('Escape');
 await w.keyboard.press('g');
 await w.waitForFunction(()=>document.querySelector('#tiles').children.length===90);
 await w.click('#showNew');
 await w.setViewportSize({width:1550,height:950});
 await w.locator('#gallery').screenshot({path:out+'look-gallery.jpg',quality:93});
 assert.deepEqual(log,[]);console.log('PASS responsive album & gallery')
 }finally{await b.close()}
})().catch(err=>{console.error(err.stack?.slice(0,480));process.exit(1)})
