const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'../..'));
const preview=process.argv.includes('--preview'),url=require('node:url').pathToFileURL(path.resolve(preview?'live08/test/preview.html':'../outputs/Raeveoen-08/Dommerpanelet.html')).href;
const dest='test/next08/';
const program=JSON.parse(fs.readFileSync('live08/program.json','utf8'));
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
 const info=await pg.evaluate(()=>[show.stories.length,show.judges.length,show.segments.length,show.tracks.map(a=>a.length),show.trail.map(a=>a[0])]);
 console.log(info);assert.deepEqual(info.slice(0,3),[90,6,178]);
 assert.equal(await pg.locator('#cards article').count(),6);
 assert.equal(await pg.locator('#texts option').count(),7);
 assert.equal(await pg.locator('#cards h3').last().textContent(),'Øens sammenhæng');
 const stats=await pg.evaluate(()=>({
  preview:show.preview,total:show.total,fps:show.fps,
  dates:show.stories.filter((r,i,a)=>i&&r.day!==a[i-1].day).map(r=>[r.n,r.day]),
  prior:show.stories.every(r=>r.prior.every((p,i)=>!!p===(r.n>20&&i!==5))),
  finale:show.stories[17].episode,bonus:show.stories.filter(r=>r.bonus).map(r=>[r.n,r.book.seconds]),
  newReef:show.stories.filter(r=>r.n<=20&&!r.episode).length,
  votes:show.stories.flatMap(r=>r.notes).filter(n=>n.grade).length,
  missing:show.stories.flatMap(r=>r.notes).filter(n=>!n.grade&&n.at!==null).length,
  finalCount:show.judges.flatMap(j=>j.grades).reduce((a,b)=>a+b,0),
  sheetCount:document.querySelectorAll('#how img').length
 }));
 assert.equal(stats.preview,preview);assert.equal(stats.total,program.total);assert.equal(stats.fps,30);
 assert.deepEqual(stats.dates,[[6,1],[12,2],[20,3],[26,4],[32,5],[89,9]]);
 assert(stats.prior);assert.equal(stats.finale,75);assert.equal(stats.newReef,5);assert.equal(stats.bonus[0][1],17997);
 assert.deepEqual(stats.bonus.map(x=>x[0]),[89,90]);
 assert.equal(stats.votes,stats.finalCount);assert.equal(stats.missing,0);
 if(!preview){assert(info[3].every(n=>n>=90));assert.equal(stats.votes,540);assert.equal(stats.sheetCount,3)}
 assert.equal(await pg.locator('#story').textContent(),'Bobleekspeditionen');
 assert.match(await pg.locator('#conditions').textContent(),/Under vandet/);
 assert.equal(await pg.locator('#chapters button').count(),90);
 assert.equal(await pg.locator('#grid b').count(),540);
 assert(!/undefined|null|NaN/.test(await pg.locator('body').innerText()));
 await pg.screenshot({path:dest+'jury.jpg'});
 await pg.focus('#chapters button[aria-current=true]');await key('ArrowRight');
 assert.match(await pg.locator('#story').textContent(),/Søhestens vals/);
 assert.equal(await pg.evaluate(()=>document.activeElement?.getAttribute('aria-current')),'true');
 await key('ArrowLeft');await pg.click('#island');
 await pg.click('#reefStart');assert.equal(await pg.locator('#grid button:visible').count(),20);await key('Escape');
 await pg.click('#current');assert.equal(await pg.locator('.jump').count(),6);
 assert.equal(await pg.locator('article .prior').count(),0);
 await pg.click('#list');assert.equal(await pg.locator('#grid button').count(),90);
 await pg.locator('#filters button').filter({hasText:'På revet'}).click();assert.equal(await pg.locator('#grid button:visible').count(),20);
 await pg.locator('#filters button').filter({hasText:'Mellemspil'}).click();assert.equal(await pg.locator('#grid button:visible').count(),15);
 await pg.locator('#filters button').filter({hasText:'Nye historier'}).click();assert.equal(await pg.locator('#grid button:visible').count(),15);
 await pg.locator('#grid button').nth(2).click();await pg.waitForTimeout(100);
 await pg.click('#pairBtn');await pg.click('#pairLens');
 await pg.locator('#pairRoles button').last().click();assert.equal(await pg.locator('#pairRoles button').count(),6);
 await pg.locator('#pairSeek').evaluate(el=>{el.value=470;el.dispatchEvent(new Event('input'))});
 await pg.screenshot({path:dest+'pair.jpg'});
 await pg.evaluate(()=>{
   const c=document.querySelector('#pairChoice'),s=document.querySelector('#pairSeek');
   for(let i=0;i<90;i++){
     c.value=i;c.dispatchEvent(new Event('change'));
     const r=show.stories[i];
     if(+s.max!==r.frames+r.arrival-1)throw Error('Paired duration '+r.n);
     for(const m of [.53,.982]){
       s.value=m*+s.max;s.dispatchEvent(new Event('input'));
       for(const id of ['oldStage','newStage']){
         if(+document.getElementById(id).dataset.frame!==r.first+Number(s.value))throw Error('Paired frame '+r.n)
       }
     }
   }
 });
 assert.deepEqual(errors,[]);await key('Escape');
 await pg.click('#method');const widths=await pg.locator('#how img').evaluateAll(imgs=>imgs.map(im=>im.naturalWidth));
 assert.deepEqual(widths,Array(stats.sheetCount).fill(1440));
 assert.equal(await pg.locator('#how details').count(),3);
 if(widths.length){
   const section=pg.locator('#how details:has(img)').first();
   await section.locator('summary').click();await section.locator('.sheet button').click();
   assert.equal(await section.locator('img').evaluate(el=>el.clientWidth),1440);
   await section.locator('.sampleActions button').click();
   assert.equal(await pg.locator('#how').isVisible(),false)
 }else await key('Escape');
 await pg.click('#memBtn');assert.equal(await pg.locator('#trail>div').count(),17);
 await pg.locator('#trail button').nth(1).click();await pg.waitForTimeout(150);
 const observed=await pg.evaluate(()=>{
   const points=[['Stjerneræven',72,8],['Lysgopler',87,1.7],['Stjernehvaler',89,11.1],['Nordlys',12,6],['Stjerneskud',26,5],['Hvaler',39,7]];
   const el=document.querySelector('#progress');
   return points.flatMap(([label,n,t])=>{
     el.value=show.stories[n-1].first+Math.round(t*show.fps);el.dispatchEvent(new Event('input'));
     const now=document.querySelector('#conditions').textContent;
     return now.includes(label)?[]:[[label,n,t,now]]
   })
 });
 assert.deepEqual(observed,[]);
 await pg.evaluate(()=>document.querySelectorAll('#chapters button')[20].click());
 assert.equal(await pg.locator('article .prior').count(),5);
 assert.equal(await pg.locator('article .prior summary').first().textContent(),'Dom fra 0.7');
 await pg.evaluate(()=>document.querySelectorAll('#chapters button')[88].click());
 assert.match(await pg.locator('#number').textContent(),/89 af 90 · Ni døgn senere/);
 if(!preview){
  for(let i=0;i<6;i++){
    await pg.selectOption('#texts',String(i));
    assert(await pg.evaluate(i=>{
      const c=show.tracks[i][0],el=document.querySelector('#progress');
      el.value=(c[0]+c[1])*.015;el.dispatchEvent(new Event('input'));
      return document.querySelector('#caption').textContent===c[2]
    },i))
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
          assert.equal(await sheet.locator('img').evaluate(el=>el.clientWidth),1440)
        }
        assert(await modal.evaluate(d=>d.clientWidth===d.scrollWidth),button);
        await key('Escape')
      }
    }
 }
 assert.deepEqual(errors,[]);console.log('PASS 90 paired chapters, zoom, profiles, calendar, mobile and timeline.',stats.votes,'votes,',stats.sheetCount,'sheets,',info[3].filter(Boolean).length,'subtitle tracks.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e.stack.slice(0,650));process.exitCode=1})
