const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),Zip=require('jszip'),{spawnSync}=require('node:child_process');
process.chdir(path.join(__dirname,'../..'));
const dir='../outputs/Raeveoen-05/',expected=['Dommerpanelet.html','Raeveoen-Windows.zip','Raeveoen-panorama.png','Raeveoen.html','Visningen.mp4','Hvalerne.webp'];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=f=>fs.readFileSync(f,'utf8').trim();
(async()=>{
 assert.deepEqual(fs.readdirSync(dir).sort(),expected.sort());
 const checks=JSON.parse(read('live05/check.json')),pg=JSON.parse(read('live05/program.json'));
 assert.equal(sha(fs.readFileSync('../outputs/Raeveoen-04/Raeveoen.html')),'2577db27a721f3db6991272b0ede1b8c22c724910360253747d3eaca4b5dcee7');
 for(const name of expected)console.log(name,fs.statSync(dir+name).size);
 const zip=await Zip.loadAsync(fs.readFileSync(dir+'Raeveoen-Windows.zip'),{checkCRC32:true});
 const zfiles=Object.entries(zip.files).filter(([f,v])=>!v.dir).map(([f,v])=>f);
 assert.equal(zfiles.length,42);
 const folder=path.resolve('test/next05/archive');
 fs.mkdirSync(folder,{recursive:true});
 for(const name of zfiles){
   const f=name.slice('Raeveoen/'.length);
   assert(name.startsWith('Raeveoen/')&&!name.includes('..')&&!name.includes('\\'));
   assert(!/\.(?:wav|dat|psd|bak|log|exe|mp3)$/i.test(name));
   const b=await zip.file(name).async('nodebuffer');
   let source=f.startsWith('kilde/oe/src/')?f.slice('kilde/oe/'.length):'windows05/dist/'+f;
   if(fs.existsSync(source))assert(b.equals(fs.readFileSync(source)),f);
   if(f==='Raeveoen.html')assert(b.equals(fs.readFileSync(dir+f)));
   const dest=path.resolve(folder,f);
   assert(dest.startsWith(folder+path.sep));
   fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,b)
 }
 const dst=path.join(folder,'kilde/oe');
 for(const program of ['udpak.cjs','build.cjs']){
  const rc=spawnSync(process.execPath,[program],{cwd:dst,encoding:'utf8',windowsHide:true});
  assert.equal(rc.status,0,String(rc.stderr).slice(0,200));
 }
 for(const filename of [dst+'/Raeveoen.html',dir+'Raeveoen.html','windows05/dist/Raeveoen.html'])assert.equal(sha(fs.readFileSync(filename)),checks.sha);
 const p=fs.readFileSync(dir+'Raeveoen-panorama.png');assert.deepEqual([p.readUInt32BE(16),p.readUInt32BE(20)],[5120,1440]);
 const html=fs.readFileSync(dir+'Raeveoen.html','utf8');
 assert.equal(html.split('data:image/png;base64,').length-1,6);
 assert.equal(html.split('data:audio/mpeg;base64,').length-1,2);
 assert(!/C:\\Users\\|\.dat['"]|https:\/\/[^ ]{5}/i.test(html));
 assert.equal((html.match(/^act\('/gm)||[]).length,15);
 assert.equal((html.match(/^moment\('/gm)||[]).length,6);
 assert.equal((html.match(/^\s*extra\(\d+,/gm)||[]).length,24);
 const notes=await zip.file('Raeveoen/Dommernoter.md').async('nodebuffer');
 assert(notes.equals(fs.readFileSync('live05/Dommernoter.md')));
 assert.equal((notes.toString('utf8').match(/^\*\*/gm)||[]).length,180);
 const book=read(dir+'Dommerpanelet.html');
 for(const group of ['art','motion','audience','long']){
   assert(book.includes(read('live05/notes/'+group+'/helhed.txt')));
   for(const s of pg.segments.filter(k=>!k.route)){
     const n=JSON.parse(read('live05/notes/'+group+'/'+s.n+'.json'));
     assert(book.includes(n.opinion)&&notes.toString('utf8').includes(n.opinion))
   }
 }
 assert(!book.includes('/*__PLAYER__*/')&&!book.includes('/*__TIMING__*/')&&!book.includes('/*__SAMPLE__*/'));
 console.log('PASS production HTML = screening source = Windows HTML = ZIP rebuild.');
 console.log('PASS six deliverables, CRC checked, 42 archive files, 39 stories, six interludes, 180 reviews and four summaries.');
})().catch(err=>{console.error(String(err.stack||err).slice(0,420));process.exitCode=1})
