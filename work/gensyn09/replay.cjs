// Both screenings. Decode the actual completed film at its original PTS rate.
// Deliver the exact same contact sheets, in sequence, only once the player has shown their last frame.
const fs=require('node:fs'),path=require('node:path'),{once}=require('node:events'),{spawn}=require('node:child_process'),{performance:perf}=require('node:perf_hooks'),{setTimeout:sleep}=require('node:timers/promises'),assert=require('node:assert/strict');
process.chdir(__dirname);
const pg=require('./program.json'),trial=process.argv.includes('--trial');
const restart=process.argv.find(arg=>arg.startsWith('--resume='));
const chapter=restart?Number(restart.split('=')[1]):1;
assert(!restart||(!trial&&[74,85].includes(chapter)));
const take=restart?'resume-'+chapter+'/':process.argv.includes('--third')?'third/':process.argv.includes('--second')?'second/':'first/';
const dir=trial?'test/replay/':take,source=trial?'test/':'frames/',movie=trial?'test/test.mp4':'visning.mp4';
const done=JSON.parse(fs.readFileSync(source+'end.json','utf8'));
assert.equal(done.code,0);assert.equal(done.sha,pg.sha);
fs.mkdirSync(dir,{recursive:true});
assert(!fs.existsSync(dir+'start.json'));
const groups=trial?[pg.groups[0]]:pg.groups.filter(g=>g.n>=chapter);
// Seek to the preceding whole second, retaining every frame of the chosen scene.
const offset=Math.floor(groups[0].first/pg.fps)*pg.fps;
const seek=offset?['-ss',String(offset/pg.fps)]:[];
const total=trial?groups[0].count:pg.total;
assert(trial||done.index===total);
const json=(f,x)=>fs.writeFileSync(dir+f+'.json',JSON.stringify(x));
(async()=>{
 const stamp=new Date().toISOString(),zero=perf.now();
 json('start',{started:stamp,sha:pg.sha,total,fps:pg.fps,offset,chapter});
 const ff=spawn('ffmpeg',['-hide_banner','-v','error','-nostats','-xerror','-progress','pipe:1','-stats_period','0.06','-re','-threads','3',...seek,'-i',movie,'-map','0:v:0','-frames:v',String(total-offset),'-f','null','-'],{stdio:['ignore','pipe','inherit'],windowsHide:true});
 const finished=once(ff,'close');let decoded=0,ended=false,buffer='';
 ff.stdout.setEncoding('utf8');ff.stdout.on('data',data=>{
    buffer+=data;let lines=buffer.split(/\r?\n/);buffer=lines.pop();
    for(const l of lines)if(l.startsWith('frame='))decoded=offset+Number(l.substring(6).trim());
 });
 ff.once('close',()=>ended=true);
 for(const g of groups){
   const last=g.first+g.count,pts=1000*(last-offset)/pg.fps;
   while(perf.now()-zero<pts||decoded<last){
      if(ended&&decoded<last)throw Error('Replay stopped after '+decoded);
      await sleep(20);
   }
   const img=fs.readFileSync(source+g.filename);fs.writeFileSync(dir+g.filename+'.part',img);
   fs.renameSync(dir+g.filename+'.part',dir+g.filename);
   const ms=Math.round(perf.now()-zero);
   fs.appendFileSync(dir+'events.jsonl',JSON.stringify({k:g.k,n:g.n,walk:g.walk,index:last,decoded,ms,delta:ms-Math.round(pts)})+'\n');
   console.log(g.k,g.n,last,decoded,ms,ms-Math.round(pts))
 }
 const [code]=await finished;
 assert.equal(code,0);assert.equal(decoded,total);
 const elapsed=(perf.now()-zero)/1000;
 json('end',{elapsed,code,index:decoded,offset,chapter,sha:pg.sha,started:stamp,finished:new Date().toISOString()});
 console.log('Replay complete',decoded,elapsed)
})().catch(err=>{console.error(err.message);process.exit(1)})
