const assert=require('node:assert/strict'),fs=require('fs'),path=require('path');
process.chdir(path.join(__dirname,'../..'));
const dir=process.argv.includes('--preview')?'night06/candidate/src/':'src/';
const load=name=>fs.readFileSync(dir+name+'.js','utf8');
globalThis.Path2D=require('@napi-rs/canvas').Path2D;
const names=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','secrets','end-stories','tidemarks'];
new Function(names.map(load).join('\n'))();
const view=load('view');
const pure=view.slice(view.indexOf('function light('),view.indexOf('function render('));
const sample=new Function(`const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
let clock,mode,trip,elapsed,entry,id; const previous=null,current=()=>id;
${pure}
return(a,b,len,time,start,fixed=0)=>{
 clock=start+time;mode=fixed;trip=time<len?{age:time}:null;elapsed=Math.max(0,time-len);entry={from:a,length:len};id=b;
 return Object.values(liveLight(0))
}`)();
const list=reel.concat(moments);let worst=0,steps=0;
for(const a of list)for(const b of list){
 const start=(a.id*73+b.id*23)%180;
 const len=[0,.7,1.3,1.86,3.8,5.32,7.23][(a.id*43+b.id*9)%7];
 const night=id=>[4,12,13].includes(id)||list[id].tone===3;
 let last=sample(a.id,a.id,0,9,start-9);
 for(let i=0;i<270;i++){
  const t=i/30,v=sample(a.id,b.id,len,t,start);
  assert(v.every(s=>Number.isFinite(s)&&s>=0&&s<=1));
  assert(Math.abs(v[0]+v[1]+v[2]-1)<.00001);
  const change=Math.max(...v.map((s,k)=>Math.abs(last[k]-s)));
  worst=Math.max(worst,change);
  if(night(a.id)&&night(b.id))assert(v[2]>.99999);
  last=v;steps++;
 }
 for(let mode=1;mode<=3;mode++)assert.equal(sample(a.id,b.id,len,1.73,start,mode)[mode-1],1)
}
console.log('PASS',steps,'palette checks, full moon between night scenes and manual overrides. Largest change per frame',worst);
assert(worst<.015);
