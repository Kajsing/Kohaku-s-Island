const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const get=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim(),read=f=>JSON.parse(get(f));
const pg=read('live04/program.json'),path0='live04/frames/';
const live=process.argv.includes('--live'),start=read(path0+'start.json'),events=get(path0+'events.jsonl').split(/\r?\n/).map(x=>JSON.parse(x));
const cast=['art','motion','audience'];
const sum=x=>x.reduce((p,n)=>p+n,0),quantile=(x,q)=>x.slice().sort((a,b)=>a-b)[Math.min(x.length-1,Math.floor(q*x.length))];
const program=pg.segments.filter(k=>!k.route);
let report={reviews:0,sha:pg.sha,agents:{},started:start.started,live,groups:events.length,fps:pg.fps,frames:events.at(-1).index,skewMs:events.at(-1).delta};
assert.equal(pg.sha,start.sha);assert.equal(program.length,35);assert.equal(pg.total,27686);
assert.equal(sum(program.map(s=>s.frames)),23880);assert.equal(pg.groups.length,161);
for(const [i,row] of events.entries()){
 const g=pg.groups[i];
 assert.equal(row.k,i+1);assert.equal(g.n,row.n);assert.equal(g.walk,row.walk);assert.equal(row.index,g.first+g.count);
 assert(g.count>0&&g.count<=7*pg.fps);
 assert.equal(g.first,i?events[i-1].index:0);
 assert(fs.statSync(path0+g.filename).size>5000)
}
const all=[];
for(const role of cast){
 const root='live04/notes/'+role+'/';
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
 const missed=pg.groups.slice(0,events.length).filter(g=>!delivered.has(g.filename)).map(g=>g.filename);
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
 assert.equal(events.length,161);
 const timestamps=read(path0+'stamps.json'),boxes=read(path0+'boxes.json');
 assert.equal(timestamps.length,pg.total);
 const delays=timestamps.map(([f,at,done],i)=>{
    assert.equal(f,i);assert(at<=done);if(i>0)assert(at>=timestamps[i-1][1]);return at-f*1000/30
 });
 let frame=0;
 for(const box of boxes){assert.equal(box.frame,frame);assert(box.num>=1&&box.num<=30);assert(box.x>=0&&box.y>=0&&box.x+box.width<=640&&box.y+box.height<=360);frame+=box.num}
 assert.equal(frame,pg.total);assert.equal(report.reviews,105);assert(Math.abs(fin.elapsed-pg.seconds)<3);
 const distinct=program.map(s=>({n:s.n,favs:all.filter(k=>k.n===s.n&&k.grade==='favorit').length,edits:all.filter(k=>k.n===s.n&&k.grade==='justér').length}));
 Object.assign(report,{elapsed:fin.elapsed,seconds:pg.seconds,ended:fin.finished,maxDrawDelayMs:quantile(delays,1),medianDrawDelayMs:quantile(delays,.5),p95DrawDelayMs:quantile(delays,.95),
 allAdjust:distinct.filter(r=>r.edits===3).map(r=>r.n),consensus:distinct.filter(r=>r.favs===3).map(r=>r.n),mixed:distinct.filter(r=>r.edits&&r.favs).map(r=>r.n),improve:distinct.filter(r=>r.edits>=2).map(r=>r.n),atLeastOneEdit:distinct.filter(r=>r.edits).length});
 fs.writeFileSync('live04/check.json',JSON.stringify(report,null,2))
}
console.log(JSON.stringify(report))

