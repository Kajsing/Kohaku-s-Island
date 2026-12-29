// Check the seven local deliverables and audit their provenance.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),
 crypto=require('node:crypto'),{execFileSync}=require('node:child_process'),zip=require('jszip');
process.chdir(path.join(__dirname,'..'));
const dir='../outputs/Raeveoen-09/',files=['Raeveoen.html','Raeveoen-panorama.png','Visningen.mp4','Raeveoen-Windows.zip','Dommerpanelet.html','Mens-Kohaku-sover.webp','Gensynet.mp4'];
const readJSON=f=>JSON.parse(fs.readFileSync(f,'utf8').trim());
const digest=async f=>{let s=crypto.createHash('sha256');for await (const data of fs.createReadStream(f))s.update(data);return s.digest('hex')};
const video=f=>execFileSync('ffmpeg',['-v','error','-i',f,'-map','0:v:0','-c:v','copy','-f','hash','-hash','sha256','-'],{encoding:'utf8',windowsHide:true}).trim();
(async()=>{
 const check=readJSON('live09/check.json'),fixes=readJSON('live09/fixes.json'),audit=readJSON('test/next09/changes/audit.json');
 assert.deepEqual(fs.readdirSync(dir).filter(f=>!f.startsWith('.')).sort(),files.slice().sort());
 const second=readJSON('gensyn09/check.json');
 assert.equal(check.reviews,847);assert.equal(second.reviews,847);
 assert.equal(second.frames,require('../gensyn09/program.json').total);
 assert.equal(second.sha,await digest(dir+files[0]));assert.equal(check.frames,require('./program.json').total);
 const out={files:{},judges:check.agents,secondJudges:second.agents,reviewCount:check.reviews+second.reviews,changes:Object.keys(fixes).length};
 for(const f of files){
   const file=dir+f;
   const size=fs.statSync(file).size;
   assert(size>500000);
   out.files[f]={size,sha256:await digest(file)};
   if(f.endsWith('.html')){
     const source=fs.readFileSync(file,'utf8');assert(!source.includes('C:/Users/'));
     assert(!source.includes('C:\\Users\\'));assert(!source.includes('/*__PLAYER__*/'));
     assert(!/<script[^>]+src=["']https?:/i.test(source));assert(source.includes('Ræveøen'))
   }
 }
 const png=fs.readFileSync(dir+files[1]);assert.equal(png.readUInt32BE(16),5120);assert.equal(png.readUInt32BE(20),1440);
 const movie=video(dir+files[2]);assert.equal(movie,video('live09/visning.mp4'));out.videoPackets=movie;
 const rewatch=video(dir+files[6]);assert.equal(rewatch,video('gensyn09/visning.mp4'));assert.notEqual(movie,rewatch);
 out.revisedPackets=rewatch;
 const packed=await zip.loadAsync(fs.readFileSync(dir+files[3]),{checkCRC32:true});
 assert((await packed.file('Raeveoen/Raeveoen.html').async('nodebuffer')).equals(fs.readFileSync(dir+files[0])));
 const b=fs.readFileSync(dir+files[5]);let n=0,ms=0;
 for(let i=12;i<b.length;i+=8+b.readUInt32LE(i+4)+(b.readUInt32LE(i+4)%2)){
    if(b.toString('ascii',i,i+4)==='ANMF'){n++;ms+=b.readUIntLE(i+20,3)}
 }
 assert.equal(n,365);assert.equal(ms,18250);
 assert.equal(audit.length,out.changes);
 const names=['art','motion','audience','long','personality','world','story'];
 const list=readJSON('live09/favorites.json');assert.equal(list.length,7);
 const scenes=require('./program.json').segments.filter(r=>!r.route);
 out.choices=list.map((pair,i)=>{assert.equal(new Set(pair).size,2);return {role:names[i],picks:pair.map(j=>{const s=scenes[j-1];assert(s);return [j,s.id+1,s.title]})}});
 out.improvements=0;out.comments=0;out.unmatched=[];
 for(const a of Object.values(check.agents))for(const j of a.grades['justér']){
  out.comments++;
  const s=scenes[j-1];if(fixes[j>110?j:s.id+1])out.improvements++;else out.unmatched.push(s.title)
 }
 const newPicks=readJSON('gensyn09/favorites.json');assert.equal(newPicks.length,7);
 out.revisited=newPicks.map((pair,i)=>{assert.equal(new Set(pair).size,2);return {role:names[i],picks:pair.map(j=>{const s=scenes[j-1];assert(s);return [j,s.id+1,s.title]})}});
 out.judgments=names.map(k=>{
   const m=check.agents[k],a=second.agents[k];assert.equal(a.groups,second.groups);assert.equal(m.groups,check.groups);
   return {role:k,firstEdits:m.grades['justér'],nowEdits:a.grades['justér'],resolved:m.grades['justér'].filter(n=>!a.grades['justér'].includes(n)),new:a.grades['justér'].filter(n=>!m.grades['justér'].includes(n))}
 });
 const old=readJSON('live08/integrity.json').files;
 for(const [name,item] of Object.entries(old))assert.equal(await digest('../outputs/Raeveoen-08/'+name),item.sha256);
 out.verified08=Object.keys(old).length;
 console.log('PASS 0.8 unchanged',out.verified08);
 fs.writeFileSync('live09/integrity.json',JSON.stringify(out,null,2));
 console.log('PASS',files.length,'files,',out.changes,'visual comparisons,',out.comments,'suggestions. Unmatched chapters',out.unmatched);
 console.log('Verified both films against respective screenings. Same HTML in ZIP. PNG 5120 x 1440. WebP 365 frames.')
})().catch(err=>{console.error(String(err.stack||err).slice(0,600));process.exitCode=1})
