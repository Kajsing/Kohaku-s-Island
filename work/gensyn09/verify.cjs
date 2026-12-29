const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const {sha,format}=require('./project.cjs');
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8').trim().replace(/^\uFEFF/,'');
const json=f=>JSON.parse(read(f));
const rows=f=>read(f).split(/\r?\n/);
const pg=json('program.json'),scenes=pg.segments.filter(k=>!k.route);
assert.deepEqual(pg,format);
const summary={sha,frames:pg.total,fps:pg.fps,seconds:pg.seconds,groups:pg.groups.length,walks:pg.segments.length-scenes.length,reviews:0,agents:{},screenings:{},stories:[],rests:[]};
assert.equal(pg.sha,sha);assert.equal(scenes.length,121);
assert.equal(pg.fps,30);assert.equal(pg.w,1280);assert.equal(pg.h,720);
assert.equal(pg.segments.filter(s=>s.bonus&&!s.route).length,13);
assert.equal(pg.segments.filter(s=>!s.route&&s.episode>0).length,90);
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
const restarts={audience:74,world:74,long:85};
for(const k of ['first','second','third','resume-74','resume-85']){
 const chapter=k.startsWith('resume-')?Number(k.slice(7)):1;
 const groups=pg.groups.filter(g=>g.n>=chapter);
 const offset=Math.floor(groups[0].first/pg.fps)*pg.fps;
 const end=json(k+'/end.json');
 assert.equal(end.code,0);assert.equal(end.index,pg.total);assert.equal(end.sha,pg.sha);
 assert.equal(end.offset??0,offset);
 assert.equal(end.chapter??1,chapter);
 assert(Math.abs(end.elapsed-(pg.total-offset)/pg.fps)<1.5,k+' playback duration '+end.elapsed);
 const events=rows(k+'/events.jsonl').map(r=>JSON.parse(r));assert.equal(events.length,groups.length);
 for(const [i,g] of groups.entries()){
   const row=events[i];assert.equal(row.k,g.k);assert.equal(row.n,g.n);
   assert.equal(row.index,g.first+g.count);assert(row.decoded>=row.index);assert(row.delta>=-1);
   assert.equal(row.delta,row.ms-Math.round(1000*(row.index-offset)/pg.fps));
   assert(fs.readFileSync('frames/'+g.filename).equals(fs.readFileSync(k+'/'+g.filename)),g.filename)
 }
 summary.screenings[k]={...end,maxLag:Math.max(...events.map(e=>e.delta))};
}
const verdicts={};
for(const [judge,screen] of [['art','first'],['personality','first'],['motion','first'],['audience','second'],['long','second'],['world','second'],['story','third']]){
 const dir='notes/'+judge+'/',counts={favorit:[],virker:[],'justér':[]};
 const events=rows(dir+'stream.log').map(r=>r.split(','));
 const viewing=[],lag=[],dupes=[],missed=[];let last=0,count=0;
 const index=new Map(pg.groups.map(g=>[g.filename,g]));
 const seen=new Set(),resumed=new Set();
 const restart=restarts[judge],supplement='resume-'+restart;
 for(const [sn,file,num,when,stamp,loggedScreen] of events){
   const g=index.get(file);assert(g,'Unexpected '+file);
   assert.equal(+sn,g.n);assert.equal(+num,g.count);
   const elapsed=Date.parse(when)-Date.parse(stamp);assert(elapsed>=-20);
   const take=loggedScreen||screen;
   assert(take===screen||(g.n>=restart&&take===supplement));
   assert(Math.abs(Date.parse(stamp)-fs.statSync(take+'/'+file).mtimeMs)<10,judge+file);
   if(take===supplement)resumed.add(file);
   if(seen.has(file)){dupes.push(file);continue}
   seen.add(file);
   assert(g.k>last,judge+' '+g.k+' after '+last);last=g.k;count+=g.count;lag.push(elapsed)
 }
 for(const g of pg.groups)if(!seen.has(g.filename))missed.push(g.filename);
 assert.equal(missed.length,0,judge+' missing '+missed.join(','));assert.equal(count,pg.total);
 if(restart)assert.deepEqual([...resumed],pg.groups.filter(g=>g.n>=restart).map(g=>g.filename));
 lag.sort((a,b)=>a-b);
 summary.agents[judge]={groups:seen.size,frameCount:count,dupes,missed,medianMs:lag[Math.floor(lag.length*.5)],p95:lag[Math.floor(lag.length*.95)],longestMs:lag.at(-1),grades:counts};
 assert(read(dir+'helhed.txt').length>24);
 for(const s of scenes){
  const n=s.n,item=json(dir+n+'.json');
  assert.equal(item.n,n);assert(Number.isFinite(item.at)&&item.at>=0&&item.at<s.frames/30,judge+n+' time '+item.at);
  assert(item.opinion.length>12&&Object.hasOwn(counts,item.grade),judge+n);
  assert.deepEqual(item.views.map(v=>v[0]),pg.groups.filter(g=>g.n===n).map(g=>g.filename),judge+n+' views');
  for(const [file,when] of item.views){
    const take=restart&&n>=restart?supplement:screen;
    let delta=Date.parse(when)-fs.statSync(take+'/'+file).mtimeMs;
    assert(delta>=-50);viewing.push(delta)
  }
  counts[item.grade].push(n);(verdicts[n]??=[]).push(item.grade);
  summary.reviews++
 }
 assert.equal(viewing.length,pg.groups.length);viewing.sort((a,b)=>a-b);
 summary.agents[judge].view={median:viewing[Math.floor(.5*viewing.length)],p95:viewing[Math.floor(.95*viewing.length)],max:viewing.at(-1),within10s:viewing.filter(v=>v<1e4).length};
}
for(const {n,episode,title} of scenes){
 const grades=verdicts[n];assert.equal(grades.length,7);
 const row={n,episode,title,favs:grades.filter(x=>x==='favorit').length,edits:grades.filter(x=>x==='justér').length};
 (episode?summary.stories:summary.rests).push(row)
}
assert.equal(summary.reviews,847);
fs.writeFileSync('check.json',JSON.stringify(summary,null,2));
console.log('PASS',summary.frames,summary.reviews,summary.walks,'walks',summary.groups,'sheets x7');
console.log(summary.screenings);
console.table([...summary.stories,...summary.rests].filter(r=>r.favs>=3||r.edits>=2));
