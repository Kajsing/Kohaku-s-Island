const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const URL=require('url').pathToFileURL(path.resolve(process.argv[2]||'../outputs/Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 const page=await browser.newPage({viewport:{width:980,height:551}});
 await page.addInitScript(()=>{
   const NativeMap=window.Map;
   window.pathMaps=[];
   window.Map=class Map extends NativeMap {
     constructor(...args){super(...args);window.pathMaps.push(this)}
   };
 });
 await page.goto(URL+'#studio');await page.waitForFunction(()=>window.islandReady);
 let records=[];
 for(let run=0;run<8;run++){
   if(run===4){await page.setViewportSize({width:1152,height:324});await page.waitForTimeout(100)}
   const out=await page.evaluate(async(run)=>{
     const c=document.getElementById('stage');
     let count=0;
     for(let {id,seconds} of [...reel,...moments]){
       for(let j=0;j<20;j++){
         const sec=seconds*(j+Math.random())/20;
         const timer=run*26781+id*600+sec;
         illustrate(id,sec,timer,(j+id)%4,run);count++
       }
       if(id%4===0){
        c.getContext('2d').getImageData(0,0,1,1);
        await new Promise(requestAnimationFrame)
       }
     }
     return {run,total:count,format:[c.width,c.height],maps:window.pathMaps.map(a=>a.size),used:Math.round(performance.memory.usedJSHeapSize/1048576)}
   },run);
   records.push(out);console.log(JSON.stringify(out))
 }
 fs.writeFileSync('test/maps-final.json',JSON.stringify(records,null,2));
 for(let k=0;k<records[0].maps.length;k++) assert(records[7].maps[k]-records[4].maps[k]<20);
 console.log('PASS stable path caches, mixed palettes and variations, 3360 samples');
}finally{await browser.close()}
})()
