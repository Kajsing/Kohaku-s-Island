'use strict';
// A landscape export can leave stale pixels outside its 3:1 canvas if the
// previous camera transform survives. Verify every large panorama on disk.
const {base}=require('./config.cjs');
const {loadImage,createCanvas}=require('@napi-rs/canvas');
const assert=require('node:assert/strict'),fs=require('node:fs');
const program=JSON.parse(fs.readFileSync(base+'program.json','utf8'));
const chapters=new Set(program.segments.filter(v=>v.wide).map(v=>v.n));
const dir=base+(process.argv.includes('--repair')?'repair/':'frames/');
(async()=>{
 let count=0;
 for(const g of program.groups.filter(g=>chapters.has(g.n))){
   const sheet=await loadImage(dir+g.filename);
   assert.equal(sheet.width,1920);
   const c=createCanvas(1920,720).getContext('2d');
   c.drawImage(sheet,0,0);
   const d=c.canvas.data();
   for(let i=0;i<Math.ceil(g.count/30);i++){
     const scale=i?.5:1,x0=i?1280:0,y0=i===2?360:0;
     const at=(x,y)=>(x0+Math.round(x*scale)+(y0+Math.round(y*scale))*1920)*4;
     let lit=0;
     for(let x=28;x<1279;x+=26){
       for(const y of [86,126,595,678]){
         const k=at(x,y);
         assert(Math.abs(d[k]-6)+Math.abs(d[k+1]-21)+Math.abs(d[k+2]-33)<22,'Bad letterbox '+g.filename+' view '+i)
       }
       for(const y of [231,349,413,489,534]){
         const k=at(x,y);
         if(d[k]+d[k+1]+d[k+2]>130)lit++
       }
     }
     assert(lit>41,'Missing panorama '+g.filename);
     count++
   }
 }
 assert(count>=60);
 console.log('PASS',count,'large panorama views with clear margins')
})().catch(err=>{console.error(err.message);process.exitCode=1})
