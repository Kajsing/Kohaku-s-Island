const fs=require('node:fs'),assert=require('node:assert/strict');
const {segments,createCanvas}=require('../../live09/project.cjs');
const s=segments.find(v=>v.n===120);assert.equal(s.frames,570);
const g=createCanvas(8,8).getContext('2d');
const genuine=strandpost.shell,k=drawKohaku;let side='ground',draws=[],girl=null;
strandpost.shell=(c,...rest)=>{ const {a,b,c:cc,d,e,f}=c.getTransform(); if(e<900)draws.push({x:e,y:f,direction:Math.sign(a*d-b*cc),a,b,side});genuine(c,...rest) };
globalThis.drawKohaku=(c,x,y,s,t,o)=>{const a=c.getTransform(),p=k(c,x,y,s,t,o),world=([u,v])=>[a.a*u+a.e,a.d*v+a.f];girl={pos:world(p.feet),hand:world(p.lead),head:world(p.head)}; return p};
const print=(...r)=>console.log(...r);
for(const [id,size,young,high,nframes] of [[107,.3,false,false,570],[108,.3,false,true,570],[107,.2,false,false,48],[107,1,false,true,48],[108,.3,true,false,48]]){
 let peak=0,lifts=0,contacts=[],initial=null;
 for(let frame=0;frame<nframes;frame++){
   const age=nframes===570?frame/30:[0,1.1,2.1,2.21,2.22,2.42,2.56,2.8,2.86,3.54,4.03,6.42,7.82,7.83,7.84,7.9,8.35,9.91,18.999][frame%19],now=s.first/30+age;
   const w=IslandLife.sample(s.book,s.book.seconds+age,s.wall+1000*age,null,s.sky);
   if(id===108)w.sec-=4*19;
   if(high){w.tide=1;w.shell=114+age}
   if(young)w.shell=-1;
   const o={world:w,actorScale:size,wind:.25,panorama:false,touch:{shell:age+.36},age,no:id};
   const p=Strandspor.positions(w,id,null,size,age).find(q=>q.kind==='shell');
   const held=!young&&age>2.21&&age<7.83;
   if(!young){
      assert.equal(!!p.lift,held);
      if(p.opacity>.2)assert.equal(Strandspor.hit(o,p.x,p.y-.43*p.s*p.ry),held?null:'shell');
   }else assert(!p);
   draws=[];side='ground';girl=null;Strandspor.paint(g,now,o,id,age);
   side='hand';playAct(g,id,age,now,o);assert.equal(draws.length,1,JSON.stringify({id,size,age,draws}));
   const d=draws[0];assert.equal(d.side,held||young?'hand':'ground');
   if(held)lifts++;
   if(!initial)initial=girl.pos;
   if(age>10)assert.deepEqual(girl.pos,initial);
   if(age>=3.55&&age<=6.49){
      assert.equal(d.direction,-1);assert(d.x>girl.head[0]);assert(Math.abs(d.a+Math.cos(.47)*(young?.74*size:p.s))<.0001)
   }
   if(!young&&age>=2.1&&age<7.97){
      const world=girl.hand,distance=Math.hypot((d.x-world[0])/size,(d.y-world[1])/size);
      peak=Math.max(peak,distance);assert(distance<99);
      if(!held){assert(Math.abs(p.x-d.x)<.001);assert(Math.abs(p.y-d.y)<.001);contacts.push([+age.toFixed(2),+p.x.toFixed(2),+p.y.toFixed(2)])}
   }
 }
 print({id,size,young,high,nframes,lifts,maxAnchorOffset:+peak.toFixed(2),contacts:[contacts[0],contacts.at(-1)]});
}
const old={},src=fs.readFileSync('test/next09/skal-baseline.js','utf8');
new Function('globalThis',src)(old);
const w=IslandLife.sample(s.book,s.book.seconds,s.wall,null,s.sky);
let tests=0;
for(const id of [106,107,108,109]){
 for(let shift=0;shift<10;shift++){
   for(const mask of [0,4,8,12]){
     const age=4.5;
     const world={...w,rituals:mask,sec:w.sec+(shift-8)*19+age};
     const here=Strandspor.positions(world,id,null,.3,age);
     if(id===107&&shift===8&&(mask&4)||id===108&&shift===4&&(mask&8))assert.equal(here[0].lift,1);
     else assert.deepEqual(here,old.Strandspor.positions(world,id,null,.3,age));
     tests++
   }
 }
}
print('PASS habit/flags combinations',tests)


let cases=0;
for(let id=0;id<110;id++)for(let f=0;f<120;f++){
  const age=f/6,world={...w,shell:17.2+f*.947,tide:(f%40)/39,sec:2000+age,rituals:0};
  for(const trip of [null,{story:id,age,seconds:20}]){
    const args=[world,id,trip,.3,age];
    assert.deepEqual(Strandspor.positions(...args),old.Strandspor.positions(...args));cases++
  }
}
print('PASS other positions through ordinary visits and walks',cases)
