const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
process.chdir(path.join(__dirname,'../..'));
require('../../src/island.js');
const {empty,persist,read,complete,sample,flood}=IslandLife,day=86400000;
const b=empty(Date.now()-day*5,7);
const store={raw:null,getItem(){return this.raw},setItem(_,v){this.raw=v}};
assert(persist(store,b));assert.deepEqual(read(store,b.birth),b);
for(const raw of ['{','[0]','null','"fish"',JSON.stringify({...b,seconds:-2}),JSON.stringify({...b,crown:120}),JSON.stringify({...b,offset:65})]){
  const mock={getItem(){return raw}};assert.equal(read(mock,1700000000000).birth,1700000000000)
}
const blocked={getItem(){throw Error()},setItem(){throw Error()}};
assert.equal(persist(blocked,b),false);assert.equal(read(blocked,b.birth).birth,b.birth);
assert.equal(sample(b,0,b.birth).growth,0);
let last=0;
for(let hour=0;hour<=72;hour++){
 const w=sample(b,0,b.birth+hour*day/24);assert.equal(w.sec,0);assert(w.growth>=last&&w.growth<=1);last=w.growth
}
assert.equal(last,1);
b.seconds=69;complete(b,1,1);assert.equal(b.boot,null);
b.seconds=157;complete(b,1,0);assert.equal(b.boot,157);
b.seconds=184;complete(b,15,0);assert.equal(b.crown,184);
b.seconds=247;complete(b,35,0);assert.equal(b.castle,247);
persist(store,b);const other=read(store,b.birth);
b.seconds=267;persist(store,b);other.seconds=253;persist(store,other);
assert.equal(read(store,b.birth).seconds,267);
assert(sample(b).bloom>.9&&sample(b).bloom<1);assert.equal(sample(b,269).bloom,1);
for(let cut=0;cut<450;cut+=.25){
 const f=flood(cut);assert(f>=cut+12&&f<cut+226.01);const m={...b,castle:cut};
 assert.equal(sample(m,cut).castle,1);assert(Math.abs(sample(m,f).tide-.88)<.00001);
 assert(sample(m,f+4).castle>0&&sample(m,f+4).castle<1);
 assert.equal(sample(m,f+8).castle,0)
}
const spans={};
for(let time=0;time<=36100;time++){
 const s=sample(b,time,b.birth);
 for(const k of ['rain','breeze','tide','phase','growth','castle','night','arrival'])assert(s[k]>=0&&s[k]<=1);
 if(s.event)(spans[s.event]??=[]).push(time);
 if(s.rain)(spans.rain??=[]).push(time)
}
assert.equal(spans.secret[0],18000);assert.equal(spans.secret.length,60);assert.equal(spans.secret[30],36000);
console.log('PASS time simulation 10 h, 72 h growth, forked saves and 1,800 tide crossings.',Object.fromEntries(Object.entries(spans).map(([k,v])=>[k,v.length])));

