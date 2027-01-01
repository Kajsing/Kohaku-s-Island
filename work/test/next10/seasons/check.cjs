'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
Object.assign(globalThis,{Path2D,OffscreenCanvas:class{constructor(w,h){return createCanvas(w,h)}}});
const js=f=>fs.readFileSync('src/'+f+'.js','utf8');
const modules=fs.readFileSync('build.cjs','utf8').match(/const scripts=\[([^\]]+)\]/)[1].replaceAll("'","").split(',');
const code=modules.slice(0,modules.indexOf('sound')).map(js).join('\n');
new Function(code)();
const view=js('view'),renderer=view.slice(view.indexOf('function render('),view.indexOf('function setSize'));
const render=new Function('stages','const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderer+';return render');
const write=(c,name)=>fs.writeFileSync(path.join(__dirname,name+'.jpg'),c.toBuffer('image/jpeg',96));
(async()=>{
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(f=>loadImage('assets/'+f+'.png')));
 const draw=render(stages);
 const seasons=['spring','summer','autumn','winter'];
 for(const [w,h,wide] of [[1672,941,false],[2172,724,true]]){
   const deck=createCanvas(w,h),dc=deck.getContext('2d'),layer=createCanvas(w,h).getContext('2d');
   const cellW=wide?660:540,cellH=Math.round(cellW*h/w);
   const sheet=createCanvas(cellW*3,cellH*4);
   const name=wide?'wide':'normal';
   for(const [j,season] of seasons.entries()){
     let compile=0;
     for(let i=0;i<3;i++){
       const palette={season,day:+(i===0),sunset:+(i===1),night:+(i===2),panorama:wide};
       const start=performance.now(),plates=IslandSeasons.plates(stages,palette);
       compile+=performance.now()-start;
       if(season==='spring')assert.equal(plates,stages);
       else {
         assert.notEqual(plates[i+3*wide],stages[i+3*wide]);
         assert.equal(plates,IslandSeasons.plates(stages,palette))
       }
       draw(dc,layer,59,4.2,113.1,palette,0,.3);
       const one=dc.getImageData(0,0,w,h);
       assert.equal(one.data[3],255);
       const title=name+'-'+season+'-'+i;
       write(deck,title);
       const frame=await loadImage(path.join(__dirname,title+'.jpg'));
       sheet.getContext('2d').drawImage(frame,cellW*i,cellH*j,cellW,cellH);
       draw(dc,layer,59,4.2,114.4,palette,0,.3);
       assert(!Buffer.from(one.data).equals(Buffer.from(dc.getImageData(0,0,w,h).data)),'animation stopped '+title);
       draw(dc,layer,59,4.2,113.1,palette,0,.3);
       assert(Buffer.from(one.data).equals(Buffer.from(dc.getImageData(0,0,w,h).data)),'non-repeatable '+title)
     }
     console.log(name,season,'all backdrops ready in',Math.round(compile),'ms');
   }
   write(sheet,name+'-seasons');
   draw(dc,layer,59,4.2,113.1,{season:'winter',day:1,sunset:0,night:0},0,1);
   write(deck,name+'-cast')
 }
 const partial=stages.slice(0,3);
 for(const season of seasons){
   const o={season,day:1,sunset:0,night:0,panorama:false,wind:.56,squall:0};
   assert(IslandSeasons.plates(partial,o)[0]);
   const scratch=createCanvas(640,360),c=scratch.getContext('2d');
   c.scale(1/3,1/3);
   const air=sec=>{
     c.clearRect(0,0,1920,1080);
     IslandSeasons.garden(c,sec,o);
     IslandSeasons.air(c,sec,o,0,sec);
     return Buffer.from(c.getImageData(0,0,640,360).data)
   };
   const a=air(12);
   assert(!a.equals(air(13)),'no seasonal movement in '+season);
   assert(a.equals(air(12)),'seasonal movement changed after seeking');
   for(const who of ['kohaku','kani','sumi']){
     c.clearRect(0,0,1920,1080);
     c.save();c.translate(960,540);
     IslandSeasons.scarf(c,who,0);c.restore();
     assert.equal(c.getImageData(250,110,140,130).data.some(x=>x>0),season==='winter','wardrobe '+who+' '+season)
   }
 }
 console.log('PASS 24 seasonal paintings, moving, repeatable, and cached')
})().catch(err=>{console.error(err);process.exitCode=1});
