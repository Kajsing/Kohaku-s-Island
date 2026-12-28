const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../..'));
const preview=process.argv.includes('--preview'),url=require('url').pathToFileURL(path.resolve(preview?'night06/candidate/Raeveoen.html':'../outputs/Raeveoen-06/Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try {
 const p=await browser.newPage({viewport:{width:1280,height:720},offline:true}),errors=[];
 p.setDefaultTimeout(7500);p.on('pageerror',err=>errors.push(err.message));
 await p.addInitScript(()=>{const b={schema:6,birth:Date.now()-604800000,offset:7,seconds:104,stories:43,boot:18,castle:37,builds:3,crown:71,shell:102,boat:55,glow:92,letterAt:Date.now()-604800000,next:0};
   localStorage.setItem('raeveoen.island.06',JSON.stringify(b));
   const native=requestAnimationFrame;window.requestAnimationFrame=fn=>fn.name==='tick'?(window.advance=fn,1):native(fn);
 });
 await p.goto(url);await p.waitForFunction(()=>window.islandReady);
 await p.evaluate(()=>{let now=performance.now();const f=Strandspor.paint;
   window.anim={};window.taps=[];window.frame=(n=1)=>{while(n-->0)advance(now+=100)};
   Strandspor.paint=(c,t,o,id)=>{
     const pos=Strandspor.positions(o.world,id,o.trip,o.actorScale);
     window.state={pos,scale:o.actorScale,panorama:o.panorama};
     window.taps=Object.keys(o.touch||{});f(c,t,o,id)
   };
   frame(11)
 });
 const sizes=[[1280,720],[1280,640],[1280,625],[1220,600],[1100,540],[1024,550],[1024,600],[1100,600],[1366,668],[1440,720],[1600,800],[1920,960],[1920,1080],[2048,1000],[3440,1440],[5120,1440],[320,520],[360,720],[840,380],[995,420],[1248,608],[1700,814]];
 for(const [width,height] of sizes){
  await p.setViewportSize({width,height});await p.mouse.move(20,25);await p.waitForTimeout(330);
  await p.evaluate(()=>frame());
  const xy=await p.evaluate(()=>{
    const c=document.getElementById('stage'),r=c.getBoundingClientRect();
    const scale=state.panorama?Math.max(c.width/2172,c.height/611):c.width/1920;
    const k=scale*(state.panorama?.565625:1),top=state.panorama?(c.height-724*scale)/2+65*scale:0;
    const f=Math.min(r.width/c.width,r.height/c.height);
    return state.pos.map(p=>[p.kind,r.left+r.width/2+(p.x-960)*k*f,r.top+r.height/2+(top+(p.y-.45*p.s*p.ry)*k-c.height/2)*f])
  });
  assert.equal(xy.length,3);for(const [kind,x,y] of xy){
    const target=await p.evaluate(([x,y])=>document.elementFromPoint(x,y)?.id,[x,y]);
    assert.equal(target,'stage',JSON.stringify({kind,x,y,target,width,height}))
  }
  if(width===1280&&height===640)await p.screenshot({path:'test/next06/tide-position.jpg',quality:92})
 }
 assert.deepEqual(errors,[]);console.log('PASS three tide positions with visible controls at '+sizes.length+' widths and heights.');
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
