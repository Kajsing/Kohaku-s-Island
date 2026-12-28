process.env.ISLE08_DEV='../outputs/Raeveoen-08/Raeveoen.html';
const {make}=require('../../live08/project.cjs'),fs=require('fs'),assert=require('node:assert/strict');
const now=Date.now(),day=864e5,data=new Map(),storage={getItem:k=>data.get(k)||null,setItem:(k,v)=>data.set(k,v)};
const book=IslandLife.empty(now-6*day,5),out=make(960,300);
book.seconds+=17;
IslandLife.complete(book,60,0,now-6*day);
assert(IslandLife.adopt(storage,book));
function image(v,k){
 const g=make(1920,1080),world=IslandLife.sample(v,v.seconds,now);
 assert.equal(world.seats,3);
 SumiReef.draw(g,86,{day:1,sunset:0,night:0,world,actorScale:.3},68,12,1);
 for(const [i,x] of [754,1012].entries())out.drawImage(g.canvas,x-120,772,240,150,480*i,k*150,480,300);
 return [754,1012].map(x=>g.getImageData(x-28,819,54,60).data)
}
out.scale(1,.5);
const before=image(IslandLife.read(storage,now),0);
book.seconds+=22;IslandLife.complete(book,67,0,now-3*day);assert(IslandLife.adopt(storage,book));
const again=IslandLife.read(storage,now);
assert.equal(again.reef,129);
const after=image(again,2);
const hits=before.map((b,j)=>b.reduce((n,x,i)=>n+(i%4===0&&Math.abs(after[j][i]-x)>5?1:0),0));
fs.writeFileSync('test/next08/before-after-fans.png',out.canvas.toBuffer('image/png'));
for(const n of hits)assert(n>55);
console.log('PASS episode 68, save, reopen three days later, two fans in 69',hits);
