const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'), JSZip=require('jszip');
const read=path=>fs.readFileSync(path);
process.chdir(__dirname);
(async()=>{
 const zip=await JSZip.loadAsync(read('Raeveoen-Windows.zip'),{checkCRC32:true});
 const target=path.resolve('roundtrip');
 // udpak.cjs keeps existing assets. Start with an empty folder on every run.
 const dir=fs.existsSync(target)?fs.mkdtempSync(target+'-'):target;
 const entries=Object.values(zip.files).filter(f=>!f.dir);
 assert.equal(entries.length,55);
 for(const entry of entries){
   const file=path.resolve(dir,entry.name);
   assert(file.startsWith(dir+path.sep+'Raeveoen'+path.sep));
   fs.mkdirSync(path.dirname(file),{recursive:true});
   fs.writeFileSync(file,await entry.async('nodebuffer'));
 }
 const root=dir+'/Raeveoen/',src=root+'kilde/oe/';
 for(const name of ['Raeveoen.scr','Microsoft.Web.WebView2.Core.dll','WebView2Loader.dll','WebView2-LICENSE.txt','WebView2-NOTICE.txt','Windows.txt']){
   assert(read(root+name).equals(read('../../../windows08/obj/dist/'+name)),name);
 }
 for(const name of ['Raeveoen.cs','Raeveoen.ico','app.manifest','build.ps1','Smoke.cs','BUILD.md']){
   assert(read(root+'kilde/'+name).equals(read('../../../windows08/'+name)),name);
 }
 for(const tool of ['udpak.cjs','build.cjs']){
   assert(read(src+tool).equals(read('../../../'+tool)),tool);
   execFileSync(process.execPath,[src+tool],{stdio:'inherit'});
 }
 const assets=fs.readdirSync(src+'assets/');
 assert.equal(assets.length,8);
 for(const name of assets)assert(read(src+'assets/'+name).equals(read('../../../assets/'+name)),name);
 assert(read(src+'Raeveoen.html').equals(read(dir+'/Raeveoen/Raeveoen.html')));
 assert(read(src+'Raeveoen.html').equals(read('../../../../outputs/Raeveoen-08/Raeveoen.html')));
 console.log('Round trip OK',dir);
})().catch(err=>{console.error(err);process.exitCode=1});
