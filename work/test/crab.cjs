const {chromium} = require('playwright');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 }});
    await page.setContent('<style>body{margin:0}</style><canvas width=1200 height=900></canvas>');
    await page.addScriptTag({path:path.join(__dirname,'../src/crab.js')});
    console.log(await page.evaluate(() => {
      const cvs = document.querySelector('canvas'), c = cvs.getContext('2d');
      c.fillStyle='#ffdc96';
      c.fillRect(0,0,cvs.width,cvs.height);
      const opts = [{},{mood:'happy',wave:1},{mood:'sly',direction:-1},{mood:'sad'},
        {mood:'surprised',direction:-1},{mood:'sleep'},{mood:'angry',direction:-1},{lift:1,walk:1},
        {walk:1,direction:-1},{dance:1, mood:'happy'},{blink:1},{mood:'sly',wave:1}];
      c.font='15px Arial';
      opts.forEach((opt,i)=>{
        const x=150+(i%4)*300, y=225+245*Math.floor(i/4);
        const t=i===10?3.23:1.04+i*0.13;
        drawCrab(c,x,y,2,t,opt);
        if(opt.lift){
          c.fillStyle='#79543b';
          c.fillRect(x-100,y-194,200,20);
        }
        c.fillStyle='#543628';
        c.fillText(JSON.stringify(opt),x-115,y+14);
        drawCrab(c, 50+i*100,850,.8,t,opt);
      });
      if(!c.getTransform().isIdentity) throw new Error('Unbalanced transformation');
      const test=document.createElement('canvas');
      test.width=test.height=160;
      const ctx=test.getContext('2d',{willReadFrequently:true});
      const bounds=[];
      for (let i=0;i<opts.length;i++) {
        ctx.clearRect(0,0,160,160);
        drawCrab(ctx,80,120,1,1.04+i*.13,{...opts[i],shadow:false});
        let left=160,right=0,top=160,bottom=0;
        const pixels=ctx.getImageData(0,0,160,160).data;
        for(let j=3;j<pixels.length;j+=4){
          if(!pixels[j])continue;
          const x=(j>>2)%160, y=Math.floor(j/640);
          left=Math.min(x,left);right=Math.max(x,right);top=Math.min(y,top);bottom=Math.max(y,bottom);
        }
        bounds.push([left-80,top-120,right-80,bottom-120]);
      }
      return bounds;
    }));
    await page.screenshot({path:path.join(__dirname,'crab.png')});
  } finally { await browser.close() }
})();
