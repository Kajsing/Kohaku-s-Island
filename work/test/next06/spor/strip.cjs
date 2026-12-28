const {createCanvas,ready,records,make,scenes,route,render,light,save}=require('./island.cjs');
const [arg='17',zoom='.3',view='detail',fractions='',width='4']=process.argv.slice(2);
const scene=+arg.replace(/[^0-9]/g,''),walk=arg.startsWith('w'),size=Number(zoom);
const wide=view.includes('wide'),detail=view.includes('detail'),full=view.includes('full');
const seg=scenes[scene-1],r=walk?route(scene,size,wide):null;
if(walk&&!r)throw Error('Missing route '+arg);
if(r&&process.env.STYLE)r.style=process.env.STYLE;
const id=walk?scenes[scene].id:seg.id;
const length=(walk?r:records[id]).seconds;
const sec=(seg.first+(walk?seg.frames:0))/30;
const cols=+width;
const times=(fractions?fractions.split(',').map(Number):Array.from({length:12},(_,i)=>(i+.5)/12)).map(x=>walk?x*length:fractions?x:x*length);
const w=wide?3840:1920,h=1080;
const a=make(w,h),b=make(w,h);
const W=full?(wide?1536:960):detail?454:544,H=full?Math.round(W*h/w):detail?306:Math.round(W*h/w);
const frame=createCanvas(W*cols,H*Math.ceil(times.length/cols)),o=frame.getContext('2d');
(async()=>{
 await ready();
 for(const [j,t] of times.entries()){
   if(walk)r.age=t;
   const track={};
   const book={...seg.book};
   if(walk&&seg.episode){book.seconds+=seg.frames/30;IslandLife.complete(book,seg.id,0)}
   const world=IslandLife.sample(book,book.seconds+t,seg.wall+t*1000);
   if(view.includes('rain'))world.rain=.89;
   const env={...light(sec+t,view.includes('day')?1:0),trip:r,track};
   if(!view.includes('plain'))env.world=world;
   render(a,b,id,walk?0:t,sec+t,env,0,size);
   const x=(j%cols)*W,y=Math.floor(j/cols)*H;
   const {girl,crab}=track;
   const fw=Math.min(w,Math.max(Math.abs(girl.x-crab.x)+size*810,size*1280,380,(crab.y-girl.y+size*732)*W/H)),fh=fw*H/W;
   const cx=Math.max(fw/2,Math.min(w-fw/2,(girl.x+crab.x)/2-67*size*girl.dir)),cy=Math.max(fh/2,Math.min(h-fh/2,Math.max(girl.y-211*size,crab.y+26*size-fh/2)));
   if(detail)o.drawImage(a.canvas,cx-fw/2,cy-fh/2,fw,fh,x,y,W,H);else o.drawImage(a.canvas,x,y,W,H);
   o.fillStyle='#192439bd';o.fillRect(x,y,65,21);o.fillStyle='#fff';o.font='14px Segoe UI';o.fillText(t.toFixed(2)+' s',x+5,y+15)
 }
 const file=[arg,zoom,view].join('-');save(file,frame);console.log(file,seg.title,r?.style);
})().catch(err=>{console.error(err);process.exitCode=1});
