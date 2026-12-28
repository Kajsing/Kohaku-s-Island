const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process'), JSZip=require('jszip');
const read=path=>fs.readFileSync(path);
process.chdir(__dirname);
(async()=>{
 const zip=await JSZip.loadAsync(read('Raeveoen-Windows.zip'),{checkCRC32:true});
 const dir=path.resolve('roundtrip');
 const entries=Object.values(zip.files).filter(f=>!f.dir);
 assert.equal(entries.length,50);
 for(const entry of entries){
   const file=path.resolve(dir,entry.name);
   assert(file.startsWith(dir+path.sep+'Raeveoen'+path.sep));
   fs.mkdirSync(path.dirname(file),{recursive:true});
   fs.writeFileSync(file,await entry.async('nodebuffer'));
 }
 const src=dir+'/Raeveoen/kilde/oe/';
 for(const tool of ['udpak.cjs','build.cjs'])execFileSync(process.execPath,[src+tool],{stdio:'inherit'});
 const assets=fs.readdirSync(src+'assets/');
 assert.equal(assets.length,8);
 for(const name of assets)assert(read(src+'assets/'+name).equals(read('../../../assets/'+name)),name);
 assert(read(src+'Raeveoen.html').equals(read(dir+'/Raeveoen/Raeveoen.html')));
 assert(read(src+'Raeveoen.html').equals(read('../../../../outputs/Raeveoen-07/Raeveoen.html')));
 console.log('Round trip OK');
})().catch(err=>{console.error(err);process.exitCode=1});
