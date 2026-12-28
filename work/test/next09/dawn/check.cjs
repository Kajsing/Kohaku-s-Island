const fs=require('fs'),path=require('path'),assert=require('assert').strict;
process.chdir(path.join(__dirname,'../../..'));
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
globalThis.Path2D=Path2D;globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const read=f=>fs.readFileSync(f,'utf8').replace(/\r/g,'');
const custom=process.env.MAIN==='1';
const readSrc=f=>read((custom?'src/':'archive-08/')+f+'.js');
const names=custom?read('build.cjs').split('const scripts=[')[1].split("'sound'")[0].replaceAll("'",'').split(',').filter(Boolean):['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','ebb','pools','diving','interludes','sleep','dawn','secrets','end-stories','tidemarks','reef'];
const includeSleep=fs.existsSync('src/sleep.js')&&!process.env.STUB;
const stub='function napKohaku(x=islandX(620),y=islandY(780),opts={}){return girl({mood:"sleep",rest:1-(opts.rise||0),lean:1.04*(1-(opts.rise||0)),...opts},x,y)}';
let code=names.map(f=>f==='sleep'?(includeSleep?read('src/sleep.js'):stub):f==='dawn'?read('src/dawn.js'):readSrc(f)).join('\n').replace('number>75','number>90');
new Function(code)();
const view=readSrc('view');
const render=new Function('stages','const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+view.slice(view.indexOf('function render('),view.indexOf('function setSize'))+';return render');
const make=(x=1920,y=1080)=>createCanvas(x,y).getContext('2d');
const episodes=reel.filter(k=>k.number>=86);
let args=process.argv.slice(2);
if(args[0]==='full'){
const g=make(3,3);let frames=0;const data=[];
for(const episode of episodes)for (const actorScale of [.22,.30,.45,.69,1]){
 const endpoints=[],outside=[];
 for(let f=0;f<=episode.seconds*30;f+=3){
 const track={},t=f/30;
 playAct(g,episode.id,t,t+1,{wind:.25,actorScale,track,world:null},0);
 const m=g.getTransform();
 assert.deepEqual([m.a,m.b,m.c,m.d,m.e,m.f],[1,0,0,1,0,0]);
 if(!f||f===episode.seconds*30)endpoints.push(track);
 for(const k of ['girl','sumi','crab']){
  const p=track[k];assert(p,episode.name+' '+k+' '+t);assert(Number.isFinite(p.x+p.y+p.s));
  if(p.x<30||p.x>1890||p.y<130||p.y>1040)outside.push([k,t,p.x,p.y]);
 }
 frames++;
 }
 if(outside.length)console.log(episode.number,actorScale,'concerns',outside.length,outside[0]);
 data.push({n:episode.number,actorScale,endpoints,outside});
}
fs.writeFileSync(path.join(__dirname,custom?'main-checks.json':'checks.json'),JSON.stringify({frames,includeSleep,custom,data},null,1));
console.log('PASS',frames,'samples','sleep',includeSleep,'main',custom);
}else(async()=>{
const n=+args.shift(),sc=+args.shift()||.3,span=+args.shift()||1310,mid=+args.shift()||940;
const a=episodes.find(x=>x.number===n);
const stages=await Promise.all(['day','sunset','night'].map(f=>loadImage('assets/'+f+'.png')));
const paint=render(stages);
const g=make(),l=make(),times=args.length?args.map(Number):Array.from({length:10},(_,i)=>(i+.5)*a.seconds/10);
const col=times.length<3?1:2,w=times.length>2?640:970,h=Math.round(w*(sc>.54?.49:.34)),H=span*h/w,cy=Math.min(1080-H/2,sc>.66?542:sc>.45?662:715);
const coll=make(w*col,h*Math.ceil(times.length/col));
const world=IslandLife.sample(IslandLife.empty(),240);
Object.assign(world,{afterDark:'',rain:0,event:'',phase:0,night:0,home:5,growth:1,nestDays:5,age:132,boot:83,bloom:1});
for(const [i,t] of times.entries()){
 paint(g,l,a.id,t,89+t,{day:+(a.tone===1),sunset:+(a.tone===2),night:+(a.tone===3),world:{...world,sec:240+t}},0,sc);
 const x=w*(i%col),y=h*Math.floor(i/col);
 coll.drawImage(g.canvas,mid-span*.5,cy-H*.5,span,H,x,y,w,h);
 coll.fillStyle='#452448';coll.fillRect(x,y,59,23);coll.fillStyle='#ffffe3';coll.font='16px sans-serif';coll.fillText(t.toFixed(2),x+6,y+17)
}
fs.writeFileSync(path.join(__dirname,'story'+n+'.jpg'),coll.canvas.toBuffer('image/jpeg',96));
})().catch(err=>{console.error(err.stack?.slice(0,540));process.exitCode=1});
