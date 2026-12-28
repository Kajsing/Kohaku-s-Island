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
  [1,2.7,7.8,1],[9,6.1,13.8,1],[6,9.4,15.8,1],[3,6.3,14.7,1],
  [17,7.3,13.7,1],[18,12.4,19.5,1],[2,13.6,19.3,1],
  [12,6.7,12.9,1],[8,14.6,19.9,1],[21,10,16.9,1],
  [19,14.5,21.6,1],[22,9.5,16.3,1],[10,6.7,15.9,1],
  [23,11,17.4,1],[26,12.3,19.7,1],[24,9,16.4,1],
  [28,12.2,19.3,1],[31,8.35,13.85,1],[34,8.83,18.75,1],[33,11,18.2,1],
  [16,9,17.8,2],[11,12.4,17.7,2],[4,12.4,18.5,2],[7,11.9,19.3,2],
  [15,7,14.9,2],[25,12.5,18.3,2],[20,12.4,20.56,2],[32,9.3,17.4,2],
  [27,11.6,20.4,3],[14,16.1,24.4,3],[29,12,20.4,3],[30,11.4,19.4,3],
  [5,7.72,14.9,3],[35,7.3,19.9,3],[13,17,23.3,3]
].map(([n,a,b,tone])=>[n-1,a,b,tone,1,960,540]);
const part=Number(process.argv[4]||0),parts=Number(process.argv[5]||1);
if(new Set(shotList.map(x=>x[0])).size!==35||shotList.some(([i,a,b])=>b>reel[i].seconds||a>=b))throw Error("Invalid shot");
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
  const m=project();if(part===0)fs.writeFileSync('test/movie04.json',JSON.stringify(m,null,2));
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
  const ff=spawn('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',w+'x'+h,'-r',String(fps),'-i','pipe:0','-an','-vcodec','libx264','-preset','fast','-threads','3','-pix_fmt','yuv420p','-vf','scale=out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int','-crf','19','-profile:v','high','-g','60','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','test/movie-hd-04p'+part+'.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true});
  const exit=once(ff,'close');const start=performance.now();
  const first=Math.floor(m.items.length*part/parts);
  const last=Math.floor(m.items.length*(part+1)/parts);
  if(first>0){
    const it=m.items[first-1],age=it.inpoint+(it.length-1)/fps,sec=it.absolute+age;
    render(g,fg,it.id,age,sec,light(sec,it.tone),0);
    o.drawImage(c,0,0);
  }
  for(let item of m.items.slice(first,last)){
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
