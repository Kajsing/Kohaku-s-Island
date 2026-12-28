const assert=require('node:assert/strict');
require('../../src/island.js');
require('../../src/tidemarks.js');
const {empty,persist,read,decode,complete,sample,forecast}=IslandLife;
const now=Date.now(),day=86400000;
for(const name of ['shell','boat','glow','crown','boot','castle']){
 for(const val of [-1,11,{},'8']){
   assert.equal(decode(JSON.stringify({...empty(now),seconds:10,[name]:val})),null)
 }
}
const ancient={schema:5,birth:now-7*day,offset:28,seconds:145,stories:6,builds:1,boot:20,crown:80,castle:128};
assert.equal(decode(JSON.stringify(ancient)).shell,null);
const f=decode(JSON.stringify(ancient));const store=new Map();
const storage={getItem:n=>store.get(n),setItem:(k,v)=>store.set(k,v)};
complete(f,39,0,now-6*day);assert.equal(f.shell,145);
f.seconds=165;complete(f,41,0,now-5*day);
assert.equal(f.letterAt,now-5*day);
let copy={...f};
f.seconds=199;complete(f,42);
assert.equal(f.boat,165);assert.equal(f.next,43);
copy.seconds=230;complete(copy,44);
persist(storage,copy);persist(storage,f);
const m=read(storage);
assert.equal(sample(m,m.seconds,now).mailDay,6);
assert.equal(sample(m,m.seconds,now-5*day).mailDay,1);
assert.equal(m.glow,230);assert.equal(m.letterAt,now-5*day);
for(const v of [{...f,offset:29},{...f,boat:null},{...f,letterAt:null},{...f,next:45},{...f,birth:now+2*day},{...f,builds:3000},{...f,schema:0}])assert(!decode(JSON.stringify(v)));
for(const zoom of [.2,.3,.45,.6,1]){
 const w=sample(m,232,now),opts={world:w,no:0,trip:null,actorScale:zoom};
 const a=Strandspor.positions(w,0,null,zoom);assert.equal(a.length,3);
 for(const p of a)assert.equal(Strandspor.hit(opts,p.x,p.y-.38*p.s*p.ry),p.kind);
 assert(!Strandspor.hit(opts,1780,470))
}
let totals={},visits=0,greatest=0;
for(let seed=0;seed<29;seed++){
  const book=empty(now,seed);
  let sky=null,prev=-100,lastWhale=-1;
  for(let n=0;book.seconds<36100;n++){
    const id=(n*31+seed*3)%51,len=id>=45?15:19+(n%10);
    sky=forecast(sky,book,id,len,(n%16)<5);
    const previous=JSON.stringify(sky);
    if(sky.kind){
     assert(![6,18,26,32,33,43,44,48].includes(id));
     assert(sky.duration<=len&&sky.duration>0);
     totals[sky.kind]=(totals[sky.kind]||0)+1;
     const f=sample(book,sky.start+sky.duration/2,now,null,sky);
     assert.equal(f.event,sky.kind);assert(Math.abs(f.phase-.5)<1e-8);
     if(f.event==='whale'){greatest=Math.max(greatest,book.seconds-lastWhale);lastWhale=book.seconds}
     assert(sky.start>prev);prev=sky.start;
    }
    assert.equal(JSON.stringify(sky),previous);
    book.seconds+=len+3;visits++
  }
  assert(greatest<1500);
}
assert(totals.whale>990&&totals.meteor>600&&totals.aurora>790);
console.log('PASS',visits,'forecast windows.',totals,'longest whale interval',greatest);
console.log('PASS 0.5 migration, export validation, simultaneous screens, interaction geometry, 7-day mail, no whale beats over foxes or turtle homecoming.');
