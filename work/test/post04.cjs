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
  const w=1024,h=576,fps=20,n=162,start=15.3;
  const a=make(w,h),b=make(w,h),o=createCanvas(w,h).getContext('2d',{alpha:false});
  const ff=require('node:child_process').spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(fps),'-i','pipe:0','-an','-vcodec','libwebp_anim','-lossless','0','-quality','83','-compression_level','4','-loop','0','test/post04.webp'],{stdio:['pipe','ignore','inherit'],windowsHide:true});
  const {once}=require('node:events'),close=once(ff,'close');
  for(let i=0;i<n;i++){
   const j=(i+104)%n,t=start+j/fps,sec=111+j/fps;
   render(...a,12,t,sec,light(sec,3),0,.3);
   o.drawImage(a[0].canvas,0,0);
   if(j>n-12){
     render(...b,12,t-n/fps,sec-n/fps,light(sec,3),0,.3);
     const d=(j-n+12)/12;o.globalAlpha=d*d*(3-2*d);o.drawImage(b[0].canvas,0,0);o.globalAlpha=1;
   }
   if(!ff.stdin.write(o.canvas.data()))await once(ff.stdin,'drain')
  }
  ff.stdin.end();const [status]=await close;console.log('WebP exit',status);process.exitCode=status;
})().catch(err=>{console.error(err.message,err.stack.slice(0,320));process.exitCode=1})
