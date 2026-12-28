const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(__dirname);
const src=f=>fs.readFileSync(f,'utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const artCode=['head','kohaku','crab','props','fox','gull','sea','stories','moments','post-akt','end-stories'].map(f=>src((f==='post-akt'?'':'src/')+f+'.js')).join('\n');
new Function(artCode)();
const trial=process.argv[2]==='test',w=Number(process.argv[3]||960),h=w/16*9;
const f=Number(process.argv[4]||20),N=f*8;
(async()=>{
const stage=await loadImage(path.resolve('assets/day.png'));
const A=createCanvas(w,h),B=createCanvas(w,h),output=createCanvas(w,h);
const a=A.getContext('2d',{alpha:false}),b=B.getContext('2d',{alpha:false}),o=output.getContext('2d',{alpha:false});
const rect=createCanvas(3*480,4*270),R=rect.getContext('2d');
const scale=w/1312;
function place(g){g.setTransform(scale,0,0,scale,w/2-952*scale,h/2-505*scale)}
const options={day:1,sunset:0,night:0,wind:.4};
function sea(g,time){
 place(g);g.drawImage(stage,0,0,1920,1080);drawSea(g,time,options);drawBreeze(g,time,options);
}
function shot(t){
 const phase=t/8*Math.PI*2;
 options.wind=.31+.23*Math.sin(phase*2)-.08*Math.sin(phase*4+.64);
 sea(a,t+9);o.setTransform(1,0,0,1,0,0);o.drawImage(A,0,0);
 if(t>6){
   let d=(t-6)/2;sea(b,t+1);o.globalAlpha=d*d*(3-2*d);o.drawImage(B,0,0);o.globalAlpha=1;
 }
 place(o);playAct(o,15,t,t+9,options);
}
if(trial){
 let idx=0;
 for(let t of [.72,1.26,1.86,2.38,2.71,3.16,3.92,4.7,5.74,6.45,7.08,7.87]){
   shot(t);R.drawImage(output,(idx%3)*480,Math.floor(idx/3)*270,480,270);idx++;
 }
 fs.writeFileSync('test/mini.jpg',rect.toBuffer('image/jpeg',96));
 shot(0);const x=Buffer.from(output.data());shot(8);const y=Buffer.from(output.data());
 const diff=y.reduce((s,v,i)=>s+Math.abs(v-x[i]),0);
 console.log('Mean anchor jump',diff/x.length);
 return;
}
const ff=spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(f),'-i','pipe:0','-an','-vcodec','libwebp_anim','-lossless','0','-quality','81','-compression_level','4','-loop','0','test/post.webp'],{stdio:['pipe','ignore','inherit'],windowsHide:true});
const exit=once(ff,'close');const start=performance.now();
for(let i=0;i<N;i++){
 const j=(i+Math.round(.76*f))%N;
 shot(j/f);if(!ff.stdin.write(output.data()))await once(ff.stdin,'drain');
}
ff.stdin.end();const [status]=await exit;console.log('Exit',status,Math.round(performance.now()-start)/1000+'s');process.exitCode=status;
})().catch(err=>{console.error(err);process.exitCode=1});
