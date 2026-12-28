const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../..'));
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const artCode=['island','keepsakes','head','kohaku','crab','props','fox','gull','sea','panosea','climate','stories','walk','beach','grove','evening','moments','daily','secrets','end-stories'].map(src).join('\n');
new Function(artCode)();
const film=src('view');
const renderBody=film.slice(film.indexOf('function light('),film.indexOf('function setSize'));
const getRenderer=new Function('stages','const allScenes=reel.concat(moments);const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderBody+';return {render,light}');
const make=(w,h)=>[createCanvas(w,h).getContext('2d',{alpha:false}),createCanvas(w,h).getContext('2d')];
const tones=[1,1,2,2,3,1,2,1,1,1,2,1,3,3,2];
async function prepare(){
const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(f=>loadImage(path.resolve('assets/'+f+'.png'))));
return getRenderer(stages)
}
module.exports={prepare,make,tones,src,createCanvas};
if(require.main===module)(async()=>{
const {render,light}=await prepare(), s=process.argv.slice(2), who=s.shift(),w=384,h=216;
const a=make(1920,1080),b=make(2048,576);
if(who==='panel')fs.writeFileSync('test/panel/index.json',JSON.stringify(reel,null,1));
for(const raw of s.length?s:reel.map(r=>String(r.number))){
 const [n,at,sz,lighting,crop]=raw.split(':'),r=reel[+n-1], scale=+sz||.30,tone=+lighting||r.tone||tones[r.id]||1;
 const times=at?at.split(',').map(Number):Array.from({length:12},(_,i)=>r.seconds*(i+.48)/12);
 const width=crop?576:w,height=crop?324:h,rows=Math.ceil(times.length/3);
 const sheet=createCanvas(width*3,rows*height+(at?0:324)),d=sheet.getContext('2d');
 for(const [j,t] of times.entries()){
  render(...a,r.id,t,t+r.id*13,{...light(t,tone),world:IslandLife.sample({birth:0,offset:0,boot:0,crown:13,castle:8},25+t)},0,scale);
  let x=(j%3)*width,y=Math.floor(j/3)*height;
  if(crop){const [cx,cy,sw]=crop.split(',').map(Number); d.drawImage(a[0].canvas,cx,cy,sw,sw*9/16,x,y,width,height)}
  else d.drawImage(a[0].canvas,x,y,width,height);
  d.fillStyle='#192439dc';d.fillRect(x,y,62,20);d.fillStyle='#fff';d.font='13px Segoe UI';d.fillText(t.toFixed(2)+' s',x+5,y+14)
 }
 if(!at){
 render(...b,r.id,r.still,r.still+r.id*13,light(r.still,tone),0,scale);
 d.drawImage(b[0].canvas,0,rows*height,width*3,324);
 }
 const file='test/'+who+'/'+r.number+'.jpg';fs.writeFileSync(file,sheet.toBuffer('image/jpeg',94));
 console.log(file,r.name,r.seconds,scale)
}
})().catch(err=>{console.error(err.message,err.stack.slice(0,380));process.exitCode=1})




