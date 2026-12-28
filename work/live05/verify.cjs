const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const get=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),read=f=>JSON.parse(get(f));
const pg=read('live05/program.json'),path0='live05/frames/';
const live=process.argv.includes('--live'),start=read(path0+'start.json'),events=get(path0+'events.jsonl').split(/\r?\n/).map(x=>JSON.parse(x));
const cast=['art','motion','audience','long'];
const sum=x=>x.reduce((p,n)=>p+n,0),quantile=(x,q)=>x.slice().sort((a,b)=>a-b)[Math.min(x.length-1,Math.floor(q*x.length))];
const program=pg.segments.filter(k=>!k.route);
let report={reviews:0,sha:pg.sha,agents:{},started:start.started,live,groups:events.length,fps:pg.fps,frames:events.at(-1).index,skewMs:events.at(-1).delta};
assert.equal(pg.sha,start.sha);assert.equal(program.length,45);assert.equal(pg.total,33932);
assert.equal(program.filter(r=>r.episode).length,39);assert.equal(program.filter(r=>!r.episode).length,6);
assert.equal(program.filter(r=>r.bonus).length,2);assert.equal(program.filter(r=>r.bonus)[0].book.seconds,17997);
assert.equal(sum(program.filter(r=>r.episode).map(s=>s.frames)),891*pg.fps);assert.equal(pg.groups.length,202);
const replayDir='live05/replay/',replayRows=fs.existsSync(replayDir+'events.jsonl')?get(replayDir+'events.jsonl').split(/\r?\n/).map(x=>JSON.parse(x)):[];
if(!live){
  const replay=read(replayDir+'end.json');
  assert.equal(replay.index,pg.total);assert.equal(replay.code,0);assert.equal(replay.sha,pg.sha);
  assert.equal(replayRows.length,pg.groups.length);assert(Math.abs(replay.elapsed-pg.seconds)<3);
  assert(new Date(replay.started)>=new Date(read(path0+'end.json').finished));
  report.replay=replay;
}
for(const [i,row] of events.entries()){
 const g=pg.groups[i];
 assert.equal(row.k,i+1);assert.equal(g.n,row.n);assert.equal(g.walk,row.walk);assert.equal(row.index,g.first+g.count);
 assert(g.count>0&&g.count<=7*pg.fps);
 assert.equal(g.first,i?events[i-1].index:0);
 assert(fs.statSync(path0+g.filename).size>5000);
 if(!live){
    const rr=replayRows[i];assert.equal(rr.k,g.k);assert.equal(rr.index,row.index);assert(rr.decoded>=rr.index);
    assert(rr.ms>=Math.floor(rr.index*1000/pg.fps)-1);
    assert(fs.readFileSync(replayDir+g.filename).equals(fs.readFileSync(path0+g.filename)));
 }
}
const all=[];
for(const role of cast){
 const root='live05/notes/'+role+'/';
 if(live&&!fs.existsSync(root+'stream.log'))continue;
 const records=get(root+'stream.log').split(/\r?\n/).map(s=>s.split(','));
 const delivered=new Set(),dupes=[],latency=[];
 let frameCount=0;
 for(const [n,file,count,receipt,ready] of records){
  if(delivered.has(file)){dupes.push(file);continue}
  const index=Number(file.split('.')[0])-1,g=pg.groups[index];
  assert.equal(g.filename,file);assert.equal(g.n,+n);assert.equal(g.count,+count);
  delivered.add(file);frameCount+=+count;
  latency.push(Date.parse(receipt)-Date.parse(ready))
 }
 const missed=pg.groups.slice(0,role==='long'?replayRows.length:events.length).filter(g=>!delivered.has(g.filename)).map(g=>g.filename);
 const grades={favorit:[],virker:[],'justér':[]};
 for(const item of program){
  const filename=root+item.n+'.json';if(live&&!fs.existsSync(filename))continue;
  const r=read(filename);assert.equal(r.n,item.n);assert(r.opinion.trim().length>20);
  assert(r.at>=0&&r.at<item.frames/30,role+' '+r.n+' '+r.at);assert(Object.hasOwn(grades,r.grade));
  grades[r.grade].push(item.n);all.push({...r,role});report.reviews++
 }
 if(!live){
  assert.equal(delivered.size,pg.groups.length);assert.equal(frameCount,pg.total);
  assert.deepEqual(Array.from(delivered),pg.groups.map(g=>g.filename));
  assert.equal(missed.length,0);assert(get(root+'helhed.txt').length>90)
 }
 report.agents[role]={groups:delivered.size,frameCount,medianMs:quantile(latency,.5),p95:quantile(latency,.95),longestMs:quantile(latency,1),dupes,missed,grades}
}
if(!live){
 const fin=read(path0+'end.json');
 assert.equal(fin.index,pg.total);assert.equal(fin.code,0);assert.equal(fin.sha,pg.sha);
 assert.equal(events.length,202);
 const timestamps=read(path0+'stamps.json'),boxes=read(path0+'boxes.json');
 assert.equal(timestamps.length,pg.total);
 const delays=timestamps.map(([f,at,done],i)=>{
    assert.equal(f,i);assert(at<=done);if(i>0)assert(at>=timestamps[i-1][1]);return at-f*1000/30
 });
 let frame=0;
 for(const box of boxes){assert.equal(box.frame,frame);assert(box.num>=1&&box.num<=30);assert(box.x>=0&&box.y>=0&&box.x+box.width<=640&&box.y+box.height<=360);frame+=box.num}
 assert.equal(frame,pg.total);assert.equal(report.reviews,180);assert(fin.elapsed>=pg.seconds-.04);
 const baseEnd=events.filter(r=>r.n<=43).at(-1);assert(Math.abs(baseEnd.delta)<1000,'end of first visit');
 report.firstVisit={elapsed:baseEnd.ms/1000,duration:baseEnd.index/pg.fps,frames:baseEnd.index};
 report.bonusDelay=fin.elapsed-pg.seconds;
 // Require full, byte-exact repeat screenings of the two stretches that went off pace.
 const recheck=pg.groups.filter(k=>k.n>=10&&k.n<=21||k.n>=44);
 assert.equal(recheck.length,62);
 const late=events.filter(r=>r.delta>2000).map(r=>r.k);
 assert(late.every(k=>recheck.some(g=>g.k===k)),'unreviewed late series');
 report.reruns={};
 for(const pass of ['passA','passB']){
    const dir='live05/'+pass+'/',result=read(dir+'end.json'),lines=get(dir+'events.jsonl').split(/\r?\n/).map(x=>JSON.parse(x));
    const total=sum(recheck.map(g=>g.count));
    assert.equal(result.index,total);assert.equal(total,10395);
    assert(Math.abs(result.elapsed-total/pg.fps)<2);assert.equal(lines.length,recheck.length);
    let at=0;
    for(const [i,g] of recheck.entries()){
      const r=lines[i];at+=g.count;
      assert.equal(r.k,g.k);assert.equal(r.index,at);assert(r.decoded>=r.local);assert(Math.abs(r.ms-at*1000/pg.fps)<1500);
      assert(fs.readFileSync(dir+g.filename).equals(fs.readFileSync(path0+g.filename)))
    }
    const actors=pass==='passA'?['art','motion']:['audience'];
    for(const judge of actors){
      const records=get('live05/notes/'+judge+'/again.log').split(/\r?\n/).map(l=>l.split(','));
      assert.deepEqual([...new Set(records.map(a=>a[1]))],recheck.map(g=>g.filename));
      report.agents[judge].rechecks=records.length;
      report.agents[judge].revised=program.filter(s=>get('live05/notes/'+judge+'/'+s.n+'.json')!==get('live05/before-'+judge+'/'+s.n+'.json')).map(s=>s.n);
    }
    report.reruns[pass]=result;
 }
 const distinct=program.map(s=>({n:s.n,episode:s.episode,title:s.title,favs:all.filter(k=>k.n===s.n&&k.grade==='favorit').length,edits:all.filter(k=>k.n===s.n&&k.grade==='justér').length}));
 Object.assign(report,{elapsed:fin.elapsed,seconds:pg.seconds,ended:fin.finished,maxDrawDelayMs:quantile(delays,1),medianDrawDelayMs:quantile(delays,.5),p95DrawDelayMs:quantile(delays,.95),
 stories:distinct.filter(r=>r.episode),rests:distinct.filter(r=>!r.episode),allAdjust:distinct.filter(r=>r.edits===4).map(r=>r.n),consensus:distinct.filter(r=>r.favs===4).map(r=>r.n),mixed:distinct.filter(r=>r.edits&&r.favs).map(r=>r.n),improve:distinct.filter(r=>r.edits>=2).map(r=>r.n),atLeastOneEdit:distinct.filter(r=>r.edits).length});
 fs.writeFileSync('live05/check.json',JSON.stringify(report,null,2))
}
console.log(JSON.stringify({...report,stories:undefined,rests:undefined}))

