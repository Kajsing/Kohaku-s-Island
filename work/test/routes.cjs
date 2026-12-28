// Renders the real animation code, sampling the same normalized poses as in
// the viewer. NN is the one-based chapter printed in the gallery.
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'..'));
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const artCode=['head','kohaku','crab','props','fox','gull','sea','panosea','stories','walk','beach','grove','evening','moments','secrets','end-stories'].map(src).join('\n');
new Function(artCode)();
const film=src('view');
const renderBody=film.slice(film.indexOf('function light('),film.indexOf('function setSize'));
const getRenderer=new Function('stages','const allScenes=reel.concat(moments);const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderBody+';return {render,light}');
const make=(w,h)=>[createCanvas(w,h).getContext('2d',{alpha:false}),createCanvas(w,h).getContext('2d')];
(async()=>{
  fs.mkdirSync('test/jury',{recursive:true});
  const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(f=>loadImage(path.resolve('assets/'+f+'.png'))));
  const {render,light}=getRenderer(stages);
  const a=make(1536,864),b=make(2816,792);
  const scratch=createCanvas(1,1).getContext('2d'), arr=[];
  const opt={...light(1,1),wind:.35,actorScale:.3};
  for(let rec of [...reel,...moments]){
   const pt=(age)=>{
     const track={};playAct(scratch,rec.id,age,age+13*rec.id,{...opt,track},0);
     return ['girl','crab'].map(role=>track[role]?[track[role].x,track[role].y].map(Math.round):['-','-']).flat();
   };
   const endPts=[...pt(.001),...pt(rec.seconds-.001)];
   console.log(rec.number||rec.id+1,endPts.join(' '),rec.name)
   arr.push([rec.number||rec.id+1,rec.name,endPts]);
  }
  fs.writeFileSync('test/marks.json',JSON.stringify(arr))
})().catch(err=>{console.error(err.message,err.stack.slice(0,320));process.exitCode=1})
