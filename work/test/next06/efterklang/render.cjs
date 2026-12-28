const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
const base=path.resolve(__dirname,'../../..');
const src=f=>fs.readFileSync(path.join(base,'night06/candidate/src',f+'.js'),'utf8');
const layers=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','secrets','end-stories','tidemarks'];
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
new Function(layers.map(src).join('\n'))();
const view=src('view');
const sceneCode=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const script='const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+sceneCode+';return {light,render}';
const makeRender=new Function('stages',script);
const {light}=makeRender([]);
const make=(x=1,y=1,alpha=true)=>createCanvas(x,y).getContext('2d',{alpha});
const probe=make();
const scenes=reel.concat(moments);
const ns=[23,25,26,27,28];
const options=(scale=.3,wide=false,clock=105)=>({...light(clock),actorScale:scale,panorama:wide,wind:.35});
const tripTo=(n,id=n,scale=.3,wide=false,at=105)=>beachRoute(probe,n-1,id,at,options(scale,wide,at),0,0);
function track(id,age,scale=.3,wide=false,version=0){
  const frame={};
  playAct(probe,id,age,105,{...options(scale,wide),track:frame},version);
  return frame
}
function snapshotRoutes(write=false){
 const result={};
 for(let j=20;j<=100;j+=5){
   const scale=j/100,all={};
   for(const n of ns){
     const route=tripTo(n,n,scale);
     all[n]={meta:reel[n-1],track:track(n-1,reel[n-1].seconds-.001,scale),route};
   }
   result[j]=all
 }
 const file=path.join(__dirname,'baseline.json');
 if(write)fs.writeFileSync(file,JSON.stringify(result));
 else return {before:JSON.parse(fs.readFileSync(file,'utf8')),after:result};
}
async function strip({n,scale=.3,wide=false,age=[],width=480,columns=3,label='now',tone,world=true,zoom=1,dest=n,dx=960,dy=540}){
 const count=age.length,ratio=wide?32/9:16/9;
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(name=>loadImage(path.resolve(base,'assets/'+name+'.png'))));
 const {render}=makeRender(stages);
 const h=Math.round(width/ratio),factor=Math.max(2,Math.round(zoom));
 const fg=make(factor*width,factor*h),bg=make(factor*width,factor*h,false),sheet=make(columns*width,Math.ceil(count/columns)*h);
 const chapter=reel[n-1],projection=JSON.parse(fs.readFileSync(path.join(base,'live06/program.json'),'utf8'));
 const slot=projection.segments.find(a=>!a.route&&a.episode===n),start=slot.first/projection.fps;
 const trip=tripTo(n,dest,scale,wide,start+chapter.seconds);
 for(const [i,t] of age.entries()){
   const clock=start+t,progress=t-chapter.seconds;
   const walking=progress>=0&&trip;
   const sky=world?IslandLife.sample(slot.book,slot.book.seconds+t,slot.wall+t*1000,null,slot.sky):null;
   const pal={...light(clock,tone??(chapter.tone===3?3:0)),world:sky};
   if(progress>=0)pal.source=n-1;
   if(walking)pal.trip={...trip,age:progress};
   else if(progress>=0)pal.carry=n;
   render(bg,fg,progress<0?n-1:dest,progress<0?t:walking?0:progress,clock,pal,0,scale);
   const x=i%columns*width,y=Math.floor(i/columns)*h;
   const pw=factor*width,ph=factor*h;
   const scaleX=wide?pw*.565625/2172:pw/1920,scaleY=wide?scaleX:ph/1080;
   sheet.drawImage(bg.canvas,pw*.5*(1-1/zoom)+(dx-960)*scaleX,ph*.5*(1-1/zoom)+(dy-540)*scaleY,pw/zoom,ph/zoom,x,y,width,h);
   sheet.fillStyle='#192439bb';sheet.fillRect(x,y,81,20);sheet.fillStyle='#fff';sheet.font='13px Segoe UI';
   sheet.fillText((progress>=0?'+':'')+(progress>=0?progress:t).toFixed(2)+'s',x+5,y+15)
 }
 const file=path.join(__dirname,[label,n,scale*100,wide?'pano':'std'].join('-')+'.jpg');
 fs.writeFileSync(file,sheet.canvas.toBuffer('image/jpeg',96));console.log(file,trip?.style,trip?.seconds)
}
module.exports={ns,make,scenes,tripTo,track,strip,snapshotRoutes,options};
if(require.main===module){
 if(process.argv[2]==='base')snapshotRoutes(true);
 if(process.argv[2]==='cuts'){
   for(let j=20;j<=100;j+=5){
     const scale=j/100,b=scenes.map(x=>track(x.id,0,scale));
     const shortcuts=ns.map(n=>{
        const a=track(n-1,reel[n-1].seconds-.001,scale),length=(r,k)=>Math.hypot(a[k].x-r[k].x,a[k].y-r[k].y);
        return n+':'+b.map((r,i)=>r.crab&&r.girl&&Math.max(length(r,'girl'),.86*length(r,'crab'))<53?(i+1):null).filter(Boolean).join(',')
     });
     console.log(j,shortcuts.join(' '))
   }
 }
 if(process.argv[2]==='strip')strip(JSON.parse(process.argv[3])).catch(e=>{console.error(e);process.exitCode=1});
}
