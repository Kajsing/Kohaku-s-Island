const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{spawnSync}=require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const preview=process.argv.includes('--preview');
const root='gensyn09/',base=preview?root+'test/':root;
const read=file=>JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'').trim());
const pg=read(root+'program.json'),fps=pg.fps;
const n=preview?1:121,total=preview?240:pg.total;
const list=pg.segments.filter(k=>!k.route).slice(0,n);
if(preview)list[0].frames=total;
const meta=[';FFMETADATA1','title=Ræveøen 0.9 · Mens Kohaku sover · Anden visning','comment=Visning ved 30 billeder i sekundet. Vælg et af de syv danske undertekstspor for at læse dommernes kommentarer.'];
const chapter=s=>String(s.n).padStart(2,'0')+' · '+(s.bonus?'Et gensyn · ':'')+s.title;
const ms=f=>Math.round(f*1000/fps);
for(let i=0;i<list.length;i++){
 const r=list[i];
 meta.push('[CHAPTER]','TIMEBASE=1/1000','START='+ms(r.first),'END='+ms(list[i+1]?.first??total),'title='+chapter(r))
}
fs.writeFileSync(base+'chapters.txt',meta.join('\n')+'\n');
const stamp=v=>new Date(Math.round(v*1000)).toISOString().slice(11,23).replace('.',',');
function wrap(sentence){
 const words=sentence.trim().split(/\s+/),len=words.length;
 const dp=Array(len+1).fill(Infinity),lines=Array(len+1);dp[len]=0;lines[len]=[];
 for(let i=len-1;i>=0;i--){
  for(let j=i+1;j<=len;j++){
   const line=words.slice(i,j).join(' ');if(line.length>43)break;
   const cost=dp[j]+220+(43-line.length)**2*(j===len?.55:1)-(/[!?.,]$/.test(line)?92:0);
   if(cost<dp[i]){lines[i]=[line,...lines[j]];dp[i]=cost}
  }
 }
 return lines[0];
}
function captions(text){
 const parts=text.match(/[^.?!]+[.?!]+[”’"]*|[^.?!]+$/g).filter(x=>x.trim()).flatMap(s=>{
  const lines=wrap(s),out=[];
  for(let i=0;i<lines.length;i+=2)out.push(lines.slice(i,i+2).join('\n'));
  return out
 });
 assert.equal(parts.join(' ').replace(/\s/g,''),text.replace(/\s/g,''));
 return parts
}
const names=['Billedet','Bevægelserne','Publikum','Langtidsindtryk','Personlighed','Øens sammenhæng','Fortælleren'];
const roles=['art','motion','audience','long','personality','world','story'];
const tracks=roles.map((role,i)=>{
 const rows=[],original=[];
 let end=0;
 for(const r of list){
  const note=read(root+'notes/'+role+'/'+r.n+'.json');
  const phrases=captions(note.opinion);
  original.push(note.opinion);
  const dur=phrases.map(m=>Math.max(1.95,m.length/15));
  const len=dur.reduce((x,y)=>x+y,0),window=Math.min(len,r.frames/fps-.6);
  // Allow the reader to finish over the following walk. Keep the setup free of spoilers where possible.
  const available=((list[r.n]?.first??total)-r.first)/fps;
  let t=r.first/fps+Math.max(.3,Math.min(note.at-.45,available-.3-window));
  for(let k=0;k<phrases.length;k++){
   assert(t>=end);end=t+dur[k]*window/len;
   rows.push((rows.length+1)+'\n'+stamp(t)+' --> '+stamp(end)+'\n'+phrases[k]+'\n');
   t=end;
  }
 }
 const file=base+role+'.srt';
 fs.writeFileSync(file,rows.join('\n')+'\n');
 return {file,name:names[i],count:rows.length,text:original.join(' ')};
});
const proc=(exe,params)=>{
 const result=spawnSync(exe,params,{windowsHide:true,encoding:'utf8',maxBuffer:20*1024*1024});
 if(result.status!==0)throw Error(String(result.stderr||result.error).slice(-600));
 return result.stdout
};
const movie=preview?base+'test.mp4':base+'visning.mp4',dest=preview?base+'test-sub.mp4':'../outputs/Raeveoen-09/Gensynet.mp4';
proc('ffmpeg',['-hide_banner','-y','-loglevel','error','-i',movie,...tracks.flatMap(k=>['-f','srt','-i',k.file]),'-f','ffmetadata','-i',base+'chapters.txt','-map','0:v:0',...tracks.flatMap((k,i)=>['-map',(i+1)+':s:0']),'-map_metadata','8','-map_chapters','8','-c:v','copy','-c:s','mov_text',...tracks.flatMap((k,i)=>['-metadata:s:s:'+i,'language=dan','-metadata:s:s:'+i,'handler_name='+k.name,'-metadata:s:s:'+i,'title='+k.name,'-disposition:s:'+i,'0']),'-movflags','+faststart',dest]);
// The mp4 muxer may set track_enabled on the first subtitle even with disposition 0.
// Only update that bit on tx3g subtitle headers, keeping all sample bytes and offsets intact.
const fd=fs.openSync(dest,'r+');
try{
 const top=Buffer.alloc(8*1024*1024);
 const readSize=fs.readSync(fd,top,0,top.length,0);
 function boxes(a,b,type){
  const found=[];for(let off=a;off+8<=b;){
   const len=top.readUInt32BE(off);
   if(len<8||off+len>b)break;
   if(top.toString('ascii',off+4,off+8)===type)found.push([off+8,off+len]);
   off+=len
  }return found
 }
 const moov=boxes(0,readSize,'moov')[0];assert(moov);
 let subtitles=0;
 for(const track of boxes(...moov,'trak')){
  const tkhd=boxes(...track,'tkhd')[0],mdia=boxes(...track,'mdia')[0];
  const minf=boxes(...mdia,'minf')[0],stbl=boxes(...minf,'stbl')[0],stsd=boxes(...stbl,'stsd')[0];
  if(top.toString('ascii',stsd[0]+12,stsd[0]+16)!=='tx3g')continue;
  const pos=tkhd[0]+3;
  if(top[pos]&1){top[pos]&=254;fs.writeSync(fd,top,pos,1,pos)}
  subtitles++
 }
 assert.equal(subtitles,7)
}finally{fs.closeSync(fd)}
const info=JSON.parse(proc('ffprobe',['-v','error','-show_streams','-show_chapters','-of','json',dest]));
const video=info.streams.filter(t=>t.codec_type==='video'),subs=info.streams.filter(t=>t.codec_type==='subtitle');
assert.equal(info.chapters.length,n);
for(const [i,c] of info.chapters.entries()){assert.equal(c.tags.title,chapter(list[i]));assert(Math.abs(+c.start_time-list[i].first/fps)<.002)}
assert.equal(video.length,1);assert.equal(+video[0].nb_frames,total);assert.equal(video[0].r_frame_rate,'30/1');assert.equal(video[0].width,1280);assert.equal(video[0].height,720);
assert(Math.abs(+video[0].duration-total/fps)<.01);assert.equal(subs.length,7);
const strip=text=>text.replace(/\s+/g,'');
for(const [i,s] of subs.entries()){
 assert.equal(s.tags.handler_name,names[i]);assert.equal(s.tags.language,'dan');assert.equal(s.disposition.default,0);
 const srt=proc('ffmpeg',['-loglevel','error','-i',dest,'-map','0:s:'+i,'-f','srt','-']);
 const texts=srt.replace(/\r/g,'').trim().split(/\n\n+/).map(m=>m.split('\n').slice(2).join(' '));
 assert.equal(texts.length,tracks[i].count);
 assert(strip(texts.join(' '))===strip(tracks[i].text),'Subtitle mismatch '+i);
}
console.log('PASS',video[0].nb_frames,'frames,',n,'chapters, Danish tracks off by default, verified all opinions',tracks.map(k=>[k.name,k.count]),fs.statSync(dest).size);
proc('ffmpeg',['-hide_banner','-loglevel','error','-xerror','-i',dest,'-map','0:v:0','-f','null','-']);
console.log('PASS full decode');
