// Inspect actor staging at production scale, with archived scenery if other work is in flight.
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
const owned=['stories','beach','grove','evening','daily'];
const src=f=>fs.readFileSync((process.env.CURRENT||!process.env.BASE&&owned.includes(f)?'src':'archive-05')+'/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const artCode=['island','keepsakes','head','kohaku','crab','props','fox','gull','sea','panosea','climate','stories','walk','beach','grove','evening','moments','daily',...(process.env.CURRENT?['post']:[]),'secrets','end-stories',...(process.env.CURRENT?['tidemarks']:[])].map(src).join('\n');
new Function(artCode)();
const film=src('view');
const renderBody=film.slice(film.indexOf('function light('),film.indexOf('function setSize'));
const getRenderer=new Function('stages','const allScenes=reel.concat(moments);const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderBody+';return {render,light}');
const make=(w,h)=>[createCanvas(w,h).getContext('2d',{alpha:false}),createCanvas(w,h).getContext('2d')];
async function prepare(){
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(f=>loadImage(path.resolve('assets/'+f+'.png'))));
 return getRenderer(stages)
}
module.exports={prepare,make,src,createCanvas};
if(require.main===module)(async()=>{
 const {render,light}=await prepare(),specs=process.argv.slice(2);
 const a=make(1920,1080),b=make(3840,1080);
 for(const raw of specs){
  const [label,n,at,sz='.3',lighting='1',crop,wide,cols]=raw.split(':'),r=reel[+n-1], scale=+sz,tone=+lighting;
  const times=at.split(',').map(Number),pair=wide?b:a;
  const [cx,cy,sw,sh,dw,dh]=(crop||('0,0,'+(wide?'3840,1080,1152,324':'1920,1080,768,432'))).split(',').map(Number);
  const width=dw||sw,height=dh||sh,col=+cols||Math.min(times.length,Math.max(1,Math.floor(1536/width))),rows=Math.ceil(times.length/col);
  const sheet=createCanvas(width*col,height*rows),d=sheet.getContext('2d');
  for(const [j,t] of times.entries()){
   const o=light(t,tone);
   if(process.env.WORLD){
     const book={...IslandLife.empty(1234,0),seconds:30+t,boot:5,crown:2,castle:15,shell:10,boat:16,glow:11};
     o.world=IslandLife.sample(book,book.seconds,4*86400000);
   }
   render(...pair,r.id,t,t+r.id*13,o,0,scale);
   let x=(j%col)*width,y=Math.floor(j/col)*height;
   d.drawImage(pair[0].canvas,cx+(wide&&crop?960:0),cy+(wide&&crop?15:0),sw,sh,x,y,width,height);
   d.fillStyle='#192439dc';d.fillRect(x,y,62,20);d.fillStyle='#fff';d.font='13px Segoe UI';d.fillText(t.toFixed(2)+' s',x+5,y+14)
  }
  fs.writeFileSync(path.join(__dirname,label+'.jpg'),sheet.toBuffer('image/jpeg',96));
  console.log(label,r.name,r.seconds,scale)
 }
})().catch(err=>{console.error(err.message,err.stack.slice(0,380));process.exitCode=1})
