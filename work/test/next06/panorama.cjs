const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../..'));
const dir='../outputs/Raeveoen-06/';
(async()=>{const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
try{
 const page=await browser.newPage({viewport:{width:5120,height:1440}}),errors=[];
 page.on('pageerror',e=>errors.push(String(e.message)));page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 await page.goto(require('url').pathToFileURL(path.resolve(dir+'Raeveoen.html')).href+'#studio');
 await page.waitForFunction(()=>window.islandReady);
 for(const [i,t,event,phase,tone] of [[44,15.41,'',0,3],[42,11.28,'',0,2],[38,8.15,'whale',.46,2],[38,16.3,'aurora',.55,3],[35,18.75,'',0,1],[38,17.2,'secret',.49,3],[36,12.6,'meteor',.43,3]]){
    const data=await page.evaluate(([i,t,event,phase,tone])=>{
      const book=IslandLife.empty(1000000000);book.boot=20;book.crown=63;book.seconds=466;book.castle=i===36?420:null;
      const world=IslandLife.sample(book,book.seconds,book.birth+4*86400000);
      Object.assign(world,{rain:0,event,phase});
      const time=90.3;
      illustrate(i,t,time,{day:+(tone===1),sunset:+(tone===2),night:+(tone===3),world},0,.3);
      const c=document.getElementById('stage');
      const d=document.createElement('canvas');d.width=1520;d.height=428;
      const g=d.getContext('2d');g.drawImage(c,0,0,d.width,d.height);
      return [c.width,c.height,d.toDataURL('image/jpeg',.95).split(',')[1],i===44?c.toDataURL().split(',')[1]:null];
    },[i,t,event,phase,tone]);
    assert.deepEqual(data.slice(0,2),[5120,1440]);fs.writeFileSync('test/next06/pano-'+(event||'scene'+(i+1))+'.jpg',Buffer.from(data[2],'base64'));
    if(data[3])fs.writeFileSync(dir+'Raeveoen-panorama.png',Buffer.from(data[3],'base64'));
 }
 assert.deepEqual(errors,[]);console.log('PASS seven 5120 × 1440 illustrations');
}finally{await browser.close()}})().catch(e=>{console.error(String(e.stack).slice(0,430));process.exitCode=1})
