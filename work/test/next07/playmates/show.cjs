const fs=require('fs'), path=require('path'), assert=require('node:assert/strict'), crypto=require('crypto');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
globalThis.Path2D=Path2D; globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const read=f=>fs.readFileSync('src/'+f+'.js','utf8');
const code=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','secrets','end-stories','tidemarks'].map(read).join('\n');
new Function(code)();
const n=Number(process.argv[2]||51), camera=Number(process.argv[3]||1), kind=process.argv[4]||'sheet',frames=process.argv.slice(5).map(Number);
const world={...IslandLife.sample({...IslandLife.empty(1800000000000,7),seconds:330,boat:1,boot:1,crown:2,castle:329,shell:3,glow:4},330,1800200000000,null,null),bond:3,friends:32767};
function context(w=1920,h=1080){return createCanvas(w,h).getContext('2d')}
const draw=(g,s,age,cam=1,wide=false,clock=127,book=world)=>{
 const o={actorScale:cam,panorama:wide,wind:.46,world:book,night:0,sunset:0,track:{}};
 const id=s.id;g.save();
 if(book){paintKeepsakes(g,age+clock,o,id,age);Strandspor.paint(g,age+clock,o,id)}
 playAct(g,id,age,age+clock,o,0);
 g.restore();
 return o.track
};
(async function(){
 console.log('mode',kind,world.bloom,world.castle,world.crown);
 const scene=reel.find(r=>r.number===n);
 if(kind==='checks'){
   const scratch=context(1,1);
   const g=context(960,540);
   const episodes=reel.filter(r=>r.number>50&&r.number<=55);
   assert.equal(episodes.length,5);
   for(const scene of episodes){
     assert.equal(scene.id,scene.number-1);
     console.log(scene.number,scene.name,scene.seconds,scene.id);
     for(const a of [0,scene.seconds-.001])for(const cam of [.2,.3,.5,.75,1]) {
       const track=draw(scratch,scene,a,cam);
       for(const key of ['girl','crab'])assert(track[key]&&Number.isFinite(track[key].x+track[key].y));
       assert.equal(!!track.sumi,scene.number!==54);
     }
     const digest=(a,cam)=>{g.resetTransform();g.clearRect(0,0,960,540);g.scale(.5,.5);draw(g,scene,a,cam,Math.floor(a)%2===0);return crypto.createHash('sha256').update(g.canvas.data()).digest('hex')};
     const hashes=[];
     for(let q=1; q<=scene.seconds*4;q+=3){const a=q/4,cam=[.2,.3,.65,1][q%4];hashes.push([a,cam,digest(a,cam)])}
     for(const [a,cam,h] of hashes.reverse())assert.equal(h,digest(a,cam));
     console.log('order independent',hashes.length);
   }
   let transitions=0,poses=0;
   for(const panorama of [false,true])for(const cam of [.2,.3,.5,.75,1])for(let n=50;n<=55;n++){
     const opts={actorScale:cam,panorama,day:1,wind:.46,world,sunset:0,night:0};
     const trip=beachRoute(scratch,n-1,n,127,opts,0,0);
     if(!trip){console.log('no walk',n,cam,panorama);continue}
     transitions++;
     assert(trip.seconds>0&&trip.seconds<10);
     for(const f of [0,.5,1]){
       const track={};
       playAct(scratch,n,0,127+f*trip.seconds,{...opts,trip:{...trip,age:f*trip.seconds},track},0);
       for(const [role,p] of Object.entries(track)){
         assert(Number.isFinite(p.x+p.y+p.s));
         const limit=f===1?trip.b[role]:f===0?trip.a[role]:null;
         if(limit)assert(Math.hypot(limit.x-p.x,limit.y-p.y)<.05,[n,role,limit.x,p.x,limit.y,p.y,cam]);
       }
       poses++;
     }
   }
   console.log('walks',transitions,'poses',poses);
   return;
 }
 const pane=kind==='wide';
 const width=pane?2172:1920,height=pane?724:1080;
 const art=await loadImage('assets/'+(pane?'pano':'day')+'.png');
 const ctx=context(width,height),ages=frames.length?frames:Array.from({length:16},(_,i)=>(i+.5)*scene.seconds/16);
 const cols=Math.min(ages.length,ages.length>9?3:2), rows=Math.ceil(ages.length/cols);
 const crop=pane?(camera>=.64?[526,118,1120,525]:[615,338,960,303]):camera>=.64?[0,40,1920,970]:[225,450,1480,520];
 if(kind==='one')crop.splice(0,4,0,0,width,height);
 const w=kind==='one'?width:(cols===3?592:878), h=Math.round(w*crop[3]/crop[2]),out=context(w*cols,h*rows);
 for(const [i,t] of ages.entries()){
  ctx.save();ctx.drawImage(art,0,0,width,height);
  if(pane){ctx.translate(1086,65);ctx.scale(.565625,.565625);ctx.translate(-960,0)}
  draw(ctx,scene,t,camera,pane,127,kind==='plain'?null:world);
  ctx.restore();
  out.save();out.translate(w*(i%cols),h*Math.floor(i/cols));out.drawImage(ctx.canvas,...crop,0,0,w,h);
  out.fillStyle='#231228ee';out.fillRect(0,0,68,28);out.fillStyle='white';out.font='19px sans-serif';out.fillText(t.toFixed(2),4,21);
  out.restore();
 }
 fs.writeFileSync(path.join(__dirname,n+'-'+kind+'.jpg'),out.canvas.toBuffer('image/jpeg',96));
})().catch(err=>{console.log(err.message,err.stack.substring(0,900));process.exit(1)});
