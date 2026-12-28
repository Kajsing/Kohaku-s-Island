const {chromium}=require('playwright-core'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const preview=process.argv.includes('--preview');
const url=file=>require('node:url').pathToFileURL(path.resolve(file)).href;
const target=url(preview?'live06/test/preview.html':'../outputs/Raeveoen-06/Dommerpanelet.html');
const errors=[];
async function check(browser,edge){
 const p=await browser.newPage({offline:true,viewport:{width:1540,height:940}});
 p.setDefaultTimeout(7500);
 p.on('pageerror',err=>errors.push(String(err.stack||err).slice(0,200)));
 p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const shot=name=>edge?p.screenshot({path:'live06/test/cc-'+name+'.jpg',quality:92}):null;
 await p.goto(target);await p.waitForSelector('body[data-ready=true]');
 const cc=p.locator('#texts'),label=p.locator('#caption');
 assert.equal(await cc.inputValue(),'-1');assert.equal(await label.isVisible(),false);
 assert.equal(await cc.locator('option').count(),5);
 await p.keyboard.press('c');assert.equal(await cc.inputValue(),'0');
 await p.keyboard.press('c');assert.equal(await cc.inputValue(),'-1');
 await cc.selectOption('2');
 const counts=await p.evaluate(()=>{
   const input=document.querySelector('#texts'),visible=document.querySelector('#caption');
   const seek=document.querySelector('#progress');
   let run=0,frames=0;
   for(const [j,track] of show.tracks.entries()){
     input.value=j;input.dispatchEvent(new Event('change'));
     const check=(f,expected)=>{
        seek.value=f;seek.dispatchEvent(new Event('input'));
        if(visible.hidden!==!expected||visible.textContent!==expected)throw Error('wrong text '+j+' '+f);
        frames++
     };
     const beginning=ms=>Math.ceil((ms-.5)*.03);
     for(const [i,row] of track.entries()){
        const before=beginning(row[0])-1,end=beginning(row[1]);
        check(before,track[i-1]?.[1]===row[0]?track[i-1][2]:'');
        check(before+1,row[2]);
        check(end-1,row[2]);
        check(end,track[i+1]?.[0]===row[1]?track[i+1][2]:'');
        run++
     }
   }
   return {run,frames}
 });
 assert.equal(counts.run,627);console.log(edge?'Edge':'Chrome',counts);
 const seek=async (n,which,offset=0)=>p.evaluate(([n,which,offset])=>{
   const select=document.querySelector('#texts'),progress=document.querySelector('#progress');
   const s=show.stories[n-1];
   const cue=show.tracks[which].filter(c=>c[0]>=s.first/30*1000)[offset];
   select.value=String(which);select.dispatchEvent(new Event('change'));
   progress.value=Math.round((cue[0]+cue[1])*.015);progress.dispatchEvent(new Event('input'));
   const node=document.querySelector('#caption');if(node.hidden||node.textContent!==cue[2])throw Error('Seek mismatch');
   return cue[2]
 },[n,which,offset]);
 const note=await seek(5,2,1);await shot('reply');
 await label.click();assert(await label.evaluate(el=>el.classList.contains('low')));
 await p.keyboard.press('c');assert(!await label.isVisible());
 await p.keyboard.press('c');assert.equal(await cc.inputValue(),'2');assert.equal(await label.textContent(),note);
 await p.click('#fit');await p.waitForFunction(()=>document.fullscreenElement);
 const fit=async()=>p.evaluate(()=>{
   const q=s=>document.querySelector(s),box=el=>el.getBoundingClientRect();
   const area=box(q('#movieFrame')),bar=box(q('.transport')),l=box(q('#caption')),cc=box(q('#cc'));
   if(l.x<area.x-.1||l.y<area.y-.1||l.right>area.right+.1||l.bottom>area.bottom+.1||bar.y<area.bottom-.5||
     cc.x<bar.x||cc.right>bar.right||q('#screen').scrollWidth>q('#screen').clientWidth+1||
     document.documentElement.scrollWidth>innerWidth+1)return {area,bar,l,cc};
   return null
 });
 assert.deepEqual(await fit(),null);
 await p.keyboard.press('c');assert(!await label.isVisible());await p.keyboard.press('c');
 await label.click();await shot('fullscreen');
 await p.click('#fit');await p.waitForFunction(()=>!document.fullscreenElement);
 for(const [w,h] of [[320,680],[360,680],[390,824],[760,400],[1024,768],[1600,450],[1440,840],[2560,720]]){
   await p.setViewportSize({width:w,height:h});await p.waitForTimeout(100);
   for(let j=0;j<4;j++){
     await seek(19,j);
     assert.deepEqual(await fit(),null);
     if(w===360&&j===0)await shot('phone')
   }
 }
 await p.setViewportSize({width:1410,height:900});await seek(42,1);
 await p.click('#rate');await p.click('#play');
 const f=+await p.inputValue('#progress');
 await p.waitForFunction(f=>+document.querySelector('#progress').value>f+5,f);
 assert(await label.isVisible());await p.click('#play');
 await p.click('#list');await p.keyboard.press('c');await p.keyboard.press('Escape');
 assert.equal(await cc.inputValue(),'1');
 await cc.selectOption('-1');assert(!(await label.isVisible()));await p.close()
}
(async()=>{
 for(const [key,executablePath] of ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe'].entries()){
   const browser=await chromium.launch({executablePath,headless:true,args:['--mute-audio']});
   try {await check(browser,key===0)}finally{await browser.close()}
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 4 subtitle tracks, 627 captions, 2508 boundary frames, seeking, half-speed, fullscreen, eight screen sizes, Edge and Chrome.')
})().catch(err=>{console.error(String(err.stack||err).slice(0,980),errors);process.exitCode=1})
