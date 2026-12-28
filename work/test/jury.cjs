// Renders the real animation code, sampling the same normalized poses as in
// the viewer. NN is the one-based chapter printed in the gallery.
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'..'));
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const artCode=['head','kohaku','crab','props','fox','gull','sea','panosea','stories','walk','beach','grove','evening','moments','secrets','end-stories'].map(src).join('\n');
new Function(artCode)();
const film=src('view');
const renderBody=film.slice(film.indexOf('function light('),film.indexOf('function setSize'));
const getRenderer=new Function('stages','const allScenes=reel.concat(moments);const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderBody+';return {render,light}');
const make=(w,h)=>[createCanvas(w,h).getContext('2d',{alpha:false}),createCanvas(w,h).getContext('2d')];
(async()=>{
  fs.mkdirSync('test/jury',{recursive:true});
  const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(f=>loadImage(path.resolve('assets/'+f+'.png'))));
  const {render,light}=getRenderer(stages);
  const a=make(1536,864),b=make(2816,792);
  const details=process.argv.slice(2);
  if(!details.length)throw Error('node test/jury.cjs 16 17 ...');
  for(const raw of details){
    const bits=raw.split(':'),num=Number(bits[0]),record=reel.find(r=>r.number===num);
    if(!record)throw Error('Not ready '+num);
    const {id,still,seconds,name,tone}=record;
    const steps=bits[1]?bits[1].split(',').map(Number):[.045,.16,.29,.41,.54,.67,.78,.88,.964].map(k=>k*seconds);
    const scale=+bits[2]||.3;
    const out=createCanvas(1536,Math.ceil(steps.length/3)*288+432),o=out.getContext('2d');
    for(let i=0;i<steps.length;i++){
      const t=steps[i],x=(i%3)*512,y=Math.floor(i/3)*288;
      render(...a,id,t,t+id*13,light(t,tone||1),0,scale);
      o.drawImage(a[0].canvas,x,y,512,288);
      o.fillStyle='#192439bb';o.fillRect(x,y,67,21);o.fillStyle='#fff';o.font='14px Segoe UI';o.fillText(t.toFixed(2)+' s',x+5,y+15)
    }
    render(...b,id,still,still+id*13,light(still,tone||1),0,scale);
    o.drawImage(b[0].canvas,0,out.height-432,1536,432);
    const file='test/jury/'+num+(bits.length>1?'-detail':'')+'.jpg';
    fs.writeFileSync(file,out.toBuffer('image/jpeg',96));
    console.log(file,name,seconds,still,'x'+scale)
  }
})().catch(err=>{console.error(err.message,err.stack.slice(0,320));process.exitCode=1})
