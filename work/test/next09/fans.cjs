process.env.ISLE09_DEV='../outputs/Kohakus-Island/Kohakus-Island.html';
const {make}=require('../../live09/project.cjs'),fs=require('fs'),assert=require('node:assert/strict');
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
fs.writeFileSync('test/next09/before-after-fans.png',out.canvas.toBuffer('image/png'));
for(const n of hits)assert(n>55);
console.log('PASS episode 68, save, reopen three days later, two fans in 69',hits);

// Visit the same coconut on each day and after reloading the saved world.
// Isolate the house layer from water and weather to compare actual strokes.
IslandLife.complete(book,75,0,now-6*day);
assert(IslandLife.adopt(storage,book));
const pictures=make(240*6,186),stagePixels=[];
function cut(model,d,story=75,age=10){
 const world=IslandLife.sample(model,model.seconds,now+(d-6)*day);
 const g=make(240,186);
 g.translate(-1138,-560);
 KaniHome(g,200,{world,night:1,wind:.25},story,age);
 const img=g.getImageData(0,0,240,186);
 return {world,canvas:g.canvas,pixels:img.data}
}
function changed(a,b){
 return a.reduce((n,x,i)=>n+(i%4===0&&Math.abs(b[i]-x)>5?1:0),0)
}
for(const [i,d] of [-1,0,1,2,3,5].entries()){
 let {world,canvas,pixels}=cut(i?IslandLife.read(storage,now):again,d);
 assert.equal(world.home,i);stagePixels.push(pixels);
 pictures.drawImage(canvas,240*i,0);
 if(!i)assert(pixels.every(x=>x===0));
 else assert(changed(stagePixels[i-1],pixels)>20);
}
assert.deepEqual(cut(IslandLife.read(storage,now),4).pixels,stagePixels[4]);
assert.deepEqual(cut(IslandLife.read(storage,now),6).pixels,stagePixels[5]);
const outside=cut(book,5,109,1),inside=cut(book,5,109,9.3),door=cut(book,5,109,4);
assert(changed(outside.pixels,inside.pixels)>30);
assert(changed(outside.pixels,door.pixels)>140);
fs.writeFileSync('test/next09/home-stages.png',pictures.canvas.toBuffer('image/png'));
console.log('PASS five daily coconut stages, door and lit window in the late visit');
