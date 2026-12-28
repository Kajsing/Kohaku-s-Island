const {chromium}=require('playwright-core');
const path=require('node:path');
const fs=require('node:fs/promises');
(async () => {
    const browser=await chromium.launch({channel:'chrome',headless:true});
    try {
        const page=await browser.newPage({viewport:{width:2172,height:724}});
        const modes=['pano','pano-sunset','pano-night'];
        const read=name=>fs.readFile(path.join(__dirname,'../src/'+name+'.js'),'utf8');
        const images=await Promise.all(modes.map(async name=>'data:image/png;base64,'+
            (await fs.readFile(path.join(__dirname,'../assets/'+name+'.png'))).toString('base64')));
        await page.setContent('<style>body{margin:0}</style><canvas width="2172" height="724"></canvas>');
        await page.addScriptTag({content:(await Promise.all(
            ['head','kohaku','crab','props','fox','gull','sea','panosea','stories','moments','end-stories'].map(read)
        )).join('\n')});
        await page.evaluate(async images => {
            const bg=await Promise.all(images.map(async source=>{
                const img=new Image(); img.src=source; await img.decode(); return img;
            }));
            const c=document.querySelector('canvas').getContext('2d',{alpha:false});
            window.render=(m,t,id,age,shower,bow,wind=.49) => {
                const o={day:+(m===0),sunset:+(m===1),night:+(m===2),wind};
                c.save();
                const z=c.canvas.width/2172;
                c.translate(0,c.canvas.height/2-z*362);
                c.scale(z,z);
                c.drawImage(bg[m],0,0,2172,724);
                if(shower) {
                    c.fillStyle='rgba(17,25,66,.19)'; c.fillRect(0,0,2172,724);
                }
                drawPanoRainbow(c,t,o,bow);
                drawPanoSea(c,t,o);
                if(id!==undefined) {
                    c.save(); c.translate(543,65); c.scale(1086/1920,1086/1920);
                    playAct(c,id,age,t,o); c.restore();
                }
                drawPanoShower(c,t,o,shower); drawPanoBreeze(c,t,o);
                c.restore();
                if(c.globalAlpha!==1||!c.getTransform().isIdentity) throw new Error('ctx unrestored');
            };
        },images);
        const save=async(name,args,crop)=>{
            const data=await page.evaluate(([args,crop])=>{
                render(...args);
                let canvas=document.querySelector('canvas');
                if(crop){
                    const [x,y,w,h]=crop, a=document.createElement('canvas');
                    a.width=w;a.height=h;a.getContext('2d').drawImage(canvas,-x,-y);
                    canvas=a;
                }
                return canvas.toDataURL('image/jpeg',.95).split(',')[1];
            },[args,crop]);
            await fs.writeFile(path.join(__dirname,'panosea-'+name+'.jpg'),Buffer.from(data,'base64'));
        };
        for(const [name,args] of [
            ['day',[0,0,0,4.2]],['dusk',[1,14.74,7,9.3]],['night',[2,9.23,4,10.6]],
            ['rain',[0,3.8,9,10.12,.99]],['bow',[0,4.91,9,18.3,0,1]]
        ])await save(name,args);
        await page.evaluate(()=>{const c=document.querySelector('canvas');c.width=5120;c.height=1440});
        for(const [name,args,crop] of [
            ['surf',[0,0],[1496,1140,1550,300]],
            ['surf-l',[0,3.7],[981,890,745,338]],['surf-r',[1,11.59],[3355,869,698,370]],
            ['moon',[2,10.7],[3222,733,749,707]],
            ['shrine',[2,21.14],[1038,283,1170,881]],
            ['fish',[0,6.81],[1759,1261,1300,179]],
            ['leap',[0,14.73],[4073,663,822,436]],
            ['plankton',[2,2.77],[1580,1132,1330,308]],
            ['legs',[0,1.8,7,10.12],[1894,878,1625,562]],
            ['rain-detail',[0,3.8,9,10.12,.99],[1994,312,1472,1128]]
        ])await save(name,args,crop);
        console.log(await page.evaluate(()=>{
            const ds=[], c=document.querySelector('canvas').getContext('2d');
            for(let i=0;i<120;i++) {
                const a=performance.now(); render(i%3,i/19.2+i*i*.1378);
                ds.push(performance.now()-a);
            }
            const b=performance.now();
            c.getImageData(0,0,1,1);
            const total=ds.reduce((a,b)=>a+b)+(performance.now()-b);
            ds.sort((a,b)=>a-b);
            render(0,5);const first=c.canvas.toDataURL();render(1,11);render(0,5);
            return {median:ds[60],p95:ds[114],totalMsPerFrame:total/ds.length,
                deterministic:first===c.canvas.toDataURL()};
        }));
    } finally {await browser.close();}
})();
