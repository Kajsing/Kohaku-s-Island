// Rerun the two stretches that took longer to render on first projection using the film's exact clock.
const fs=require('node:fs'),path=require('node:path'),{once}=require('node:events'),{spawn}=require('node:child_process'),{performance:perf}=require('node:perf_hooks'),{setTimeout:sleep}=require('node:timers/promises'),assert=require('node:assert/strict');
process.chdir(__dirname);
const dir=process.argv[2];assert(['passA','passB'].includes(dir));fs.mkdirSync(dir);
const p=require('./program.json'),groups=p.groups.filter(s=>s.n>=10&&s.n<=21||s.n>43);
const total=groups.reduce((x,k)=>x+k.count,0);
const born=perf.now(),stamp=new Date().toISOString();
let index=0;
async function show(set){
 const count=set.reduce((x,g)=>x+g.count,0);
 const ff=spawn('ffmpeg',['-hide_banner','-v','error','-nostats','-xerror','-progress','pipe:1','-stats_period','0.06','-re','-ss',String((set[0].first-.01)/30),'-threads','2','-i','visning.mp4','-map','0:v:0','-frames:v',String(count),'-f','null','-'],{stdio:['ignore','pipe','inherit'],windowsHide:true});
 const finished=once(ff,'close');let decoded=0,ended=false,buffer='',local=0;
 ff.stdout.setEncoding('utf8');ff.stdout.on('data',data=>{
    buffer+=data;let lines=buffer.split(/\r?\n/);buffer=lines.pop();
    for(const l of lines)if(l.startsWith('frame='))decoded=Number(l.substring(6).trim());
 });
 ff.once('close',()=>ended=true);
 for(const g of set){
   index+=g.count;local+=g.count;
   while(perf.now()-born<1000*index/30||decoded<local){
      if(ended&&decoded<local)throw Error('Replay stopped after '+decoded);
      await sleep(20);
   }
   const img=fs.readFileSync('frames/'+g.filename),dest=dir+'/'+g.filename;
   fs.writeFileSync(dest+'.part',img);fs.renameSync(dest+'.part',dest);
   const ms=Math.round(perf.now()-born);
   fs.appendFileSync(dir+'/events.jsonl',JSON.stringify({k:g.k,index,ms,decoded,local})+'\n');
   console.log(g.k,g.n,index,ms,ms-Math.round(1000*index/30))
 }
 const [code]=await finished;assert.equal(code,0);assert.equal(decoded,count)
}
(async()=>{
 await show(groups.filter(s=>s.n<=21));await show(groups.filter(s=>s.n>=44));
 assert.equal(index,total);
 const elapsed=(perf.now()-born)/1000;
 fs.writeFileSync(dir+'/end.json',JSON.stringify({elapsed,index,started:stamp,ended:new Date().toISOString()}));console.log('Done',index,elapsed)
})().catch(err=>{console.error(err.message);process.exit(1)})
