const assert=require('node:assert/strict');
const {createCanvas,Path2D}=require('@napi-rs/canvas');
globalThis.Path2D=Path2D;
for (const name of ['sea','panosea','climate'])require('../../src/'+name+'.js');
let frames=0;
for(const panorama of [false,true]){
    const W=panorama?2172:1920,H=panorama?724:1080;
    const k=.3, canvas=createCanvas(Math.ceil(W*k),Math.ceil(H*k)),c=canvas.getContext('2d');
    c.scale(k,k);
    const picture=(event,phase,seconds,tide,wind)=>{
        c.fillStyle='#182948'; c.fillRect(-10,-10,W+20,H+20);
        const night=+(event!=='whale'),sunset=0,day=1-night;
        const world={event,phase,tide,breeze:wind,rain:wind};
        const o={panorama,actorScale:k,day,night,sunset,wind,world};
        (panorama?drawPanoSea:drawSea)(c,seconds,o);
        islandClimate(c,seconds,o);
        islandClimate(c,seconds,o,true);
        (panorama?drawPanoBreeze:drawBreeze)(c,seconds,o);
        assert.equal(c.globalAlpha,1);
        assert.equal(c.globalCompositeOperation,'source-over');
        assert.ok(Math.abs(c.getTransform().a-k)<1e-6);
        frames++;
        return Buffer.from(c.getImageData(0,0,canvas.width,canvas.height).data)
    };
    const idle=picture('',0,1,.75,.9);
    assert.ok(!picture('',0,1,1,.9).equals(idle));
    assert.ok(!picture('',0,1,.75,0).equals(idle));
    for (const [event,seconds] of Object.entries({aurora:32,whale:22,meteor:18,secret:30})){
        const frame=picture(event,.43,1,.75,.9);
        for(let i=0;i<=40;i++) picture(event,i/40,i*seconds/40,i/40,1-i/40);
        assert.ok(frame.equals(picture(event,.43,1,.75,.9)),event+' repeat '+panorama);
        if(event!=='whale'){
            assert.ok(!frame.equals(idle));
            assert.ok(picture(event,0,1,.75,.9).equals(idle));
            assert.ok(picture(event,1,1,.75,.9).equals(idle));
        }
    }
}
console.log(frames,'climate frames checked')
