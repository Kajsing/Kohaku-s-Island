// The wide paintings show the whole sandbar. Work directly in their
// 2172 × 724 coordinates so any viewport can crop the same animation.
(() => {
    'use strict';
    const {sin,cos,PI,max,min,hypot,floor,ceil} = Math;
    const {tint,sat,frac,smooth,envelope,bell,seed,oval,glow,star,
        fish,skip,terns,petals,impact,rainbowLayer}=globalThis.drawSea.layers;
    const W=2172,H=724, horizon=375;
    const moon=1412, sun=1194;

    // Follow the foam around both headlands, from the roots to the rock.
    // The last two coordinates are the slightly higher night tide.
    const lip=[
        [567,474,560,473],[535,478,519,479],[506,485,486,487],
        [487,492,466,494],[480,496,455,499],[478,500,451,504],[482,505,456,511],
        [501,515,483,522],[539,528,523,535],[579,540,569,549],
        [636,551,625,561],[705,562,696,574],[780,572,776,584],
        [850,578,850,590],[916,584,915,598],[975,587,974,600],
        [1047,590,1044,602],[1113,590,1115,602],[1176,587,1180,599],
        [1242,581,1249,593],[1311,577,1318,587],[1385,569,1390,579],
        [1458,557,1465,570],[1528,545,1531,557],[1582,532,1582,544],
        [1626,519,1633,528],[1638,514,1656,521],[1643,508,1668,512],[1641,503,1665,506],
        [1622,492,1646,494],[1598,483,1596,481]
    ];
    const rear=[[914,449],[992,447],[1060,446],[1154,446],[1260,449],
        [1332,452],[1396,457],[1450,463],[1502,469],[1533,473]];

    function coast(points,back=false) {
        const samples=[];
        for(let i=0;i<points.length-1;i++) {
            const a=points[max(0,i-1)], b=points[i], d=points[i+1],
                e=points[min(points.length-1,i+2)];
            const n=ceil(hypot(d[0]-b[0],d[1]-b[1])/3.45);
            for(let j=0;j<n;j++) {
                const u=j/n;
                const at=k=>b[k]+.5*u*((d[k]-a[k])+u*((2*a[k]-5*b[k]+4*d[k]-e[k])+
                    u*(3*(b[k]-d[k])+e[k]-a[k])));
                const x=at(0),y=at(1);
                samples.push({x,y,dx:back?0:at(2)-x,dy:back?.9:at(3)-y});
            }
        }
        samples.forEach((v,i)=>{
            const a=samples[max(i-1,0)], b=samples[min(i+1,samples.length-1)];
            const d=hypot(a.x-b.x,a.y-b.y)*(back?-1:1);
            v.nx=(b.y-a.y)/d; v.ny=(a.x-b.x)/d;
            const u=i/(samples.length-1);
            v.fade=envelope(u,.025,.032);
            v.surf=back?.22:.32+.68*envelope(u,.128,.121);
            v.noise=seed(i+77);
        });
        return samples;
    }
    const front=coast(lip), distant=coast(rear,true);
    function locate(t,o,points) {
        const phase=.95*t+.49*sin(.44*t);
        const tide=points===front?smooth(o.world?.tide ?? 0):0;
        const wind=o.world?.breeze ?? 0;
        for(let i=0;i<points.length;i++) {
            const v=points[i], z=phase+.026*i+.6*sin(i*.081+t*.49);
            const rise=.5+.5*sin(z+.2*sin(z));
            const ripples=1.36*sin(.135*i+.77*t)+.89*sin(i*.31+1.79*t)+
                .56*sin(i*.93-2.2*t)+.42*cos(2.5*i+2.6*t);
            const advance=(rise*(10+3.5*wind+1.96*sin(.17*i+.5*t)+sin(.29*i-t))+ripples)
                *v.fade*v.surf;
            v.lace=3.2+1.16*sin(.26*i+1.71*t)+1.08*sin(.63*i-2.26*t)+.69*cos(1.63*i+t*3);
            v.f=rise;
            v.bx=v.x+o.night*v.dx;
            v.by=v.y+o.night*v.dy;
            v.cx=v.bx+v.nx*advance;
            // Keep the arc off both headlands. Pano's deep foreground strip
            // is wider than the island in the close painting at actor scale.
            const flood=tide*smooth((v.x-540)/295)*smooth((1580-v.x)/225)*
                (14+37*bell((v.x-1283)/158)+3*sin(.014*v.x+.28*t)+v.dy*o.night);
            v.cy=v.by+v.ny*advance-flood;
        }
    }
    function wash(c,t,o,points,far) {
        const edge=tint(o,0xfffef3,0xffead5,0xb0ccff);
        const water=tint(o,0x329eaf,0x6274a2,0x184b97);
        const froth=tint(o,0xf5ffff,0xffdfc4,0x659afe);
        const wet=tint(o,0x985e6d,0x9b467c,0x29214e);
        const n=points.length;
        // All widths point seaward along the normal, including at the ends
        // of the island where the line turns through almost ninety degrees.
        function ribbon(color,a,width,texture,depth,offset=0) {
            c.beginPath();
            for(let i=0;i<n;++i) {
                const v=points[i];
                c.lineTo(v.cx+offset*v.nx,v.cy+offset*v.ny);
            }
            for(let i=n-1;i>=0;--i) {
                const v=points[i], d=(width+texture*v.lace+depth*v.f)*v.fade*v.surf;
                c.lineTo(v.cx-d*v.nx,v.cy-d*v.ny);
            }
            c.closePath(); c.fillStyle=color; c.globalAlpha=a; c.fill();
        }
        if(!far) {
            const tide=smooth(o.world?.tide ?? 0);
            if(tide>.002)for(let k=0;k<4;k++){
                c.beginPath();
                for(let i=0;i<n;++i){
                    const v=points[i], edge=v.cy+(k===0?(-5+3*v.f)*v.surf*v.fade:0);
                    c.lineTo(v.cx,edge+(k<2?0:(k-1)*.32)*(v.by-edge));
                }
                for(let i=n-1;i>=0;--i){
                    const v=points[i];
                    c.lineTo(v.bx,v.by+(5+v.lace)*v.fade*v.surf);
                }
                c.fillStyle=k===0?wet:water;
                c.globalAlpha=tide*(k===0?.12:k===1?.35:.23); c.fill();
            }
            ribbon(wet,.11,.5,.1,.4,1.3);
            ribbon(water,.096,9,1.8,9,.48);
            ribbon(water,.16,2,1.2,9);
            ribbon(froth,.26,.38,.84,1.2,.24);
        }
        ribbon(edge,far?.35:.51,.19,.32,.27,.54);
        c.lineCap='round'; c.strokeStyle=c.fillStyle=edge;
        for(let i=1;i<n-6;i+=2) {
            const v=points[i], b=points[i+1+floor(v.noise*5)];
            const s=v.surf, a=.5+.5*cos(i*4.68+t*1.78+v.noise);
            const d=v.lace*(.53+.51*v.noise)*s;
            const tx=-v.ny,ty=v.nx;
            const drift=sin(i*2.7+t*.62);
            const x=v.cx+tx*3*drift, y=v.cy+ty*3*drift;
            c.globalAlpha=(.14+.58*a)*(.49+.51*v.f)*v.fade;
            c.lineWidth=.55+.79*a;
            c.beginPath(); c.moveTo(x,y);
            c.quadraticCurveTo((x+b.cx)*.5+v.nx*a,(y+b.cy)*.5+v.ny*a,b.cx,b.cy);
            if(!far && v.noise>.27 && s>.47) {
                const bend=4*drift;
                c.quadraticCurveTo(b.cx-b.nx*d+tx*bend,b.cy-b.ny*d+ty*bend,
                    b.cx-b.nx*2*d-tx*bend*.43,b.cy-b.ny*2*d-ty*bend*.43);
            }
            c.stroke();
            if(far)continue;
            if(v.noise>.49 && s>.52) {
                const r=d+v.f*(2.5+6*v.noise);
                c.globalAlpha=.4*a*v.f*v.fade;
                c.beginPath(); c.moveTo(x-v.nx*d,y-v.ny*d);
                c.bezierCurveTo(x-v.nx*r+3,y-v.ny*r,b.cx-b.nx*r-2,b.cy-b.ny*r,
                    b.cx-b.nx*d,b.cy-b.ny*d);
                c.stroke();
            }
            const u=frac(i*.73496+.45*t);
            const r=(.53+.8*v.f)*(.66+.77*seed(i));
            c.globalAlpha=envelope(u,.1,.56)*(.24+.63*v.f)*v.fade;
            const retreat=u*(d*1.8+1);
            oval(c,x-v.nx*retreat+2*sin(t+i),y-v.ny*retreat,r*(1.9-u),r*(.8-.48*u));
            oval(c,x+3+sin(i+2*t),y+u*1.9-.5,r*(1.34-u),r*(.9-.56*u));
        }
    }

    // Apply just once per frame. None of the specular flecks or fish can
    // drift across the shrine, the sand, or the little distant torii.
    function waterOnly(c) {
        c.beginPath(); c.moveTo(0,horizon); c.lineTo(609,horizon);
        c.lineTo(623,399); c.lineTo(583,403); c.lineTo(551,444); c.lineTo(561,474);
        for(const v of front)c.lineTo(v.bx,v.by);
        c.lineTo(1580,463); c.lineTo(1558,463); c.lineTo(1530,471);
        for(let i=distant.length-1;i>=0;--i)c.lineTo(distant[i].bx,distant[i].by);
        c.lineTo(908,420); c.lineTo(876,395); c.lineTo(854,410); c.lineTo(854,horizon);
        c.lineTo(1560,horizon); c.lineTo(1560,378); c.lineTo(1640,378); c.lineTo(1640,horizon);
        c.lineTo(W,horizon); c.lineTo(W,H); c.lineTo(0,H); c.closePath(); c.clip();
    }

    // Separate scales for the broken lines of deep water and the moving
    // refractions visible along the reef in the two outer thirds.
    function highlights(c,t,o) {
        const glowColor=tint(o,0xe6fff7,0xffe6aa,0x77e8ff);
        const white=tint(o,0xffffff,0xfff8d7,0xd7faff);
        const dark=tint(o,0x006e9d,0x723774,0x071356);
        const gleam=1-.26*o.sunset-.56*o.night;
        c.lineCap='round';
        for(let i=0;i<406;i++) {
            const cycle=i*.7413+t*(.21+.18*seed(i+4));
            const u=frac(cycle), k=i+floor(cycle)*431;
            const x=W*seed(7*k+1);
            const y=380+337*seed(7*k+2)**1.39;
            if(x>505 && x<1620 && y>468 && y<547)continue;
            const depth=(y-378)/340, phase=u*6.28+i;
            const v=sin(PI*u);
            const light=gleam+.68*o.night*bell((x-moon)/92)+.47*o.sunset*bell((x-sun)/122);
            const w=(.31+depth)*(11+26*seed(k+14));
            const a=x+(u-.5)*w*1.42*(i%2?1:-1);
            const b=y+(1+depth*4)*cos(.6*phase);
            const shade=i%5===1;
            c.strokeStyle=shade?dark:glowColor;
            c.lineWidth=(.63+.71*depth)*(.58+.67*v);
            c.globalAlpha=v*v*(shade?.23:.51-.23*depth)*light;
            c.beginPath(); c.moveTo(a-.54*w,b);
            c.quadraticCurveTo(a-w*.32,b-2*cos(phase),a+.15*w,b+.7*sin(phase));
            c.moveTo(a+.24*w,b-.43); c.lineTo(a+.53*w,b+sin(i+5*u)); c.stroke();
            if(shade)continue;
            c.fillStyle=white; c.globalAlpha=sat(v*v*v*light*.78);
            oval(c,a+.15*w,b,v*(1.53+depth),v*(.76+depth*.31));
            if(i%6===0 && v>.57) {
                const flash=v**9, r=(1.58+2.4*seed(k+16))*(.83+depth);
                glow(c,a,b,r*2.7,glowColor,light*flash*.36);
                c.fillStyle=white; c.globalAlpha=sat(v*v*light);
                star(c,a,b,1.42*r*flash+.42,.76*r*flash+.46);
            }
        }
        for(let i=0;i<96;i++) {
            const cycle=t*(.16+.15*seed(i+2))+i*.71982;
            const k=i+floor(cycle)*113, u=frac(cycle);
            const x=W*seed(4*k+1), y=465+seed(4*k+2)*256;
            if(y<550 && x>510 && x<1618)continue;
            const h=7*u+i, rise=sin(PI*u);
            const w=17+15*seed(k+27);
            c.save(); c.translate(x+5*cos(h),y+3*sin(.7*h));
            c.scale(i%2?-1:1,.45+.26*sin(h*.83));
            const bend=-16+9*cos(h*.93), point=12*sin(h);
            const shine=gleam*rise*rise*(.42+.19*cos(h*.58));
            c.globalAlpha=shine; c.fillStyle=glowColor;
            c.beginPath(); c.moveTo(-w,point);
            c.quadraticCurveTo(-14,-3,-.67,-1.73);
            c.quadraticCurveTo(7,-4,13,bend); c.quadraticCurveTo(8,-2,4,0);
            c.quadraticCurveTo(15,7,w,4-point); c.quadraticCurveTo(15,10,0,1.88);
            c.quadraticCurveTo(-12,-.36,-w,point); c.fill();
            c.fillStyle=white; c.globalAlpha=shine*1.2; oval(c,0,0,1.6+rise,1.92*rise);
            c.restore();
        }
    }
    function swells(c,t,o) {
        const ridge=tint(o,0xc0fff8,0xffcd86,0x69daff);
        const blue=tint(o,0x006993,0x6a3269,0x010f33);
        for(let i=0;i<85;i++) {
            const cycle=t/(6.7+seed(i+4)*5.8)+i*.381966;
            const u=frac(cycle), k=i+floor(cycle)*89;
            const near=i>=47;
            const z=u**1.49;
            const x=seed(3*k)*W+31*(u-.5)*sin(.55*i);
            const y=near?472+(1-z)*196:381+z*85;
            const w=(62+67*seed(k+62))*(near?1.14:.47+.43*z);
            const h=(near?2.16:.76+1.47*z)*(.55+.97*seed(k+17));
            const a=sin(PI*u)**1.57;
            const phase=t*1.04+4.68*i;
            const peak=h*cos(phase), wind=h*sin(phase*.82);
            c.save(); c.translate(x,y);
            c.beginPath(); c.moveTo(-w,0);
            c.bezierCurveTo(-.53*w,peak*2,-.26*w,-h,0,-h);
            c.bezierCurveTo(.36*w,-h,.5*w,wind,w,.4*h);
            c.bezierCurveTo(.52*w,wind+h,.28*w,h,0,.83*h);
            c.bezierCurveTo(-.26*w,h,-.5*w,peak*2+h,-w,0);
            c.globalAlpha=a*.15; c.fillStyle=blue; c.fill();
            c.beginPath(); c.moveTo(-.91*w,h*.12);
            c.bezierCurveTo(-.54*w,peak*2,-.21*w,-1.62*h,0,-1.69*h);
            c.bezierCurveTo(.3*w,-1.71*h,.52*w,wind-.43*h,w,.38*h);
            c.bezierCurveTo(.5*w,wind,.36*w,-.88*h,0,-.8*h);
            c.bezierCurveTo(-.26*w,-.92*h,-.49*w,peak*2,-.91*w,.12*h);
            c.globalAlpha=a*.18; c.fillStyle=ridge; c.fill();
            c.restore();
        }
    }
    function lightPath(c,t,x0,color,p) {
        if(p<.005)return;
        c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=color;
        for(let i=0;i<66;i++) {
            const cycle=t*(.39+.34*seed(i))+i*.71973;
            const k=i+floor(cycle)*79, u=frac(cycle), near=i>=38;
            const x=x0+(seed(k*4+1)+seed(k*4+2)-1)*(near?111:69)+6*sin(i+4*u);
            const y=(near ? 575+seed(k*4+3)*108 : 375+seed(k*4+3)*88)+(near?-1:1)*5*u;
            const a=p*sin(PI*u)**3, w=5+11*seed(k+19);
            c.globalAlpha=.096*a; oval(c,x,y,1.36*w,3.8);
            c.globalAlpha=.33*a; oval(c,x,y,w,.76,.048*sin(i+u*5));
            c.globalAlpha=.58*a; oval(c,x+w*.44,y-.5,w*.23,1.04);
        }
        c.restore();
    }

    // The terns skirt the canopy. A more distant pair crosses the little
    // channel on the west side, on a separate flight schedule.
    function birds(c,t,o) {
        c.save(); c.translate(465,74); c.scale(1.01,.79);
        terns(c,t*.86,o); c.restore();
        c.save(); c.translate(-322,145); c.scale(.54,.51);
        terns(c,t*.69+18.83,o); c.restore();
    }
    function breaches(c,t,o) {
        // A little silver flash in either of the two channels.
        c.save(); c.translate(886,85); c.scale(.72,.72);
        skip(c,t,o); c.restore();
        c.save(); c.translate(-730,132); c.scale(.62,.62);
        skip(c,t+26.45,o); c.restore();
    }
    const stars=[[391,69],[353,157],[475,79],[818,70],[867,113],[946,85],
        [1000,147],[1089,93],[1107,213],[1172,144],[1204,185],[1250,85],
        [1303,144],[1367,70],[1467,93],[1485,178],[1533,82],[1689,105],
        [1794,133],[1894,71]];

    function evening(c,t,o) {
        const late=o.night+.42*o.sunset;
        if(late<.003)return;
        c.save(); c.globalCompositeOperation='lighter';
        const pulse=.83+.11*sin(3.2*t)+.06*cos(8*t);
        glow(c,843,390,34,'#ff912a',late*pulse*.31);
        glow(c,753,397,59,'#ff6a22',o.night*(.11+.045*sin(1.6*t)));
        glow(c,840,483,36,'#ff933b',late*pulse*.12);
        if(o.night>.005) {
            glow(c,moon,151,66,'#e1cfff',(.106+.025*sin(.87*t))*o.night);
            for(let i=0;i<stars.length;i++) {
                const [x,y]=stars[i];
                const a=(.5+.5*sin(t*(1.38+seed(i))+i*3.79))**5;
                const r=1.37+3.46*a;
                glow(c,x,y,1.9*r,'#77caff',a*.4*o.night);
                c.fillStyle='#cee5ff'; c.globalAlpha=a*.74*o.night;
                star(c,x,y,r,r*1.25);
            }
            const span=23.86;
            const cycle=floor((t+15.4)/span);
            const u=o.starTime==null?(t+15.4-span*cycle)/1.42:(o.starTime-13.72)/1.42;
            if(u>0 && u<1) {
                c.save();
                c.translate(1409+190*seed(cycle+10)-425*u,35+226*u);
                c.rotate(-.492);
                const l=145+107*sin(PI*u);
                const gradient=c.createLinearGradient(0,0,l,0);
                gradient.addColorStop(0,'#e8ffff');
                gradient.addColorStop(.24,'#80bfffbb');
                gradient.addColorStop(1,'#8383ff00');
                c.fillStyle=gradient;
                const flash=envelope(u,.34,.45)*o.night;
                for(const width of [3.4,1]) {
                    c.globalAlpha=flash*(width>1?.12:.87);
                    c.beginPath(); c.moveTo(0,width); c.lineTo(l,0); c.lineTo(0,-width); c.fill();
                }
                c.fillStyle='#d8f7ff'; star(c,0,0,5.7,4.2);
                for(let i=0;i<9;i++) {
                    const f=frac(1.7*u+i*.618);
                    c.globalAlpha=flash*envelope(f,.12,.87)*.72;
                    oval(c,f*l,(seed(i+2)-.5)*(3+26*f),1.25-f,1.06-f);
                }
                glow(c,0,0,17,'#9adfff',envelope(u,.26,.4)*.5*o.night);
                c.restore();
            }
            // Blue plankton flare briefly in the breaking waves.
            for(let i=2;i<front.length;i+=7) {
                const v=front[i];
                const a=(.5+.5*cos(t*(1.7+seed(i))+2.37*i))**4*v.f*o.night*v.fade;
                if(a<.03)continue;
                const x=v.cx-v.nx*(7+3*sin(i+t));
                const y=v.cy-v.ny*(6+4*cos(i+t));
                glow(c,x,y,8,'#39deff',a*.65);
                c.fillStyle='#93feff'; c.globalAlpha=a*.83;
                oval(c,x,y,1.9,1.2);
            }
        }
        for(let i=0;i<31;i++) {
            const dt=t*(.041+seed(i+40)*.039)+i*.382;
            const u=frac(dt), k=i+floor(dt)*31;
            const a=(.5+.5*cos(t*(1.63+seed(i))+.87*i))**1.43*envelope(u,.16,.28)*late;
            if(a<.03)continue;
            const right=i%5===4;
            const x=(right?1495+97*seed(k):544+424*seed(k)) +
                14*sin(1.29*t+i)+28*sin(.55*t+i*3.8);
            const y=(right?486:503)-u*(right?87:135+115*seed(k+34))+
                14*cos(t*.77+1.63*i)+3.6*sin(t*3+i);
            const r=1.15+.93*seed(i);
            glow(c,x,y,r*8,i%3?'#ffe451':'#5cffeb',a*.58);
            c.globalAlpha=.91*a; c.fillStyle=i%3?'#fff39b':'#9ffffb';
            oval(c,x,y,r,r*.79);
        }
        c.restore();
    }

    const track={width:W/.75,duration:41.1,y:851,arc:.000076};
    globalThis.drawPanoSea=function drawPanoSea(c,t,o) {
        c.save();
        locate(t,o,front); locate(t,o,distant);
        birds(c,t,o);
        c.save(); waterOnly(c);
        c.save(); c.scale(.75,.75); fish(c,t+.8,o,track); c.restore();
        swells(c,t,o);
        lightPath(c,t,sun,'#ffb964',o.sunset);
        lightPath(c,t,moon,'#a4deff',o.night);
        highlights(c,t,o);
        c.restore();
        breaches(c,t,o);
        wash(c,t,o,distant,true); wash(c,t,o,front,false);
        evening(c,t,o);
        c.translate(514,53); c.scale(.724,.685); petals(c,t,o,false);
        c.restore();
    };
    globalThis.drawPanoBreeze=function drawPanoBreeze(c,t,o) {
        c.save(); c.translate(460,29); c.scale(.804,.74); petals(c,t,o,true); c.restore();
    };

    let bowLayer;
    globalThis.drawPanoRainbow=function drawPanoRainbow(c,t,o,p=0) {
        if(!(p>0))return;
        c.save();
        if(!bowLayer)bowLayer=rainbowLayer(c);
        c.globalAlpha=.52*sat(p)*(1-.67*o.night);
        c.drawImage(bowLayer,1008,57,1032,317);
        c.restore();
    };

    // Drops with independent impact points across all three depths. Keep the
    // ripples off the tree, boulders and the actors in the centre of the stage.
    globalThis.drawPanoShower=function drawPanoShower(c,t,o,p=0) {
        if(!(p>0))return;
        c.save(); c.lineCap='round';
        const rain=tint(o,0xe7fbff,0xffffee,0xc0e0ff);
        const shine=tint(o,0xffffff,0xfff9e7,0xbbe3ff);
        const wet=tint(o,0x956072,0x823c5d,0x211144);
        const dark=tint(o,0x006a95,0x494774,0x0b2052);
        const gust=.156+.053*sin(t*1.15)+.025*sin(t*2.15+.6)+.047*(o.wind??.25);
        for(let i=0;i<733;i++) {
            const intensity=sat((p-seed(i+5)*.51)*2.12);
            if(intensity<.016)continue;
            const z=seed(i+53);
            const period=1.83-.75*z+.2*seed(i+9);
            const cycle=t/period+i*.618033988;
            const k=i+floor(cycle)*769;
            const u=frac(cycle), impactAt=.66+.09*seed(k+44);
            const xi=seed(k*5)*(W+212)-6;
            const yi=382+z*308+seed(k*5+1)*32;
            const alpha=intensity*(.41+.56*seed(k*5+3));
            if(u>impactAt) {
                if(xi>W+23 || (xi>540 && xi<923 && yi<500) ||
                   (xi>1500 && xi<1610 && yi>453 && yi<498))continue;
                const sand=((xi-1069)/582)**2+((yi-517)/73)**2 < 1;
                const stage=smooth((xi-796)/81)*smooth((1496-xi)/120)*smooth((552-yi)/46);
                const op=alpha*(1-.98*stage);
                if(op>.041)impact(c,xi,yi,(u-impactAt)/(1-impactAt),
                    (.24+z*.62)*(sand?1.29:1),!sand,op,shine,sand?wet:dark);
                continue;
            }
            const height=yi+72;
            const y=yi-(1-u/impactAt)*height;
            const slope=gust+.029*(z-.5)+.034*sin(t*1.47-.0034*xi);
            const x=xi-(yi-y)*slope;
            if(x>W+38 || x<0 || y<0 || y>H+53)continue;
            const length=height/(impactAt*period)*(.026+.017*seed(k*5+2));
            const a=alpha*(.53-.11*z);
            if(z>.52) {
                c.strokeStyle=dark; c.globalAlpha=a*.12; c.lineWidth=1.42;
                c.beginPath(); c.moveTo(x-.67,y); c.lineTo(x-.67-length*slope,y-length); c.stroke();
            }
            c.globalAlpha=a*.58; c.strokeStyle=rain;
            c.lineWidth=.42+.66*z;
            c.beginPath(); c.moveTo(x,y); c.lineTo(x-length*slope,y-length); c.stroke();
            c.lineWidth=.52+.67*z; c.globalAlpha=a;
            c.beginPath(); c.moveTo(x,y); c.lineTo(x-.41*length*slope,y-.41*length); c.stroke();
        }
        c.restore();
    };
})();
