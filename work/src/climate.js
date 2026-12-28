// Additional weather in the paintings' own coordinates. No animation clock here.
// The tide and wind also act on the two existing shores in sea.js and panosea.js.
(() => {
    'use strict';
    const {sin,cos,PI,floor}=Math;
    const {tint,sat,frac,smooth,envelope,seed,oval,glow,star}=globalThis.drawSea.layers;
    const mix=(a,b,u)=>a+(b-a)*u;
    const ramp=(a,b,u)=>smooth((u-a)/(b-a));
    const gate=(u,a,b,s)=>ramp(a,a+s,u)*ramp(b,b-s,u);
    const lag=[{W:1920,horizon:533,bottom:635,water:586,scale:1,west:566,east:1820},
        {W:2172,horizon:376,bottom:441,water:410,scale:.72,west:902,east:1820}];

    // Wind scuffs move in groups across the open channel, with intermittent
    // whitecaps in squalls. Let the rain draw a slate veil over the horizon.
    function squall(c,t,o,p){
        const {rain=0,breeze=0}=o.world;
        const {W,scale,horizon,bottom,west}=p;
        if(rain>.01){
            const mist=c.createLinearGradient(0,horizon-200*scale,0,bottom);
            mist.addColorStop(0,'#acbad500');
            mist.addColorStop(.64,'#bac9dc80');
            mist.addColorStop(1,'#b3c9df00');
            c.save();
            c.globalAlpha=rain*(.61-o.night*.38);
            c.fillStyle=mist;
            c.fillRect(0,horizon-200*scale,W,bottom-horizon+200*scale);
            c.restore();
        }
        const air=sat(breeze*.9+.54*rain);
        if(air<.03)return;
        const white=tint(o,0xfaffff,0xffebc5,0xa0e2ff);
        const low=tint(o,0x12507e,0x463d81,0x080f34);
        const span= W-west;
        c.lineCap='round';
        for(let i=0;i<57;i++){
            const phase=t*(.22+.24*seed(i))+i*.618;
            const k=i+floor(phase)*71, f=frac(phase);
            const y=mix(horizon+7,bottom-12,seed(3*k+6))+5*f;
            const x=west+span*seed(3*k+7)+scale*(125*f-51);
            if(o.panorama&&x>1510&&x<1670&&y<394)continue;
            const z=scale*(.48+.85*seed(3*k+8));
            const a=air*sin(f*PI)**2*(.33+.36*seed(3*k+9));
            c.globalAlpha=.54*a;
            c.fillStyle=low;oval(c,x,y+1.6*z,35*z,2.4*z);
            c.globalAlpha=a; c.fillStyle=white;
            c.beginPath();c.moveTo(x-51*z,y+z);
            c.quadraticCurveTo(x-21*z,y-1*z,x,y-4*z);
            c.quadraticCurveTo(x-3*z,y-z,x+24*z,y+.2*z);
            c.quadraticCurveTo(x-15*z,y+1.56*z,x-51*z,y+z);c.fill();
            if(breeze>.4)oval(c,x+12*z,y-2.7*z,9*z,1*z);
        }
    }

    // Sweeps of wind lift a handful of blossom petals. Draw only the ends in
    // front, leaving the central stage and the faces of the actors clear.
    function gust(c,t,o,p){
        const air=smooth(((o.world.breeze??0)-.36)/.64);
        if(!air)return;
        const cycle=t/12.78, dt=frac(cycle)*12.78;
        if(dt>8.6)return;
        const {W,horizon,scale}=p;
        const bright=tint(o,0xffd9ec,0xffceac,0xe9c5ff);
        const dark=tint(o,0xe65886,0xdc4b66,0xb872e6);
        for(let j=0;j<21;j++){
            const k=j+floor(cycle)*31, u=(dt-1.6*seed(k))/(5.3+1.5*seed(k+75));
            if(u<=0||u>=1)continue;
            const z=scale*(.54+.81*seed(2*k+3));
            const x=mix(o.panorama?647:182,W+45,u)+44*scale*sin(j+9*u);
            const y=horizon+scale*((seed(k+32)-.5)*235-195+562*u-81*sin(12*u+j*.32));
            const mask=1-.94*ramp(260,533,x)*ramp(W-145,W-464,x)*ramp(883*scale,677*scale,y);
            const a=envelope(u,.21,.23)*(.28+.55*mask)*air;
            const th=t*3.2+j*4.68;
            c.fillStyle=j%3?bright:dark; c.globalAlpha=a;
            oval(c,x,y,7.3*z,(1+3.45*Math.abs(cos(th)))*z,sin(th*.82));
        }
    }

    // Aurora curtains. Each ray has a soft tip, a narrow bright hem and a
    // long violet afterglow. Prepaint three brushes, then advect their bases.
    let brushes;
    function brush(c,tip,edge,core){
        const l=typeof OffscreenCanvas==='function'?new OffscreenCanvas(20,320):
            typeof document!=='undefined'?document.createElement('canvas'):new c.canvas.constructor(20,320);
        l.width=20;l.height=320;
        const r=l.getContext('2d');
        const g=r.createLinearGradient(0,0,0,320);
        for(const [a,col] of [[0,tip+'00'],[.21,tip+'20'],[.54,edge+'47'],[.79,edge+'94'],
            [.89,core+'ec'],[.91,core+'9c'],[.95,edge+'24'],[1,edge+'00']])g.addColorStop(a,col);
        r.fillStyle=g;r.fillRect(0,0,20,320);
        const fade=r.createLinearGradient(0,0,20,0);
        fade.addColorStop(0,'#fff0');fade.addColorStop(.5,'#fff');fade.addColorStop(1,'#fff0');
        r.globalCompositeOperation='destination-in';r.fillStyle=fade;r.fillRect(0,0,20,320);
        return l;
    }
    function aurora(c,t,o,p,a){
        if(!brushes)brushes=[
            brush(c,'#7c3ec8','#3a83ff','#80efff'),
            brush(c,'#6338cf','#09de85','#5bff8c'),
            brush(c,'#d145d9','#7641e9','#ff72de')];
        const {W,horizon,bottom,scale}=p;
        c.save(); c.globalCompositeOperation='lighter';
        const wide=o.panorama;
        const x0=wide?0:491;
        for(let j=0;j<3;j++){
            const b=t*.22+j*1.72;
            const amp=a*[.20,.46,.24][j];
            c.save();
            c.transform(1,0,-.125,1,18,0);
            for(let x=x0;x<W+63;x+=5){
                const m=(x-1055)*.006;
                const band=wide?1-.97*gate(x,400,984,119):ramp(501,842,x);
                const mask=band*ramp(W+24,W-330,x)*(wide?ramp(-20,405,x)*.58+.42:1);
                if(mask<.03)continue;
                const bend=m+sin(m*1.72+.41*b)*.41+.8*sin(m*.49+.89*b);
                const wav=sin(bend+1.13*b);
                const y=(wide?176:238)+scale*(58*wav+24*sin(bend*1.87-.73*b)
                    +12*sin(m*4+.24*b)+[58,0,-74][j]);
                const h=scale*(226+80*sin(m*2+.78*b)+43*sin(m*4.78-b)+
                    13*cos(m*15-b)+13*sin(m*24+.77*b));
                const power=(.68+.26*cos(m*1.12-.71*b)+.09*sin(m*5+b))*
                    (.87+.11*sin(m*18+b*2.7)+.09*sin(m*40-b*3.1)+.14*seed(x));
                c.globalAlpha=amp*mask*power;
                c.drawImage(brushes[j],x-12,y-h*.9,24,h);
            }
            c.restore();
        }
        for(let i=0;i<97;i++){
            const u=frac(t*.13+i*.618);
            const x= (wide?973:700) + seed(i*4.2)*(wide?539:970)+23*sin(t*.71+i*4);
            const y=mix(horizon+2,bottom-4,seed(i*13.9))+u*5;
            c.fillStyle=i%4===0?'#ab81fe':i%3?'#3ce9bd':'#46cdff';
            c.globalAlpha=a*sin(u*PI)**2*.23;
            oval(c,x,y,(16+38*seed(i+4))*scale,scale*(.9+2*seed(i+1)));
        }
        c.restore();
    }

    function shower(c,u,p,a){
        const {W,scale}=p;
        c.save(); c.globalCompositeOperation='lighter';
        for(let i=0;i<43;i++){
            const f=(u-.85*seed(i*14+37))/(.064+.073*seed(i*21+7));
            if(f<=0||f>=1)continue;
            const z=scale*(.5+.81*seed(i+2));
            const x0= W-27-seed(i+5)*(W-985);
            const angle=.43+.13*seed(i+3);
            const distance=z*(300+180*seed(i+8))*f;
            const x=x0-distance;
            const y=(scale<1?51:0)+scale*(137*seed(i+11)+27)+distance*Math.tan(angle);
            const light=a*envelope(f,.17,.48)*ramp(scale<1?905:590,scale<1?1000:778,x);
            const color=['#8bcaff','#ffb27b','#93ffe0','#beb8ff'][i%4];
            c.save(); c.translate(x,y); c.scale(z,z);c.rotate(-angle);
            const len=107+133*sin(f*PI);
            const trail=c.createLinearGradient(0,0,len,0);
            trail.addColorStop(0,'#fffbd9');trail.addColorStop(.23,color+'c2');trail.addColorStop(1,color+'00');
            c.fillStyle=trail;
            for(const w of [6.8,1.52]){
                c.globalAlpha=light*(w>3?.11:.89);c.beginPath();
                c.moveTo(0,-w); c.lineTo(len,0); c.lineTo(0,w);c.fill();
            }
            for(let j=1;j<=6;j++){
                const v=frac(2*f+j*.618);
                c.globalAlpha=light*envelope(v,.1,.79)*.74;
                oval(c,v*len,(seed(i*6+j)-.5)*27*v,2-v,1.44-v);
            }
            glow(c,0,0,24,color,.66*light);
            c.fillStyle='#fffded';c.globalAlpha=light; star(c,0,0,7,5);c.restore();
        }
        c.restore();
    }

    // The pair of humpbacks use the same articulated flukes in sea and sky.
    // The dark muzzle and white throat stay rigid while the peduncle flexes.
    function whale(c,t,o,magic,alpha,calf){
        const beat=sin(t*2.1), wag=beat*17, tip=wag-12+sin(2.1*t-.9)*13;
        const ink=magic?'#a5efff':'#152b5b';
        const paint=(s,fill,stroke,width=2.8)=>{
            const d=new Path2D(s);
            if(fill){c.fillStyle=fill;c.fill(d)}
            if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(d)}
        };
        c.save(); c.globalAlpha=alpha;
        c.lineCap=c.lineJoin='round';
        const skin=c.createLinearGradient(-24,-58,-3,44);
        skin.addColorStop(0,magic?'#93fffa':calf?'#8ae2ff':'#6dc8f6');
        skin.addColorStop(.31,magic?'#4277cd':calf?'#4c99cf':'#377bb7');
        skin.addColorStop(.74,magic?'#522b9e':'#254a88');
        skin.addColorStop(1,magic?'#a576fa':'#162b68');
        const pearl=magic?'#ffdee6':tint(o,0xe6fbff,0xffe6ce,0xb7d8ff);
        paint('M107 '+(wag-4)+'Q123 '+(tip-27)+' 157 '+(tip-31)+
            'Q152 '+(tip-8)+' 132 '+(tip+2)+'Q149 '+(tip+2)+' 162 '+(tip+20)+
            'Q126 '+(tip+26)+' 106 '+(wag+6)+'Z',skin,ink);
        paint('M-122 5C-127 -45 -68 -63 -24 -54C3 -50 12 -46 32 -39Q40 -47 57 -41'+
            'L51 -31Q81 '+(wag-7)+' 114 '+(wag-7)+'L120 '+(wag+4)+
            'Q83 '+(wag+6)+' 54 22C28 36 -8 51 -52 47C-90 44 -118 33 -122 5Z',skin,ink,3.3);
        paint('M-120 6Q-87 16 -64 5C-50 1 -42 12 -13 14Q20 19 53 20'+
            'C13 42 -27 50 -64 44Q-112 36 -120 6Z',pearl);
        for(let i=0;i<4;i++){
            const x=-110+10*i;
            paint('M'+x+' 12Q'+(x+10)+' '+(23+i*4)+' '+(x+32)+' '+(36+2*i),null,'#6895bf',1.8);
        }
        paint('M-121 2Q-101 13 -82 7Q-68 5 -67 1',null,'#172a5c',2.75);
        paint('M-111 -23Q-86 -58 -40 -51Q-95 -38 -111 -23Z','#b7edff');
        paint('M-115 -9Q-112 -18 -99 -20Q-103 -10 -115 -9Z','#9edff8');
        c.save();c.rotate(.19*beat);
        paint('M-25 13C-17 39 15 61 46 58Q48 48 24 31L4 14',skin,ink);
        paint('M-17 24Q4 57 43 56Q5 47 -17 24Z',pearl); c.restore();
        const closed=cos(t*1.28)>.977;
        if(closed)paint('M-75 -6Q-66 -16 -57 -6',null,'#122354',3.6);
        else{
            c.fillStyle='#14224b';oval(c,-65,-10,8.5,10);
            c.fillStyle='#fff';oval(c,-68,-14,3.3,3.6);oval(c,-63,-6,1.9,1.9);
        }
        c.fillStyle=magic?'#ffc1ec':'#f698a2';oval(c,-49,1,7.8,3.7,-.14);
        for(let i=0;i<13;i++){
            const x=-44+105*seed(i+4),y=-32+24*seed(i*3+12)+.15*x;
            c.globalAlpha=alpha*(.36+.56*seed(i+7));
            c.fillStyle=magic?'#fffbd9':'#b8eeff';
            if(magic&&i%3===0)star(c,x,y,4.6,6.6);
            else oval(c,x,y,1.5+seed(i),1.2+seed(i));
        }
        c.restore();
    }

    function spout(c,t,amount,light,a){
        if(!amount)return;
        c.save();
        c.fillStyle=light;c.globalAlpha=a*amount*.65;
        c.scale(amount,amount);
        c.beginPath();c.moveTo(-2,0);
        c.quadraticCurveTo(-1,-60,-12,-95);
        c.quadraticCurveTo(0,-81,1,-45);
        c.quadraticCurveTo(2,-76,12,-86);
        c.quadraticCurveTo(3,-62,2,0);c.fill();
        for(let i=0;i<42;i++){
            const f=frac(t*.92+seed(i+1));
            const s=seed(i+7), dir=i%2?-1:1;
            const x=dir*(2*s+f*f*(38+38*s));
            const y=-(f*(1-f)*4*(72+71*s)+16*f);
            c.fillStyle=i%3?light:'#7ae3ff';
            c.globalAlpha=a*amount*(1-f*f)*.88;
            oval(c,x,y,1.2+s*2,2+s*5,dir*(f*2.75));
        }
        c.restore();
    }

    function splash(c,t,x,z,power,color,alpha){
        const f=t/2.5;
        if(f<=0||f>=1)return;
        c.save(); c.translate(x,0); c.scale(z*power,z*power);
        c.strokeStyle=color; c.fillStyle=color;
        c.globalAlpha=alpha*.94*sin(PI*f)**.65;
        for(let j=0;j<3;j++){
            const r=(40+110*f)*(1+.29*j);
            c.lineWidth=(2.7-.41*j)*(1-f);
            c.beginPath();c.ellipse(0,2,r,r*.084,0,j*.9,j*.9+4.9);c.stroke();
        }
        for(let i=0;i<64;i++){
            const s=seed(i+2), v=t/(.64+s*.84);
            if(v>=1)continue;
            const dir=i%2?-1:1;
            const x=dir*((14+82*seed(i*3))*(1+.69*v));
            const y=-(24+113*s)*v*(1-v)*4;
            c.globalAlpha=alpha*(1-v*v)*.89;
            c.fillStyle=i%4?color:'#7adfff';
            oval(c,x,y,(1-v*.5)*(1.7+3*s),(1-v*.59)*(4+7*s),.61*dir*sin(PI*2*v));
        }
        c.restore();
    }

    function crossing(c,u,o,p,a,calf){
        // In the race, the pair breaches after the hermit crosses the line.
        const finish=o.finishCheer;
        if(finish!==undefined){
            if(finish<14.2)return;
            u=(finish-6.89)/22;
            a=smooth((finish-14.2)/.88)*smooth((22.44-finish)/1.78)
        }
        const q=u*22-(calf?1.26:0);
        const dir=calf?-1:1;
        const {scale,water,west,east}=p;
        const z=scale*(calf?.52:.87);
        const k=s=>mix(east-(calf?94:282),west+(calf?495:330),s/22);
        const h=calf?-18:9;
        const jump=sat((q-8.2)/3.76);
        const high=4*jump*(1-jump);
        const glide=smooth((q-7.5)/5.28);
        const swim=gate(q,.6,19.5,2.4);
        const first=gate(q,1.13,8.1,2.12);
        const dive=gate(q,12.25,18.75,2.3);
        const bodyY=85-51*swim-36*first-9*dive-178*high+5*cos(q*2.13);
        const pitch=.11*sin(q*1.64)+.86*(1-2*jump)*gate(q,7.55,12.51,.74)-.42*dive;
        const x=k(q)-224*scale*glide;
        const white=tint(o,0xf6ffff,0xffead9,0xc0eaff);
        c.save();c.translate(0,water+scale*h);
        const alpha=a*gate(q,.2,21.5,1.79);
        c.fillStyle=tint(o,0x11417b,0x212754,0x020e33);
        c.globalAlpha=alpha*.26;oval(c,x,4,126*z,10*z);
        c.save();
        c.beginPath();c.rect(x-240,-400,480,400);c.clip();
        c.translate(x,z*bodyY); c.scale(z,z);c.rotate(pitch);
        whale(c,q+dir,o,false,alpha,calf);
        c.translate(-27,-51);
        spout(c,q,gate(q,3.17,6.94,.85),white,alpha);
        c.restore();
        c.fillStyle=white;
        c.globalAlpha=alpha*swim*(1-high)*.54;
        oval(c,x,0,z*126,z*1.35);
        for(let i=0;i<22;i++){
            const f=frac(q*.72+seed(i)), r=seed(i+1);
            c.globalAlpha=alpha*swim*(.15+.68*r)*sin(PI*f)**2;
            oval(c,x+z*(-103+205*seed(i+17)+f*63),z*(1+r*10),z*(4+r*18),z*(.7+1.6*r));
        }
        if(o.captain&&!calf)splash(c,(q-11.28)*1.59,k(11.28)-232*scale-71*z,z,1.56,white,alpha);
        for(const [stamp,amp] of [[8.14,.67],[11.52,1.12],[17.31,.45]]){
            const offset=stamp===11.52?-62:stamp===17.31?90:0;
            splash(c,q-stamp,k(stamp)-224*scale*smooth((stamp-7.5)/5.28)+z*offset,z,amp,white,alpha);
        }
        c.restore();
    }

    function magicPair(c,u,o,p,a){
        const t=u*30, {scale,W}=p;
        aurora(c,t,o,p,a*.53*(o.waitForWings??1));
        // Trace the near blossom sprays on the regular painting. The pair
        // and their wake pass on the far side of the tree.
        c.save();
        if(!o.panorama){
            const spray=new Path2D('M0 0H323L309 67Q436 80 423 176L450 179Q474 127 519 160Q523 129 555 151L541 189Q551 182 573 212L600 202Q629 164 664 205L688 217Q699 228 729 230L727 243L765 246L747 263L764 273L727 273Q713 307 678 289L652 303Q634 313 611 301L616 324Q642 309 655 337L639 346L676 359L657 369Q691 371 693 397L649 391Q607 416 573 381L555 393L534 371Q491 400 471 339L453 345L436 381L376 360L343 401L275 393L119 456L0 279Z');
            spray.rect(-700,-500,4000,2100);c.clip(spray,'evenodd')
        }
        for(let n=0;n<2;n++){
            // The calf follows its parent's route with a short delay.
            const path=f=>[mix(W+62,o.panorama?755:461,f),
                (o.panorama?78:35)+scale*(209+67*sin(f*PI*3.1)+24*cos(f*PI*5))];
            const f=(t-1.6*n)/28.1;
            const [x,y0]=path(f);
            const y=y0+scale*n*104,z=(n?.65:1.19)*scale;
            const light=a*envelope(f,.14,.245)*(o.waitForWings??1);
            if(light<.001)continue;
            c.save();c.globalCompositeOperation='lighter';
            glow(c,x,y,210*z,'#3f76ff',.37*light);
            for(let i=0;i<95;i++){
                const v=frac(t*(.14+.084*seed(i))+i*.618);
                const [sx,sy]=path(f-(.051+v*.23)*z);
                const dy=sy+n*104*scale+(seed(i+4)-.5)*(31+130*v)*z;
                const r=(1.68+4.4*seed(i+1))*z;
                const energy=light*envelope(v,.28,.7)*(.48+.42*sin(t*3+i*8));
                c.fillStyle=i%3===0?'#ffbd91':i%3===1?'#8fffff':'#ffcfff';
                c.globalAlpha=energy; star(c,sx,dy,r,r*1.28);
                if(i%5===0)glow(c,sx,dy,r*4,'#ce85ef',energy*.52);
            }
            c.restore();
            c.save();c.translate(x,y);
            c.scale(z,z);c.rotate((path(f-.01)[1]-path(f+.01)[1])*.016);
            whale(c,t*.63-n,o,true,light,!!n);c.restore();
        }
        c.restore()
    }

    globalThis.islandClimate=(c,seconds,o,front=false)=>{
        if(!o.world)return;
        const p=lag[o.panorama?1:0];
        c.save();
        if(front)gust(c,seconds,o,p);
        else{
            squall(c,seconds,o,p);
            const {event,phase=0}=o.world;
            const a=envelope(phase,.13,.16);
            if(a>.001)switch(event){
                case 'aurora':aurora(c,phase*32,o,p,a);break;
                case 'meteor':shower(c,phase,p,a*(o.petalsFirst??1));break;
                case 'whale':
                    crossing(c,phase,o,p,a,true);crossing(c,phase,o,p,a,false);break;
                case 'secret':magicPair(c,phase,o,p,a);break;
            }
        }
        c.restore();
    };
})();
