const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'), JSZip=require('jszip');
const read=path=>fs.readFileSync(path);
process.chdir(__dirname);
(async()=>{
 const release='../../../../outputs/Kohakus-Island/';
 const fromRelease=process.argv[2]==='--release';
 assert.equal(process.argv.length,fromRelease?3:2,'Usage: node check.cjs [--release]');
 const zip=await JSZip.loadAsync(read((fromRelease?release:'')+'Kohakus-Island-Windows.zip'),{checkCRC32:true});
 const target=path.resolve('roundtrip');
 // extract.cjs keeps existing assets. Start with an empty folder on every run.
 const dir=fs.existsSync(target)?fs.mkdtempSync(target+'-'):target;
 const entries=Object.values(zip.files).filter(f=>!f.dir);
 assert.equal(entries.length,60);
 for(const entry of entries){
   const file=path.resolve(dir,entry.name);
   assert(file.startsWith(dir+path.sep+'Kohakus-Island'+path.sep));
   fs.mkdirSync(path.dirname(file),{recursive:true});
   fs.writeFileSync(file,await entry.async('nodebuffer'));
 }
 const root=dir+'/Kohakus-Island/',src=root+'source/island/';
 for(const name of ['Kohakus-Island.scr','Microsoft.Web.WebView2.Core.dll','WebView2Loader.dll','WebView2-LICENSE.txt','WebView2-NOTICE.txt','Windows.txt']){
   assert(read(root+name).equals(read('../../../windows09/obj/dist/'+name)),name);
 }
 for(const name of ['Kohakus-Island.cs','Kohakus-Island.ico','app.manifest','build.ps1','Smoke.cs','BUILD.md']){
   assert(read(root+'source/'+name).equals(read('../../../windows09/'+name)),name);
 }
 const guide=read('../../../windows09/start.txt').toString('utf8').replace(/^\uFEFF/,'').replace(/\r?\n/g,'\r\n');
 assert.equal(read(root+'START HERE.txt').toString('utf8'),'\ufeff'+guide);
 assert(read(src+'README.md').equals(read('../../../windows09/island/README.md')));
 assert(read(src+'Image-prompts.md').equals(read('../../../billedprompter.md')));
 const sources=fs.readdirSync(src+'src/');
 assert.equal(sources.length,42);
 for(const name of sources)assert(read(src+'src/'+name).equals(read('../../../archive-09/src/'+name)),name);
 for(const [tool,source] of [['extract.cjs','udpak.cjs'],['build.cjs','archive-09/portable.cjs']]){
   assert(read(src+tool).equals(read('../../../'+source)),tool);
   execFileSync(process.execPath,[src+tool],{stdio:'inherit'});
 }
 const assets=fs.readdirSync(src+'assets/');
 assert.equal(assets.length,8);
 for(const name of assets)assert(read(src+'assets/'+name).equals(read('../../../assets/'+name)),name);
 assert(read(src+'Kohakus-Island.html').equals(read(root+'Kohakus-Island.html')));
 assert(read(src+'Kohakus-Island.html').equals(read(release+'Kohakus-Island.html')));
 console.log('Round trip OK',fromRelease?'release':'test',dir);
})().catch(err=>{console.error(err);process.exitCode=1});
