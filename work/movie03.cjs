const fs=require('node:fs'),path=require('node:path'),{spawn}=require('node:child_process'),{once}=require('node:events');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(__dirname);
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const artCode=['head','kohaku','crab','props','fox','gull','sea','panosea','stories','walk','beach','grove','evening','moments','secrets','end-stories','sound'].map(src).join('\n');
new Function(artCode)();
const film=src('view');
const renderBody=film.slice(film.indexOf('function light('),film.indexOf('function setSize'));
const getRenderer=new Function('stages','const allScenes=reel.concat(moments);const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderBody+';return {render,light}');
const nmode=process.argv[2]||'trial';
const w=Number(process.argv[3]||1920),h=w/16*9;const fps=30;
if(reel.length!==35)throw Error('Missing stories');
const shotList=[
  [23,1.1,5.6,1],[23,11.18,14.48,1],[26,10.05,16.75,1],
  [17,7.14,14.34,1],[18,10.22,15.92,1],[31,8.07,14.17,1],
  [24,5.73,11.13,1],[19,15.62,21.52,1],
  [28,8.64,14.34,1],[34,7.97,12.37,1],[33,12.08,17.78,1],
  [22,8.94,15.14,1],[21,11.5,17.7,1],
  [16,8.42,14.52,2],[20,10.54,16.14,2],[25,13.21,18.61,2],[32,9.3,14.2,2],
  [27,11.41,16.61,3],[29,13.37,19.37,3],[30,12.35,18.55,3],[35,6.52,20.72,3]
].map(([n,a,b,tone])=>[n-1,a,b,tone,1,960,540]);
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
  const m=project();fs.writeFileSync('test/movie03.json',JSON.stringify(m,null,2));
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
  const ff=spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(fps),'-i','pipe:0','-an','-vcodec','libx264','-preset','medium','-threads','6','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int','-crf','19','-profile:v','high','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','test/movie-hd-03.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true});
  const exit=once(ff,'close');const start=performance.now();
  for(let item of m.items){
    const {id,inpoint,length,absolute,tone,zoom,x,y,offset}=item;
    if(offset)prev.getContext('2d').drawImage(output,0,0);
    for(let f=0;f<length;f++){
      let age=inpoint+f/fps;
      const sec=absolute+age;
      render(g,fg,id,age,sec,light(sec,tone),0);
      const z=1;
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
