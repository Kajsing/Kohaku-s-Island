const fs=require('node:fs'),path=require('node:path'),zip=new(require('jszip'))(),assert=require('node:assert/strict');
process.chdir(__dirname);
const dist='windows05/dist/';
const base='Raeveoen/';
const out='../outputs/Raeveoen-05/Raeveoen-Windows.zip';
const add=(src,dest=src)=>zip.file(base+dest,fs.readFileSync(src));
for(let f of ['Raeveoen.html','Raeveoen.scr','Microsoft.Web.WebView2.Core.dll','WebView2Loader.dll','WebView2-LICENSE.txt','WebView2-NOTICE.txt','Windows.txt','kilde/Raeveoen.cs','kilde/app.manifest','kilde/Raeveoen.ico','kilde/build.ps1','kilde/BUILD.md','kilde/Smoke.cs'])add(dist+f,f);
zip.file(base+'START HER.txt','\ufeff'+fs.readFileSync('windows05/start.txt','utf8').replace(/\r?\n/g,'\r\n'));
for(let f of fs.readdirSync('src').sort().filter(f=>/^[a-z-]+\.(js|html)$/.test(f)))add('src/'+f,'kilde/oe/src/'+f);
for(let f of ['build.cjs','udpak.cjs'])add(f,'kilde/oe/'+f);
add('billedprompter.md','kilde/oe/Billedprompter.md');
add('windows05/oe.md','kilde/oe/README.md');
add('live05/Dommernoter.md','Dommernoter.md');
assert(fs.readFileSync(dist+'Raeveoen.html').equals(fs.readFileSync('../outputs/Raeveoen-05/Raeveoen.html')));
(async()=>{
 const data=await zip.generateAsync({type:'nodebuffer',compression:'DEFLATE',compressionOptions:{level:6},platform:'DOS'});
 const z=await new(require('jszip'))().loadAsync(data,{checkCRC32:true});
 const files=Object.keys(z.files).filter(f=>!z.files[f].dir);
 assert.equal(files.length,42);
 assert.equal(files.filter(f=>f.includes('/oe/src/')).length,23);
 assert((await z.file(base+'Raeveoen.html').async('nodebuffer')).equals(fs.readFileSync('../outputs/Raeveoen-05/Raeveoen.html')));
 assert((await z.file(base+'Raeveoen.scr').async('nodebuffer')).equals(fs.readFileSync(dist+'Raeveoen.scr')));
 fs.writeFileSync(out,data);
 console.log('Verified and packed',files.length,'files',data.length,'bytes');
})().catch(err=>{console.error(err.message);process.exitCode=1})
