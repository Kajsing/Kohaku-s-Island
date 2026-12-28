// node preview.cjs [number scale palette ...times]
// WIDE=1 for the panoramic stage. ALBUM=1 uses the saved still and its clock.
const fs=require('node:fs'),path=require('node:path');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
const build=fs.readFileSync('build.cjs','utf8');
const parts=new Function('return '+build.split('const scripts=')[1].split('.map(')[0])();
const code=parts.slice(0,parts.indexOf('tidemarks')+1).map(src).join('\n');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
new Function(code)();
const view=src('view');
const renderer=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const make=(x,y)=>createCanvas(x,y).getContext('2d');
const output=(c,f)=>fs.writeFileSync(path.resolve(__dirname,f+'.png'),c.canvas.toBuffer('image/png'));
const options=[{mood:'neutral'},{mood:'shy',lookY:-1,lookX:-1},{mood:'happy',wave:1,tilt:.23},{mood:'laugh',wave:.4,walk:1},{mood:'sad',tilt:-.14},{mood:'surprised',squash:-.6},{mood:'sleep',squash:.68},{mood:'neutral',tilt:-.27,reachL:[-175,-183],reachR:[163,-21]}];
const run=async()=>{
 if(!+process.argv[2]){
  const c=make(1440,660);
  for(let i=0;i<8;i++){
   c.save();c.translate(i%4*360,330*Math.floor(i/4));c.fillStyle=i%3?'#ffc886':'#112b54';c.fillRect(0,0,360,330);
   c.translate(180,240);const result=drawSumi(c,0,0,1.12,i*.8,options[i]);drawSumi(c,0,60,.3,i*.8,i===7?options[0]:options[i]);c.restore();
   console.log(i,result)
  }
  output(c,'poses');return
 }
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(name=>loadImage(path.resolve('assets/'+name+'.png'))));
 const render=new Function('stages','const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderer+';return render')(stages);
 const n=+process.argv[2],id=reel.findIndex(q=>q.number===n),scale=+process.argv[3]||(process.env.ALBUM?.49:.3),tone=+process.argv[4]||reel[id].tone||1;
 const r=reel[id],times=process.argv.slice(5).map(Number);
 if(!times.length&&process.env.ALBUM)times.push(r.still);
 if(!times.length)for(let s=.25;s<r.seconds;s+=1)times.push(s);
 const wide=!!process.env.WIDE,width=wide?2400:1920,height=wide?720:1080;
 const stage=make(width,height),fg=make(width,height);
 const columns=times.length<3?1:3,rows=Math.ceil(times.length/columns);
 const W=times.length===1?width:640,H=times.length===1?height:wide?192:scale>.5?360:232;
 const sheet=make(columns*W,rows*H);
 for(let [i,z] of times.entries()){
  const palette={day:+(tone===1),sunset:+(tone===2),night:+(tone===3),track:{}};
  if(process.env.BOND)palette.world=Object.assign(IslandLife.sample(IslandLife.empty(1800000000000,7),z,1800000000000+24000000,null,{}),{bond:+process.env.BOND,rain:0,event:"",afterDark:"",night:0});
  render(stage,fg,id,z,z+(process.env.ALBUM?21.75*(n-46):6),palette,0,scale);
  const x=i%columns*W,y=Math.floor(i/columns)*H;
  let sx=0,sy=0,sw=width,sh=height;
  if(scale<=.5&&!wide&&times.length>1){
    const objs=Object.values(palette.track),cx=(Math.min(...objs.map(p=>p.x))+Math.max(...objs.map(p=>p.x)))/2;
    sw=+process.env.SW||1344;sh=sw*H/W;
    sx=Math.max(0,Math.min(width-sw,cx-sw/2));sy=Math.min(height-sh,Math.max(0,980-sh));
  }
  sheet.drawImage(stage.canvas,sx,sy,sw,sh,x,y,W,H);sheet.fillStyle='#ff0000';sheet.font='14px sans-serif';sheet.fillText(z+'',x+2,y+15)
 }
 if(process.env.ALBUM){const album=make(960,540);album.drawImage(stage.canvas,0,0,960,540);output(album,'album'+n)}else output(sheet,'frame'+n)
};
run()



