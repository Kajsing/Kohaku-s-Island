const fs=require('fs'),{createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(__dirname+'/../../..');globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const found=fs.readFileSync('build.cjs','utf8').match(/const scripts=\[([^\]]+)\]/)[1].split("'reef'")[0];
const scripts=found.replaceAll("'","").trim().split(',').filter(Boolean).map(s=>fs.readFileSync('src/'+s+'.js','utf8')).join('\n');
new Function(scripts)();
const sc=+(process.env.SC||.3),w=1920,h=1080;
const [key,x,y,wide,...times]=process.argv.slice(2).map(Number);
(async()=>{
 const moon=await loadImage('assets/night.png');
 const g=createCanvas(w,h).getContext('2d');
 const b=createCanvas(w,h).getContext('2d');
 const n=+(process.env.COLS||2),W=+(process.env.WIDTH||555),H=Math.round(W*9/16);
 const dst=createCanvas(n*W,H*Math.ceil(times.length/n)).getContext('2d');
 const smooth=a=>Math.min(1,Math.max(0,a));
 const world=IslandLife.sample(IslandLife.empty(),240);
 const out='test/next09/sleep/';
 for(const [i,t] of times.entries()){
  let track={};const params={wind:.24,actorScale:sc,world,night:1,day:0,sunset:0,...(process.env.TRACK?{track}:{})};
  g.drawImage(moon,0,0,w,h); drawSea(g,t,params);
  b.clearRect(0,0,w,h);const age=t+(+process.env.DELTA||0);
  if(t>reel[key-1].seconds){
   const trip=beachRoute(b,key-1,key,age,params,0,0);
   if(trip)trip.age=t-reel[key-1].seconds;
   b.clearRect(0,0,w,h);playAct(b,key,trip?0:t-reel[key-1].seconds,age,{...params,trip,source:key-1,carry:key})
  }else playAct(b,key-1,t,age,params);
  if(process.env.TRACK)console.log(t,track);
  b.save();b.globalCompositeOperation='source-atop'; b.fillStyle='rgba(30,26,99,.3)';b.fillRect(0,0,w,h);b.restore();
  g.drawImage(b.canvas,0,0);
  const a=i%n*W,d=Math.floor(i/n)*H;
  dst.drawImage(g.canvas,x-wide/2,y-wide*9/32,wide,wide*9/16,a,d,W,H);
  dst.fillStyle='#252343';dst.fillRect(a,d,67,24);dst.fillStyle='white';dst.font='16px Segoe UI';dst.fillText(t,a+6,d+18)
 }
 fs.writeFileSync(out+key+'.jpg',dst.canvas.toBuffer('image/jpeg',96));
})().catch(err=>{console.error(err.stack.slice(0,780));process.exitCode=1})
