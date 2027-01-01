'use strict';
// node test/next10/compare.cjs file.html label 7@15 8@15 10@24:0.45
const fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright-core');
const {pathToFileURL}=require('node:url');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const program=require('../../screen10/cutA/program.json');
const [file,label,...args]=process.argv.slice(2);
const sections=args.map(str=>{
 const [key,at]=str.split('@'),[sec,size,center,width,height,night]=at.split(':').map(Number);
 const segment=program.segments.find(g=>g.n===+key.replace('w','')&&!!g.route===key.endsWith('w'));
 return {segment,sec,size:size||.3,center:center||960,width:width||1290,height:height||745,night}
});
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--disable-background-networking']});
 try{
 const errors=[];
 const page=await b.newPage({offline:true,viewport:{width:1920,height:1080}});
 page.on('pageerror',e=>errors.push(e.message));
 page.setDefaultTimeout(45000);
 const w=750,h=300,canvas=createCanvas(2*w,h*sections.length),ctx=canvas.getContext('2d');
 for(const [i,p] of ['screen10/cutA/pilot/Kohakus-Island.html',file].entries()){
   const url=pathToFileURL(path.resolve(p)).href;
   await page.goto(url+'#studio');await page.waitForFunction(()=>window.islandReady);
   for(const [j,obj] of sections.entries()){
    const output=await page.evaluate(({segment:s,sec,size,center,width,height,night})=>{
      const w=IslandLife.sample(s.book,s.book.seconds+sec,s.wall+1000*sec,null,s.sky);
      Object.assign(w,IslandYear.at(w,s.wall+1000*sec,s.season));
      const tone=s.mode||reel[s.id]?.tone||({117:1,115:3,116:3}[s.id])||1;
      if(s.route)s.route.age=sec;
      illustrate(s.id,s.route?0:sec,s.first/30+sec,{day:night==null?+(tone===1):0,sunset:night==null?+(tone===2):1-night,night:night??+(tone===3),world:w,source:s.entry?.from,trip:s.route,carry:s.entry?.length===0?s.entry.from+1:0},0,size);
      const c=document.createElement('canvas');c.width=750;c.height=300;
      const h=width*.4;
      c.getContext('2d').drawImage(document.getElementById('stage'),center-width*.5,Math.min(1080-h,height-h*.55),width,h,0,0,750,300);
      return c.toDataURL('image/jpeg',.97)
    },obj);
    const frame=await loadImage(Buffer.from(output.split(',')[1],'base64'));ctx.drawImage(frame,i*w,j*h);
    ctx.fillStyle='#182234d9';ctx.fillRect(i*w,j*h,150,22);ctx.fillStyle='#fff';ctx.font='14px Segoe UI';ctx.fillText((i?'After ':'Before ')+args[j],i*w+5,j*h+16)
   }
 }
 if(errors.length)throw Error(errors.join().slice(0,320));
 fs.writeFileSync(path.join(__dirname,label+'.jpg'),canvas.toBuffer('image/jpeg',95));
 console.log(label,sections.length)
 }finally{await b.close()}
})().catch(err=>{console.error(err.stack?.slice(0,800));process.exitCode=1})
