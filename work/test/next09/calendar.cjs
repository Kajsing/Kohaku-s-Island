const assert=require('node:assert/strict');
require('../../archive-09/src/island.js');
const I=IslandLife,day=864e5,now=Date.now()-day*6;
const db=new Map,store={getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v)};
const old={schema:5,birth:now,offset:8,seconds:436,stories:18,builds:1,boot:5,crown:60,castle:133};
db.set('raeveoen.island.05',JSON.stringify(old));
assert.equal(I.key,'raeveoen.island.09');
const m=I.read(store,now);assert.deepEqual(m,{...I.empty(now,8),...old,schema:9});
const six={...old,schema:6,next:44,shell:200,boat:275,glow:390,letterAt:now};
db.set('raeveoen.island.06',JSON.stringify(six));
const migrated=I.read(store,now);assert.deepEqual(migrated,{...I.empty(now,8),...six,schema:9});
const seven={...six,schema:7,revision:83,next:59,friends:0b101000100000011,met:now};
db.set('raeveoen.island.07',JSON.stringify(seven));
const prior=I.read(store,now);
assert.deepEqual(prior,{...I.empty(),...seven,schema:9,reef:0,shoreAt:null});
assert.equal(I.friendship(prior,now).visits,5);
assert.equal(I.sample(prior,0,now+4*day).seats,1);
assert(!db.has(I.key));assert(I.persist(store,prior));
I.complete(prior,59,0,now);assert.equal(prior.next,60);assert.equal(prior.reef,0);
I.complete(prior,60,0,now+10);assert.equal(prior.reef,1);assert.equal(prior.shoreAt,now+10);
assert(I.persist(store,prior));assert.deepEqual(I.read(store),prior);
assert.equal(db.get('raeveoen.island.07'),JSON.stringify(seven));
assert(!I.persist(store,migrated));
const b={...migrated};assert(I.adopt(store,b));assert.equal(I.friendship(b,now).bond,0);
assert(I.persist(store,b));
I.complete(b,45,0,now);for(let n=0;n<15;n++)I.complete(b,45,0,now+n);assert.equal(I.friendship(b,now+4*day).visits,1);
for(let n=46;n<49;n++)I.complete(b,n,0,now+990);assert.equal(I.friendship(b,now+day-1).bond,1);assert.equal(I.friendship(b,now+day).bond,2);
assert(I.persist(store,b));let alt=I.read(store),other=I.read(store);
for(let n=49;n<54;n++)I.complete(alt,n,0,now+day);
assert.equal(I.friendship(alt,now+2*day-1).bond,2);assert.equal(I.friendship(alt,now+2*day).bond,3);
for(let n=54;n<60;n++)I.complete(other,n,0,now+day);
assert(I.persist(store,other));assert(I.persist(store,alt));const all=I.read(store);assert.equal(all.friends,32767);assert.equal(all.met,now);
assert.equal(I.friendship(all,now+day*4).visits,15);assert.equal(I.sample(all,66,now+5*day).mailDay,6);
assert.equal(db.get('raeveoen.island.06'),JSON.stringify(six));
assert.equal(db.get('raeveoen.island.05'),JSON.stringify(old));
assert(I.adopt(store,b));assert(!I.persist(store,alt));assert.equal(I.read(store).friends,15);
// Repeat visits retain the first date. Separate tabs can unlock different pictures.
const shore=now+day;
const left=I.read(store),right=I.read(store);
for(let n=0;n<12;n++)I.complete(left,60,0,shore+20+n);
assert.equal(left.reef,1);assert.equal(left.shoreAt,shore+20);
for(let n=61;n<74;n+=2)I.complete(left,n,0,shore+80);
for(let n=62;n<75;n+=2)I.complete(right,n,0,shore);
assert.equal(right.next,75);
assert(I.persist(store,right));assert(I.persist(store,left));
const reef=I.read(store);
assert.equal(reef.reef,32767);assert.equal(reef.friends,15);
assert.equal(reef.shoreAt,shore);assert.equal(reef.met,now);
assert.equal(reef.next,74);
for(const [age,seats,days] of [[-1,1,0],[0,1,0],[day-1,1,0],[day,2,1],[day*3-1,2,2],[day*3,3,3],[day*30,3,30]]){
 const w=I.sample(reef,50000,shore+age);
 assert.deepEqual([w.seats,w.shoreDays,w.reef],[seats,days,32767]);
}
const encode=v=>JSON.stringify({...reef,...v});
for(const bad of [{friends:-2},{friends:32768},{friends:1.75},{met:0},{met:null},{met:now+8*day},{next:90},{schema:8,next:75},{friends:0},{schema:14},
 {reef:-1},{reef:32768},{reef:1.5},{reef:'1'},{reef:0},{reef:undefined},{shoreAt:null},{shoreAt:0},{shoreAt:undefined},{shoreAt:now+8*day},
 {next:-1},{next:74.1},{schema:7,next:60},{schema:6,next:45}])assert.equal(I.decode(encode(bad),now+day),null,JSON.stringify(bad));
