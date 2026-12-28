// Play the delivered HTML, first frame to last, in a clean Edge session.
// Only the two public controls are used. Observe the slider, chapters,
// captions, clock and document visibility at the browser's own refreshes.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{chromium}=require('playwright-core');
process.chdir(path.join(__dirname,'..'));
const pg=require('./program.json'),url=require('node:url').pathToFileURL(path.resolve('../outputs/Raeveoen-06/Dommerpanelet.html')).href;
const source=fs.readFileSync('live06/long.srt','utf8').trim().replace(/\r/g,'');
const cues=source.split(/\n{2,}/).map(item=>{
 const [key,time,...rows]=item.split('\n'),[a,b]=time.split(' --> ').map(s=>Date.parse('1970-01-01T'+s.replace(',','.')+'Z'));
 return {key:Number(key),a,b,line:rows.join('\n')}
});
const prefix='live06/test/natural',write=(k,v)=>fs.writeFileSync(prefix+'-'+k+'.json',JSON.stringify(v,null,2));
const errors=[];
(async()=>{
 const b=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--mute-audio']});
 try{
  const p=await b.newPage({offline:true,viewport:{width:1366,height:768}});
  p.on('pageerror',err=>errors.push(err.message.slice(0,200)));
  p.on('request',req=>{if(/^https?:/.test(req.url()))errors.push(req.url())});
  await p.goto(url);await p.waitForSelector('body[data-ready=true]');await p.selectOption('#texts','3');
  const startUTC=new Date().toISOString();
  await p.evaluate(({cues,pg})=>{
   const q=s=>document.querySelector(s),bar=q('#progress'),label=q('#caption'),button=q('#play');
   const r=window.playLog={start:performance.now(),count:0,skips:0,longestJump:0,n:0,walks:0,notes:[],wrong:0,hidden:0,back:0,done:false};
   let previous=-1,expected=0,cut=0,lastCue=0;
   const refresh=()=>{
     const k=+bar.value;
     if(previous!==k){
       if(k<previous)r.back++;
       if(k>previous+1){r.skips+=k-previous-1;r.longestJump=Math.max(r.longestJump,k-previous-1)}
       previous=k;r.count++;
       if(document.hidden)r.hidden++;
       const time=Math.round(k*1000/30);
       while(cues[expected]?.b<=time)expected++;
       const cue=cues[expected]?.a<=time?cues[expected]:null;
       if((cue?.line||'')!==label.textContent||label.hidden!==!cue)r.wrong++;
       if(cue&&cue.key!==lastCue){r.notes.push(cue.key);lastCue=cue.key}
       if(pg[cut]?.first<=k){
         const record=pg[cut];
         if(record.route)r.walks++;
         else{
           r.n++;
           if(record.n!==r.n||q('#story').textContent!==record.title)r.wrong++
         }
         cut++
       }
       r.f=k;r.sec=(performance.now()-r.start)/1000;
       if(k===+bar.max&&button.getAttribute('aria-label')==='Afspil'){r.done=true;return}
     }
     requestAnimationFrame(refresh)
   };
   q('#begin').click();
   refresh();
  },{cues,pg:pg.segments.map(s=>({first:s.first,n:s.n,title:s.title,route:!!s.route}))});
  console.log('Edge real time',startUTC,cues.length,'captions',pg.total,'frames');
  const end=Date.now()+(pg.seconds+25)*1000;
  let r;
  do{
    r=await p.evaluate(()=>window.playLog);
    write('last',{startUTC,utc:new Date().toISOString(),errors,...r});
    if(r.done)break;
    assert(Date.now()<end,'playback stalled');
    await p.waitForTimeout(Math.min(20000,Math.max(800,(pg.seconds-r.sec)*1000)))
  }while(true);
  assert.equal(r.wrong,0);assert.equal(r.back,0);assert.equal(r.hidden,0);
  assert.equal(r.n,51);assert.equal(r.walks,49);
  assert.equal(r.skips+r.count,pg.total);assert(Math.abs(r.sec-pg.seconds)<1.2);
  assert.deepEqual(r.notes,cues.map(c=>c.key));
  assert.deepEqual(errors,[]);
  write('pass',{startUTC,ended:new Date().toISOString(),...r,errors});
  console.log('PASS',JSON.stringify({...r,notes:r.notes.length}));
 }finally{await b.close()}
})().catch(err=>{console.error(String(err.stack||err).slice(0,500));process.exitCode=1})
