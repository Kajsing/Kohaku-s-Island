'use strict';
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright-core');
const url=require('node:url').pathToFileURL(path.resolve(process.argv[2]||'test/next10/preview.html')).href;
const assert=require('node:assert/strict');
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
 try{
 const errors=[];
 const page=await b.newPage({offline:true,viewport:{width:1440,height:900}});
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message.slice(0,200))});
 page.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const key=k=>page.keyboard.press(k);
 const shot=async n=>page.screenshot({path:path.join(__dirname,n+'.jpg'),quality:93});
 page.setDefaultTimeout(16000);
 await page.goto(url);await page.waitForFunction(()=>window.islandReady);
 console.log(await page.evaluate(()=>[reel.length,moments.length,document.getElementById('chapter').textContent]));
 await key('s');await page.waitForTimeout(500);await shot('settings');
 await page.selectOption('#season','autumn');await key('Escape');
 await key('g');await page.click('#showNew');await shot('gallery');
 await key('Escape');await key('h');await shot('book');await key('Escape');
 await page.goto('about:blank');await page.goto(url+'#studio');await page.waitForFunction(()=>window.islandReady);
 const write=async(f,d)=>fs.writeFileSync(path.join(__dirname,f+'.jpg'),Buffer.from(d.split(',')[1],'base64'));
 for(const width of [1920,2560]){
 await page.setViewportSize({width,height:width===1920?1080:720});
 await page.waitForTimeout(160);
 const output=await page.evaluate(()=>{
  const stage=document.getElementById('stage');
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d');
  const wide=stage.width>1920;canvas.width=1664;canvas.height=1440;
  let m=IslandLife.empty(1700000000000,7);m.seconds=320;
  for(let n=0;n<reel.length;n++)IslandLife.complete(m,n,0,m.birth);
  const W=IslandLife.sample(m,320,m.birth+101*86400000,null,{});Object.assign(W,{rain:0,afterDark:'',awayDays:4});
  const panels=(ids)=>{
   g.fillStyle='#061d31';g.fillRect(0,0,canvas.width,canvas.height);
   ids.forEach(([id,t,s,light],i)=>{
     const world={...W,season:['spring','summer','autumn','winter'][s],wonder:'',event:''};
     illustrate(id,t,139+t,{day:+(light===1),sunset:+(light===2),night:+(light===3),world},0,.3);
     g.drawImage(stage,wide?796:376,wide?300:492,wide?984:1168,wide?404:506,i%2*832,Math.floor(i/2)*360,830,358)
   });return canvas.toDataURL('image/jpeg',.94)
  };
  const rests=moments.slice(-5);
  const a=panels([[0,6],[0,14],[1,8.2],[1,11.7],[2,9],[3,12],[4,10],[4,16]].map(([n,t],i)=>[rests[n].id,t,i%4,i%3+1]));
  const last=reel.slice(90);
  const out=[a,panels(last.slice(0,8).map((r,i)=>[r.id,r.still,i%4,r.tone||1]))];
  if(reel.length===100)out.push(panels([6,14,20,25,11,21,27,32].map((t,i)=>[i<4?98:99,t,i%4,i<4?2:3])));
  return out
 });
 for(const [i,d] of output.entries())await write('stories-'+width+'-'+i,d)
 }
 assert.deepEqual(errors,[]);console.log('PASS browser preview')
 }finally{await b.close()}
})().catch(err=>{console.error(err.stack?.slice(0,800));process.exitCode=1})
