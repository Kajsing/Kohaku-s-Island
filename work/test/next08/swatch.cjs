const fs=require("fs"),{createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const code=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','ebb','pools','diving','interludes','secrets','end-stories','tidemarks','reef'].map(id=>id==='end-stories'?'for (let i=61;i<=75;i++)if(!specials.has(i))extra(i,"draft",25,()=>{});'+src(id):src(id)).join('\n');
new Function(code)();
const view=src('view');
const allScenes=reel.concat(moments),m=+process.argv[2]||.3;
const render=new Function('allScenes','const clamp=x=>Math.max(0,Math.min(1,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));'+view.slice(view.indexOf('function render('),view.indexOf('function setSize'))+';return render;')(allScenes);
(async()=>{
 const bg=await loadImage('assets/day.png');
 globalThis.stages=[bg,bg,bg];
 const layer=createCanvas(1280,720).getContext('2d'),ctx=createCanvas(1280,720).getContext('2d');
 const plate=createCanvas(3*480,7*198).getContext('2d');
 let k=0;
 for(let id of [...Array.from({length:15},(_,i)=>60+i),85,86,87,88,89]){
   const page=allScenes[id],age=page.still||6;
   try{
     const o={day:1,sunset:0,night:0,world:{...IslandLife.sample(IslandLife.empty(),99,Date.now()),reef:id>=75?32767:((1<<(id-60))-1),seats:id>65?3:1,shoreDays:3}};
     for(const t of [0,5,12,15,age])render(ctx,layer,id,t,t+20,o,0,m);
     plate.drawImage(ctx.canvas,0,192,1280,528,k%3*480,Math.floor(k/3)*198,480,198);
     if(id===89||id===67||id===73)fs.writeFileSync('test/next08/'+id+'-'+m+'.jpg',ctx.canvas.toBuffer('image/jpeg',96));
     k++;
   }catch(e){console.error(id,page.name,e.stack.slice(0,490));throw e}
 }
 fs.writeFileSync('test/next08/swatch'+m+'.jpg',plate.canvas.toBuffer('image/jpeg',95))
})().catch(err=>process.exitCode=1)
