// Check the six local deliverables and audit their provenance.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),
 crypto=require('node:crypto'),{execFileSync}=require('node:child_process'),zip=require('jszip');
process.chdir(path.join(__dirname,'..'));
const dir='../outputs/Raeveoen-07/',files=['Raeveoen.html','Raeveoen-panorama.png','Visningen.mp4','Raeveoen-Windows.zip','Dommerpanelet.html','Den-tredje-skygge.webp'];
const readJSON=f=>JSON.parse(fs.readFileSync(f,'utf8').trim());
const digest=async f=>{let s=crypto.createHash('sha256');for await (const data of fs.createReadStream(f))s.update(data);return s.digest('hex')};
const video=f=>execFileSync('ffmpeg',['-v','error','-i',f,'-map','0:v:0','-c:v','copy','-f','hash','-hash','sha256','-'],{encoding:'utf8',windowsHide:true}).trim();
(async()=>{
 const check=readJSON('live07/check.json'),fixes=readJSON('live07/fixes.json'),audit=readJSON('test/next07/changes/audit.json');
 assert.deepEqual(fs.readdirSync(dir).filter(f=>!f.startsWith('.')).sort(),files.slice().sort());
 assert.equal(check.reviews,350);assert.equal(check.frames,54393);
 const out={files:{},judges:check.agents,reviewCount:check.reviews,changes:Object.keys(fixes).length};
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
 const movie=video(dir+files[2]);assert.equal(movie,video('live07/visning.mp4'));out.videoPackets=movie;
 const packed=await zip.loadAsync(fs.readFileSync(dir+files[3]),{checkCRC32:true});
 assert((await packed.file('Raeveoen/Raeveoen.html').async('nodebuffer')).equals(fs.readFileSync(dir+files[0])));
 const b=fs.readFileSync(dir+files[5]);let n=0,ms=0;
 for(let i=12;i<b.length;i+=8+b.readUInt32LE(i+4)+(b.readUInt32LE(i+4)%2)){
    if(b.toString('ascii',i,i+4)==='ANMF'){n++;ms+=b.readUIntLE(i+20,3)}
 }
 assert.equal(n,365);assert.equal(ms,18250);
 assert.equal(audit.length,out.changes);
 const names=['art','motion','audience','long','personality'];
 const list=readJSON('live07/favorites.json');assert.equal(list.length,5);
 const scenes=require('./program.json').segments.filter(r=>!r.route);
 out.choices=list.map((pair,i)=>{assert.equal(new Set(pair).size,2);return {role:names[i],picks:pair.map(j=>{const s=scenes[j-1];assert(s);return [j,s.id+1,s.title]})}});
 out.improvements=0;out.comments=0;out.unmatched=[];
 for(const a of Object.values(check.agents))for(const j of a.grades['justér']){
  out.comments++;
  const s=scenes[j-1];if(fixes[s.id+1])out.improvements++;else out.unmatched.push(s.title)
 }
 // The two remaining observations concern the preceding walk and the
 // selection of the next story. They have no same-chapter comparison.
 out.context=[{chapter:41,compare:40,area:'Blade på vej hen til løvbunken'},
  {chapter:51,area:'Mellemrum mellem hatte i Øliv',test:'test/next07/rhythm.cjs'}];
 const old=readJSON('night06/integrity.json').hashes;
 for(const [name,sum] of Object.entries(old))assert.equal(await digest('../outputs/Raeveoen-06/'+name),sum);
 out.verified06=Object.keys(old).length;
 console.log('PASS 0.6 unchanged',out.verified06);
 fs.writeFileSync('live07/integrity.json',JSON.stringify(out,null,2));
 console.log('PASS',files.length,'files,',out.changes,'visual comparisons,',out.comments,'suggestions. Unmatched chapters',out.unmatched);
 console.log('Same video packets in both films. Same HTML in ZIP. PNG 5120 x 1440. WebP 365 frames.')
})().catch(err=>{console.error(String(err.stack||err).slice(0,600));process.exitCode=1})
