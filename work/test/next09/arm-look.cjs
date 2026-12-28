const fs=require('fs'),{create,segments,createCanvas}=require('../../live09/project.cjs');
const [key,x,y,w,...seconds]=process.argv.slice(2).map(Number);
(async()=>{
 let route=key<0,chap=Math.abs(key)>110?Math.abs(key):segments.find(z=>!z.route&&z.id===Math.abs(key)-1).n;
 let seg=segments.find(z=>!!z.route===route&&z.n===chap);if(!seg)throw Error('Missing walk for '+key);
 const {ctx,draw}=await create();
 const c=createCanvas(960,270*Math.ceil(seconds.length/2)).getContext('2d',{alpha:false});
 for(const [i,t] of seconds.entries()){
    draw(seg,30*t);
    const a=480*(i%2),b=270*(i>>1);
    c.drawImage(ctx.canvas,(x-w/2)/1.5,(y-w*9/32)/1.5,w/1.5,w*.375,a,b,480,270);
    c.fillStyle='#242644';c.fillRect(a,b,62,20);c.font='15px Segoe UI';c.fillStyle='white';c.fillText(String(t),a+5,b+16)
 }
 fs.writeFileSync('test/next09/arm-'+process.env.ARM_TAG+key+'.jpg',c.canvas.toBuffer('image/jpeg',96));
})().catch(err=>{console.error(err.stack.slice(0,480));process.exitCode=1})

