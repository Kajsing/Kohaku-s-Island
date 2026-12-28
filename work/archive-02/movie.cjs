const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(__dirname);
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const artCode=['head','kohaku','crab','props','fox','gull','sea','stories','moments','end-stories','sound'].map(src).join('\n');
new Function(artCode)();
const film=src('view');
const renderBody=film.slice(film.indexOf('function light('),film.indexOf('function setSize'));
const getRenderer=new Function('stages','const allScenes=reel.concat(moments);const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderBody+';return {render,light}');
const nmode=process.argv[2]||'trial';
const w=Number(process.argv[3]||1920),h=w/16*9;const fps=30;
const shotList=[
  // scene, in, out, lighting, framing, point of interest
  [0,.07,9.67,1,1.08,995,531],
  [1,6.65,13.15,1,1.04,1172,600],
  [11,5.6,10.6,1,1.005,1100,250],
  [9,8.75,16.75,1,1.002,1000,320],
  [2,2.38,11.38,2,1.13,1120,650],

  [6,11.43,17.33,2,1.19,931,610],
  [10,10.5,16.9,2,1.27,949,640],
  [4,1.44,11.04,3,1.03,1150,428],
  [12,16.67,23.67,3,1.045,1120,473],
  [0,11.1,16.6,1,1.10,1110,536]
];
const duration=shotList.reduce((n,[id,a,b])=>n+Math.round((b-a)*fps),0);
function project(){
  let idx=0;let items=[],sfxList=[];
  let starts=reel.map((_,i)=>reel.slice(0,i).reduce((n,r)=>n+r.seconds,0));
  for(let scene of shotList){
    let [id,inpoint,outpoint,tone,zoom,x,y]=scene;
    const length=Math.round((outpoint-inpoint)*fps);
    items.push({id,inpoint,length,absolute:starts[id],tone,zoom,x,y,offset:idx});
    for(let [age,name] of sfx.cues[id]){
      if(age>=inpoint-.1&&age<outpoint-.19){
        const [start,len,vol]=sfx.sounds[name];sfxList.push([idx/fps+Math.max(0,age-inpoint),name,start,Math.min(len,outpoint-age+.18),vol])
      }
    }
    idx+=length
  }
  return {duration:duration/fps,frames:duration,fps,items,sfxList}
}
async function main(){
  const stages=await Promise.all(['day','sunset','night'].map(f=>loadImage(path.resolve('assets/'+f+'.png'))));
  const {render,light}=getRenderer(stages);
  const c=createCanvas(w,h),g=c.getContext('2d',{alpha:false}),fg=createCanvas(w,h).getContext('2d');
  const output=createCanvas(w,h),o=output.getContext('2d'),prev=createCanvas(w,h);
  const m=project();fs.writeFileSync('test/movie.json',JSON.stringify(m,null,2));
  if(nmode==='trial'){
    const start=performance.now();
    for(let n=0;n<150;n++){
      const i=n%15,age=reel[i].still;
      render(g,fg,i,age,age+i*13,light(age,[1,1,2,2,3,1,2,1,1,1,2,1,3,3,2][i]),0);
      if(n<15)fs.writeFileSync('test/still-'+i+'.png',c.toBuffer('image/png'));
      const buf=c.data();if(buf.length!==w*h*4)throw Error('wrong bytes');
      if(n%50===49)console.log(n,Math.round((performance.now()-start)/(n+1)*10)/10+'ms/frame',Math.round(process.memoryUsage().rss/1048576)+'MB')
    }
    console.log(m.duration);return
  }
  const ff=spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(fps),'-i','pipe:0','-an','-vcodec','libx264','-preset','medium','-threads','6','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int','-crf','19','-profile:v','high','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','test/movie-hd-small.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true});
  const exit=once(ff,'close');const start=performance.now();
  for(let item of m.items){
    const {id,inpoint,length,absolute,tone,zoom,x,y,offset}=item;
    if(offset)prev.getContext('2d').drawImage(output,0,0);
    for(let f=0;f<length;f++){
      let age=inpoint+f/fps;
      const sec=absolute+age;
      render(g,fg,id,age,sec,light(sec,tone),0);
      const k=f/length,z=1+(zoom-1)*.12+Math.sin(k*Math.PI/2)*.009;
      const left=x/1920*(z-1),top=y/1080*(z-1);
      o.drawImage(c,-left*w,-top*h,w*z,h*z);
      if(f<10&&offset){o.globalAlpha=1-(f/10)**2*(3-2*f/10);o.drawImage(prev,0,0);o.globalAlpha=1}
      const buf=output.data();
      if(!ff.stdin.write(buf))await once(ff.stdin,'drain');
    }
    console.log('Shot',id,'done',offset+length,'/',duration,Math.round((performance.now()-start)/100)/10+'s',Math.round(process.memoryUsage().rss/1048576)+'MB')
  }
  ff.stdin.end();const [status]=await exit;console.log('Exit',status);process.exitCode=status
}
main().catch(e=>{console.error(e);process.exitCode=1});
