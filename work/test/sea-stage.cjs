const {createCanvas, loadImage}=require('@napi-rs/canvas');
globalThis.Path2D=require('@napi-rs/canvas').Path2D;
const path=require('node:path');
const fs=require('node:fs/promises');
(async () => {
    for (const name of ['sea','head','kohaku','crab','props'])
        require('node:vm').runInThisContext(await fs.readFile(path.join(__dirname,'../src/'+name+'.js'),'utf8'));
    const c=createCanvas(1920,1080).getContext('2d');
    const modes=['day','sunset','night'];
    const bg=await Promise.all(modes.map(name=>loadImage(path.join(__dirname,'../assets/'+name+'.png'))));
    for (const [m,t] of [[0,0],[1,14.74],[2,9.23],[0,12.41],[2,18.1],[0,34]]) {
        const o={day:+(m===0),sunset:+(m===1),night:+(m===2),wind:.6};
        c.drawImage(bg[m],0,0,1920,1080);
        drawSea(c,t,o);
        const p=drawKohaku(c,910,810,1.08,t,{lead:'spell',near:'hip',mood:'wink',lookY:.48,tilt:.1});
        drawProp(c,'onigiri',p.lead[0]+22,p.lead[1]-81,.98,.18,t);
        drawCrab(c,1320,819,1.26,t,{mood:'surprised',direction:-1});
        drawBreeze(c,t,o);
        await fs.writeFile(path.join(__dirname,'sea-stage-'+modes[m]+'-'+t+'.png'),c.canvas.toBuffer('image/png'));
    }
})();
