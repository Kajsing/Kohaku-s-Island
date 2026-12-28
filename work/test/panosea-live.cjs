const {chromium}=require('playwright-core');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const fs=require('node:fs/promises');
(async () => {
    const browser=await chromium.launch({channel:'chrome',headless:true});
    const errors=[];
    try {
        const page=await browser.newPage({viewport:{width:5120,height:1440}});
        page.on('pageerror',e=>errors.push(e.message));
        await page.goto(pathToFileURL(path.resolve(__dirname,process.argv[2]||'panosea-studio.html')).href+'#studio');
        await page.waitForFunction(()=>window.islandReady);
        for(const [w,h] of [[5120,1440],[3840,1080],[3440,1440],[2560,1080],[2840,1300],[1920,1080],[5120,1440]]){
            await page.setViewportSize({width:w,height:h});
            await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
            const result=await page.evaluate(([w,h])=>{
                const stage=document.getElementById('stage');
                const r=stage.getBoundingClientRect();
                const imgs=[[0,4.2,0,1],[7,10.6,14.74,2],[4,9.3,9.23,3],[9,9.3,25.9,1],
                    [9,18.3,35.6,1],[14,10.1,14.71,1],[6,9,65,2],[12,11.3,128,3]];
                const a=document.createElement('canvas'), c=a.getContext('2d',{alpha:false});
                const width=w>4000?1408:768, height=Math.round(width*h/w);
                a.width=width;a.height=height*imgs.length;
                c.imageSmoothingQuality='high';
                imgs.forEach((v,i)=>{
                    illustrate(...v);
                    c.drawImage(stage,0,i*height,width,height);
                });
                return {render:[stage.width,stage.height,r.width,r.height],src:a.toDataURL('image/jpeg',.91).split(',')[1]};
            },[w,h]);
            console.log(w,h,result.render);
            await fs.writeFile(path.join(__dirname,'panosea-live-'+w+'.jpg'),Buffer.from(result.src,'base64'));
        }
        console.log('Errors',errors);
    } finally {await browser.close();}
})();
