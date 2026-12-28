// node test/next06/polish/check.cjs
// Compare the 0.6 pantomimes against 0.5 in isolation. Use CURRENT=1 for
// an integration pass with this week's walk, lighting and prop changes.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const owned=['stories','beach','grove','evening','daily'];
const parts=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','secrets','end-stories'];
const changed=[1,2,6,7,8,14,15,17,18,22,24,31,32,34,37,38];
function load(baseline){
  const src=f=>fs.readFileSync((!baseline&&(process.env.CURRENT||owned.includes(f))?'src':'archive-05')+'/'+f+'.js','utf8');
  const scripts=[...parts];
  if(!baseline&&process.env.CURRENT)scripts.splice(scripts.indexOf('secrets'),0,'post');
  new Function(scripts.map(src).join('\n'))();
}
const sceneList=()=>reel.slice(0,39).map(({number,name,seconds})=>[number,name,seconds]);
const light=(actorScale,panorama,light=3)=>({actorScale,panorama,day:+(light===1),sunset:+(light===2),night:+(light===3),wind:.35,track:{}});
const snapshot=createCanvas(384,216).getContext('2d');
function frames(){
  const pixels=[];
  for(const record of reel.slice(0,39)){
    if(changed.includes(record.number))continue;
    for(const [s,t] of [[.3,record.still],[1,record.seconds*.71]]){
      snapshot.resetTransform();snapshot.clearRect(0,0,384,216);
      snapshot.scale(.2,.2);
      playAct(snapshot,record.id,t,61+t,light(s,false));
      pixels.push(snapshot.canvas.toBuffer('image/png'));
    }
  }
  return pixels
}
load(true);
const original=sceneList();
const reference=process.env.CURRENT?[]:frames();
load(false);
assert.deepEqual(sceneList(),original);
if(reference.length){
  frames().forEach((data,i)=>assert(data.equals(reference[i]),'Unexpected change in untouched image #'+i));
  console.log('Unchanged stories match 0.5 at '+reference.length+' sampled frames');
}
const ctx=createCanvas(2,2).getContext('2d');
let depth=0,count=0;
const save=ctx.save.bind(ctx),restore=ctx.restore.bind(ctx);
ctx.save=()=>{depth++;save()};
ctx.restore=()=>{assert(depth>0);depth--;restore()};
function play(n,t,s,wide,tone=3){
  const o=light(s,wide,tone);
  playAct(ctx,n-1,t,t+13*n,o,n%3);
  assert.equal(depth,0);
  assert.equal(ctx.globalAlpha,1);assert.equal(ctx.getTransform().a,1);
  for(const role of ['crab','girl']){
    const a=o.track[role];
    if(!a&&role==='girl'&&n===32&&t>=8.72&&t<15.41)continue;
    if(!a&&role==='crab'&&n===14&&t>=3.8&&t<17.45)continue;
    assert(a&&Number.isFinite(a.s)&&a.x>0&&a.x<1920&&a.y>0&&a.y<1080,'Actor out of range '+JSON.stringify([n,t,s,wide,role,a]));
  }
  count++;
  return o.track;
}
for(const wide of [false,true])for(const s of [.2,.3,.45,.6,.75,1]){
  for(const n of changed){
    const r=reel[n-1];
    for(const t of [0,r.still,...(r.cues||[]).map(q=>q[0]),r.seconds-.001])play(n,t,s,wide);
    for(let i=1;i<r.seconds*2;i++)play(n,i/2,s,wide,i%3+1);
    const route=beachRoute(ctx,n-1,n,13,light(s,wide),0,1);
    if(route)assert(route.seconds>0&&route.a.crab&&route.b.girl);
  }
  const k=(n,t)=>play(n,t,s,wide).crab;
  assert(k(1,8.52).y-k(1,9.33).y>40*s);
  assert(k(6,14).y-k(6,14.6).y>90*s);
  const dist=t=>{const p=play(7,t,s,wide);return p.crab.x-p.girl.x};
  assert(dist(6)-dist(11)>90*s);
  assert(dist(17)<dist(6));
  assert(k(14,20.05).y-k(14,20.63).y>60*s);
  assert(k(15,18.43).y>k(15,16.58).y);
  assert(k(17,11.06).y>k(17,11.51).y);
  assert(k(22,13.07).x===k(22,14.01).x&&k(22,14.51).x<k(22,14.01).x);
  assert(k(31,11.15).x===k(31,11.26).x&&k(31,11.74).x<k(31,11.26).x);
  assert(k(37,14.3).y-k(37,15.25).y>180*s);
  assert(k(38,11.5).y-k(38,15.36).y>95*s);
}
console.log('PASS',count,'actor poses, 16 stories, 6 scales and 2 layouts. 39 names, numbers and durations retained.');
