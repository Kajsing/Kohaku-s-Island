const {chromium}=require('playwright-core');
const path=require('node:path');
const fs=require('node:fs/promises');
(async () => {
    const browser=await chromium.launch({channel:'chrome',headless:true});
    try {
        const page=await browser.newPage({viewport:{width:1920,height:1080}});
        const modes=['day','sunset','night'];
        const images=await Promise.all(modes.map(async name=>'data:image/png;base64,'+
            (await fs.readFile(path.join(__dirname,'../assets/'+name+'.png'))).toString('base64')));
        await page.setContent('<style>body{margin:0}</style><canvas width="1920" height="1080"></canvas>');
        await page.addScriptTag({path:path.join(__dirname,'../src/sea.js')});
        await page.evaluate(async images => {
            const bg=await Promise.all(images.map(async source=>{
                const img=new Image(); img.src=source; await img.decode(); return img;
            }));
            const c=document.querySelector('canvas').getContext('2d',{alpha:false});
            window.render=(m,t,wind=.49) => {
                const o={day:+(m===0),sunset:+(m===1),night:+(m===2),wind};
                c.drawImage(bg[m],0,0,1920,1080);
                drawSea(c,t,o);
                drawBreeze(c,t,o);
                if(c.globalAlpha!==1||!c.getTransform().isIdentity) throw new Error('ctx unrestored');
            };
        },images);
        for (const [m,t] of [[0,0],[1,3.8],[2,9.23],[0,12.41],[2,18.1],[0,34]]) {
            await page.evaluate(([m,t])=>render(m,t),[m,t]);
            await page.screenshot({path:path.join(__dirname,'sea-'+modes[m]+'-'+t+'.png')});
        }
        console.log(await page.evaluate(()=>{
            const ds=[], c=document.querySelector('canvas').getContext('2d');
            for(let i=0;i<180;i++) {
                const a=performance.now(); render(i%3,i/19.2+i*i*.1378,(i%11)*.1);
                ds.push(performance.now()-a);
            }
            const b=performance.now();
            c.getImageData(0,0,1,1);
            const total=ds.reduce((a,b)=>a+b)+(performance.now()-b);
            ds.sort((a,b)=>a-b);
            render(0,5);const first=c.canvas.toDataURL();render(1,11);render(0,5);
            return {median:ds[90],p95:ds[171],totalMsPerFrame:total/ds.length,
                deterministic:first===c.canvas.toDataURL()};
        }));
    } finally {await browser.close();}
})();