assert.deepEqual(I.decode(encode({})),reef);
assert.deepEqual(I.decode(encode({schema:7,next:59})),{...reef,next:59,reef:0,shoreAt:null});
// A clock correction repairs stored dates only. Importing the same future file must fail.
const future=encode({birth:now+day*4,shoreAt:now+day*4,met:now+day*4,letterAt:now+day*4});
assert.equal(I.decode(future,now),null);
assert.deepEqual(I.read({getItem:()=>future},now),{...reef,birth:now,shoreAt:now,met:now,letterAt:now});
assert(I.adopt(store,all));assert(!I.persist(store,left));
assert.deepEqual(I.read(store),all);assert.equal(all.reef,0);
const sh=I.empty(now,7);
for(const [sec,k] of [[102,'lanterns'],[474,'cometFox']])assert.equal(I.sample(sh,sec,now,null,{kind:''}).afterDark,k);
assert.equal(I.sample(sh,18000,now).event,'secret');
assert.equal(I.sample(sh,0,now).tide,0);assert.equal(I.sample(sh,107,now).tide,1);
const eight={...seven,schema:8,next:74,reef:32767,shoreAt:now};
const fresh=I.read({getItem:k=>k.endsWith('.08')?JSON.stringify(eight):null},now);assert.equal(fresh.schema,9);assert.equal(fresh.next,74);
assert.equal(I.sample(fresh,50,now).home,0);assert(I.adopt(store,fresh));
const f1=I.read(store),f2=I.read(store);
for(let n=75;n<90;n++)I.complete(n%2?f1:f2,n,0,now+n%2);
for(let n=105;n<110;n++)I.complete(n%2?f1:f2,n,0,now);
assert.equal(f1.next,0);assert.equal(f2.next,89);I.persist(store,f1);I.persist(store,f2);
const r=I.read(store);assert.equal(r.rituals,31);assert.equal(r.nightbook,32767);assert.equal(r.nestAt,now);
for(const [d,level] of [[0,1],[.999,1],[1,2],[2,3],[3,4],[4.999,4],[5,5],[80,5]]){
 const z=I.sample(r,123,now+d*day);assert.equal(z.home,level);assert.equal(z.waveDays,Math.floor(d));assert.equal(z.imprintDays,Math.floor(d))
}
for(const bad of [{nightbook:0},{nightbook:1.04},{nightbook:32768},{nightbook:-1},{nestAt:null},{nestAt:now+5*day},{rituals:0},{rituals:32},{rituals:'31'},{imprintAt:null},{waveAt:null}])assert.equal(I.decode(JSON.stringify({...r,...bad}),now),null,JSON.stringify(bad));
console.log('PASS 5, 6, 7, 8 to 9, 5 stages, 2 traditions, concurrent books, 45 memories, 4 friendship levels, 3 seat counts, clock correction, file validation, tides and night');
