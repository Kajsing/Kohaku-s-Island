const fs=require('node:fs'), assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'), JSZip=require('jszip');
process.chdir(__dirname);
const check=process.argv[2]==='--check';
assert(process.argv.length===(check?3:2),'Usage: node pack09.cjs [--check]');
const release='../outputs/Kohakus-Island/', dist='windows09/obj/dist/';
const out=(check?'test/next09/native/':release)+'Kohakus-Island-Windows.zip';
const zip=new JSZip(), files=new Map();
function add(dest,bytes){
  const key='Kohakus-Island/'+dest;
  assert(!files.has(key),'Duplicate '+key);
  files.set(key,bytes);
  zip.file(key,bytes);
}
const read=path=>fs.readFileSync(path);
const html=read(release+'Kohakus-Island.html');
assert(read(dist+'Kohakus-Island.html').equals(html),'Build the Windows host with the current release HTML first.');
execFileSync(process.execPath,['archive-09/build.cjs','../windows09/obj/rebuilt-09.html']);
assert(read('windows09/obj/rebuilt-09.html').equals(html),'The supplied sources do not reproduce the release HTML.');
add('Kohakus-Island.html',html);
for(const name of ['Kohakus-Island.scr','Microsoft.Web.WebView2.Core.dll','WebView2Loader.dll','WebView2-LICENSE.txt','WebView2-NOTICE.txt']){
  add(name,read(dist+name));
}
for(const name of ['Windows.txt','Kohakus-Island.cs','app.manifest','Kohakus-Island.ico','build.ps1','BUILD.md','Smoke.cs']){
  const dest=name==='Windows.txt'?name:'source/'+name;
  const bytes=read('windows09/'+name);
  assert(read(dist+dest).equals(bytes),'Rebuild using -WithSource to include the latest '+name);
  add(dest,bytes);
}
const start=read('windows09/start.txt').toString('utf8').replace(/^\uFEFF/,'').replace(/\r?\n/g,'\r\n');
add('START HERE.txt',Buffer.from('\ufeff'+start));
const sources=fs.readdirSync('archive-09/src').sort().filter(f=>/^[a-z-]+\.(js|html)$/.test(f));
assert.equal(sources.length,42);
for(const name of sources)add('source/island/src/'+name,read('archive-09/src/'+name));
add('source/island/build.cjs',read('archive-09/portable.cjs'));
add('source/island/extract.cjs',read('udpak.cjs'));
add('source/island/Image-prompts.md',read('billedprompter.md'));
add('source/island/README.md',read('windows09/island/README.md'));
assert.equal(files.size,60);

(async()=>{
  const data=await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:6},platform:'DOS'});
  const unpacked=await JSZip.loadAsync(data,{checkCRC32:true});
  assert.equal(Object.values(unpacked.files).filter(f=>!f.dir).length,files.size);
  for(const [key,expected] of files){
    const bytes=await unpacked.file(key).async('nodebuffer');
    assert(bytes.equals(expected),'ZIP verification failed for '+key);
  }
  if(check)fs.mkdirSync('test/next09/native',{recursive:true});
  fs.writeFileSync(out,data);
  assert(read(out).equals(data),'Readback failed');
  console.log('Verified and packed',files.size,'files',data.length,'bytes in',out);
})().catch(err=>{console.error(err);process.exitCode=1});
