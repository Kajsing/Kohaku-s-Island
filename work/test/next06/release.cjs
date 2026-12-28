const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),Zip=require('jszip'),{spawnSync}=require('node:child_process');
process.chdir(path.join(__dirname,'../..'));
const dir='../outputs/Raeveoen-06/',expected=['Dommerpanelet.html','Raeveoen-Windows.zip','Raeveoen-panorama.png','Raeveoen.html','Visningen.mp4','Strandpost.webp'];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const read=f=>fs.readFileSync(f,'utf8').trim();
(async()=>{
 assert.deepEqual(fs.readdirSync(dir).sort(),expected.sort());
 const checks=JSON.parse(read('live06/check.json')),pg=JSON.parse(read('live06/program.json'));
 assert.equal(sha(fs.readFileSync('../outputs/Raeveoen-04/Raeveoen.html')),'2577db27a721f3db6991272b0ede1b8c22c724910360253747d3eaca4b5dcee7');
 assert.equal(sha(fs.readFileSync('../outputs/Raeveoen-05/Raeveoen.html')),'a14506b23aa387099ff702d21bb4a39f514290f2ce511a1ecde2ced970449715');
 for(const name of expected)console.log(name,fs.statSync(dir+name).size);
 const zip=await Zip.loadAsync(fs.readFileSync(dir+'Raeveoen-Windows.zip'),{checkCRC32:true});
 const zfiles=Object.entries(zip.files).filter(([f,v])=>!v.dir).map(([f,v])=>f);
 assert.equal(zfiles.length,45);
 const folder=path.resolve('test/next06/archive');
 fs.mkdirSync(folder,{recursive:true});
 for(const name of zfiles){
   const f=name.slice('Raeveoen/'.length);
   assert(name.startsWith('Raeveoen/')&&!name.includes('..')&&!name.includes('\\'));
   assert(!/\.(?:wav|dat|psd|bak|log|exe|mp3)$/i.test(name));
   const b=await zip.file(name).async('nodebuffer');
   let source=f.startsWith('kilde/oe/src/')?f.slice('kilde/oe/'.length):'windows06/dist/'+f;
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
 for(const filename of [dst+'/Raeveoen.html',dir+'Raeveoen.html','windows06/dist/Raeveoen.html'])assert.equal(sha(fs.readFileSync(filename)),checks.sha);
 const p=fs.readFileSync(dir+'Raeveoen-panorama.png');assert.deepEqual([p.readUInt32BE(16),p.readUInt32BE(20)],[5120,1440]);
 const html=fs.readFileSync(dir+'Raeveoen.html','utf8');
 assert.equal(html.split('data:image/png;base64,').length-1,6);
 assert.equal(html.split('data:audio/mpeg;base64,').length-1,2);
 // The SVG namespace and the origin of the offline WebView are constants.
 // No external URL, network link or absolute profile path belongs in the build.
 const offline=html.replace("location.origin==='https://raeveoen.invalid'","offlineOrigin").replace("http://www.w3.org/2000/svg","svgNamespace");
 assert(html.includes("location.origin==='https://raeveoen.invalid'"));
 assert(!/C:\\Users\\|\.dat['"]|https?:\/\//i.test(offline));
 assert.equal((html.match(/^act\('/gm)||[]).length,15);
 assert.equal((html.match(/^moment\('/gm)||[]).length,6);
 assert.equal((html.match(/^\s*extra\(\d+,/gm)||[]).length,30);
 const notes=await zip.file('Raeveoen/Dommernoter.md').async('nodebuffer');
 assert(notes.equals(fs.readFileSync('live06/Dommernoter.md')));
 assert.equal((notes.toString('utf8').match(/^\*\*/gm)||[]).length,204);
 const book=read(dir+'Dommerpanelet.html');
 const prev='night06/pilot/jury/',old=JSON.parse(read(prev+'program.json')).segments;
 const open=book.indexOf('const show={"stories":['),end=book.indexOf(';\nconst backgrounds=',open);
 assert(open>0&&end>open);
 const view=JSON.parse(book.slice(open+'const show='.length,end));
 assert.equal(view.stories.length,51);
 const closeups=JSON.parse(read('live06/closeups.json'));
 assert.equal(closeups.sha,checks.sha);
 assert.equal(closeups.clips.length,10);
 assert.equal(closeups.seconds,120);
 assert.deepEqual(view.stories.filter(s=>s.again).map(s=>s.again),closeups.clips);
 for(const clip of closeups.clips)for(const note of clip.notes)assert(notes.toString('utf8').includes(note.opinion));
 assert.equal((notes.toString('utf8').match(/^\*[^*]/gm)||[]).length,40);
 assert.equal(view.tracks.length,4);assert.deepEqual(view.tracks.map(a=>a.length),[158,152,149,168]);
 assert(!book.includes('/*__CAPTIONS__*/')&&book.includes('id="texts"'));
 for(const [role,track] of view.tracks.entries()){
    const data=read('live06/'+['art','motion','audience','long'][role]+'.srt').replace(/\r/g,'').split(/\n{2,}/);
    assert.equal(data.length,track.length);
    const stamp=t=>new Date(t).toISOString().slice(11,23).replace('.',',');
    for(const [i,[t,end,line]] of track.entries()){
      assert.equal(data[i],[i+1,stamp(t)+' --> '+stamp(end),line].join('\n'))
    }
 }
 assert.equal(view.lensScale.length,51);assert(view.lensScale.every(z=>z>=1.35&&z<=2));
 assert.equal(sha(fs.readFileSync(dir+'Raeveoen.html')),JSON.parse(read('night06/wide-watch/start.json')).begin);
 assert(!book.includes('/*__PAIR__*/')&&book.includes('Før og nu'));
 for(const item of view.stories){
   const peer=old.find(s=>!s.route&&s.id===item.id);
   assert.equal(item.pilot.n,peer.n);assert.equal(item.title,peer.title);
   const archive=['art','motion','audience','long'].map(role=>JSON.parse(read(prev+'notes/'+role+'/'+peer.n+'.json')));
   assert.deepEqual(item.pilot.notes,archive)
 }
 for(const group of ['art','motion','audience','long']){
   assert(book.includes(read('live06/notes/'+group+'/helhed.txt')));
   for(const s of pg.segments.filter(k=>!k.route)){
     const n=JSON.parse(read('live06/notes/'+group+'/'+s.n+'.json'));
     assert(book.includes(JSON.stringify(n.opinion).slice(1,-1))&&notes.toString('utf8').includes(n.opinion))
   }
 }
 assert(!book.includes('/*__PLAYER__*/')&&!book.includes('/*__TIMING__*/')&&!book.includes('/*__SAMPLE__*/'));
 console.log('PASS production HTML = screening source = Windows HTML = ZIP rebuild.');
 console.log('PASS six deliverables, CRC checked, 45 archive files, 45 stories, six interludes, 204 reviews per round and four current summaries.');
})().catch(err=>{console.error(String(err.stack||err).slice(0,420));process.exitCode=1})
