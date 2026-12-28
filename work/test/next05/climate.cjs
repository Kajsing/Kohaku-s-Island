const {createCanvas,Path2D,loadImage}=require('@napi-rs/canvas');
const fs=require('fs');globalThis.Path2D=Path2D;
globalThis.OffscreenCanvas=class {constructor(w,h){return createCanvas(w,h)}};
for(let name of ['sea','panosea','climate'])require('../../src/'+name+'.js');
(async()=>{for(const wide of [false,true]){const W=wide?2172:1920,H=wide?724:1080;let a=createCanvas(W,H), c=a.getContext('2d');const [day,sunset,night]=await Promise.all((wide?['pano','pano-sunset','pano-night']:['day','sunset','night']).map(t=>loadImage('assets/'+t+'.png')));
const size=848,height=Math.round(H*size/W),sheet=createCanvas(size*2,height*4),d=sheet.getContext('2d');
const whale=createCanvas(1130,360*4),e=whale.getContext('2d');let h=0;
for (const [j,[event,phase,tide,light]] of [['aurora',.55,1,2],['secret',.5,.6,2],['meteor',.43,0,2],['whale',.46,.97,0],['whale',.23,.7,1],['',0,.1,0],['whale',.57,.96,0],['whale',.74,.90,0]].entries()){
let opts={day:+(light===0),sunset:+(light===1),night:+(light===2),wind:.7,actorScale:.3,panorama:wide,world:{event,phase,tide,rain:0,breeze:.73}};
c.drawImage([day,sunset,night][light],0,0,W,H);(wide?drawPanoSea:drawSea)(c,4,opts);islandClimate(c,4,opts);islandClimate(c,4,opts,true);(wide?drawPanoBreeze:drawBreeze)(c,4,opts);
d.drawImage(a,j%2*size,Math.floor(j/2)*height,size,height);
if(event==='whale'){e.drawImage(a,wide?800:684,wide?166:308,1130,360,0,h++*360,1130,360)}
}
fs.writeFileSync('test/next05/climate'+(wide?'p':'a')+'.jpg',sheet.toBuffer('image/jpeg',96));
fs.writeFileSync('test/next05/climatewhale'+(wide?'p':'a')+'.jpg',whale.toBuffer('image/jpeg',96));
}})()