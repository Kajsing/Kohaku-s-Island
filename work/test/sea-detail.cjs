const {chromium}=require('playwright-core');
const path=require('node:path');
const fs=require('node:fs/promises');
(async () => {
    const browser=await chromium.launch({channel:'chrome',headless:true});
    try {
        const page=await browser.newPage({viewport:{width:1680,height:1040}});
        const modes=['day','sunset','night'];
        const images=await Promise.all(modes.map(async name=>'data:image/png;base64,'+
            (await fs.readFile(path.join(__dirname,'../assets/'+name+'.png'))).toString('base64')));
        await page.setContent('<style>body{margin:0}</style><canvas width="1680" height="1040"></canvas>');
        await page.addScriptTag({path:path.join(__dirname,'../src/sea.js')});
        await page.evaluate(async images => {
            const bg=await Promise.all(images.map(async source=>{
                const img=new Image(); img.src=source; await img.decode(); return img;
            }));
            const c=document.querySelector('canvas').getContext('2d',{alpha:false});
            window.render=(m,x,y,t0,step,width,rows,height,zoom) => {
                c.fillStyle='#24282e'; c.fillRect(0,0,1680,1040);
                const o={day:+(m===0),sunset:+(m===1),night:+(m===2),wind:.7};
                let i=0;
                for(let r=0;r<rows;r++) {
                    for(let col=0;col<Math.floor(1680/width);col++) {
                        c.save(); c.translate(col*width,r*height);
                        c.beginPath(); c.rect(0,0,width-4,height-5); c.clip();
                        c.scale(zoom,zoom); c.translate(-x,-y);
                        c.drawImage(bg[m],0,0,1672,941); c.scale(1672/1920,941/1080);
                        drawSea(c,t0+step*i,o);drawBreeze(c,t0+step*i,o); i++;
                        c.restore();
                    }
                }
            };
        },images);
        const cases={
            water:[0,690,736,0,1.3,840,4,260,1.46],
            shoal:[0,200,757,4.7,.45,840,4,260,1.55],
            left:[2,0,612,1,.97,840,4,260,1.4],
            right:[1,1190,590,.15,1.2,840,4,260,1.73],
            glints:[0,653,451,4,.65,840,4,260,1.9],
            leap:[0,1180,398,14.31,.2,840,4,260,1.55],
            terns:[0,728,169,10,.23,840,4,260,1.55],
            moths:[2,240,386,5,2.1,840,4,260,1.15],
            petals:[0,358,125,1,.83,840,2,520,1.4]
        };
        for (const name of process.argv.slice(2)) {
            await page.evaluate(a=>render(...a),cases[name]);
            await page.screenshot({path:path.join(__dirname,'sea-detail-'+name+'.png')});
        }
    } finally {await browser.close();}
})();
