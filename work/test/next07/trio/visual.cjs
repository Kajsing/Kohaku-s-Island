const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
const code=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','secrets','end-stories','tidemarks'].map(src).join('\n');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
new Function(code)();
const view=src('view');
const renderer=view.slice(view.indexOf('function light('),view.indexOf('function setSize'));
const make=(x,y,alpha=true)=>createCanvas(x,y).getContext('2d',{alpha});
async function create(w,h){
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(name=>loadImage(path.resolve('assets/'+name+'.png'))));
 const ctx=make(w,h,false),layer=make(w,h);
 const script='const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+renderer+'\nreturn (n,t,scale,mode,visits,flags)=>{const no=reel.findIndex(a=>a.number===n); const world=IslandLife.sample(IslandLife.empty(1),122,120001,null,{}); Object.assign(world,{bond:visits,friends:visits?32767:0},flags);const track={};render(ctx,layer,no,t,t,{...light(t,mode||reel[no].tone),world,track},0,scale);return track}';
 const draw=new Function('ctx','layer','stages',script)(ctx,layer,stages);
 return {ctx,draw,layer}
};
async function main(){
 const [n,s,frames,mode,width,wide,cols,visits]=process.argv.slice(2);
 const ts=frames.split(',').map(Number), scene=Number(n), w=Number(width)||512,h=Math.round(w/(Number(wide)||16/9));
 const cells=Number(cols)||Math.min(3,ts.length), {ctx,draw}=await create(w,h);
 const out=make(cells*w,Math.ceil(ts.length/cells)*h);
 for(let i=0;i<ts.length;i++){
   const track=draw(scene,ts[i],Number(s),Number(mode),Number(visits)||0);
   const x=(i%cells)*w,y=Math.floor(i/cells)*h;
   out.drawImage(ctx.canvas,x,y);
   if(ts.length>1){out.fillStyle='black';out.fillRect(x,y,45,21);out.fillStyle='white';out.font='16px sans-serif';out.fillText(ts[i]+'',x+2,y+16)}
   if(ts.length===1||ts[i]===0)console.log(track);
 }
 fs.writeFileSync(path.join(__dirname,'sheet.png'),out.canvas.toBuffer('image/png'));
}
module.exports={create,make};
if(require.main===module)main();
