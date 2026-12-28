const {createCanvas}=require('@napi-rs/canvas');
const assert=require('node:assert/strict');
require('./panosea-baseline.cjs');
const before=[drawRainbow,drawSea,drawShower,drawBreeze];
require('../src/sea.js');
require('../src/panosea.js');
const after=[drawRainbow,drawSea,drawShower,drawBreeze];
const pano=[drawPanoRainbow,drawPanoSea,drawPanoShower,drawPanoBreeze];
const canvas=createCanvas(384,216), original=canvas.getContext('2d');
let depth=0,frames=0;
const c=new Proxy(original,{
    get(target,key) {
        const prop=target[key];
        if(typeof prop!=='function')return prop;
        if(key==='save')return ()=>{depth++;target.save()};
        if(key==='restore')return ()=>{depth--;assert(depth>=0);target.restore()};
        return (...args)=>{
            if(args.some(v=>typeof v==='number'&&!Number.isFinite(v)))
                throw new Error('Invalid parameter for '+key+' in frame '+frames);
            return prop.apply(target,args);
        };
    },
    set(target,key,value) {
        if(key==='globalAlpha')assert(value>=0&&value<=1,'Invalid alpha: '+value+' frame '+frames);
        if(key==='lineWidth')assert(value>0,'Invalid lineWidth: '+value+' frame '+frames);
        target[key]=value;
        return true;
    }
});
const times=[0,.05,12.88,14.24,14.3,14.319,14.61,14.88,15.2,15.8,27.6,
    39,68,82,91,92.01,137,156,180,360,3600,24000,92234.33,608400.752,1234567.89];
for(let i=0;i<320;i++)times.push(i*.63212+.01738*Math.sin(i));
for(const t of times) {
    const phase=t%180;
    const clamp=v=>Math.max(0,Math.min(1,v));
    const dusk=clamp((phase-45)/20)-clamp((phase-155)/25);
    const night=clamp((phase-86)/20)-clamp((phase-135)/20);
    const weather=.5+.5*Math.sin(1.71*t);
    const o={day:1-dusk,sunset:dusk-night,night,wind:weather};
    function render([bow,sea,shower,breeze],wide) {
        c.setTransform(.2,0,0,.2,0,0); c.globalAlpha=1;
        c.fillStyle='#09aade'; c.fillRect(0,0,1920,1080);
        c.globalAlpha=.372;
        const prior=c.globalAlpha;
        bow(c,t,o,1-weather); sea(c,t,o); shower(c,t,o,weather); breeze(c,t,o);
        assert.equal(depth,0); assert.equal(c.globalAlpha,prior);
        assert(Math.abs(c.getTransform().a-.2)<1e-6);
        if(!wide)return Buffer.from(c.getImageData(0,0,384,216).data);
    }
    if(frames<32) {
        const first=render(before);
        const latest=render(after);
        assert.ok(Buffer.compare(first,latest)===0,'Regression on 16:9 at '+t);
    }
    render(pano,true);frames++;
}
console.log('Passed '+frames+' panorama state checks, 32 identical 16:9 control samples');
