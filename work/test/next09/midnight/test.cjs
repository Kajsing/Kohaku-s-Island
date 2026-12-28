const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
const make=(x=1920,y=1080)=>createCanvas(x,y).getContext('2d');
const [,mode,nr='81',z='.3',...times]=process.argv.slice(1),wide=mode?.includes('wide'),scale=+z;
const read=n=>fs.readFileSync(n,'utf8'),src=n=>read('archive-08/'+n+'.js');
const files=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','ebb','pools','diving','interludes','sleep','midnight','secrets','end-stories','tidemarks','reef'];
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const code=files.map(n=>n==='midnight'?read('src/midnight.js'):n==='sleep'?read('src/sleep.js').split("\n}")[0]+"\n}":src(n)).join('\n').replace('number>75','number>90').replace('quietCoast(index);','{}');
new Function(code)();new Function(read('src/coconut.js'))();
const n=reel.find(r=>r.number===Number(nr))?.id,allScenes=reel.concat(moments);
const view=src('view');
const renderer=view.slice(view.indexOf('function render('),view.indexOf('function setSize')).replace('const reveal=globalThis.SumiReef.extent(no,age,o);','const reveal=0;').replace("playAct(ac,no,age,seconds,o,edition);","globalThis.KaniHome(ac,seconds,o,allScenes[no].number-1,age);playAct(ac,no,age,seconds,o,edition);");
const w=wide?3200:1920,h=wide?900:1080,ctx=make(w,h),layer=make(w,h);
const world={...IslandLife.sample(IslandLife.empty(Date.now()-86400000*5,5),419),age:69,sprout:1,bloom:1,arrival:1,growth:1,shell:1,glow:1,boat:1,bond:3,home:5,rain:0,event:'',afterDark:'',crown:-1};
const light={day:0,sunset:0,night:1,world,fixedLight:true};
async function run(){
 const stages=await Promise.all(['day','sunset','night','pano','pano-sunset','pano-night'].map(name=>loadImage(path.resolve('assets/'+name+'.png'))));
 const render=new Function('stages','allScenes','ease',renderer+'\nreturn render')(stages,allScenes,x=>Math.min(1,Math.max(0,x)));
 const draw=age=>render(ctx,layer,n,age,age+73.4,light,0,scale);
 const exportJPG=(canvas,name)=>fs.writeFileSync(__dirname+'/'+name+'.jpg',canvas.toBuffer('image/jpeg',96));
 if(mode==='back'){for(const isWide of [false,true]){light.panorama=isWide;const cw=isWide?3200:1920,ch=isWide?900:1080,c=make(cw,ch),g=make(cw,ch);render(c,g,n,0,10,light,0,scale);exportJPG(c.canvas,isWide?'panoback':'normback')}return;}
 const full=mode.includes('full'),crop=mode.includes('crop'),left=crop?+times.shift():0,top=crop?+times.shift():0,ww=crop?+times.shift():w,hh=crop?+times.shift():h;
 const width=full?ww:Math.min(ww,mode.includes('small')?410:730),height=Math.round(width*hh/ww),cols=Math.min(times.length,full?1:mode.includes('small')?3:2),r=make(width*cols,height*Math.ceil(times.length/cols));
 for(let j=0;j<times.length;j++){
    draw(+times[j]);const x=width*(j%cols),y=height*Math.floor(j/cols);
    r.drawImage(ctx.canvas,left,top,ww,hh,x,y,width,height);
    r.fillStyle='#24264c';r.fillRect(x,y,49,21);r.fillStyle='#fff';r.font='14px Arial';r.fillText(times[j],x+4,y+16);
 }
 exportJPG(r.canvas,nr+'-'+mode);
}
if(mode.startsWith('check')){
 let count=0,badTotal=0,report=[];const small=make(1,1);
 for(let idx=81;idx<=85;idx++){
   const h=reel.find(r=>r.number===idx);assert(h,'Missing #'+idx);
   console.log(h.name,h.seconds);
   for(const a of [.2,.3,.44,.58,.75,1]){
     let x=0,flag=0,bad=0;
     for(let frame=0;frame<30*h.seconds;frame+=a===.3?1:5){
       small.save();const track={};
       playAct(small,h.id,frame/30,frame/30+73.4,{...light,wind:.25,panorama:wide,actorScale:a,track},0);
       for(const key of ['girl','sumi','crab']){const k=track[key];
        if(!k)throw Error('missing '+key+' in '+idx+' '+frame);
        assert(Number.isFinite(k.x+k.y+k.s),key);if(wide?(k.x< -141||k.x>2061||k.y<0||k.y>1062):(k.x<0||k.x>1920||k.y<0||k.y>1080))bad++;
       }
       if(Math.abs(track.crab.x-track.sumi.x)<a*(track.crab.s*37+track.sumi.s*52)&&Math.abs(track.crab.y-track.sumi.y)<a*100){flag++;if(flag<4)report.push([idx,a,frame/30])}
       const m=small.getTransform();small.restore();assert(Math.abs(m.a-1)+Math.abs(m.e)+Math.abs(m.f)<.001);count++;x++;
     }
     badTotal+=bad;console.log(' ',a,x,'centres very close',flag,'offscreen',bad);
   }
 }
 console.log(count,report);assert.equal(count,7920);assert.equal(badTotal,0);assert.equal(report.length,0);process.exit(0)
}
run().catch(e=>{console.error(e.stack.slice(0,420));process.exitCode=1});
