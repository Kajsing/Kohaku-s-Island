// Render one beat of each adjusted story against the latest shoreline.
process.env.CURRENT='1';
const {prepare,make,createCanvas}=require('./frames.cjs');
const fs=require('node:fs'),path=require('node:path');
const records=[
  [1,9.33,1],[2,9.73,3],[6,14.61,1],[7,14.61,3],
  [8,13.2,2],[14,20.56,3],[15,17.42,1],[17,10.96,1],
  [18,13.2,1],[22,14.68,1],[24,9.84,1],[31,11.38,2],
  [32,12.19,3],[34,9.3,2],[37,15.25,1],[38,15.36,1]
];
(async()=>{
  const {render,light}=await prepare();
  for(const wide of [false,true]){
    const pair=make(wide?3840:1920,1080);
    for(const scale of [.3,1]){
      const w=384,h=216;
      const sheet=createCanvas(w*4,h*4),d=sheet.getContext('2d');
      for(const [j,[n,t,tone]] of records.entries()){
        const o=light(t,tone);
        const book={...IslandLife.empty(1234,0),seconds:30+t,boot:5,crown:2,castle:15,shell:10,boat:16,glow:11};
        o.world=IslandLife.sample(book,book.seconds,4*86400000);
        render(...pair,n-1,t,t+n*13,o,0,scale);
        const x=(j%4)*w,y=Math.floor(j/4)*h;
        // Panorama crops show the common stage at the same scale.
        d.drawImage(pair[0].canvas,wide?960:0,0,1920,1080,x,y,w,h);
        d.fillStyle='#192439dc';d.fillRect(x,y,38,20);d.fillStyle='#fff';d.font='13px Segoe UI';d.fillText('#'+n,x+5,y+14)
      }
      const name='selection-'+(wide?'32':'16')+'-'+Math.round(100*scale)+'.jpg';
      fs.writeFileSync(path.join(__dirname,name),sheet.toBuffer('image/jpeg',96));
      console.log(name)
    }
  }
})().catch(err=>{console.error(err.message,err.stack.slice(0,380));process.exitCode=1});
