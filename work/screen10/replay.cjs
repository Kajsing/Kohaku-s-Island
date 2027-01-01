'use strict';
// A separate 1x player for each reviewer. It can wait between chapters for
// notes. Seeking starts at the exact next PTS, including outgoing walks.
const fs=require('node:fs'),path=require('node:path'),{once}=require('node:events'),{spawn}=require('node:child_process'),{performance:perf}=require('node:perf_hooks'),{setTimeout:sleep}=require('node:timers/promises'),assert=require('node:assert/strict');
const [cut,role,id]=process.argv.slice(2);
assert(['art','motion','personality','audience','long','world','story','newcomer','trial'].includes(role));
process.env.CUT=cut;
const {base}=require('./config.cjs');
const trial=role==='trial'&&cut==='sandbox',n=Number(id);
const trailer=n===0,pg=JSON.parse(fs.readFileSync(base+(trailer?'tour/trailer.json':'program.json'),'utf8'));
const source=base+(trial?'temp/':trailer?'tour/frames/':'frames/'),movie=base+(trial?'temp/test.mp4':trailer?'tour/trailer.mp4':'island.mp4');
if(!trial&&!trailer&&!fs.existsSync(source+'verified')){
 const waitSince=Date.now();
 while(!fs.existsSync(source+'verified')){
   if(Date.now()-waitSince>600000)throw Error('Film verification incomplete');
   Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,500)
 }
}
const done=JSON.parse(fs.readFileSync(source+'end.json','utf8'));
assert.equal(done.code,0);assert.equal(done.sha,pg.sha);
assert(trial||done.index===pg.total);
const groups=trial?[{...pg.groups[0],first:261,count:90,n}]:pg.groups.filter(g=>g.n===n);
assert(Number.isInteger(n)&&n>=0&&n<=pg.chapters&&groups.length);
const folder=base+'runs/'+role+'/'+n+'/',started=new Date().toISOString();
const dir=folder+Date.now()+'/';
fs.mkdirSync(dir,{recursive:true});
const first=groups[0].first,total=groups.reduce((z,g)=>z+g.count,0);
const write=(k,val)=>fs.writeFileSync(dir+k+'.json',JSON.stringify(val));
(async()=>{
 const manifest=process.argv.includes('--manifest');
 const zero=perf.now();
 const ff=spawn('ffmpeg',['-hide_banner','-v','error','-nostats','-xerror','-copyts','-ss',Math.max(0,first/pg.fps-.00001).toFixed(6),'-re','-readrate_initial_burst','0','-threads','2','-i',movie,'-map','0:v:0','-frames:v',String(total),'-fps_mode','passthrough','-c:v','wrapped_avframe','-flush_packets','1','-f','framecrc','pipe:1'],{stdio:['ignore','pipe','inherit'],windowsHide:true});
 const finished=once(ff,'close');let decoded=0,ended=false,buffer='',tb=false;
 ff.stdout.setEncoding('utf8');ff.stdout.on('data',data=>{
    buffer+=data;let lines=buffer.split(/\r?\n/);buffer=lines.pop();
    for(const l of lines){
       if(l.startsWith('#tb 0:'))tb=l.trim().endsWith(' 1/30');
       if(!l.startsWith('0,'))continue;
       assert(tb);const pts=Number(l.split(',')[2]);assert.equal(pts,first+decoded,'Frame order '+n);decoded++
    }
 });
 ff.once('close',()=>ended=true);
 const events=[];
 if(manifest)console.log(JSON.stringify(groups.map(g=>({file:g.filename,local:g.local,count:g.count,walk:g.walk,dir:dir.split('/').at(-2),sent:Math.round(Date.parse(started)+1000*(g.first+g.count-first)/pg.fps)}))));
 for(const g of groups){
   const last=g.first+g.count-first,pts=1000*last/pg.fps;
   while(perf.now()-zero<pts||decoded<last){
      if(ended&&decoded<last)throw Error('Replay stopped after '+decoded);
      await sleep(12)
   }
   fs.linkSync(source+g.filename,dir+g.filename);
   const ms=Math.round(perf.now()-zero);
   const event={k:g.k,n:g.n,walk:g.walk,index:first+last,decoded:first+decoded,ms,delta:ms-Math.round(pts),delivered:Date.now()};
   events.push(event);
   if(!manifest)console.log(JSON.stringify({file:g.filename,local:g.local,count:g.count,walk:g.walk,dir:dir.split('/').at(-2),sent:event.delivered}))
 }
 const [code]=await finished;
 assert.equal(code,0);assert.equal(decoded,total);
 const elapsed=(perf.now()-zero)/1000;
 write('end',{cut,role,n,first,elapsed,code,index:decoded,sha:pg.sha,started,finished:new Date().toISOString(),events});
})().catch(err=>{console.error(err.stack?.slice(0,450));process.exit(1)})
