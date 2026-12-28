const fs=require('node:fs'), assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'), JSZip=require('jszip');
process.chdir(__dirname);
const check=process.argv[2]==='--check';
assert(process.argv.length===(check?3:2),'Usage: node pack07.cjs [--check]');
const release='../outputs/Raeveoen-07/', dist='windows07/obj/dist/';
const out=(check?'test/next07/native/':release)+'Raeveoen-Windows.zip';
const zip=new JSZip(), files=new Map();
function add(dest,bytes){
  const key='Raeveoen/'+dest;
  assert(!files.has(key),'Duplicate '+key);
  files.set(key,bytes);
  zip.file(key,bytes);
}
const read=path=>fs.readFileSync(path);
const html=read(release+'Raeveoen.html');
assert(read(dist+'Raeveoen.html').equals(html),'Build the Windows host with the current release HTML first.');
execFileSync(process.execPath,['build.cjs','windows07/obj/rebuilt-07.html']);
assert(read('windows07/obj/rebuilt-07.html').equals(html),'The supplied sources do not reproduce the release HTML.');
add('Raeveoen.html',html);
for(const name of ['Raeveoen.scr','Microsoft.Web.WebView2.Core.dll','WebView2Loader.dll','WebView2-LICENSE.txt','WebView2-NOTICE.txt']){
  add(name,read(dist+name));
}
for(const name of ['Windows.txt','Raeveoen.cs','app.manifest','Raeveoen.ico','build.ps1','BUILD.md','Smoke.cs']){
  const dest=name==='Windows.txt'?name:'kilde/'+name;
  const bytes=read('windows07/'+name);
  assert(read(dist+dest).equals(bytes),'Rebuild using -WithSource to include the latest '+name);
  add(dest,bytes);
}
const start=read('windows07/start.txt').toString('utf8').replace(/^\uFEFF/,'').replace(/\r?\n/g,'\r\n');
add('START HER.txt',Buffer.from('\ufeff'+start));
const sources=fs.readdirSync('src').sort().filter(f=>/^[a-z-]+\.(js|html)$/.test(f));
assert.equal(sources.length,32);
for(const name of sources)add('kilde/oe/src/'+name,read('src/'+name));
for(const name of ['build.cjs','udpak.cjs'])add('kilde/oe/'+name,read(name));
add('kilde/oe/Billedprompter.md',read('billedprompter.md'));
add('kilde/oe/README.md',read('windows07/oe.md'));
assert.equal(files.size,50);

(async()=>{
  const data=await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:6},platform:'DOS'});
  const unpacked=await JSZip.loadAsync(data,{checkCRC32:true});
  assert.equal(Object.values(unpacked.files).filter(f=>!f.dir).length,files.size);
  for(const [key,expected] of files){
    const bytes=await unpacked.file(key).async('nodebuffer');
    assert(bytes.equals(expected),'ZIP verification failed for '+key);
  }
  if(check)fs.mkdirSync('test/next07/native',{recursive:true});
  fs.writeFileSync(out,data);
  assert(read(out).equals(data),'Readback failed');
  console.log('Verified and packed',files.size,'files',data.length,'bytes in',out);
})().catch(err=>{console.error(err);process.exitCode=1});
