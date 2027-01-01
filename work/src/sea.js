// Tidelands. All motion is a function of elapsed time, including particle ages.
// The three paintings share the same 1672 by 941 registration.
(() => {
    'use strict';
    const {sin, cos, PI, exp, abs, max, min, floor, round} = Math;
    const W = 1672, H = 941, TAU = 2 * PI;
    const sat = x => min(1, max(0, x));
    const frac = x => x - floor(x);
    const smooth = x => (x = sat(x), x * x * (3 - 2 * x));
    const envelope = (x, a, b) => smooth(x / a) * smooth((1 - x) / b);
    const bell = x => exp(-x * x);
    const seed = n => frac(sin(n * 19.1733 + 0.8799) * 1337.317);
    function tint(o, day, dusk, dark) {
        const channel = n => round(o.day * (day >> n & 255) +
            o.sunset * (dusk >> n & 255) + o.night * (dark >> n & 255));
        return 'rgb(' + channel(16) + ',' + channel(8) + ',' + channel(0) + ')';
    }
    function oval(c, x,y,rx,ry,r=0) {
        c.beginPath(); c.ellipse(x,y,rx,ry,r,0,TAU); c.fill();
    }
    function glow(c, x,y,r,color,a) {
        if (a < .008) return;
        const g = c.createRadialGradient(x,y,0,x,y,r);
        const clear = color[0]==='#' ? color+'00' : color.replace('rgb(', 'rgba(').replace(')',',0)');
        g.addColorStop(0,color); g.addColorStop(1,clear);
        c.fillStyle = g; c.globalAlpha = a;
        c.fillRect(x-r,y-r,2*r,2*r);
    }
    function star(c, x,y,w,h) {
        c.beginPath();
        c.moveTo(x-w,y); c.quadraticCurveTo(x,y,x,y-h);
        c.quadraticCurveTo(x,y,x+w,y); c.quadraticCurveTo(x,y,x,y+h);
        c.quadraticCurveTo(x,y,x-w,y); c.fill();
    }

    // Trace the front of the sandbar once. The surf can run above this line,
    // but as the water draws back its flecks dissolve into the painted surf.
    const coast = [
        [0,682],[21,696],[53,709],[95,719],[167,733],[230,742],[304,753],
        [405,763],[516,776],[618,777],[712,787],[769,791],[858,789],
        [943,786],[1038,776],[1135,767],[1226,761],[1280,755],[1328,744],[1411,733],
        [1472,723],[1520,714],[1563,703],[1600,691],[1633,678],[1654,667],
        [1664,659],[1672,653]
    ];
    function beach(x) {
        let i=1;
        while (i < coast.length-1 && coast[i][0] < x) i++;
        const [x0,y0]=coast[i-1], [x1,y1]=coast[i];
        return y0 + (y1-y0) * sat((x-x0)/(x1-x0));
    }
    // Shared scratch buffers, refilled on every sample. Separate wavelengths
    // for the rolling swash, small scallops and the broken lace of the foam.
    const step = 4, N = W / step + 1;
    const shore = Float32Array.from({length:N}, (_,i) => beach(i * step));
    const moonTide = Float32Array.from(shore, (_,i) => 4.9+
        6.6*bell((i*step-164)/282)+4.8*bell((i*step-1370)/304));
    const front = new Float32Array(N), lace = new Float32Array(N);
    const surge = new Float32Array(N);
    function surf(c,t,o) {
        const z = t*.91 + .4*sin(.43*t);
        const tide = smooth(o.world?.tide ?? 0);
        const wind = o.world?.breeze ?? 0;
        const edge = tint(o,0xfffef3,0xffeed6,0xb0ccff);
        const tintWater = tint(o,0x4abdb8,0x8980a7,0x234f97);
        const blue = tint(o,0x4ab9bb,0x518a9a,0x0d337c);
        const shadow = tint(o,0x985e6d,0x9b467c,0x29214e);
        const froth = tint(o,0xf5ffff,0xffdfc4,0x6489ee);
        for (let i=0; i<N; i++) {
            const x = step*i;
            const k = .006*x + .45*sin(.019*x+.57*t);
            const s = (.5 + .5*sin(z + k + .23*sin(z+k))) * smooth((1660-x)/70);
            const h = s * (14 + 6*wind + 2.8*sin(.039*x+.52*t) + 1.8*sin(.081*x-t));
            const wiggle = 1.15*sin(.102*x+1.9*t) + .71*sin(.248*x-2.37*t) +
                .44*cos(.63*x+t*2.7);
            // The broad tongue of the flood reaches the sandcastle first.
            const inlet = bell((x-1142)/217);
            const flood = tide * (18 + 34*inlet + 6*sin(.011*x+.28*t)) *
                smooth(x/190)*smooth((1595-x)/248);
            const shift = o.night*moonTide[i]*(1-tide)-flood;
            surge[i] = s;
            front[i] = shore[i]+shift + wiggle + 2.4*sin(.036*x+.77*t) - h + .42;
            lace[i] = 4.7 + 1.87*sin(.079*x+t*1.6) + 1.46*sin(.17*x-2.31*t) +
                1.1*cos(.55*x+t*3.1);
        }
        function wash(offset, depth, width, scale, color, a) {
            c.beginPath();
            for(let i=0; i<N; ++i) c.lineTo(i*step,front[i]+offset);
            for(let i=N-1; i>=0; --i) c.lineTo(i*step,front[i]+depth+
                width*lace[i]+surge[i]*scale);
            c.closePath(); c.fillStyle=color; c.globalAlpha=a; c.fill();
        }
        if(tide>.002) {
            // A shallow, translucent layer reaches back to the painted surf.
            // Leave a darker strip of wet sand ahead of the retreating lace.
            for(let k=0;k<4;k++){
                c.beginPath();
                for(let i=0;i<N;i++){
                    const base = shore[i]+o.night*moonTide[i];
                    const edge = front[i]+(k===0?-8+5*surge[i]:0);
                    c.lineTo(i*step,edge+(k<2?0:(k-1)*.32)*(base-edge));
                }
                for(let i=N-1;i>=0;i--)
                    c.lineTo(i*step,shore[i]+o.night*moonTide[i]+8+lace[i]*1.3);
                c.fillStyle=k===0?shadow:k===1?tintWater:blue;
                c.globalAlpha=tide*(k===0?.12:k===1?.36:.225); c.fill();
            }
        }
        wash(-1.9,0,.1,.4,shadow,.09);
        wash(-.5,12,2.1,13,tintWater,.092);
        wash(.7,6,1.1,14,blue,.11);
        wash(0,1.1,.81,8,tintWater,.13);
        wash(-.6,.7,.76,1.4,froth,.34);
        wash(-.9,0,.23,.42,edge,.44);
        // Partial curls, with gaps opening and closing as foam breaks.
        c.lineCap = 'round'; c.strokeStyle = edge;
        for (let i=1; i<N-6; i+=3) {
            const s=surge[i], a=.5+.5*cos(i*4.675+t*1.9);
            const n = 2 + round(seed(7*i)*3);
            const x = i * step + 4*sin(i+.64*t);
            const y = front[i]+lace[i]*.32-.8;
            c.globalAlpha = (.26+.62*a) * (.42+.58*s);
            c.lineWidth = .73 + 1.1*a;
            c.beginPath(); c.moveTo(x,y);
            c.quadraticCurveTo(x+2*n,.5*(y+front[i+n])-2.4*a,x+n*step,front[i+n]+.5);
            c.quadraticCurveTo(x+n*step-2.6,front[i+n]+lace[i+n],
                x+n*step+3.46,front[i+n+1]+lace[i+n+1]);
            c.stroke();
            if (i%2 && s>.05) {
                const y0=front[i]+1.5+lace[i]*.66;
                const y1=front[i+n]+1+lace[i+n]*.84;
                c.beginPath(); c.moveTo(x+2,y0);
                c.bezierCurveTo(x+8,y0+s*12,x+n*step-2.5,y1+s*6,x+n*step,y1);
                c.lineWidth=.85+1.14*a;
                c.globalAlpha=.6*a*s; c.stroke();
            }
        }
        // Bubble beads left on the wet edge, growing progressively smaller.
        c.fillStyle=edge;
        for(let i=1; i<N-1; i+=2) {
            const x = i*step;
            const age = frac(i*.73496 + .46*t);
            const size = (.68 + 1.25*surge[i])*(.57+.75*seed(i));
            c.globalAlpha = envelope(age,.1,.56)*(.27+.6*surge[i]);
            oval(c,x+2.6*sin(i+2*t),front[i]+1.64+age*(lace[i]*1.78+1),
                size*(1.9-age),size*(.83-.48*age));
            oval(c,x-4+4.3*sin(i+t),front[i]+age*1.47-.43,
                size*(1.16-age),size*(.91-.58*age));
        }
    }

    // Small silhouettes, visible below the glints. Each shoal swims in a
    // shallow arc and one late fish hurries after its companions.
    const shoal = [[0,0,1.0],[54,-17,.82],[70,18,.91],[110,0,.76],[141,-21,.64],
        [158,12,.87],[205,-2,.67],[356,12,.48]];
    function fish(c,t,o,track) {
        const unit=o.actorScale??.30;
        const duration = track ? track.duration : 32.6, epoch = floor((t+9)/duration);
        const span = track ? track.width : W;
        const middle = track ? span/2 : 865;
        const arc = track ? track.arc : .000135;
        const speed = 84 + 24*seed(epoch+6);
        const dt = t+9-duration*epoch;
        const dir = epoch%2===0 ? -1 : 1;
        const body = tint(o,0x06467b,0x29255d,0x020d36);
        const back = tint(o,0xaffff4,0xffc880,0x62d8ff);
        for (let i=0; i<shoal.length; i++) {
            const [delay,h,s] = shoal[i], phase=1.84*t+1.6*i;
            const race = i===shoal.length-1 ? 36*sin(t*1.87) : 0;
            const dist = (dt*speed-delay*Math.sqrt(unit)) + 14*sin(t+phase*.11) + race - 40;
            if (dist < -48 || dist > span+48) continue;
            const x = dir>0 ? dist : span-dist;
            const y = (track ? track.y : 867) + h*Math.sqrt(unit) + 5.4*sin(phase*.66) -
                arc*(x-middle)**2 + 19*sin(t*.4);
            const beat = sin(phase*4.75);
            const a = .43 + .085*sin(phase) - .11*o.night;
            c.save(); c.translate(x,y);
            const turn = track ? 2*arc : .00029;
            c.scale(dir*s*unit,s*unit); c.rotate(.05*beat - turn*(x-middle)*dir + .08*cos(phase*.66));
            c.fillStyle=body; c.globalAlpha=a;
            c.beginPath(); c.moveTo(18,0); c.quadraticCurveTo(8,-11,-4,-7);
            c.lineTo(-11,-9); c.lineTo(-8,-5);
            c.quadraticCurveTo(-16,-1,-19,-2);
            c.lineTo(-29,-8+beat*6); c.quadraticCurveTo(-24,beat*6,-29,7+beat*6);
            c.lineTo(-19,1); c.quadraticCurveTo(-15,1,-11,3);
            c.lineTo(-14,6); c.lineTo(-7,5); c.quadraticCurveTo(9,10,18,0); c.fill();
            c.fillStyle = back; c.globalAlpha=.46*a;
            c.beginPath(); c.moveTo(13,-2); c.quadraticCurveTo(4,-9,-9,-4);
            c.quadraticCurveTo(4,-6,13,-2); c.fill();
            c.fillStyle=body; c.globalAlpha=a*1.4; oval(c,11,-1.7,1.1,1.1);
            c.restore();
        }
    }

    // Two silver fish, a beat apart. Their orientation follows the tangent to
    // a ballistic arc. The splashes and wake have their own time scales.
    function skip(c,t,o) {
        const era = floor((t-14.22)/52.9);
        const time=t-14.3-era*52.9;
        const a=1-o.night;
        if (time>3 || a<.02) return;
        const white=tint(o,0xfffcf3,0xffdaae,0xa9d0ff);
        const top=tint(o,0x2362a6,0x663e79,0x20265f);
        const side=tint(o,0x57ccd7,0xe08c7e,0x557ec1);
        function spray(x,y,dt,size) {
            if(dt<0 || dt>1.16) return;
            c.save(); c.translate(x,y); c.scale(size,size);
            c.lineWidth=1.14; c.strokeStyle=white; c.fillStyle=white;
            c.lineCap='round';
            const u=dt/1.16;
            c.globalAlpha=a*.78*(1-u)**1.64;
            const r=6+34*u;
            c.beginPath(); c.ellipse(0,0,r,r*.18,0,.2*PI,.8*PI);
            c.moveTo(r*.91*cos(1.15*PI),r*.148*sin(1.15*PI));
            c.ellipse(0,0,r*.91,r*.148,0,1.15*PI,1.9*PI);
            c.stroke();
            if(dt<.51) {
                for(let i=0;i<14;i++) {
                    const v=dt/(.18+.33*seed(i+8));
                    if (v>1)continue;
                    const x=(i%2===1?-1:1)*(.46+seed(i+24))*(2+v*16);
                    const y=-4*v*(1-v)*(4+seed(i+50)*14);
                    c.globalAlpha=a*.87*(1-v**2);
                    oval(c,x,y,1.31-v*.54,1.4+(1-v)**3*3,.74*sin(i*1.7));
                }
            }
            c.restore();
        }
        for(let i=0; i<2; i++) {
            const unit=o.actorScale??.30, s=(i===0?1.14:.82)*unit;
            const dir=era%2===0 ? -1 : 1;
            const dt=time-i*.57;
            const duration=(.76+.12*s/unit)*Math.sqrt(unit);
            const u=dt/duration;
            const x0=1387+97*seed(era+30)+(28-i*48)*dir;
            const y0=i===0?510:522;
            const dx=111*s*dir, h=63*s;
            spray(x0,y0,dt+.03,.8*s);
            if(u>-.06 && u<1.08) {
                const x=x0+u*dx, y=y0-4*h*u*(1-u);
                c.save(); c.globalAlpha=a; c.beginPath();
                c.rect(x0-180,y0-100,360,101); c.clip();
                c.translate(x,y); c.scale(dir*s,s);
                c.rotate(Math.atan2(4*h*(2*u-1),abs(dx)));
                const wag=sin(u*18)*2.1;
                c.fillStyle=top;
                c.beginPath(); c.moveTo(13,.3);
                c.quadraticCurveTo(8,-6.8,-1,-5); c.lineTo(-7,-8);
                c.lineTo(-5,-4); c.quadraticCurveTo(-8,-3,-12,1+wag);
                c.lineTo(-19, -3+wag); c.lineTo(-16,3+wag); c.lineTo(-17,9+wag);
                c.lineTo(-10,3+wag);
                c.quadraticCurveTo(-2,6,9,3); c.lineTo(13,.3); c.fill();
                c.fillStyle=side; c.beginPath(); c.moveTo(11,0);
                c.quadraticCurveTo(6,-6,-10,2+wag);
                c.quadraticCurveTo(4,8,11,0); c.fill();
                c.fillStyle=white; c.beginPath(); c.moveTo(12,1);
                c.quadraticCurveTo(3,-.4,-9,2.1+wag);
                c.quadraticCurveTo(2,8,12,1); c.fill();
                c.fillStyle=top; oval(c,7,-.85,1.2,1.2);
                c.fillStyle=white; oval(c,7.23,-1.23,.43,.43);
                c.globalAlpha=a*bell((u-.35)/.09);
                star(c,0,-4,9,8);
                c.restore();
                c.fillStyle=top; c.globalAlpha=.34*a*envelope((u+.06)/1.14,.11,.14);
                oval(c,x,y0+unit,12*s,1.69*unit);
            }
            spray(x0+dx,y0,dt-duration+.028,1.12*s);
        }
    }

    // Broad, low swells carry the faster glints. Each one accelerates out of
    // the distance and thins again as it approaches the shoreline.
    function swell(c,t,o) {
        const face=tint(o,0x008fb0,0x713b76,0x010f36);
        const ridge=tint(o,0xd7fffb,0xffd989,0x69daff);
        for(let i=0;i<64;i++) {
            const near=i>=32;
            const cycle=t/(6.7+seed(i+4)*5.8)+i*.381966;
            const u=frac(cycle), k=i+floor(cycle)*71;
            const depth=u**1.49;
            const phase=t*1.04+4.68*i;
            const x=(near?seed(3*k)*W:652+1000*seed(3*k))+
                34*(u-.5)*sin(.55*i);
            const y=near?beach(x)+32+(1-depth)*157:465+depth*94;
            if(y>H+17) continue;
            const w=(76+69*seed(k+62))*(near?1.13:.46+.55*depth);
            const h=(near?2.7:1+2.18*depth)*(.55+.97*seed(k+17));
            const a=sin(PI*u)**1.4;
            const reflection=o.night*bell((x-1196)/134)+o.sunset*bell((x-1002)/130);
            const peak=h*cos(phase), wind=h*sin(phase*.82);
            c.save(); c.translate(x,y);
            if(near)c.rotate(.0058*(beach(x+67)-beach(x-67)));
            c.beginPath(); c.moveTo(-w,0);
            c.bezierCurveTo(-.53*w,peak*2,-.26*w,-h,0,-h);
            c.bezierCurveTo(.36*w,-h,.5*w,wind,w,.4*h);
            c.bezierCurveTo(.52*w,wind+h,.28*w,h,0,.83*h);
            c.bezierCurveTo(-.26*w,h,-.5*w,peak*2+h,-w,0);
            c.globalAlpha=a*(.137+.11*reflection); c.fillStyle=face; c.fill();
            c.beginPath(); c.moveTo(-.91*w,h*.12);
            c.bezierCurveTo(-.54*w,peak*2,-.21*w,-1.62*h,0,-1.69*h);
            c.bezierCurveTo(.3*w,-1.71*h,.52*w,wind-.43*h,w,.38*h);
            c.bezierCurveTo(.5*w,wind,.36*w,-.88*h,0,-.8*h);
            c.bezierCurveTo(-.26*w,-.92*h,-.49*w,peak*2,-.91*w,.12*h);
            c.globalAlpha=a*(.16+.18*reflection); c.fillStyle=ridge; c.fill();
            c.restore();
        }
    }

    // At the front of the picture, little forks of refracted light gather,
    // then flow apart again. Shallows are a slightly different hue at dusk.
    function caustics(c,t,o) {
        const color=tint(o,0xf5ffda,0xffdaa9,0x78edff);
        const core=tint(o,0xffffef,0xfff0cc,0xa7fbff);
        const lum=1-.12*o.sunset-.4*o.night;
        for(let i=0;i<78;i++) {
            const cycle=t*(.16+.18*seed(i+2))+i*.71982;
            const k=i+floor(cycle)*113, u=frac(cycle);
            const x=W*seed(4*k+1);
            const y=beach(x)+32+seed(4*k+2)*231;
            if(y>H+17 || u<.02 || u>.98)continue;
            const h=7*u+i, rise=sin(PI*u);
            const w=22+18*seed(k+27);
            c.save(); c.translate(x+6*cos(h),y+3*sin(.7*h));
            c.scale(i%2?-1:1, .6+.34*sin(h*.83));
            const pointY=12*sin(h);
            const bend=-16+9*cos(h*.93);
            const shine=lum*rise*rise*(.35+.19*cos(h*.58));
            c.globalAlpha=shine*.22; c.fillStyle=core;
            oval(c,0,0,10,5.6);
            c.fillStyle=color; c.globalAlpha=shine;
            c.beginPath(); c.moveTo(-w,pointY);
            c.quadraticCurveTo(-14,-3,-.67,-1.73);
            c.quadraticCurveTo(7,-4,13,bend);
            c.quadraticCurveTo(8,-2,4,0);
            c.quadraticCurveTo(15,7,w,4-pointY);
            c.quadraticCurveTo(15,10,0,1.88);
            c.quadraticCurveTo(-12,-.36,-w,pointY); c.fill();
            c.fillStyle=core; c.globalAlpha=min(1,shine*1.22);
            oval(c,.21,0,1.5+rise,1.87*rise);
            c.restore();
        }
    }

    // The broken columns of light belong to the two skies individually, so
    // neither source slides sideways while their paintings dissolve.
    function reflection(c,t,x0,color,p) {
        if(p<.005)return;
        c.save(); c.globalCompositeOperation='lighter';
        c.fillStyle=color;
        for(let i=0;i<48;i++) {
            const cycle=t*(.39+.34*seed(i))+i*.71973;
            const k=i+floor(cycle)*79, u=frac(cycle), near=i>=32;
            const x=x0+(seed(k*4+1)+seed(k*4+2)-1)*(near?122:84)+8*sin(i+4*u);
            const y=(near ? beach(x)+24+seed(k*4+3)*87 : 465+seed(k*4+3)*97)
                + (near?-1:1)*6*u;
            const a=p*sin(PI*u)**3, w=6+14*seed(k+19);
            c.globalAlpha=.109*a;
            oval(c,x,y,1.35*w,3.8);
            c.globalAlpha=.33*a;
            oval(c,x,y,w,.89,.052*sin(i+u*5));
            c.globalAlpha=.58*a;
            oval(c,x+w*.44,y-.5,w*.23,1.18);
        }
        c.restore();
    }

    // Reflections of the sun and moon accumulate under the painted light.
    function glimmer(c,t,o) {
        const light=tint(o,0xfafff7,0xffefb5,0xa6e9ff);
        const bright=tint(o,0xffffff,0xfff9df,0xe5faff);
        const water=tint(o,0x00849e,0x8a4784,0x0a4175);
        const depth = 1-.28*o.sunset-.59*o.night;
        c.lineCap='round';
        for(let i=0;i<226;i++) {
            const near = i>=112;
            const cycle=t*(.18+seed(i)*.27)+i*.52076;
            const k=floor(cycle)*333+i, u=frac(cycle);
            const z=seed(8*k+1);
            const x=near ? W*z : 535+1126*z;
            const y=near ? beach(x)+24+seed(8*k+2)*205 : 465+seed(8*k+2)*93;
            if (y>945) continue;
            const spec=.25+depth*.75 + .6*o.night*bell((x-1196)/136)
                + .5*o.sunset*bell((x-1000)/144);
            const v=sin(PI*u);
            const p=1+seed(8*k+3)*1.8;
            const w=(near?17:10)*p*(.55+v*.45);
            const a=x + (u-.5)*w*1.44*(i%2===1?-1:1);
            const b=y + (near?6:3)*cos(u*3.42+i);
            const shade=i%5===1;
            c.strokeStyle=shade ? water : light;
            c.lineWidth= (near?1.35:1.04)*(.68+.55*v);
            c.globalAlpha = v*v*(shade?.19:near?.31:.46)*spec;
            c.beginPath(); c.moveTo(a-.54*w,b);
            c.quadraticCurveTo(a-w*.32,b-2*cos(i+4*u),a+.15*w,b+.7*sin(i+7*u));
            c.moveTo(a+.24*w,b-.43); c.lineTo(a+.53*w,b+sin(i+5*u)); c.stroke();
            if (i%3===0 || !near) {
                c.fillStyle=bright; c.globalAlpha = sat(v*v*v*spec*.81);
                oval(c,a+.15*w,b+.9,v*(near?3.1:2.36),v*(near?1.22:.97));
                oval(c,a+.33*w,b+1.6*cos(i),v*1.18,v*.83);
            }
        }
        for(let i=0; i<43; i++) {
            const cycle=i*.74137 + t*(.32+.51*seed(i+4));
            const k=i+floor(cycle)*57, v=frac(cycle), near=i>=24;
            const u=sin(PI*v);
            if (u<.44) continue;
            const x=(near?W*seed(4*k+1):540+1120*seed(4*k+1))+2*cos(i+v*5);
            const y=(near ? beach(x)+16+seed(4*k+2)*180 : 470+seed(4*k+2)*85) + 2*sin(i+v*4);
            const m=u**9;
            const r=(.52+1.12*seed(4*k+3))*(near?5.3:3.88);
            if (y>950) continue;
            const spec=depth+.52*o.night*bell((x-1196)/168)
                +.42*o.sunset*bell((x-1000)/222);
            if (m>.18) glow(c,x,y,r*2.7,light,.42*spec*m);
            c.fillStyle=bright; c.globalAlpha=sat(u*u*spec*.94);
            star(c,x,y,r*m*1.54+.81,r*m*.74+.66);
            c.globalAlpha=sat(m*.7*spec);
            oval(c,x+1.64*r,y+m,1.13,.91);
            oval(c,x-.93*r,y-2.8,m*1.62,m*.85);
        }
    }

    // Distant white terns. Two joints to the wing: the outer primary feathers
    // follow the wrist with a short delay, then the birds glide on the breeze.
    function terns(c,t,o) {
        const visibility = (1-o.night)**2;
        if (visibility<.01) return;
        const era = floor((t+11.8)/39);
        const dt = t+11.8-39*era;
        const plumage=tint(o,0xfffcf4,0x793f5b,0x43315f);
        const tips=tint(o,0x3c5a79,0x3d244c,0x261953);
        const low=tint(o,0x799dd7,0x563051,0x281a51);
        const dir=era%2===0 ? -1 : 1;
        const n = era%3===0 ? 3 : 2;
        for(let i=0;i<n;i++) {
            const u=(dt - i*1.18) / (20.3+seed(era)*6);
            if (u<=0 || u>=1) continue;
            const s = .9-.15*i+.28*sin(u*PI);
            const x=dir>0 ? 501+1240*u : 1741-1240*u;
            const y=161 + 52*sin(.0009*x+1.96*era) +
                24*sin(4*PI*u+i*.4) + (i===1?-22:i===2?14:0) +
                7*sin(1.13*t+i*.7) + 77*seed(era);
            const cycle=8.5*t+i*2.7;
            const flap=smooth(.56+.87*sin(1.26*t+i-1));
            const alpha = envelope(u,.09,.13) * visibility * (.94-.12*i);
            c.save(); c.globalAlpha=alpha;
            c.translate(x,y + .76*flap*cos(cycle));
            c.scale(dir*s,s); c.rotate(.14*sin(4*PI*u+i));
            // Wing local +X points outwards. The tips are longer than the wrist.
            for(let w=0;w<2;w++) {
                if (w===1) {
                    c.fillStyle=plumage;
                    c.beginPath(); c.moveTo(-8,-.4); c.lineTo(-2,-.8);
                    c.quadraticCurveTo(6,-5.1,6.2,-1); c.quadraticCurveTo(3,3.8,-4,.8);
                    c.lineTo(-9,2.1); c.lineTo(-6,.48); c.fill();
                    c.fillStyle=low; c.beginPath(); c.moveTo(-4,.8);
                    c.quadraticCurveTo(3,4.1,5.9,-.9); c.quadraticCurveTo(3,1,-4,.8); c.fill();
                    c.fillStyle=tips; c.beginPath(); c.moveTo(5,-1.7);
                    c.lineTo(9,-.6); c.lineTo(5,-.35); c.fill();
                }
                c.save();
                if(w===1)c.scale(-1.22,1);
                const fold=.4+flap*(.81*cos(cycle)-.1);
                const feath=.07+flap*(.88*cos(cycle-.76)+.19);
                const wristX=7*cos(fold), wristY=-7*sin(fold);
                const tipX=wristX+9*cos(feath), tipY=wristY-9*sin(feath);
                c.fillStyle = w===1 ? plumage : low;
                c.beginPath(); c.moveTo(-.5,-1.2);
                c.quadraticCurveTo(wristX,wristY-3.9,tipX,tipY);
                c.quadraticCurveTo(wristX,wristY,0,1.53); c.fill();
                c.fillStyle = tips; c.beginPath(); c.moveTo(tipX,tipY);
                const d=tipX-wristX;
                c.quadraticCurveTo(tipX-.32*d,tipY+.3*(wristY-tipY)-1.12,
                    tipX-.59*d,tipY+.58*(wristY-tipY)-.42);
                c.quadraticCurveTo(tipX-.18*d,tipY+.27*(wristY-tipY),tipX,tipY);
                c.fill(); c.restore();
            }
            c.restore();
        }
    }

    const stars=[[820,42],[862,84],[891,216],[1062,59],[1379,107],[956,278],
        [659,135],[698,266],[1232,40],[1147,124],[1443,83],[412,27]];
    function afterDark(c,t,o) {
        const late=o.night+.42*o.sunset;
        if (late<.003) return;
        // Warm interior and the lantern breathe independently.
        c.save(); c.globalCompositeOperation='lighter';
        const pulse=.83+.11*sin(3.2*t)+.06*cos(8*t);
        glow(c,417,482,47,'#ff912a',late*pulse*.31);
        glow(c,309,491,100,'#ff6a22',o.night*(.104+.042*sin(1.6*t)));
        glow(c,368,613,46,'#ff933b',late*pulse*.12);
        if (o.night>.005) {
            glow(c,1196,182,85,'#e1cfff',(.12+.026*sin(.87*t))*o.night);
            for(let i=0; i<stars.length; i++) {
                const [x,y]=stars[i];
                const a=(.5+.5*sin(t*(1.38+seed(i))+i*3.79))**5;
                const r=1.6+3.68*a;
                glow(c,x,y,1.86*r,'#77caff',a*.37*o.night);
                c.fillStyle='#cee5ff'; c.globalAlpha=a*.68*o.night;
                star(c,x,y,r,r*1.25);
            }
            const span=23.86;
            const cycle=floor((t+15.4)/span);
            const u=o.starTime==null?(t+15.4-span*cycle)/1.42:(o.starTime-13.72)/1.42;
            if(u>0 && u<1) {
                c.save();
                c.translate(1470-234*seed(cycle+10)-630*u,-22+338*u);
                c.rotate(-.492);
                const l=188+158*sin(PI*u);
                const gradient=c.createLinearGradient(0,0,l,0);
                gradient.addColorStop(0,'#e8ffff');
                gradient.addColorStop(.24,'#80bfffbb');
                gradient.addColorStop(1,'#8383ff00');
                c.fillStyle=gradient;
                const flash=envelope(u,.34,.45)*o.night;
                c.globalAlpha=flash*.12;
                c.beginPath(); c.moveTo(0,4); c.lineTo(l,0); c.lineTo(0,-4); c.fill();
                c.globalAlpha=flash*.82;
                c.beginPath(); c.moveTo(0,1.4); c.lineTo(l,0); c.lineTo(0,-1.4); c.fill();
                c.fillStyle='#d8f7ff'; star(c,0,0,7,5);
                for(let i=0;i<8;i++) {
                    const f=frac(1.7*u+i*.618);
                    c.globalAlpha=flash*envelope(f,.12,.87)*.72;
                    oval(c,f*l,(seed(i+2)-.5)*(4+34*f),1.25-f,1.06-f);
                }
                glow(c,0,0,19,'#9adfff',envelope(u,.26,.4)*.5*o.night);
                c.restore();
            }
        }
        // The slow drift and the short bioluminescent flashes are unrelated.
        for(let i=0; i<29; i++) {
            const dt=t*(.041+seed(i+40)*.039)+i*.382;
            const u=frac(dt), k=i+floor(dt)*31;
            const a=(.5+.5*cos(t*(1.63+seed(i))+.87*i))**1.43*envelope(u,.16,.28)*late;
            if(a<.03) continue;
            const right=i%6===5;
            const x=(right?1460+124*seed(k):36+623*seed(k)) +
                (17*sin(1.29*t+i)+39*sin(.55*t+i*3.8));
            const y=(right?663:648)-u*(right?116:168+148*seed(k+34))+
                18*cos(t*.77+1.63*i)+3.6*sin(t*3+i);
            const r=1.47+1.29*seed(i);
            glow(c,x,y,r*8,i%3?'#ffe451':'#5cffeb',a*.57);
            c.globalAlpha=.91*a; c.fillStyle=i%3?'#fff39b':'#9ffffb';
            oval(c,x,y,r,r*.79);
        }
        c.restore();
    }

    // Individual cherry petals rotate, fold and flash their pale underside.
    function sakura(c,x,y,r,angle,fold,p,a) {
        c.save(); c.translate(x,y); c.rotate(angle); c.scale(r,r*(.14+.86*abs(fold)));
        c.globalAlpha = a;
        c.fillStyle = fold<0 ? p.light : p.pink;
        c.beginPath(); c.moveTo(-1,.03);
        c.bezierCurveTo(-.51,-.47,.07,-.77,.57,-.61);
        c.quadraticCurveTo(.87,-.52,.98,-.21);
        c.lineTo(.7,-.034); c.lineTo(.95,.12);
        c.bezierCurveTo(.83,.73,-.13,.97,-1,.03); c.fill();
        c.fillStyle=fold<0?p.pink:p.deep;
        c.beginPath(); c.moveTo(-1,.03);
        c.quadraticCurveTo(-.34,.27,.68,.007);
        c.lineTo(.87,.14);
        c.bezierCurveTo(.6,.64,-.24,.75,-1,.03); c.fill();
        c.fillStyle=p.rim;
        c.beginPath(); c.moveTo(-.65,-.26);
        c.bezierCurveTo(.14,-.94,.83,-.63,.98,-.21);
        c.bezierCurveTo(.62,-.54,.21,-.74,-.65,-.26); c.fill();
        if(r>9) {
            c.globalAlpha=.72*a;
            c.beginPath(); c.moveTo(-.73,.086);
            c.quadraticCurveTo(-.48,.08,.19,-.27);
            c.quadraticCurveTo(-.13,-.04,-.73,.086); c.fill();
            oval(c,.4,-.44,.151,.034,.29);
        }
        c.restore();
    }
    function blossomPalette(o) {
        return {
            pink:tint(o,0xff93ad,0xff7992,0xdf88e2),
            light:tint(o,0xffd5e0,0xffc7ac,0xe6b3ff),
            deep:tint(o,0xec557f,0xe94371,0x9d64d2),
            rim:tint(o,0xfffafc,0xfff0b4,0xf2daff)
        };
    }
    function petals(c,t,o,near) {
        if(o.season&&o.season!=='spring')return;
        const p=blossomPalette(o);
        const n=near ? 6 : 32;
        const wind = sat(o.wind??.25);
        // Every so often one gust lifts a handful of petals over the canopy.
        if(!near) {
            if(o.hatGust>0&&o.hatGust<4.2)for(let i=0;i<28;i++){
                const v=(o.hatGust-.64*seed(i+11))/(2.22+1.12*seed(i+27));
                if(v<=0||v>=1)continue;
                const f=4.83*v+i;
                const x=464+185*seed(i+74)+423*v+29*sin(7*v+i),y=313+91*seed(i+21)+153*v-97*sin(PI*v)+43*cos(f);
                sakura(c,x,y,3.8+3.1*seed(5*i+2),1.25*sin(f),cos(8*v+i),p,envelope(v,.11,.41));
            }
            const age=t-29.1*floor(t/29.1);
            for(let i=0;i<7;i++) {
                const u=(age-i*.32)/(8.7+2.6*seed(i+8));
                if(u<=0 || u>=1)continue;
                const turn=t*1.74+.92*i;
                const x=472+91*seed(i+71)+928*u+39*sin(turn);
                const y=194+386*u-(188+48*wind)*sin(PI*u)+
                    36*cos(i*27)+23*sin(turn*.76);
                sakura(c,x,y,2.4+3.1*seed(3*i+6),.9*sin(turn),cos(turn*1.4),p,
                    envelope(u,.22,.33)*(.44+.51*wind));
            }
        }
        for (let i=0; i<n; i++) {
            // Vary both period and path. A particle that has fallen never
            // snaps back into the crown while it can still be seen.
            const j=i+(near?180:0);
            const period=(near?16.1:12.4)+seed(j+19)*9.1;
            const time=t/period+.6180339*j;
            const u=frac(time);
            const k=j+floor(time)*117;
            const flight=near?.68:.72;
            if (near && u>flight) continue;
            const f=min(1,u/flight);
            const turn=t*(.94+.9*seed(j+3)) + j;
            const theta=turn*1.35+sin(turn*.73);
            const left=i%3===0;
            const from=seed(k*8+1), to=seed(k*8+3);
            const x0=near ? (left?-130+194*from:413+363*from) : 10+522*from;
            const y0=near?-82:100+134*seed(k*8+2);
            const x1=near ? (left?224+378*to:1800+626*to) : x0+118+692*to;
            const y1=near ? H+38 : 630+86*seed(k*8+4);
            const drift=sin(PI*f)*(1+.23*wind);
            const distance=near ? 1.86 : 1;
            const lift=distance*drift*(18*cos(turn-.7)+13*sin(turn*.66+j)+9*wind);
            let x=x0+(x1-x0)*f + distance*drift*(53*sin(turn)+21*sin(.83*turn+2)+28*wind);
            let y=y0+(y1-y0)*f - lift;
            const r=(near ? 9+8*seed(k+12) : 3.2+4.3*seed(k+12));
            let a=near ? envelope(f,.12,.17)*.9 : envelope(u,.094,.18);
            if (near) {
                // Preserve an unobstructed corridor for the actors' faces.
                const focus=smooth((x-332)/191)*smooth((1496-x)/190)*
                    smooth((y-80)/130)*smooth((685-y)/123);
                a*=1-focus;
            } else {
                if (i>=23) a*=.24+.76*wind;
                if (u>flight) {
                    const age=u-flight;
                    y-=4.6*sin(PI*min(1,age/.028));
                    x+=9*smooth(age/.04);
                }
                if (y>y1-105) {
                    const proximity=smooth(1-max(0,y1-y)/105);
                    c.globalAlpha=a*.21*proximity; c.fillStyle='#6b324f';
                    oval(c,x+3+(y1-y)*.34,y1+1.2,r*1.1,r*.33);
                }
            }
            const land=near ? 0 : smooth((u-flight+.05)/.07);
            const fold=(1-land)*cos(theta*1.39) + land*.54;
            const twirl=(k%3===0 ? (i%2?1:-1)*TAU*smooth((f-.09)/.88) : 0);
            const angle=(1-land)*(.85*sin(theta)+.25*sin(2.2*theta)) +
                (seed(k+19)-.5)*.51 + twirl;
            if(a>.008)sakura(c,x,y,r,angle,fold,p,a);
        }
    }
    globalThis.drawSea = function drawSea(c,t,o) {
        c.save(); c.scale(1920/W,1080/H);
        terns(c,t,o);
        fish(c,t,o);
        swell(c,t,o);
        skip(c,t,o);
        caustics(c,t,o);
        surf(c,t,o);
        reflection(c,t,1003,'#ffb964',o.sunset);
        reflection(c,t,1196,'#a4deff',o.night);
        glimmer(c,t,o);
        afterDark(c,t,o);
        petals(c,t,o,false);
        c.restore();
    };
    globalThis.drawBreeze = function drawBreeze(c,t,o) {
        c.save(); c.scale(1920/W,1080/H);
        petals(c,t,o,true);
        c.restore();
    };

    // A passing sun shower. The scene sets the envelope; there is no clock
    // or mutable simulation state to reset when a scene starts or ends.
    function impact(c,x,y,u,z,sea,a,shine,shade) {
        const ring=(1-(1-u)**2)*z;
        const w=(sea?22:12)*ring+1;
        const h=w*(.12+z*.088);
        c.fillStyle=shade; c.globalAlpha=.23*a*(1-u*u);
        oval(c,x,y,w+.4,h+.42);
        c.lineWidth=.54+.62*z; c.strokeStyle=shine;
        c.globalAlpha=a*(sea?.87:.65)*(1-u)**1.35;
        c.beginPath(); c.ellipse(x,y,w,h,0,.12*PI,.91*PI); c.stroke();
        c.beginPath(); c.ellipse(x,y,w,h,0,1.14*PI,1.82*PI); c.stroke();
        if (sea && u>.17) {
            c.globalAlpha=a*.52*(1-u);
            c.beginPath(); c.ellipse(x+.27,y+.6,w*.61,h*.57,0,-.8*PI,.57*PI); c.stroke();
        }
        // A small fan of droplets thrown up as the ring expands.
        if(u<.48) {
            const v=u/.48, ht=(sea?8:4.7)*z*4*v*(1-v);
            c.globalAlpha=(1-v)*a; c.fillStyle=shine;
            oval(c,x-4*z*v,y-ht*.68,z*.85,z*(1.9-v),-.6);
            oval(c,x+6*z*v,y-ht,z*.94,z*(2.3-v),.55);
            oval(c,x+1.6*z*v,y-ht*.48,z*.7,z*(3-1.6*v));
        }
    }

    globalThis.drawShower = function drawShower(c,t,o,p=0) {
        if(!(p>0))return;
        c.save(); c.scale(1920/W,1080/H); c.lineCap='round';
        const rain = tint(o,0xe7fbff,0xffffee,0xc0e0ff);
        const shine = tint(o,0xffffff,0xfff9e7,0xbbe3ff);
        const wet = tint(o,0x956072,0x823c5d,0x211144);
        const dark = tint(o,0x006a95,0x494774,0x0b2052);
        const gust=.156+.053*sin(t*1.15)+.025*sin(t*2.15+.6)+.047*(o.wind??.25);
        // Three depths. Each streak is anchored to its future point of impact.
        for(let i=0;i<492;i++) {
            const intensity = sat((p-seed(i+5)*.51)*2.12);
            if(intensity<.016)continue;
            const z=seed(i+53);
            const period=1.86-.75*z+.2*seed(i+9);
            const cycle=t/period+i*.618033988;
            const k=i+floor(cycle)*541;
            const u=frac(cycle), impactAt=.66+.09*seed(k+44);
            const xi=seed(k*5)*1940-6;
            const far=xi>535 && z<.29;
            const sand=!far && z<.59 && xi>508 && xi<1480;
            const yi=far ? 469+90*seed(k*5+1) :
                sand ? 634+seed(k*5+1)*(beach(xi)-645) :
                beach(xi)+16+seed(k*5+1)*(H+5-beach(xi));
            const depth=.38+z*.73;
            const alpha = intensity*(.41+.56*seed(k*5+3));
            if(u>impactAt) {
                if((!sand && i%3===0) || xi>W+30 || yi>H+8)continue;
                // Keep rings off the actors in the middle distance.
                const stage=smooth((xi-455)/166)*smooth((1580-xi)/153)*smooth((709-yi)/65);
                const op=alpha*(1-.958*stage);
                if(op>.041)impact(c,xi,yi,(u-impactAt)/(1-impactAt),
                    depth*(sand?1.27:1),!sand,op,shine,sand?wet:dark);
                continue;
            }
            const height=yi+84;
            const y=yi-(1-u/impactAt)*height;
            const slope=gust+.029*(z-.5)+.034*sin(t*1.47-.0034*xi);
            const x=xi-(yi-y)*slope;
            if(x>W+40 || x<0 || y<0 || y>H+83)continue;
            const length=height/(impactAt*period)*(.026+.019*seed(k*5+2));
            const a=alpha*(.51-.13*z);
            // The dark flank is just visible against the light painted sand.
            if(z>.52) {
                c.strokeStyle=dark; c.globalAlpha=a*.105; c.lineWidth=1.83;
                c.beginPath(); c.moveTo(x-.86,y); c.lineTo(x-.86-length*slope,y-length); c.stroke();
            }
            c.globalAlpha=a*.55; c.strokeStyle=rain;
            c.lineWidth=.45+.94*z;
            c.beginPath(); c.moveTo(x,y); c.lineTo(x-length*slope,y-length); c.stroke();
            c.lineWidth=.62+.81*z; c.globalAlpha=a;
            c.beginPath(); c.moveTo(x,y); c.lineTo(x-.41*length*slope,y-.41*length); c.stroke();
        }
        c.restore();
    };

    // Isolate the gradient mask from the painting. Reuse this small transparent
    // layer so very slow fades do not introduce banding from repeated strokes.
    let bowLayer;
    function rainbowLayer(c) {
        const layer=typeof OffscreenCanvas==='function' ? new OffscreenCanvas(1600,602) :
            typeof document!=='undefined' ? document.createElement('canvas') :
            new c.canvas.constructor(1600,602);
        layer.width=1600; layer.height=602;
        const r=layer.getContext('2d');
        r.scale(1600/1172,602/441); r.translate(-500,0);
        const cx=1115, cy=588, radius=507;
        const g=r.createRadialGradient(cx,cy,radius-39,cx,cy,radius+37);
        g.addColorStop(0,'#e1acff00'); g.addColorStop(.14,'#dc9fff15');
        g.addColorStop(.25,'#c58bff79'); g.addColorStop(.337,'#9483ffd9');
        g.addColorStop(.42,'#71bfffea'); g.addColorStop(.49,'#78fff4fa');
        g.addColorStop(.56,'#9bff92ee'); g.addColorStop(.65,'#fff490f2');
        g.addColorStop(.744,'#ffb25af4'); g.addColorStop(.8,'#ff7574ee');
        g.addColorStop(.887,'#ff9b9568'); g.addColorStop(1,'#ffae9b00');
        r.fillStyle=g; r.fillRect(500,0,1172,441);
        r.globalCompositeOperation='destination-in';
        const mask=r.createLinearGradient(590,36,650,409);
        mask.addColorStop(0,'#fff'); mask.addColorStop(.75,'#fff');
        mask.addColorStop(.89,'#ffffffcd'); mask.addColorStop(1,'#ffffff00');
        r.fillStyle=mask; r.fillRect(500,0,1172,441);
        const haze=r.createLinearGradient(0,132,0,420);
        haze.addColorStop(0,'#fff'); haze.addColorStop(.76,'#ffffff61');
        haze.addColorStop(1,'#ffffff00');
        r.fillStyle=haze; r.fillRect(500,0,1172,441);
        return layer;
    }

    globalThis.drawRainbow = function drawRainbow(c,t,o,p=0) {
        if(!(p>0))return;
        c.save(); c.scale(1920/W,1080/H);
        if(!bowLayer)bowLayer=rainbowLayer(c);
        c.globalAlpha=.525*sat(p)*(1-.67*o.night);
        c.drawImage(bowLayer,500,0,1172,441);
        c.restore();
    };

    // Alternate layouts reuse the same brushwork and animal animation.
    Object.defineProperty(globalThis.drawSea, 'layers', {value:Object.freeze({
        tint,sat,frac,smooth,envelope,bell,seed,oval,glow,star,
        fish,skip,terns,petals,impact,rainbowLayer
    })});
})();
