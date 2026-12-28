const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
process.chdir(path.join(__dirname,'../../..'));
globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
const src=f=>fs.readFileSync('src/'+f+'.js','utf8');
const parts=['head','kohaku','crab','props','fox','gull','sea','panosea','island','climate','keepsakes','stories','walk','beach','grove','evening','moments','daily','post','sumi','arrival','playmates','trio','visitors','pools','secrets','end-stories'];
new Function(parts.map(f=>src(f)).join('\n'))();
new Function(src('reef'))();
const pool=reel.filter(s=>s.number>=66&&s.number<=70);
const scratch=createCanvas(1,1).getContext('2d');
const opts=scale=>({actorScale:scale,day:1,sunset:0,night:0,wind:.25,world:{reef:0,seats:3}});
function draw(ctx,rec,t,sc){
  const track={};
  playAct(ctx,rec.id,t,t+8.31,{...opts(sc),track});
  for(const name of ['girl','sumi','crab']){
    const p=track[name];
    assert(p&&Number.isFinite(p.x)&&Number.isFinite(p.y)&&p.s>0,JSON.stringify([rec.number,t,sc,track]));
    if(ctx===scratch)assert(p.x>0&&p.x<1920&&p.y>0&&p.y<1080,JSON.stringify([rec.number,t,sc,track]));
  }
  return track
}
if(process.argv[2]==='verify'){
  assert.equal(pool.length,5);
  for(const scale of [.2,.3,.45,.6,.77,1]){
    for(const rec of pool){
      let samples=0;
      for(let t=0;t<rec.seconds;t+=.25){draw(scratch,rec,t,scale);samples++}
      draw(scratch,rec,rec.seconds-.001,scale);
      for(const to of pool.filter(to=>to.number!==rec.number)){
        const route=beachRoute(scratch,rec.id,to.id,40,opts(scale),0,1);
        assert(route&&route.a.sumi&&route.b.sumi&&route.a.girl&&route.b.girl&&route.a.crab&&route.b.crab);
      }
      console.log(rec.number,scale,'PASS',samples+1)
    }
  }
  process.exit()
}
const sc=Number(process.argv[3]||.3),chapter=Number(process.argv[2]),rec=pool.find(s=>s.number===chapter);
const [x=0,y=0,w=1920,h=1080]=process.argv.slice(4,8).map(Number);
const moments=process.argv.slice(8).map(Number);
if(!moments.length)moments.push(rec.still);
const n=moments.length>2?3:moments.length,k=Math.min(1.3,1800/(n*w));
const board=createCanvas(Math.ceil(n*w*k),Math.ceil(Math.ceil(moments.length/n)*h*k)),ctx=board.getContext('2d');
for(let i=0;i<moments.length;i++){
  const t=moments[i];
  ctx.save();ctx.scale(k,k);ctx.translate(w*(i%n),h*Math.floor(i/n));ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip();ctx.translate(-x,-y);
  ctx.fillStyle='#86c5d5';ctx.fillRect(0,0,1920,1080);
  ctx.fillStyle='#fbda9b';ctx.fillRect(0,755,1920,220);
  ctx.fillStyle='#62c7d7';ctx.beginPath();ctx.ellipse(1110,953,160,35,0,0,2*Math.PI);ctx.fill();
  SumiReef.draw(ctx,t+8.31,{...opts(sc),world:{seats:3,reef:(1<<(chapter-61))-1}},chapter-1,t,1);
  draw(ctx,rec,t,sc);
  ctx.font=(14/k)+'px sans-serif';ctx.fillStyle='#162c40';ctx.fillText(''+t,x+8,y+19/k);
  ctx.restore()
}
fs.writeFileSync(path.join(__dirname,'frames'+chapter+'.png'),board.toBuffer('image/png'));

