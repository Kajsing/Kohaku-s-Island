// Heuristic silhouette check. Does not use colour, poses or actual shoe pixels.
const {segments,createCanvas}=require('../../live07/project.cjs');
const fs=require('node:fs');
const out=[],ctx=createCanvas(1,1).getContext('2d');
for(const s of segments.filter(s=>s.route)){
 const route=s.route,sc=.30;
 const samples=[];
 for(let f=0;f<s.frames;f+=2){
    route.age=f/30;
    const track={},t=(s.first+f)/30,world=IslandLife.sample(s.book,s.book.seconds+f/30,s.wall+1000*f/30,null,s.sky);
    playAct(ctx,s.id,0,t,{day:1,night:0,sunset:0,actorScale:sc,wind:.24,trip:route,track,world});
    const {girl:p,crab:k}=track;
    if(!k||!p||route.jumpOff&&route.age<1.02)continue;
    const x=Math.abs(k.x-p.x),y=k.y-p.y;
    const clearance=y-92*k.s*sc-5;
    const flag=clearance<0&&x<sc*(p.s*75+k.s*41);
    if(flag)samples.push([+route.age.toFixed(2),Math.round(x),Math.round(y),Math.round(clearance)])
 }
 if(samples.length)out.push([s.n,route.story,route.style,samples.length,samples.sort((a,b)=>a[3]-b[3])[0]])
}
const name=process.env.ISLE07_DEV?'after':'before';
fs.writeFileSync('test/next07/spacing-'+name+'.json',JSON.stringify(out,null,1));
console.log(name,out.length,'walks with',out.reduce((s,v)=>s+v[3],0),'marked samples');console.log(JSON.stringify(out.slice(0,20)))
