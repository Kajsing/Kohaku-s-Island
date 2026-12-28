'use strict';
const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const out=path.resolve(__dirname,'../../../outputs/Raeveoen-09');
const url=pathToFileURL(path.join(out,'Raeveoen.html')).href+'#studio';
const file=path.join(out,'Raeveoen-panorama.png');
const shots=[
  [76,11.44,3],[77,12.41,3],[78,13.07,3],[79,14.95,3],[80,21.02,3],
  [81,14.18,3],[82,12.99,3],[83,13.15,3],[84,12.54,3],[85,14.46,3],
  [86,12.18,2],[87,16.33,1],[88,15.77,1],[89,10.77,1],[90,26.18,1],
  [106,10.44,1],[107,16.45,2],[108,11.21,1],[109,13.54,1],[110,10.5,3]
];
const cover='82-12.99';
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,
   args:['--mute-audio','--disable-background-networking','--host-resolver-rules=MAP * ~NOTFOUND']});
 try{
  const page=await browser.newPage({offline:true,serviceWorkers:'block',viewport:{width:5120,height:1440}}),errors=[];
  page.on('pageerror',e=>errors.push(String(e.message)));page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  await page.goto(url);await page.waitForFunction(()=>window.islandReady);
  let png=null;
  for(const [number,age,tone] of shots){
    const tag=number+'-'+age;
    const data=await page.evaluate(([number,age,tone,chosen])=>{
      const book=IslandLife.empty(1700000000000,7);
      for(let i=45;i<90;i++)IslandLife.complete(book,i,0,book.birth);
      book.boot=20;book.crown=63;book.seconds=432+age;
      const world=IslandLife.sample(book,book.seconds,book.birth+6*86400000);
      Object.assign(world,{afterDark:'',rain:0,event:'',phase:0});
      illustrate(number-1,age,90.3,{day:+(tone===1),sunset:+(tone===2),night:+(tone===3),world},0,.3);
      const c=document.getElementById('stage');
      const d=document.createElement('canvas');d.width=1536;d.height=432;
      d.getContext('2d').drawImage(c,0,0,d.width,d.height);
      return {dims:[c.width,c.height],state:[world.friends,world.reef,world.seats,world.nightbook,world.home],
        small:d.toDataURL('image/jpeg',.95).split(',')[1],full:chosen?c.toDataURL().split(',')[1]:null};
    },[number,age,tone,tag===cover]);
    assert.deepEqual(data.dims,[5120,1440]);assert.deepEqual(data.state,[32767,32767,3,32767,5]);
    fs.writeFileSync(path.join(__dirname,'pano-scene'+tag+'.jpg'),Buffer.from(data.small,'base64'));
    if(data.full)png=Buffer.from(data.full,'base64');
  }
  assert.deepEqual(errors,[]);
  assert(png&&png.length>1000000);assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[5120,1440]);
  fs.writeFileSync(file,png);assert(fs.readFileSync(file).equals(png));
  console.log('PASS',shots.length,'5120 × 1440 illustrations. Cover',cover,png.length,'bytes');
 }finally{await browser.close()}
})().catch(e=>{console.error(String(e.stack).slice(0,800));process.exitCode=1})
