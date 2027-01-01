const fs=require('node:fs'), assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'), JSZip=require('jszip');
process.chdir(__dirname);
const check=process.argv[2]==='--check';
assert(process.argv.length===(check?3:2),'Usage: node pack10.cjs [--check]');
const release='../outputs/Kohakus-Island-1.0/', dist='windows10/obj/dist/';
const out=(check?'test/next10/native/':release)+'Kohakus-Island-Windows.zip';
const zip=new JSZip(), files=new Map();
function add(dest,bytes){
  const key='Kohakus-Island/'+dest;
  assert(!files.has(key),'Duplicate '+key);
  files.set(key,bytes);
  zip.file(key,bytes);
}
const read=path=>fs.readFileSync(path);
const html=read((check?dist:release)+'Kohakus-Island.html');
assert(read(dist+'Kohakus-Island.html').equals(html),'Build the Windows host with the current release HTML first.');
execFileSync(process.execPath,['build.cjs','windows10/obj/rebuilt-10.html']);
assert(read('windows10/obj/rebuilt-10.html').equals(html),'The supplied sources do not reproduce the release HTML.');
add('Kohakus-Island.html',html);
for(const name of ['Kohakus-Island.scr','Microsoft.Web.WebView2.Core.dll','WebView2Loader.dll','WebView2-LICENSE.txt','WebView2-NOTICE.txt']){
  add(name,read(dist+name));
}
for(const name of ['Windows.txt','Kohakus-Island.cs','Settings.cs','app.manifest','Kohakus-Island.ico','build.ps1','BUILD.md','Smoke.cs']){
  const dest=name==='Windows.txt'?name:'source/'+name;
  const bytes=read('windows10/'+name);
  assert(read(dist+dest).equals(bytes),'Rebuild using -WithSource to include the latest '+name);
  add(dest,bytes);
}
const start=read('windows10/start.txt').toString('utf8').replace(/^\uFEFF/,'').replace(/\r?\n/g,'\r\n');
add('START HERE.txt',Buffer.from('\ufeff'+start));
const sources=fs.readdirSync('src').sort().filter(f=>/^[a-z-]+\.(js|html)$/.test(f));
assert.equal(sources.length,47);
for(const name of sources)add('source/island/src/'+name,read('src/'+name));
add('source/island/build.cjs',read('build.cjs'));
add('source/island/extract.cjs',read('udpak.cjs'));
add('source/island/Image-prompts.md',read('billedprompter.md'));
add('source/island/README.md',read('windows10/island/README.md'));
assert.equal(files.size,66);

(async()=>{
  const data=await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:6},platform:'DOS'});
  const unpacked=await JSZip.loadAsync(data,{checkCRC32:true});
  assert.equal(Object.values(unpacked.files).filter(f=>!f.dir).length,files.size);
  for(const [key,expected] of files){
    const bytes=await unpacked.file(key).async('nodebuffer');
    assert(bytes.equals(expected),'ZIP verification failed for '+key);
  }
  if(check)fs.mkdirSync('test/next10/native',{recursive:true});
  fs.writeFileSync(out,data);
  assert(read(out).equals(data),'Readback failed');
  console.log('Verified and packed',files.size,'files',data.length,'bytes in',out);
})().catch(err=>{console.error(err);process.exitCode=1});
