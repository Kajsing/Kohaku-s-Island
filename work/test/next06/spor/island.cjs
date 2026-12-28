const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
const work=path.resolve(__dirname,'../../..');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const src=f=>fs.readFileSync(path.join(work,'src',f+'.js'),'utf8');
const scripts=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily'];
scripts.push('post','secrets','end-stories','tidemarks');
// Expose the analytical path only to the route test. Do not patch any sources.
const probe='globalThis.sampleWalk=(r,size)=>{actorSize=size;baseX=pivotX;baseY=pivotY;const {p,k}=walkCast(r);return [p,k].map(({x,y,s,dir,walk,f,step})=>({x:(x-pivotX)*size+pivotX,y:(y-pivotY)*size+pivotY,s,dir,walk,f,step}))};';
new Function(scripts.map(n=>n==='end-stories'?probe+'\n'+src(n):src(n)).join('\n'))();
const view=src('view');
const body=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const stages=[];
const {render,light}=new Function('stages','const allScenes=reel.concat(moments),clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+body+';return {render,light}')(stages);
const make=(w,h)=>createCanvas(w,h).getContext('2d');
const ready=async()=>{
  const names=['day','sunset','night','pano','pano-sunset','pano-night'];
  stages.push(...await Promise.all(names.map(f=>loadImage(path.resolve(work,'assets',f+'.png')))));
};
const scratch=make(1,1);
const records=[...reel,...moments];
const scenes=JSON.parse(fs.readFileSync(path.join(work,'live05/program.json'))).segments.filter(s=>!s.route)
  .map(s=>({...s,id:s.episode?s.episode-1:s.id-39+reel.length}));
const settings=(actorScale=.3,panorama=false)=>({...light(24),wind:.35,panorama,actorScale});
const route=(n,actorScale=.3,panorama=false)=>{
  const {id,first,frames}=scenes[n-1];
  return beachRoute(scratch,id,scenes[n].id,(first+frames)/30,settings(actorScale,panorama),0,0);
};
const save=(name,img)=>fs.writeFileSync(path.join(__dirname,name+'.jpg'),img.toBuffer('image/jpeg',96));
if(require.main===module){
 for(const size of [.2,.3,.5,.75,1]){
  let total=0,all={};
  console.log('size',size);
  for(let n=1;n<scenes.length;n++){
    const r=route(n,size);
    if(!r)continue;
    total+=r.seconds;
    all[r.style]=(all[r.style]||0)+1;
    if(size===.3||r.jumpOff)console.log(n,scenes[n-1].title,r.style,r.jumpOff,r.seconds.toFixed(2),['girl','crab'].map(role=>['a','b'].map(part=>{
      const {x,y,s,dir}=r[part][role];return [Math.round(x),Math.round(y),s.toFixed(1),Math.sign(dir)].join('/');
    }).join(' -> ')).join('  '));
  }
  console.log(total.toFixed(1),'s',all);
 }
}
module.exports={work,createCanvas,ready,records,make,scenes,route,render,light,save,settings,scratch};
