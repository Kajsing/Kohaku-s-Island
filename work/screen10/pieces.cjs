// Encode consecutive, non-overlapping chapters concurrently. The presentation clock
// only starts in replay.cjs, when the complete file has passed a frame audit.
const fs=require('fs'),path=require('path'),assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process'),{once}=require('node:events');
const {format,sha,total,fps,base}=require('./project.cjs');
const dir=base+'frames/',pg=JSON.parse(fs.readFileSync(base+'program.json','utf8'));
fs.mkdirSync(dir,{recursive:true});
assert.deepEqual(pg,format);assert(!fs.existsSync(dir+'end.json'));
const parts=[[1,12],[13,26],[27,41],[42,57],[58,74],[75,90],[91,107],[108,124],[125,141],[142,153]];
const load=f=>JSON.parse(fs.readFileSync(f,'utf8'));
const write=(k,m)=>fs.writeFileSync(dir+k+'.json',JSON.stringify(m));
(async()=>{
 const started=new Date().toISOString();
 write('start',{started,sha,total,fps,parts});
 await Promise.all(parts.map(async([a,b],j)=>{
   if(fs.existsSync(dir+'part'+(j+1)+'/end.json')){
      const old=load(dir+'part'+(j+1)+'/end.json');assert.equal(old.sha,sha);assert.equal(old.code,0);return
   }
   const log=fs.openSync(dir+'p'+(j+1)+'.log','w');
   const p=spawn(process.execPath,['screen10/show.cjs',String(j+1),a,b],{stdio:['ignore',log,log],windowsHide:true});
   const [exit]=await once(p,'close');fs.closeSync(log);assert.equal(exit,0,'part '+(j+1));
   console.log('Finished',a,b,new Date().toISOString())
 }));
 let boxes=[],costs=[],pieces=[],ms=0,count=0;
 for(let j=1;j<=parts.length;j++){
    const prefix=dir+'part'+j+'/';
    const stats=load(prefix+'end.json');assert.equal(stats.sha,sha);assert.equal(stats.code,0);
    const times=load(prefix+'stamps.json');
    assert.equal(stats.index,times.length);
    for(const [id,a,b] of times){
      assert.equal(id,count++);costs.push([id,ms+a,ms+b,j])
    }
    ms=costs.at(-1)[2];boxes.push(...load(prefix+'boxes.json'));pieces.push("file 'part"+j+"/film.mp4'")
 }
 assert.equal(count,total);
 // The stitch uses a 30 Hz PTS grid so that long chapter lists never drift
 // from fractional-millisecond rounding in the MP4 container.
 fs.writeFileSync(dir+'order.txt',pieces.join('\n')+'\n');
 execFileSync('ffmpeg',['-hide_banner','-v','error','-y','-f','concat','-safe','0','-i',dir+'order.txt','-c:v','copy','-bsf:v','setts=pts=round(PTS*30*TB)/(30*TB):dts=round(DTS*30*TB)/(30*TB)','-movflags','+faststart',base+'island.mp4'],{windowsHide:true});
 const ff=execFileSync('ffprobe',['-v','error','-select_streams','v','-show_entries','packet=pts_time','-of','csv=p=0',base+'island.mp4'],{maxBuffer:4e6,windowsHide:true}).toString().trim().split(/\r?\n/).map(Number).sort((a,b)=>a-b);
 assert.equal(ff.length,count);for(const [i,t] of ff.entries())assert(Math.abs(t-i/fps)<.00008,'PTS '+i+' '+t);
 write('stamps',costs);write('boxes',boxes);
 const finished=new Date().toISOString();
 write('end',{started,finished,elapsed:(Date.parse(finished)-Date.parse(started))/1000,index:count,code:0,sha,pieces:parts.length});
 console.log('PASS',count,'30 Hz PTS',finished);
})().catch(err=>{console.error(err.stack.slice(0,800));process.exitCode=1})
