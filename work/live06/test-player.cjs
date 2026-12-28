const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'..'));
const preview=process.argv.includes('--preview'),final=!preview;
const target=require('url').pathToFileURL(path.resolve(preview?'live06/test/preview.html':'../outputs/Raeveoen-06/Dommerpanelet.html')).href;
const main=async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--mute-audio']});
 try{
  const p=await b.newPage({viewport:{width:1440,height:840}}),errors=[];
  p.setDefaultTimeout(7500);
  p.on('pageerror',err=>{errors.push(err.message);console.log(String(err.stack||err.message).slice(0,200))});
  p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  const ready=async()=>await p.waitForSelector('body[data-ready=true]');
  const check=async(sel,count)=>assert.equal(await p.locator(sel).count(),count);
  const shot=async label=>p.screenshot({path:'live06/test/'+label+'.jpg',quality:90});
  await p.goto(target);await ready();
  await shot('opening');await check('#cards article',4);await check('#grid button',51);await check('#chapters button',51);
  await p.click('#memBtn');await check('#trail button',30);await p.locator('#trail button').nth(19).click();await p.click('#play');assert.equal(await p.innerText('#story'),'Sommerfuglen');await p.click('#memBtn');await p.keyboard.press('Escape');
  await p.click('#method');assert(await p.isVisible('#how'));await p.click('#how summary');assert.equal(await p.locator('#how img').evaluate(img=>img.naturalWidth),1054);await p.click('#how summary');await p.keyboard.press('Escape');
  await p.click('#current');await check('.jump',4);await shot('verdict');
  await p.click('#list');assert(await p.isVisible('#catalog'));await shot('grid');
  await p.click('#grid button:nth-child(18)');await p.click('#play');
  assert.equal(await p.innerText('#story'),'Te til to');
  await p.locator('.jump').first().click();await p.waitForFunction(()=>+document.getElementById('progress').value>Math.round(show.stories[11].first+(show.stories[11].notes[0].at-1.6)*30));
  await p.click('#play');await shot('tea');
  await p.click('#rate');assert.equal(await p.textContent('#rate'),'0,5×');await p.click('#rate');await p.click('#rate');
  await p.click('#fit');await p.waitForFunction(()=>document.fullscreenElement);await p.click('#fit');await p.waitForFunction(()=>!document.fullscreenElement);
  await p.click('#begin');assert.equal(await p.innerText('#story'),'Huset, der løb om kap');await p.click('#play');
  await p.keyboard.press('ArrowRight');assert.equal(await p.innerText('#story'),'Banke, banke på');
  await p.keyboard.press('ArrowLeft');await p.click('#play');
  const results=await p.evaluate(()=>{
   const q=s=>document.querySelector(s),seek=q('#progress'),jump=f=>{seek.value=f;seek.dispatchEvent(new Event('input'))};
   const details=[],count={walks:0,judges:0};
   for(const seg of show.segments){
    jump(seg.first);jump(seg.first+1);jump(seg.first+seg.frames-1);
    if(seg.route){if(!q('#number').textContent.includes('Gåtur'))throw Error('Missing walk');count.walks++;continue}
    const record=show.stories[seg.n-1];
    if(q('#story').textContent!==record.title)throw Error('Wrong title '+seg.n);
    for(let i=0;i<4;i++){
     let note=record.notes[i];const el=document.querySelectorAll('article')[i],past=el.querySelector('.old05 p');
     if(el.querySelector('.old06 p').textContent!==record.pilot.notes[i].opinion)throw Error('Pilot history '+seg.n);
     if((past?.textContent??null)!==record.prior[i]||q('#changes p').textContent!==record.change)throw Error('History '+seg.n);
     if((record.episode<=39)!==Boolean(past))throw Error('History index '+seg.n);
     if(document.querySelectorAll('article>p')[i].textContent!==note.opinion)throw Error('Wrong opinion '+seg.n);
     document.querySelectorAll('.jump')[i].click();
     if(Math.abs(+seek.value-seg.first-30*Math.max(0,note.at-2.25))>1)throw Error('Jump target '+seg.n);
     jump(seg.first+Math.round(note.at*30));count.judges++;
    }
    details.push(seg.n)
   }
   for(const f of document.querySelectorAll('#filters button'))if(!f.hidden){
    f.click();if(!document.querySelectorAll('#grid button:not([hidden])').length)throw Error('empty filter')
   }
   return {count,scenes:details.length}
  });
  assert.deepEqual(results,{count:{walks:49,judges:204},scenes:51});console.log(results);
  await p.click('#overview');
  for(const [width,height] of [[1920,1080],[2560,720],[1280,720],[1060,730],[820,1180],[400,800],[360,740],[320,640]]){
   await p.setViewportSize({width,height});
   const overflow=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
   if(overflow)errors.push('horizontal overflow '+width);if(width===400)await shot('mobile');
   await p.click('#list');await p.keyboard.press('Escape')
  }
  await p.goto(target+'#42');await p.reload();await ready();assert.equal(await p.innerText('#story'),'Skyggeteater ved templet');
  assert.deepEqual(errors,[]);console.log('PASS 51, 204 time clicks, reset, controls, fullscreen, eight viewport sizes, filters and offline.');
 }finally{await b.close()}
};
main().catch(e=>{console.error(String(e.stack).slice(0,380));process.exitCode=1})
