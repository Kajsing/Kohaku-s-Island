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
        for(const name of ['sea','head','kohaku','crab','props'])
            await page.addScriptTag({path:path.join(__dirname,'../src/'+name+'.js')});
        await page.evaluate(async images => {
            const bg=await Promise.all(images.map(async source=>{
                const img=new Image(); img.src=source; await img.decode(); return img;
            }));
            const c=document.querySelector('canvas').getContext('2d',{alpha:false});
            window.render=(m,t,rain=1,rainbow=0,actors=true) => {
                const o={day:+(m===0),sunset:+(m===1),night:+(m===2),wind:.7};
                c.drawImage(bg[m],0,0,1920,1080);
                drawRainbow(c,t,o,rainbow);
                drawSea(c,t,o);
                c.fillStyle='rgba(16, 43, 82,' + (.28*rain) + ')';c.fillRect(0,0,1920,1080);
                if(actors) {
                    const p=drawKohaku(c,910,810,1.08,t,{lead:'spell',near:'hip',mood:'wink',lookY:.48,tilt:.1});
                    drawProp(c,'onigiri',p.lead[0]+22,p.lead[1]-81,.98,.18,t);
                    drawCrab(c,1320,819,1.26,t,{mood:'surprised',direction:-1});
                }
                drawShower(c,t,o,rain); drawBreeze(c,t,o);
                if(c.globalAlpha!==1||!c.getTransform().isIdentity) throw new Error('ctx unrestored');
            };
        },images);
        for (const [m,t,r,b] of [[0,2.4,1,0],[0,9.3,.46,0],[0,12,0,1],[1,14,0,.95],[2,17.1,1,0]]) {
            await page.evaluate(args=>render(...args),[m,t,r,b]);
            await page.screenshot({path:path.join(__dirname,'sea-rain-'+m+'-'+t+'.png')});
        }
        console.log(await page.evaluate(()=>{
            const c=document.querySelector('canvas').getContext('2d');
            const timings=[];
            for(let mode=0;mode<3;mode++){
                const ds=[];
                for(let i=0;i<90;i++) {
                    const a=performance.now(); render(i%3,i/19.2+i*i*.1378,+(mode===1),+(mode===2),false);
                    ds.push(performance.now()-a);
                }
                const b=performance.now();
                c.getImageData(0,0,1,1);
                const total=ds.reduce((a,b)=>a+b)+(performance.now()-b);
                ds.sort((a,b)=>a-b);
                timings.push({median:ds[45],p95:ds[85],msPerFrame:total/ds.length});
            }
            render(0,5);const first=c.canvas.toDataURL();render(1,11);render(0,5);
            return {timings,deterministic:first===c.canvas.toDataURL()};
        }));
    } finally {await browser.close();}
})();
