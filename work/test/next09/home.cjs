const fs=require('fs'),{createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
globalThis.Path2D=Path2D;globalThis.OffscreenCanvas=class{constructor(w,h){return createCanvas(w,h)}};
const read=f=>fs.readFileSync('src/'+f+'.js','utf8');
const list=JSON.parse(fs.readFileSync('build.cjs','utf8').split('const scripts=')[1].split('].map(')[0].replaceAll("'",'"')+']');
new Function(list.slice(0,list.indexOf('sound')).map(read).join('\n'))();
const g=createCanvas(1,1).getContext('2d'),book=IslandLife.empty(100000000);
IslandLife.complete(book,75,0,book.birth);IslandLife.complete(book,82,0,book.birth);
const all=reel.concat(moments),s=all.length-5;
book.rituals=31;
for(let n=0;n<10;n++){
 for(let i=0;i<5;i++){
 const w=IslandLife.sample(book,19*n,book.birth+5*864e5);
 for(let t=0;t<all[s+i].seconds;t+=.28){
   w.sec=19*n+t;playAct(g,s+i,t,200+t,{world:w,wind:.25,actorScale:[.3,.6,1,.2][n%4],night:1,day:0,sunset:0},0)
 }
 }
 for(let i=105;i<110;i++)IslandLife.complete(book,i,0,book.birth);
}
console.log('PASS habit variations');
(async()=>{
 const D=createCanvas(1200,5*225),c=D.getContext('2d');
 const img=await loadImage('assets/night.png');
 for(const [j,l] of [[0,1],[1,1],[2,1],[3,1],[4,1]]){
  for(let i=0;i<2;i++){
   const k=[0,1,2,3,4][j],t=[[4.1,10.03],[16.77,14.55],[4,8.52],[7.57,15.41],[3.3,9.34]][k][i];
   const w=IslandLife.sample(book,591+t,book.birth+5*864e5);
   if(!i){w.waveDays=w.imprintDays=-1}w.rituals=0;
   const o={world:w,wind:.25,actorScale:.3,night:1,day:0,sunset:0};
   c.save();c.translate(i*600,j*225);c.beginPath();c.rect(0,0,600,225);c.clip();c.scale(.485,.485);c.translate(-340,-446);
   c.drawImage(img,0,0,1920,1080);KaniHome(c,100+t,o,k+105,t);playAct(c,s+k,t,100+t,o,0);c.restore();
  }
 }
 fs.writeFileSync('test/next09/home.jpg',D.toBuffer('image/jpeg',96));
})();
