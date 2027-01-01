'use strict';
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {base,cut,sha,format}=require('./project.cjs');
require('node:child_process').execFileSync(process.execPath,['screen10/layout.cjs'],{windowsHide:true,stdio:'inherit'});
process.chdir(path.resolve(base));
const read=f=>fs.readFileSync(f,'utf8').trim().replace(/^\uFEFF/,'');
const json=f=>JSON.parse(read(f));
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const pg=json('program.json'),scenes=pg.segments.filter(k=>!k.route);
assert.deepEqual(pg,format);
const summary={sha,cut,frames:pg.total,fps:pg.fps,seconds:pg.seconds,chapters:scenes.length,groups:pg.groups.length,walks:pg.segments.length-scenes.length,reviews:0,judges:{}};
assert.equal(pg.sha,sha);assert.equal(scenes.length,153);
assert.equal(pg.fps,30);assert.equal(pg.w,1280);assert.equal(pg.h,720);
assert.equal(scenes.filter(s=>s.bonus).length,28);
assert.equal(new Set(scenes.map(s=>s.id)).size,125);
assert.equal(scenes.slice(0,125).filter(s=>s.episode>0).length,100);
assert.equal(pg.groups.reduce((s,g)=>s+g.count,0),pg.total);
const enc=json('frames/end.json');
assert.equal(enc.index,pg.total);assert.equal(enc.code,0);assert.equal(enc.sha,sha);
const list=json('frames/boxes.json');let boxFirst=0;
for(const r of list){
 assert.equal(r.frame,boxFirst);assert(r.num>0&&r.num<=30&&r.width>0&&r.x+r.width<=640&&r.y+r.height<=360);
 boxFirst+=r.num
}
assert.equal(boxFirst,pg.total);
const stats=json('frames/stamps.json');assert.equal(stats.length,pg.total);
let start=0;
for(const [i,s] of stats.entries()){assert.equal(s[0],i);assert(s[2]>=s[1]&&s[1]>=start);start=s[2]}
let frame=0;const digest=crypto.createHash('sha256');
for(const g of pg.groups){
 assert.equal(g.first,frame);assert(g.count>0&&g.count<=90);
 const bytes=fs.readFileSync('frames/'+g.filename);
 assert.equal(bytes.readUInt16BE(0),0xffd8);
 assert.equal(bytes.readUInt16BE(bytes.length-2),0xffd9);
 digest.update(bytes);frame+=g.count
}
assert.equal(frame,pg.total);
summary.sheetSHA256=digest.digest('hex');
console.log(cut,'verified film and sheets',summary.frames,'frames',summary.groups,'sheets',summary.walks,'walks');
if(process.argv.includes('--film')){fs.writeFileSync('frames/verified',sha);process.exit(0)}
const names=['website','mobile','start','settings','gallery','book','wide','native'];
summary.tour=names.map(n=>[n,hash('tour/'+n+'.jpg')]);
const trailer=json('tour/trailer.json');
assert.equal(trailer.total,900);assert.equal(trailer.sha,hash('tour/trailer.mp4'));
summary.trailer=trailer.sha;
const all=['art','motion','personality','audience','long','world','story','newcomer'];
const selected=process.argv.slice(2);
for(const judge of selected.length?selected:all){
 assert(all.includes(judge));const dir='notes/'+judge+'/',counts={favorite:[],works:[],adjust:[]};
 const tour=json(dir+'tour.json'),overall=json(dir+'overall.json');
 assert.deepEqual(tour.views.map(x=>x[0]),names);
 assert(tour.opinion.length>=20&&overall.opinion.length>=20);
 const spot=tour.trailer[0][2],folder='runs/'+judge+'/0/'+spot+'/';
 const clip=json(folder+'end.json');
 assert.equal(clip.index,900);assert.equal(clip.code,0);assert.equal(clip.sha,trailer.sha);
 assert.equal(clip.role,judge);assert.equal(clip.n,0);assert(clip.elapsed>=30);
 assert.equal(tour.trailer.length,10);
 for(const [j,[file,opened,replay]] of tour.trailer.entries()){
   assert.equal(replay,spot);assert.equal(file,trailer.groups[j].filename);
   const item=clip.events[j];assert.equal(item.index,90*(j+1));assert(item.decoded>=item.index&&item.delta>=-1);
   assert(opened>=item.delivered-50);
   assert.equal(fs.statSync('tour/frames/'+file,{bigint:true}).ino,fs.statSync(folder+file,{bigint:true}).ino)
 }
 assert.equal(overall.favorites.length,2);
 for(const n of overall.favorites)assert(scenes[n-1]);
 const viewing=[],lag=[],replays=[];let last=0,count=0,time=0,started=null,finished=null;
 for(const s of scenes){
  const n=s.n,item=json(dir+n+'.json');
  assert.equal(item.n,n);assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,judge+n+' time '+item.at);
  assert(item.opinion.length>=12&&Object.hasOwn(counts,item.grade),judge+n);
  const groups=pg.groups.filter(g=>g.n===n);
  assert.deepEqual(item.views.map(v=>v[0]),groups.map(g=>g.filename),judge+n+' views');
  const folder='runs/'+judge+'/'+n+'/',pass=item.views[0][2],run=folder+pass+'/';
  const attempts=fs.readdirSync(folder);
  if(attempts.length>1)replays.push({n,attempts:attempts.length});
  const end=json(run+'end.json');
  assert.equal(end.code,0);assert.equal(end.sha,pg.sha);assert.equal(end.role,judge);assert.equal(end.cut,cut);assert.equal(end.n,n);
  assert.equal(end.first,s.first);assert.equal(end.events.length,groups.length);
  assert.equal(end.index,groups.reduce((z,g)=>z+g.count,0));assert(end.elapsed+0.001>=end.index/pg.fps);
  time+=end.elapsed;started??=end.started;finished=end.finished;
  for(const [i,[file,when,session]] of item.views.entries()){
    const g=groups[i],event=end.events[i];
    assert.equal(session,pass);assert.equal(event.k,g.k);assert.equal(event.n,n);assert.equal(event.index,g.first+g.count);
    assert(event.decoded>=event.index&&event.delta>=-1);lag.push(event.delta);
    assert.equal(fs.statSync('frames/'+file,{bigint:true}).ino,fs.statSync(run+file,{bigint:true}).ino);
    const delta=when-event.delivered;
    assert(delta>=-50);assert.equal(g.k,last+1);last=g.k;count+=g.count;viewing.push(delta)
  }
  counts[item.grade].push(n);summary.reviews++
 }
 assert.equal(last,pg.groups.length);assert.equal(count,pg.total);
 const metrics=vals=>{const a=vals.sort((a,b)=>a-b);return {median:a[Math.floor(.5*a.length)],p95:a[Math.floor(.95*a.length)],max:a.at(-1),within10s:a.filter(v=>v<1e4).length}};
 summary.judges[judge]={groups:last,frames:count,trailerSeconds:clip.elapsed,replays,started,finished,playbackSeconds:+time.toFixed(3),wallSeconds:(Date.parse(finished)-Date.parse(started))/1000,releaseLagMs:metrics(lag),openLagMs:metrics(viewing),grades:counts};
 console.log(judge,count,'frames',time.toFixed(1)+'s',counts.adjust.length,'adjust',metrics(viewing))
}
if(!selected.length){
 assert.equal(summary.reviews,1224);
 fs.writeFileSync('check.json',JSON.stringify(summary,null,1)+'\n');
 console.log('PASS',summary.reviews,'chapter reviews')
}
