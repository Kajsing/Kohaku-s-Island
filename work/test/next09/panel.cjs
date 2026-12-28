const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'../..'));
const preview=process.argv.includes('--preview'),url=require('node:url').pathToFileURL(path.resolve(preview?'live09/test/preview.html':'../outputs/Raeveoen-09/Dommerpanelet.html')).href;
const dest='test/next09/';
const program=JSON.parse(fs.readFileSync('live09/program.json','utf8'));
(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
 const errors=[];
 try{
 const pg=await browser.newPage({viewport:{width:1600,height:940}});
 pg.setDefaultTimeout(18000);
 pg.on('pageerror',e=>{errors.push(e.message);console.error(e.stack.slice(0,320))});
 pg.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
 const key=k=>pg.keyboard.press(k),ready=async()=>pg.waitForFunction(()=>document.body.dataset.ready==='true');
 await pg.goto(url);await ready();
 const info=await pg.evaluate(()=>[show.stories.length,show.judges.length,earlierCut.length,show.tracks.concat(show.secondTracks).map(a=>a.length),show.trail.map(a=>a[0])]);
 console.log(info);assert.deepEqual(info.slice(0,3),[121,7,229]);
 assert.equal(await pg.locator('#cards article').count(),7);
 assert.equal(await pg.locator('#texts option').count(),8);
 assert.equal(await pg.locator('#cards h3').last().textContent(),'Fortælleren');
 const stats=await pg.evaluate(()=>({
  preview:show.preview,total:show.total,fps:show.fps,
  dates:show.stories.filter((r,i,a)=>i&&r.day!==a[i-1].day).map(r=>[r.n,r.day]),
  prior:show.stories.every(r=>r.prior.every((p,i)=>!!p===(r.n>20&&r.n<=110&&i!==6))),
  finale:show.stories[15].episode,bonus:show.stories.filter(r=>r.bonus).map(r=>[r.n,r.book.seconds]),
  newReef:show.stories.filter(r=>r.n<=20&&!r.episode).length,
  votes:show.stories.flatMap(r=>r.notes.concat(r.again.notes)).filter(n=>n.grade).length,
  missing:show.stories.flatMap(r=>r.notes.concat(r.again.notes)).filter(n=>!n.grade&&n.at!==null).length,
  finalCount:show.judges.concat(show.second).flatMap(j=>j.grades).reduce((a,b)=>a+b,0),
  sheetCount:document.querySelectorAll('#how img').length
 }));
 assert.equal(stats.preview,preview);assert.equal(stats.total,program.total);assert.equal(stats.fps,30);
 assert.deepEqual(stats.dates,[[4,1],[7,2],[11,3],[16,5],[26,6],[32,7],[40,8],[46,9],[52,10],[109,14],[111,17]]);
 assert(stats.prior);assert.equal(stats.finale,90);assert.equal(stats.newReef,5);assert.equal(stats.bonus[0][1],17997);
 assert.deepEqual(stats.bonus.map(x=>x[0]),[109,110,111,112,113,114,115,116,117,118,119,120,121]);
 assert.equal(stats.votes,stats.finalCount);assert.equal(stats.missing,0);
 if(!preview){assert(info[3].every(n=>n>=121));assert.equal(stats.votes,1694);assert.equal(stats.sheetCount,6)}
 assert.equal(await pg.locator('#story').textContent(),'Diskotek i morild');
 assert.match(await pg.locator('#conditions').textContent(),/Nat/);
 assert.equal(await pg.locator('#chapters button').count(),121);
 assert.equal(await pg.locator('#grid b').count(),847);
 assert(!/undefined|null|NaN/.test(await pg.locator('body').innerText()));
 await pg.screenshot({path:dest+'jury.jpg'});
 await pg.focus('#chapters button[aria-current=true]');await key('ArrowRight');
 assert.match(await pg.locator('#story').textContent(),/Kanis hemmelige kongerige/);
 assert.equal(await pg.evaluate(()=>document.activeElement?.getAttribute('aria-current')),'true');
 await key('ArrowLeft');await pg.click('#island');
 await pg.click('#reefStart');assert.equal(await pg.locator('#grid button:visible').count(),20);await key('Escape');
 await pg.click('#current');assert.equal(await pg.locator('.jump').count(),7);
 assert.equal(await pg.locator('article .prior').count(),0);
 await pg.click('#habits');assert.equal(await pg.locator('#grid button:visible').count(),9);assert.equal(await pg.locator('#grid h5:visible').count(),1);await key('Escape');
 await pg.click('#lastTwo');assert.equal(await pg.locator('#grid button:visible').count(),2);await key('Escape');
 await pg.click('#list');assert.equal(await pg.locator('#grid button').count(),121);
 await pg.locator('#filters button').filter({hasText:'På revet'}).click();assert.equal(await pg.locator('#grid button:visible').count(),20);
 await pg.locator('#filters button').filter({hasText:'Mellemspil'}).click();assert.equal(await pg.locator('#grid button:visible').count(),20);
 await pg.locator('#filters button').filter({hasText:'Nye historier'}).click();assert.equal(await pg.locator('#grid button:visible').count(),15);
 await pg.locator('#grid button').nth(2).click();await pg.waitForTimeout(100);
 await pg.click('#island');
 for(const round of [0,1]){
  await pg.locator('#roundBar button').nth(round).click();
  assert(await pg.evaluate(round=>[...document.querySelectorAll('article')].every((item,i)=>{
     const n=show.stories[2],note=(round?n.again:n).notes[i];
     return item.querySelector('p').textContent===note.opinion&&item.querySelector('.grade').dataset.level===(note.grade||'pending')
  }),round))
 }
 await pg.locator('article .pairJump').first().click();assert.equal(await pg.locator('#pairLens').getAttribute('aria-pressed'),'true');
 assert(await pg.evaluate(()=>[...document.querySelectorAll('#pairOpinions p')].every((p,i)=>p.textContent===(i?show.stories[2].again:show.stories[2]).notes[0].opinion)));
 await key('Escape');
 await pg.click('#pairBtn');await pg.click('#pairLens');
 await pg.locator('#pairRoles button').last().click();assert.equal(await pg.locator('#pairRoles button').count(),7);
 await pg.locator('#pairSeek').evaluate(el=>{el.value=470;el.dispatchEvent(new Event('input'))});
 await pg.screenshot({path:dest+'pair.jpg'});
 await pg.evaluate(()=>{
   const c=document.querySelector('#pairChoice'),s=document.querySelector('#pairSeek');
   for(let i=0;i<121;i++){
     c.value=i;c.dispatchEvent(new Event('change'));
     const r=show.stories[i];
     if(+s.max!==r.frames+Math.max(r.arrival,r.again.arrival)-1)throw Error('Paired duration '+r.n);
     for(const m of [.53,.982]){
       s.value=m*+s.max;s.dispatchEvent(new Event('input'));
       for(const id of ['oldStage','newStage']){
         const p=id==='oldStage'?r:r.again;
         if(+document.getElementById(id).dataset.frame!==p.first+Math.min(Number(s.value),r.frames+p.arrival-1))throw Error('Paired frame '+r.n)
       }
     }
   }
 });
 assert.deepEqual(errors,[]);await key('Escape');
 await pg.click('#method');const widths=await pg.locator('#how img').evaluateAll(imgs=>imgs.map(im=>im.naturalWidth));
 assert.deepEqual(widths,Array(stats.sheetCount).fill(1920));
 assert.equal(await pg.locator('#how details').count(),3);
 if(widths.length){
   const section=pg.locator('#how details:has(img)').first();
   await section.locator('summary').click();await section.locator('.sheet button:visible').click();
   assert.equal(await section.locator('img:visible').evaluate(el=>el.clientWidth),1920);
   if(await section.locator('[data-sheet]').count()){
    await section.locator('[data-sheet]').last().click();
    assert.equal(await section.locator('.sample:visible').getAttribute('data-version'),'1');
    assert.equal(await section.locator('img:visible').evaluate(el=>el.clientWidth),1920)
   }
   await section.locator('.sampleActions button:visible').click();
   assert.equal(await pg.locator('#how').isVisible(),false)
 }else await key('Escape');
 await pg.locator('#roundBar button').first().click();
 await pg.click('#memBtn');assert.equal(await pg.locator('#trail>div').count(),24);
 await pg.locator('#trail button').nth(1).click();await pg.waitForTimeout(150);
 const observed=await pg.evaluate(()=>{
   const points=[['Stjerneræven',99,1],['Lysgopler',84,16],['Stjernehvaler',109,11.1],['Nordlys',26,6],['Stjerneskud',32,5],['Hvaler',59,7],['Under vandet',33,11]];
   const el=document.querySelector('#progress');
   return points.flatMap(([label,n,t])=>{
     el.value=show.stories[n-1].first+Math.round(t*show.fps);el.dispatchEvent(new Event('input'));
     const now=document.querySelector('#conditions').textContent;
     return now.includes(label)?[]:[[label,n,t,now]]
   })
 });
 assert.deepEqual(observed,[]);
 await pg.evaluate(()=>document.querySelectorAll('#chapters button')[20].click());
 assert.equal(await pg.locator('article .prior').count(),6);
 assert.equal(await pg.locator('article .prior summary').first().textContent(),'Dom fra 0.8');
 await pg.evaluate(()=>document.querySelectorAll('#chapters button')[110].click());
 assert.match(await pg.locator('#number').textContent(),/111 af 121 · 17 døgn senere/);
 if(!preview){
  assert.deepEqual(await pg.locator('#movieLinks a').evaluateAll(a=>a.map(v=>v.getAttribute('href'))),['Visningen.mp4','Gensynet.mp4']);
  for(const round of [0,1]){
    await pg.locator('#roundBar button').nth(round).click();
    for(let i=0;i<7;i++){
      await pg.selectOption('#texts',String(i));
      assert(await pg.evaluate(([i,round])=>{
        const cues=(round?show.secondTracks:show.tracks)[i],el=document.querySelector('#progress');
        return [cues[0],cues.at(-1),cues[Math.floor(cues.length/2)]].every(c=>{
          el.value=(c[0]+c[1])*.015;el.dispatchEvent(new Event('input'));
          return document.querySelector('#caption').textContent===c[2]
        })
      },[i,round]))
    }
  }
 }
 for(const width of [320,390,760,1400]){
    await pg.setViewportSize({width,height:width>500?840:690});await pg.waitForTimeout(160);
    const check=await pg.evaluate(()=>[innerWidth,document.documentElement.scrollWidth]);
    console.log(width,check);if(width===320)await pg.screenshot({path:dest+'jury-phone.jpg'});assert(check[1]-check[0]<4);
    if(width===320){
      for(const button of ['#list','#method','#memBtn','#pairBtn']){
        await pg.click(button);
        const modal=pg.locator('dialog[open]');
        if(button==='#method'&&widths.length){
          const sheet=modal.locator('details:has(img)').first();
          if(!await sheet.evaluate(d=>d.open))await sheet.locator('summary').click();
          assert.equal(await sheet.locator('img:visible').evaluate(el=>el.clientWidth),1920)
        }
        assert(await modal.evaluate(d=>d.clientWidth===d.scrollWidth),button);
        await key('Escape')
      }
    }
 }
 assert.deepEqual(errors,[]);console.log('PASS 121 paired chapters, zoom, profiles, calendar, mobile and timeline.',stats.votes,'votes,',stats.sheetCount,'sheets,',info[3].filter(Boolean).length,'subtitle tracks.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,650));process.exitCode=1})
