const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../..'));
const preview=process.argv.includes('--preview'),url=require('url').pathToFileURL(path.resolve(preview?'test/next06/dev.html':'../outputs/Raeveoen-06/Raeveoen.html')).href;
(async()=>{
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
try {
 const p=await browser.newPage({viewport:{width:1280,height:720},offline:true}),errors=[];
 p.setDefaultTimeout(7500);p.on('pageerror',err=>errors.push(err.message));
 await p.addInitScript(()=>{const b={schema:6,birth:Date.now()-604800000,offset:7,seconds:215,stories:43,boot:18,castle:37,builds:3,crown:71,shell:135,boat:164,glow:192,letterAt:Date.now()-604800000,next:38};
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
 for(const [width,height] of [[1280,720],[1280,360],[995,420]]){
  await p.setViewportSize({width,height});await p.keyboard.press('1');await p.waitForTimeout(100);
  await p.evaluate(()=>frame(6));
  const xy=await p.evaluate(()=>{
    const c=document.getElementById('stage'),r=c.getBoundingClientRect();
    const scale=state.panorama?Math.max(c.width/2172,c.height/611):c.width/1920;
    const k=scale*(state.panorama?.565625:1),top=state.panorama?(c.height-724*scale)/2+65*scale:0;
    const f=Math.min(r.width/c.width,r.height/c.height);
    return state.pos.map(p=>[p.kind,r.left+r.width/2+(p.x-960)*k*f,r.top+r.height/2+(top+(p.y-.45*p.s*p.ry)*k-c.height/2)*f])
  });
  assert.equal(xy.length,3);for(const [kind,x,y] of xy){
   console.log(width,height,kind,Math.round(x),Math.round(y),await p.evaluate(([x,y])=>[document.elementFromPoint(x,y)?.id,document.querySelector('#stage').width,document.querySelector('#stage').height],[x,y]));await p.mouse.click(x,y);await p.waitForTimeout(230);
   const v=await p.evaluate(k=>{frame(2);return taps.includes(k)},kind);
   assert(v,kind+' at '+width+' x '+height);
   const further=await p.evaluate(k=>{const c=document.querySelector('#stage'),f=Strandspor.paint;let applied=false;
     Strandspor.paint=(c,t,o,n)=>{applied=o.touch[k];f(c,t,o,n)};frame();Strandspor.paint=f;return applied},kind);
   console.log('age',further);assert(further<=.32,'stale click '+kind)
  }
  await p.evaluate(()=>frame(10));await p.screenshot({path:'test/next06/tap-'+height+'.jpg',quality:94});await p.evaluate(()=>frame(53))
 }
 assert.deepEqual(errors,[]);console.log('PASS physical positions of three shore reactions in desktop, panorama and intermediate aspect ratio.');
}finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
