const {chromium} = require('playwright');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch({channel:'chrome',headless:true});
  try {
    const page = await browser.newPage({ viewport: { width: 1370, height: 895 }});
    await page.setContent('<style>body{margin:0}</style><canvas width=1370 height=895></canvas>');
    await page.addScriptTag({path:path.join(__dirname,'../src/props.js')});
    console.log(await page.evaluate(() => {
      const cvs = document.querySelector('canvas'), c = cvs.getContext('2d');
      const grad=c.createLinearGradient(0,0,0,850);
      grad.addColorStop(0,'#83deec'); grad.addColorStop(.58,'#ffecbc');
      grad.addColorStop(.86,'#fcdb95');grad.addColorStop(1,'#294556');
      c.fillStyle=grad;
      c.fillRect(0,0,cvs.width,cvs.height);
      const props=[['parasol',320,222,1.78],['onigiri',724,138,1.94],['fish',954,138,2],
        ['boot',1211,138,2.1],['boat',760,371,2.25],['fan',1096,364,2.26],
        ['teacup',518,567,2.7],['lantern',100,531,2.05],['melon',757,579,1.99],['slice',1086,597,2.45]];
      for (const [kind,x,y,s] of props) drawProp(c,kind,x,y,s,0,1.24);
      const test=document.createElement('canvas');
      test.width=test.height=400;
      const ctx=test.getContext('2d',{willReadFrequently:true});
      const bounds=[];
      let u=28;
      for (const [kind] of props) {
        ctx.clearRect(0,0,400,400);
        drawProp(ctx,kind,200,200,1,0,0);
        let left=400,right=0,top=400,bottom=0;
        const pixels=ctx.getImageData(0,0,400,400).data;
        for(let j=3;j<pixels.length;j+=4){
          if(pixels[j]<128)continue;
          const x=(j>>2)%400, y=Math.floor(j/1600);
          left=Math.min(x,left);right=Math.max(x,right);top=Math.min(y,top);bottom=Math.max(y,bottom);
        }
        bounds.push([kind,left-200,top-200,right-200,bottom-200]);
        const s=kind==='parasol'?.5:1;
        drawProp(c,kind,u+(right-left)*.5*s,800,s,0,-.52);
        u+=28+s*(right-left);
      }
      if(!c.getTransform().isIdentity) throw new Error('Unbalanced transformation');
      return bounds;
    }));
    await page.screenshot({path:path.join(__dirname,'props.png')});
  } finally { await browser.close() }
})();
