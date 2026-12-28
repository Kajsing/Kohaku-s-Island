const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../..'));
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
new Function(['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','secrets','end-stories','tidemarks'].map(src).join('\n'))();
const c=createCanvas(1920,1080).getContext('2d');
const scale=c.scale.bind(c);let marks=[];
c.scale=(x,y)=>{marks.push([Math.abs(x),Math.abs(y)]);return scale(x,y)};
const near=(a,b)=>{if(Math.abs(a-b)>.0001)throw Error(a+' vs '+b)};
const layers=drawSea.layers;
for(const f of [.2,.3,.75,1,undefined]){
 const s=f??.30;
 const opt={day:1,sunset:0,night:0,actorScale:f};
 for(const wide of [false,true]){
   for(const kind of ['tree','shrine','sea','sky','sand']){
     marks=[];touchIsland(c,kind,850,500,.5,2,wide,1,f);
     const target=(wide?.565625:1)*s;
     // save() omits the identity scale, so the first recorded scale there is already a child.
     if(target!==1){assert(marks.length>=1);near(marks[0][0],target);near(marks[0][1],target)}
   }
   marks=[];
   layers.fish(c,1,opt,wide?{duration:51,width:3200,arc:.000085,y:900}:undefined);
   assert.equal(marks.length,8);
   for(const [i,b] of [1,.82,.91,.76,.64,.87,.67,.48].entries()){near(marks[i][0],b*s);near(marks[i][1],b*s)}
 }
 marks=[];
 layers.skip(c,14.52,opt);assert(marks.length>=2);
 near(marks[0][0],1.14*s*.8);near(marks[1][0],1.14*s);
 marks=[];
 layers.skip(c,15.08,opt);assert(marks.length>=2);
 assert(marks.some(p=>Math.abs(p[0]-.82*s)<.0001));
 console.log(f??'default','OK');
}
console.log('PASS shoal, both jumping fish and spray, five clicks and two layouts at 20%, 30%, 75%, 100%, default.');
