// Review the actual presentation order against the paintings. The test
// writes only walk and interlude contact sheets next to this file.
const assert=require('node:assert/strict');
const {createCanvas,ready,records,make,render,light,save,settings,scratch}=require('./island.cjs');
const zoom=Number(process.argv[2]||.3),wide=process.argv.includes('wide');
const show=process.argv.includes('detail'),n=process.argv[3]&&Number(process.argv[3])||0;
const seq=[40,41,42,39,43,44,45,36,37,38].filter(i=>i<=reel.length);
const momentsAfter={5:1,11:2,16:4,29:6};
for(let i=1;i<=35;i++){seq.push(i);if(momentsAfter[i])seq.push(reel.length+momentsAfter[i])}
seq.push(reel.length+3,reel.length+5);
assert.equal(seq.length,records.length);
const frames=[],birthday=1800000000000,book=IslandLife.empty(birthday,7),fps=30;
let sky=null,cursor=0;
for(const [i,num] of seq.entries()){
 const rec=records[num-1],next=records[seq[i+1]-1];
 const later=i>=seq.length-2;
 if(i===seq.length-2){book.seconds=17997;sky=null}
 sky=IslandLife.forecast(sky,book,rec.id,rec.seconds,light(cursor/fps).night>.54);
 const push=(id,seconds,trip)=>{
   const length=Math.round(seconds*fps);
   const wall=birthday+(later?6*86400000:0)+cursor*1000/fps;
   frames.push({i:i+1,name:rec.name,id,seconds,trip,sky,clock:cursor/fps,book:{...book},wall});
   cursor+=length;book.seconds+=length/fps;
 };
 push(rec.id,rec.seconds,null);
 if(rec.number)IslandLife.complete(book,rec.id,0,birthday+cursor*1000/fps);
 if(next&&i!==seq.length-3){
   const walk=beachRoute(scratch,rec.id,next.id,cursor/fps,{...settings(zoom,wide),...light(cursor/fps)},0,0);
   if(walk)push(next.id,walk.seconds,walk);
 }
}
const all=frames.filter(f=>f.trip);
console.log(seq.length,'scenes,',all.length,'walks',all.map(f=>f.i+'='+f.trip.style).join(' '));
if(zoom===.3&&reel.length===45)assert.equal(new Set(all.map(f=>f.trip.style)).size,7);
const W=wide?2560:1600,H=wide?720:900;
const a=make(W,H),b=make(W,H),cols=n?3:4,w=show?519:wide?538:414,h=show?310:Math.round(w*H/W);
const items=n?frames.filter(f=>f.i===n&&!!f.trip===!process.argv.includes('pause')):all;
const sel=n?Array.from({length:12},(_,k)=>[items[0],(k+.5)/12]):items.map(f=>[f,.447]);
const rows=Math.ceil(sel.length/cols);
(async()=>{
 await ready();
 for(let row=0;row<rows;row+=4){
   const output=createCanvas(w*cols,h*Math.min(4,rows-row)),o=output.getContext('2d');
   for(const [j,[seg,f]] of sel.slice(cols*row,cols*(row+4)).entries()){
     const {id,trip,clock,book,wall,sky,seconds}=seg;
     const dt=f*seconds,track={},u=clock+dt;
     if(trip)trip.age=dt;
     const world=IslandLife.sample(book,book.seconds+dt,wall+dt*1000,null,sky);
     render(a,b,id,trip?0:dt,u,{...light(u),world,track,trip},0,zoom);
     const {girl,crab}=track;
     assert(girl&&crab);
     const x=j%cols*w,y=Math.floor(j/cols)*h;
     const width=Math.min(W,Math.max(Math.abs(girl.x-crab.x)+zoom*665,(crab.y-girl.y+558*zoom)*w/h,1130*zoom,300));
     const height=width*h/w;
     const cx=Math.max(.5*width,Math.min(W-.5*width,(girl.x+crab.x)/2-55*zoom*girl.dir));
     const cy=Math.max(.5*height,Math.min(H-.5*height,Math.max(girl.y-166*zoom,crab.y+32*zoom-.5*height)));
     if(show)o.drawImage(a.canvas,cx-width/2,cy-height/2,width,height,x,y,w,h);
     else o.drawImage(a.canvas,x,y,w,h);
     o.fillStyle='#192439bd';o.fillRect(x,y,140,21);o.fillStyle='#fff';o.font='14px Segoe UI';
     o.fillText([seg.i,trip?.style||'pause',dt.toFixed(2)+'s'].join(' · '),x+5,y+15);
   }
   const file=['tour',zoom,wide?'wide':'std',show?'detail':'full',n||'all',row].join('-');
   save(file,output);console.log(file);
 }
})().catch(err=>{console.error(err);process.exitCode=1});
