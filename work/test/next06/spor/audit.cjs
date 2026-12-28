// All start/finish combinations, including shuffled scenes, plus drawn replays.
const assert=require('node:assert/strict');
const {make,ready,records,route,render,light,settings,scratch}=require('./island.cjs');
const {abs,hypot,max,min}=Math;
const styles=['stroll','tracks','race','wait','dance','breeze','salute'];
const count=Object.fromEntries(styles.map(s=>[s,0]));
const roles=['girl','crab'];
const same=(first,second,tag)=>{
  for(const key of ['x','y','s','dir']){
    const d=abs(first[key]-second[key]);if(d>.002||!Number.isFinite(d))assert.fail(tag+' '+key+' '+first[key]+' vs '+second[key]);
  }
};
let none=0,motion=0,replays=0,photos=0,steps=0;
const fastest={girl:0,crab:0},at={};
const quarter=process.argv.includes('--quick');
const controlSizes=quarter?[.3,1]:Array.from({length:17},(_,i)=>(20+i*5)/100);
const samples={};
const renderSizes=[.2,.3,.55,.75,1];
const cues=()=>{
 const pick=n=>beachRoute(scratch,n-1,n,123,settings(.3),0,0);
 const point=(r,q)=>sampleWalk({...r,age:r.seconds*q},.3);
 for(const n of [6,9,28]){
   const race=pick(n);assert.equal(race.style,'race');
   const gap=q=>{const [g,k]=point(race,q);return k.x-g.x};
   assert(gap(0)*gap(.34)<0&&gap(.34)*gap(.61)<0,'Both take turns in front '+n);
   assert.deepEqual(pick(n),race);
 }
 const wait=pick(30);assert.equal(wait.style,'wait');
 const [p0,k0]=point(wait,.48),[p1,k1]=point(wait,.63);
 same(k0,k1,'wait');assert.equal(k0.walk,0);assert.equal(k1.walk,0);
 assert(abs(p0.x-p1.x)>100);
 const escort=pick(24);assert.equal(escort.style,'salute');
 assert(point(escort,.5)[1].x>escort.b.crab.x+90);
 const tracks=pick(1);assert.equal(tracks.style,'tracks');
 for(const q of [.51,.55,.59,.63,.66]){
   const p=point(tracks,q)[0];
   let a=0,b=q;
   for(let j=0;j<20;j++){
     const mid=(a+b)/2;
     if(point(tracks,mid)[1].x<p.x)a=mid;else b=mid;
   }
   const k=point(tracks,b)[1];
   assert(b<q-.11&&hypot(k.x-p.x,k.y-p.y)<.002,'following Kani '+q);
 }
 console.log('Choreography PASS');
};
const pairs=()=>{
 const play=globalThis.playAct;
 for(const size of controlSizes)for(const wide of [false,true]){
   const opt=settings(size,wide);
   const chosen=samples[size+'-'+wide]={};
   const cached=new Map();
   // Cache only identical probes. A 51-scene reel otherwise redraws each
   // endpoint 50 times during this cross product.
   globalThis.playAct=(c,no,t,u,o,edition)=>{
     const key=no+':'+t+':'+u+':'+edition;
     if(cached.has(key))Object.assign(o.track,cached.get(key));
     else {play(c,no,t,u,o,edition);cached.set(key,o.track)}
   };
   for(const a of records)for(const b of records){
     if(a===b)continue;
     const r=beachRoute(scratch,a.id,b.id,171.5,opt,0,0);
     if(!r){none++;continue}
     const tag=[size,wide,a.name,b.name,r.style].join(' ');
     assert(styles.includes(r.style),tag);
     count[r.style]++;motion++;
     const len=k=>hypot(r.a[k].x-r.b[k].x,r.a[k].y-r.b[k].y);
     const span=max(len('girl'),.86*len('crab'));
     assert.equal(r.seconds,min(8.3,1.33+(r.jumpOff?.8:0)+span/181),tag);
     if(!chosen[r.style]&&r.seconds>2.9)chosen[r.style]=[a.id,b.id];
     let prev;
     const n=quarter?12:48;
     for(let j=0;j<=n;j++){
       r.age=r.seconds*j/n;
       const points=sampleWalk(r,size);
       for(let i=0;i<2;i++){
         const z=points[i],role=roles[i];
         if(j===0||j===n)same(z,(j===0?r.a:r.b)[role],tag+' '+role);
         if(!(z.x>0&&z.x<1920&&z.y>0&&z.y<1050&&z.walk>=0&&z.walk<=1&&z.s>0&&z.s<3&&abs(z.dir)===1&&Number.isFinite(z.step)))assert.fail(tag+JSON.stringify(z));
         if(prev){
           const d=hypot(z.x-prev[i].x,z.y-prev[i].y)*n/r.seconds;
           if(d>fastest[role]&&(!r.jumpOff||r.age>1.3)){fastest[role]=d;at[role]=tag+' @ '+r.age}
           if(d>(r.jumpOff?1600:690)||z.f<prev[i].f-1e-8)assert.fail(tag+' '+role+' '+d+' px/s @ '+r.age);
         }
       }
       prev=points;steps++;
     }
   }
   globalThis.playAct=play;
 }
 for(const n of Object.values(count))assert(n>0);
 console.log('Geometry',motion,none,'no walk',steps,'samples',count,fastest,at);
};
const drawn=async()=>{
 await ready();
 for(const size of renderSizes.filter(s=>controlSizes.includes(s)))for(const wide of [false,true]){
   const opt=settings(size,wide),w=wide?1536:960,h=wide?432:540;
   const a=make(w,h),b=make(w,h);
   const book=IslandLife.empty(1800000000000,7);
   Object.assign(book,{seconds:212,boot:5,crown:141,shell:0,boat:1,glow:7});
   const world=IslandLife.sample(book,212,book.birth+4*86400000);
   const draw=(id,t,clock,r,wet)=>{
     const track={},env={...light(clock,wet?3:1),track,trip:r};
     if(wet)env.world={...world,rain:.45};
     render(a,b,id,t,clock,env,0,size);
     assert(track.crab&&track.girl);
     for(const c of [a,b])assert(abs(c.globalAlpha-1)<.00001&&c.globalCompositeOperation==='source-over');
     photos++;
     return Buffer.from(a.getImageData(0,0,w,h).data);
   };
   const chosen=samples[size+'-'+wide];
   assert.equal(Object.keys(chosen).length,styles.length);
   for(const [style,[from,to]] of Object.entries(chosen)){
     const r=beachRoute(scratch,from,to,171.5,opt,0,0);
     assert.equal(r.style,style);
     const snapshot=JSON.stringify(r);
     const clock=171.5+r.seconds*.47;
     r.age=.47*r.seconds;
     const one=draw(to,0,clock,r,true);
     r.age=.68*r.seconds;
     const two=draw(to,0,171.5+r.age,r,false);assert(!one.equals(two));
     const copy=JSON.parse(snapshot);copy.age=copy.seconds*.47;
     const three=draw(to,0,clock,copy,true);
     assert(one.equals(three),style+' replay '+size+' '+wide);
     replays++;
   }
   for(const [i,t] of [[0,8.5],[1,5.3],[1,10.8],[2,13.4],[3,7.3],[4,12.41],[5,6.6],[5,8.99]]){
     draw(moments[i].id,t,37+t,null,i%2===1)
   }
   // The actual drawing of the hand drives the last centimetres of the set-down.
   const r=route(24,size,wide);
   let last=-Infinity;
   for(let frame=0;frame<=90;frame++){
     r.age=frame/60;
     const track={};
     playAct(scratch,17,0,609+r.age,{...opt,trip:r,track},0);
     if(frame===0)same(track.crab,r.a.crab,'hand');
     if(frame<=61)assert(track.crab.y>last-.7*size,'Kani rises '+size+' '+frame+' '+last+' -> '+track.crab.y);
     last=track.crab.y;
   }
 }
 console.log('Replays',replays,'identical full canvases,',photos,'renders, both aspect ratios');
};
// Repeat a selection of actual entrances and exits, restoring the world
// and advancing the clock between the two probes exactly as playback does.
const weather=()=>{
 const book=IslandLife.empty(1800000000000,7);
 Object.assign(book,{seconds:212,boot:5,crown:141,shell:0,boat:1,glow:7});
 const world=IslandLife.sample(book,212,book.birth+4*86400000);
 let worst=0,tested=0;
 for(const size of [.2,.3,.75,1])for(const wide of [false,true])for(const [i,a] of records.entries()){
   const b=records[(i+7)%records.length],time=39+13*i,old=i%5,next=(old+1)%5;
   const opt=settings(size,wide),r=beachRoute(scratch,a.id,b.id,time,opt,old,next);
   if(!r)continue;
   for(const [scene,edition,age,u,mark] of [[a,old,a.seconds-.001,time,r.a],[b,next,0,time+r.seconds,r.b]]){
     const track={};
     playAct(scratch,scene.id,age,u,{...opt,...light(u),track,wind:.69,world:{...world,rain:.91,tide:.93}},edition);
     tested++;
     for(const role of roles){
       const p=track[role],q=mark[role];
       const delta=hypot(p.x-q.x,p.y-q.y);
       worst=max(delta,worst);
       assert(delta<1,scene.name+' '+role+' moved '+delta+'px');
     }
   }
 }
 console.log('High tide',tested,'endpoints, largest displacement',worst);
};
(async()=>{
 assert.deepEqual(moments.map(m=>m.name),['En lille pause','Morgengymnastik','Sommerfuglen','Sejl i det fjerne','Langs vandkanten','Et åndehul']);
 assert.deepEqual(moments.map(m=>m.seconds),[13,15,17,16,18,12]);
 console.log('Scenes',reel.length,'+',moments.length,', zoom settings',controlSizes.length);
 cues();pairs();await drawn();if(!quarter)weather();
 console.log('PASS');
})().catch(err=>{console.error(err);process.exitCode=1});
