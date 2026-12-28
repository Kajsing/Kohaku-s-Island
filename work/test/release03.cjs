const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),assert=require('node:assert/strict'),Zip=require('jszip');
process.chdir(path.join(__dirname,'..'));
const dir='../outputs/Raeveoen-03/',expected=['Dommerbogen.html','Raeveoen-Windows.zip','Raeveoen-panorama.png','Raeveoen.html','Raeveoen.mp4','Raeveoen.webp'];
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
(async()=>{
 assert.deepEqual(fs.readdirSync(dir).sort(),expected.sort());
 const files=Object.fromEntries(expected.map(x=>[x,fs.readFileSync(dir+x)]));
 for(const name of expected)console.log(name,files[name].length,sha(files[name]));
 const zip=await Zip.loadAsync(files['Raeveoen-Windows.zip'],{checkCRC32:true});
 const zfiles=Object.entries(zip.files).filter(([f,v])=>!v.dir).map(([f,v])=>f);
 assert.equal(zfiles.length,38);
 for(const name of zfiles){
   const f=name.slice('Raeveoen/'.length);
   assert(name.startsWith('Raeveoen/')&&!name.includes('..')&&!name.includes('\\'));
   assert(!/\.(?:wav|dat|psd|bak|log|exe|mp3)$/i.test(name));
   const b=await zip.file(name).async('nodebuffer');
   let source=f.startsWith('kilde/oe/src/')?f.slice('kilde/oe/'.length):'windows/dist/'+f;
   if(fs.existsSync(source))assert(b.equals(fs.readFileSync(source)),f);
   if(f==='Raeveoen.html')assert(b.equals(files[f]))
 }
 const p=files['Raeveoen-panorama.png'];assert.deepEqual([p.readUInt32BE(16),p.readUInt32BE(20)],[5120,1440]);
 assert(files['Raeveoen.mp4'].equals(fs.readFileSync('test/Raeveoen-hd-03.mp4')));
 assert(p.equals(fs.readFileSync('test/pano03-19.png')));
 assert(files['Raeveoen.webp'].equals(fs.readFileSync('test/post03.webp')));
 const html=files['Raeveoen.html'].toString('utf8');
 assert.equal(html.split('data:image/png;base64,').length-1,6);
 assert.equal(html.split('data:audio/mpeg;base64,').length-1,2);
 assert(!/C:\\Users\\|\.dat['"]|https:\/\/[^ ]{5}/i.test(html));
 assert.equal((html.match(/^act\('/gm)||[]).length,15);
 assert.equal((html.match(/^moment\('/gm)||[]).length,6);
 assert.equal((html.match(/^\s*extra\(\d+,/gm)||[]).length,20);
 console.log('PASS 6 deliverables, 38 ZIP files, archive CRC and release sources, 6 local paintings + 2 audio embeds, 15 + 20 + 6 scenes.');
})().catch(err=>{console.error(err.message.slice(0,240));process.exitCode=1})
