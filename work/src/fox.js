/* Kohaku's fox form. One diagonal trot cycle covers 112 local units.
   The same rig serves rendering and effect anchors (o.measure). */
;(function () {
  'use strict';
  const {sin,cos,PI,max,min,exp}=Math, tau=2*PI;
  const ink='#48213b', dark='#321932', cream='#fff8e9', red='#ef3837', gold='#ffbd48';
  const clamp=(n,lo,hi)=>max(lo,min(hi,n));
  const pulse=(t,m,w)=>exp(-((t-m)**2)/(w*w));
  const cache=new Map();
  function path(d) {
    if(typeof d !== 'string') return d;
    if(!cache.has(d)) cache.set(d,new Path2D(d));
    return cache.get(d);
  }
  function draw(c,d,fill,stroke,width=1.8) {
    const p=path(d);
    if(fill) {c.fillStyle=fill;c.fill(p);}
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p);}
  }
  function oval(c,x,y,rx,ry,col,angle=0) {
    const p=new Path2D();
    p.ellipse(x,y,rx,ry,angle,0,tau);
    draw(c,p,col);
  }
  function grad(c,x,y,u,v,...stops) {
    const g=c.createLinearGradient(x,y,u,v);
    stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
    return g;
  }
  function begin(c,x,y,angle=0,s=1,h=s) {
    c.save();c.translate(x,y);
    if(angle)c.rotate(angle);
    if(s!==1||h!==1)c.scale(s,h);
  }

  // The multicolored fur follows each plume's tip. Offset phases give the
  // three tails their own rhythms, even while the body holds still.
  function tail(c,i,r) {
    const {t,step,pace,sleep}=r;
    const wave=sin(2.18*t+.83*i);
    const lag=sin(2.18*t+.83*i-.91);
    const gait=pace*sin(step*2-i*.47-.4);
    const lively=r.mood==='happy'?1.5:r.mood==='annoyed'?1.25:1;
    const dx=wave*4.7+gait*3, dy=lag*lively*6.9+gait*6;
    const scale=sleep ? [.88,.73][i] : [.88,.99,.94][i];
    const angle=sleep ? .16-i*.50+.021*wave :
        max(-.403,[.79,.215,-.38][i]+wave*lively*.049+gait*.043-pace*(2-i)*.073);
    begin(c,sleep?-39:-43,sleep?-44:i===2?-59:-54,angle,scale,scale*(i===2 ? .75 : 1));
    const plume=new Path2D(`M5 10 C-19-3-18-28-63-32 Q-57-33-52-36
      C${-85+dx*.5} ${-38+dy*.3} ${-107+dx} ${-30+dy} ${-113+dx} ${-52+dy}
      Q${-112+dx} ${-48+dy} ${-106+dx} ${-50+dy}
      Q${-119+dx} ${-58+dy} ${-111+dx} ${-80+dy}
      Q${-141+dx} ${-60+dy} ${-132+dx} ${-28+dy}
      Q${-137+dx} ${-31+dy} ${-139+dx} ${-39+dy}
      C${-142+dx} ${-19+dy} ${-115+dx} ${16+.4*dy} -82 22
      Q-89 26-101 23 Q-79 39-41 31 Q-24 28 5 17 Z`);
    draw(c,plume,grad(c,-58,-31,-71,34,'#fffdee','#fff1e8','#e5d2ec','#ad92bf'));
    c.save();c.clip(plume);
    draw(c,'M-151-8 C-98 17-70-10-25 7 L-44 5 Q-16 9 10 2 L4 35 L-117 51Z','#ab8ebb73');
    draw(c,'M-102 5 Q-81 19-33 10 Q-50 13-65 11 Q-80 17-102 5Z','#fff2ef83');
    draw(c,'M-76-28 Q-55-27-35-16 L-48-18 L-43-15 L-58-19 L-54-16 L-75-18Z','#fffdf4');
    draw(c,'M-25 20 Q-12 15-7 6 L-8 13 L3-3 L3 28Z','#72598066');
    begin(c,dx*.83,dy*.76);
    const cap='M-163-107 L-65-107 L-75-31 Q-79-20-64-12 L-79-15 Q-77-7-68 1 Q-78 .4-87-7 Q-86 2-81 10 Q-94 6-100-2 Q-101 3-99 11 Q-120 4-124-8 L-124 0 L-159-5Z';
    draw(c,cap,r.seaFriend?grad(c,-112,-75,-112,10,'#ffd3ff','#e57ceb','#a541cc','#56207d'):
      grad(c,-112,-75,-112,10,'#ffc471','#ff5e3d','#ea3040','#ac2b54'));
    c.save();c.clip(path(cap));
    draw(c,'M-136-44 Q-124-26-96-25 L-98-28 L-67-19 Q-109-16-136-44Z',r.seaFriend?'#e495f2':'#ff8960');
    draw(c,'M-124-87 Q-129-40-95-33 L-99-37 Q-77-31-64-30 L-57-100Z',r.seaFriend?'#ffc6ff':'#ffda96');
    draw(c,'M-147-33 Q-126-15-107-15 L-113-20 Q-96-9-67-16 L-60 19 L-147 24Z','#85215d5e');
    draw(c,'M-128-47 Q-129-37-120-32',null,'#ffe5bf',1.8);
    oval(c,-117,-29.4,1.3,1.3,'#fff5ce');
    c.restore();c.restore();c.restore();
    draw(c,plume,null,'#572a45',2.2);
    c.restore();
  }

  // Each leg has its own shoulder/hip, bend and paw. During the ground
  // phase, the paw moves backwards exactly as fast as the body advances.
  function leg(c,isHind,far,r) {
    const {pace,step,bob}=r;
    const u=((step+(far!==isHind?PI:0))%tau+tau)%tau;
    const air=u>PI;
    const elevation=air ? sin(u)**2 : 0;
    const dx=pace*(air ? 28*cos(u) : 28-56*u/PI);
    const lift=elevation*pace;
    const base=isHind?-42:33;
    const x=base+(far?11:-8)*(1-.7*pace);
    const y=-54+bob;
    const liftPaw=!far&&!isHind?r.wave:0;
    const px=x+dx+(isHind?-3:3)+(isHind?-23:37)*r.bound+liftPaw*(21+6*sin(11*r.t));
    const py=-8-13*lift-13*r.bound-(far?3:0)-liftPaw*(29+9*cos(11*r.t));
    const bend=dx*.41+lift*6;
    const knee=x+bend+(isHind?13:-7)+(isHind?-14:22)*r.bound;
    const ky=y+(isHind?16:21)-lift*4;
    const hock=x+dx*.76-12-lift*4;
    const hy=py-15-lift*2;
    const outline=isHind ?
      `M${x-17} ${y-13} Q${x-24} ${y+2} ${x-14} ${y+13-lift*6}
       Q${hock-8} ${hy-6} ${hock-7} ${hy} Q${hock-6} ${hy+6} ${px-7.5} ${py+4}
       Q${px-7} ${py+8} ${px-3} ${py+8} L${px+10} ${py+8}
       Q${px+18} ${py+7} ${px+13} ${py+1}
       Q${px+11} ${py-2} ${px+6} ${py-2}
       L${hock+7} ${hy+4} Q${knee+19} ${ky+11} ${knee+6} ${ky-12}` :
      `M${x-13} ${y-8} Q${knee-11} ${ky-6} ${knee-8} ${ky+3}
       L${px-7} ${py+2} Q${px-7} ${py+8} ${px-3} ${py+8} L${px+11} ${py+8}
       Q${px+17} ${py+8} ${px+14} ${py+2} Q${px+12} ${py-2} ${px+7} ${py-2}
       Q${knee+9} ${ky+5} ${x+13} ${y} Q${x+8} ${y-20} ${x-13} ${y-8}Z`;
    const leg=new Path2D(outline+(isHind?`Q${x+7} ${y-24} ${x-17} ${y-13}Z`:''));
    draw(c,leg,far?'#c5afd1':grad(c,x,y-17,x+5,py,'#fff5ed','#f6e8ed','#d5bedb'));
    c.save();c.clip(leg);
    draw(c,new Path2D(`M${x-58} ${y-14} Q${x-6} ${y-8} ${x-11} ${y+8} L${x-5} ${y+4}
      Q${knee-8} ${ky+2} ${px-3} ${py+1} L${px+4} ${py+6} L${px-38} ${py+12}Z`),
      far?'#74578e7a':'#ab8fb84d');
    if(isHind&&!far){
      draw(c,new Path2D(`M${x-10} ${y-7} Q${knee+3} ${ky-22} ${knee+1} ${ky-9}
        L${knee-4} ${ky-12} L${knee-3} ${ky-9}Z`),'#fffdf5');
    }
    // Chocolate socks and two tiny toes, with warm white paw tips.
    begin(c,px,py);
    draw(c,'M-40-13 Q-11-8-4-13 L-1-10 L4-14 L6-11 L35-13 L37 15 L-33 16Z',
      grad(c,-5,-14,2,7,'#67354b','#3e203b'));
    draw(c,'M-7 9 Q-5 .5 2 .3 Q8-2 12 .2 L20 2 L19 12Z',far?'#b49abd':cream);
    draw(c,'M3.3 8 Q3.3 4 5 3.5 M9 8 Q9 4.2 10.2 4.1',null,'#734057',1.26);
    c.restore();c.restore();
    draw(c,new Path2D(outline),null,ink,1.82);
  }

  function torso(c,r) {
    const sleeping='M-81-33 C-89-55-72-90-40-93 L-45-96 Q-31-98-18-91 Q29-93 55-39 Q68-14 40-7 Q-35 2-67-11Z';
    const standing=new Path2D(`M${-67+5.6*r.pace}-67 C-60-83-43-88-23-85 Q-31-88-33-90 Q-13-84 6-88 L27-98 Q66-89 66-53 Q66-27 30-28 Q-7-21-26-31 Q-56-26-60-60Z`);
    const fur=r.sleep?sleeping:standing;
    draw(c,fur,grad(c,-10,-87,-6,-27,'#fffcec','#fff3ed','#e6d4e8','#ab8bb7'));
    c.save();c.clip(path(fur));
    draw(c,'M-69-62 Q-27-43 4-58 L-3-63 Q12-61 20-67 L50-79 L74-23 L-48-15Z','#b599c462');
    draw(c,'M-59-75 Q-37-92-9-75 L-18-74 L-12-71 L-34-72 L-27-69 Q-39-69-59-75Z','#fffdf2');
    draw(c,'M-13-80 Q-5-81 4-84 L-1-80 L14-84 L0-75Z','#f0d9e8');
    c.restore();
    draw(c,fur,null,ink,2.1);
  }

  function bib(c,r) {
    // Layer the chest ruff in front of the upper forelegs.
    const chest='M-31-32 C-29-4-38 3-46 6 Q-40 9-36 8 Q-31 16-21 19 L-26 20 Q-16 30 1 31 Q0 37 15 42 Q15 37 21 32 Q31 28 33 16 L37 19 Q42 12 37 7 Q42 10 46 8 Q36 1 32-32Z';
    draw(c,chest,grad(c,1,-17,5,39,'#9b79a5','#ebe0ed','#fff7ef','#d6bdd8'),ink,1.9);
    draw(c,'M-43 4 Q-23 4-18 17 L-26 15 Q-17 26-9 24 L-12 21 Q-4 28 3 28 Q-3 15-3 7 L-16-3Z','#af89b655');
    draw(c,'M5 23 Q9 34 14 35 Q21 19 29 20 Q26 20 24 26 Q35 18 32 9 Q36 13 36 11 L34 0 L6-6Z','#fffef4');
    const band='M-35-16 Q-9 3 15-1 Q33-3 36-11 L34 4 Q28 13 7 11 Q-19 10-35-5Z';
    draw(c,band,grad(c,-30,-7,31,10,'#901337','#ef2931','#ff5740','#b82045'),ink,1.85);
    draw(c,'M-34-8 Q-11 9 10 7 Q28 7 34 1',null,'#ffd44a',2.2);
    draw(c,'M-29-9 Q-17-1-8 0',null,'#ffb16c',1.45);
    const swing=.17*sin(3.43*r.t)+.38*r.pace*sin(r.step-.6);
    begin(c,14,7,swing);
    draw(c,'M-3-1 Q-6 7 0 7 Q5 7 3-1Z',gold,ink,1.5);
    c.translate(0,14);
    const bell='M-11 0 A11 11 0 1 1 11 0 A11 11 0 1 1-11 0Z';
    draw(c,bell,grad(c,-4,-10,2,12,'#fff9b0','#ffbd3c','#e4801c','#fca03b'),ink,1.9);
    draw(c,'M-11-2 Q0 .6 11-2',null,'#b14b20',2.3);
    draw(c,'M-10-.6 Q-1 2.8 10-.4',null,'#fff1a1',2.1);
    oval(c,1,4,2.4,2.4,ink);
    draw(c,'M1 4 L1 10',null,ink,2.02);
    oval(c,-4.6,-5.7,3,1.67,'#fffef1',-.48);
    c.restore();
  }

  function bow(c,r) {
    const shake=sin(2.78*r.t);
    const flutter=.07*shake+.13*r.pace*cos(r.step*2.03);
    begin(c,-42,-23,-.12+flutter,.94);
    begin(c,0,0,flutter-.4*r.pace);
    draw(c,'M-5-2 C-13 9-28 3-38 18 L-29 17 L-32 25 Q-15 26-1 6Z',
      grad(c,-30,10,-10,21,'#b01f3c','#ef3935','#a72443'),ink,1.95);
    draw(c,'M-32 21 Q-18 19-9 10',null,'#ffc075',1.73);
    draw(c,'M-3 2 Q-6 19-28 29 L-20 33 L-23 40 Q-6 38 1 19 L3 0Z',
      grad(c,-16,11,-4,36,'#aa203a',red,'#f87845'),ink,1.85);
    draw(c,'M-24 30 L-18 33 L-13 22Z','#ffba66');
    c.restore();
    draw(c,'M-4-4 C-18-21-34-21-34-16 Q-35 8-29 9 Q-19 12-3 2Z',
      grad(c,-11,-16,-19,8,'#ff8154','#ee302f','#b21c42'),ink,1.95);
    draw(c,'M-31-13 Q-20-10-10 0 Q-20-7-28-4Z','#a51a37');
    draw(c,'M-30 6 Q-23-2-9 2 Q-25 11-30 6Z','#791a39');
    draw(c,'M-7 0 C-11-12-8-28-1-27 Q8-27 12-19 Q13-11 2 3Z',
      grad(c,-4,-24,8,-2,'#ff7241','#f43032','#a9203e'),ink,1.95);
    draw(c,'M-1 0 Q3-6 4-20 Q9-8-1 0Z','#ad193d');
    draw(c,'M-6-10 Q-6-23-1-25 L-3-19Z M-31-15 Q-17-16-12-7 Q-24-14-31-15Z','#ffce7e');
    for(let i=0;i<5;i++){
      draw(c,'M0 1 C-7-5-4-10 0-9 C4-10 7-5 0 1Z',i%2?'#f78336':'#ffd765',ink,1.25);
      c.rotate(tau/5);
    }
    oval(c,0,0,3.8,3.8,'#ba1738');
    oval(c,-1,-1.45,1.24,1.17,'#fff7e2');
    c.restore();
  }

  function foxEar(c,r,side) {
    const far=side>0;
    const u=(r.t+(far ? .1 : 0))%7.5;
    const twitch=.29*pulse(u,1.2,.09)-.12*pulse(u,1.33,.1)+.14*pulse(u,1.46,.1)
      +(far ? .09 : .24)*pulse(u,5.25,.18);
    const drop=r.sleep ? .68-(far?.25:.84)*(r.rouse||0) : r.mood==='annoyed' ? .67 : r.mood==='surprised' ? -.17 :
      r.mood==='happy' ? .08 : r.mood==='smug' ? (far ? .29 : .035) : 0;
    const angle=-drop-(r.sleep ? .24 : 1)*twitch+r.pace*side*.17+.042*sin(2.8*r.t+side);
    begin(c,far?27:-23,-26,0,far ? -.86 : 1,far ? .96 : 1);
    c.rotate(angle);
    const ear='M-17 15 Q-35-15-23-56 Q-22-60-19-58 Q6-45 21-4 Q10 9-17 15Z';
    draw(c,ear,grad(c,-25,-35,-5,-4,cream,'#f0dce5','#c6aed3'));
    c.save();c.clip(path(ear));
    draw(c,'M-32-24 L-26-30 L-22-37 L-19-32 L-13-38 L-14-31 Q-3-37 12-20 L-2-66 L-30-68Z',
      r.seaFriend?grad(c,-20,-55,-10,-32,'#3f176c','#942eab','#ffa3ef'):grad(c,-20,-55,-10,-32,'#311c36','#582d44','#92505d'));
    draw(c,'M-26-35 Q-23-52-21-55 Q-13-53-5-43 Q-19-53-19-49Z','#c27d73');
    draw(c,'M-16 7 Q-26-20-17-44 Q-4-35 9-5 L-7 4Z',
      grad(c,-17,-43,-4,-8,'#9e3252','#e7646b','#ffb18e'),'#7d3854',1.4);
    draw(c,'M-19-39 Q-9-30-7-22 L-11-27 L-8-18 L-18-30Z','#af3356');
    draw(c,'M-27-6 L-24-9 L-27-18 L-19-13 L-20-24 L-13-16 L-12-22 L-7-13 L-6-17 L4-6 L1 6Z',
      '#ffe3d4','#9d6278',1.18);
    draw(c,'M-26-11 L-15-6 L-18-17 L-12-10 L-11-15 L-5-7 L-1-9 L0 1 L-19-1Z',cream);
    c.restore();
    draw(c,ear,null,ink,2.35);
    c.restore();
  }

  function blink(t) {
    const u=t%12;
    for(const beat of [2.26,5.64,5.93,9.78]){
      const dt=u-beat;
      if(dt>-.08&&dt<.125)return .5+.5*cos(PI*dt/(dt<0 ? .08 : .125));
    }
    return 0;
  }
  function eye(c,r,side) {
    const {mood,t,sleep}=r;
    const far=side>0, wide=mood==='surprised', smug=mood==='smug', cross=mood==='annoyed';
    const shut=sleep?1:blink(t);
    const opening=(wide ? 1.14 : cross ? .59 : smug ? .68 : 1)*(1-shut);
    const y=8-opening*18.6;
    const a=smug ? (far ? .13 : -.13) : cross ? .21 : 0;
    begin(c,far?34:-5,far?1.9:3.1,0,far ? -.79 : 1,far ? .97 : 1);
    c.rotate(a);
    const lid=`M-11.2 ${3-opening*5} Q-8 ${y-3.1} .2 ${y} Q8 ${y} 11.6 ${4-opening}`;
    if(shut<.985){
      const shape=new Path2D(lid+` Q8 10-1 10.1 Q-10.2 10.6-11.2 ${3-opening*5}Z`);
      draw(c,shape,'#fffdf9',dark,1.08);
      c.save();c.clip(shape);
      const glance=1.5*pulse(t%7.5,1.22,.19)-1.9*pulse(t%7.5,5.27,.23);
      c.translate((far?-.18:1.75)-side*glance,.5);
      const m=wide ? .78 : 1;
      c.scale(m,m);
      oval(c,0,0,8.35,10.64,'#3b1a2e');
      oval(c,0,.24,7,9.16,grad(c,0,-8,0,9,'#421933','#8b2530','#ec682b','#ffdd59'));
      draw(c,'M-6 2.4 Q-4.9 9 0 9 Q5 8.6 6 3 Q3.8 7.3 0 6.7 Q-4 6.9-6 2.4Z','#ffe779');
      oval(c,0,-1.7,wide?2.45:3.45+.13*sin(t*2.7),7.65,dark);
      draw(c,'M-3.6-1 Q-.8 4 0 7 Q.9 4 3.5-.5 L0-5.8Z',dark);
      c.scale(-side,1);
      const size=2.46+.18*sin(3.21*t);
      oval(c,-3.15,-3.03,size,size,'#fffef9');
      oval(c,4.6,.18,.98,.98,'#ffecbe');
      draw(c,'M3.3 2.4 L3.7 4.3 L5.3 4.7 L3.7 5.2 L3.3 7 L2.8 5.2 L.9 4.7 L2.8 4.3Z','#fffeea');
      c.restore();
    }
    if (sleep) {
      draw(c,'M-15 0 Q-7 7 11 2 Q-6 14-15 0Z M-15 4 Q-11 5-6 6 L-9 7Z',dark);
    } else {
      draw(c,new Path2D(lid+` Q8 ${y-2.6} 1 ${y-2.9} Q-4 ${y-4}-10 ${y+1}
        Q-13 ${y+2}-16 ${y-.6} Q-15 ${y+3.1}-13 ${y+4}
        L-16 ${y+2.9} Q-15 ${2-opening*4}-11.2 ${3-opening*5}Z`),dark);
      draw(c,new Path2D(`M-12 ${y+2} Q-14 ${y} -13 ${y-3} Q-11 ${y+1}-8 ${y+.8}Z`),dark);
    }
    c.translate(-.4,wide?-19:cross?-12:-16);
    c.rotate(cross ? .29 : smug ? .02 : .04);
    draw(c,'M-8 1 Q-3-3 5-1 Q9 .1 7 2 Q2 .2-8 1Z',cross?'#61304b':'#b17f90');
    c.restore();
  }

  function muzzle(c,r) {
    const {mood,t}=r;
    begin(c,24,16);
    // Warm white muzzle, upturned nose and tiny fangs.
    draw(c,'M-26 7 Q-21-3-5-5 Q2-9 8-7 Q21-7 21 5 Q25 15 11 21 Q-6 28-23 16Z',
      grad(c,0,-6,0,20,'#fff8f1','#fffdf2','#f8e0de'));
    draw(c,'M-5-3 Q-4-7 3-6 Q11-7 12-3 Q12 1 4 5 Q-5 2-5-3Z',dark,ink,1.02);
    draw(c,'M-3-3 Q-1-6 5-4 Q1-3-.2-2Z','#cea6b3');
    draw(c,'M4 4 L4 8',null,ink,1.6);
    if(mood==='happy'){
      begin(c,1,7,0,1,.97+.05*sin(10.3*t));
      draw(c,'M-12-2 Q-6 2 2 0 Q7-.8 10-2 Q7 9 0 12 Q-8 12-12-2Z','#842642',dark,1.7);
      draw(c,'M-8 .4 Q-6 3-5 4 L-3 1Z M5 1 L6 3 L8 0Z',cream);
      draw(c,'M-7 7 Q-6 4 0 5 Q6 4 6 7 Q4 14-.7 14 Q-6 14-7 7Z','#ff8991','#9d3b55',1.25);
      draw(c,'M0 5.3 Q1 7 0 10 Q-.8 8 0 5.3Z','#c84f67');
      c.restore();
    } else if (mood==='surprised'){
      oval(c,3,11,4.7,5.1,dark);
      oval(c,3,13.3,3,1.85,'#f77d84');
    } else if (mood==='annoyed') {
      draw(c,'M-8 11 Q-3 6 4 8 Q9 8 12 11',null,dark,1.83);
      draw(c,'M-5 9 Q-5 12-2 13 L0 8Z',cream,dark,1.01);
    } else {
      const curve=mood==='smug'?'M-14 3 Q-6 14 4 7 Q11 11 15 5 M-12 5 L-14 4':'M-9 6 Q-5 12 4 7 Q11 11 14 6';
      draw(c,curve,null,dark,mood==='smug'?2.08:1.78);
      if(mood==='smug')draw(c,'M-8 8 Q-7 11-5 12 L-3 9Z',cream,ink,1);
    }
    c.restore();
  }

  function head(c,r) {
    foxEar(c,r,1);
    foxEar(c,r,-1);
    const face='M-47-2 C-49-33-19-47 8-43 Q31-43 44-27 Q51-17 49-4 Q50 3 57 4 L53 6 Q56 11 63 13 Q56 17 51 18 Q57 22 60 22 Q55 29 40 30 Q31 41 17 42 Q-3 43-27 34 Q-50 37-58 26 Q-51 26-46 22 Q-59 21-66 11 Q-54 15-48 7 Q-53 8-59 3 Q-51 3-47-2Z';
    draw(c,face,grad(c,0,-42,7,43,'#fffcef','#fff6eb','#f6e5e9','#d6b8d5'));
    c.save();c.clip(path(face));
    draw(c,'M-51-26 Q-49-8-27-15 Q-41-4-42 6 Q-34 2-27 5 Q-41 19-25 28 L-31 27 Q-4 40 8 31 L29 37 L25 51 L-74 32Z','#aa8bb775');
    draw(c,'M44-32 Q46-9 39-8 Q49-7 49 1 L46 1 Q47 5 54 11 L47 9 L45 31 L69 25 L66-22Z','#b18fba66');
    draw(c,'M-58 16 Q-39 19-20 11 Q-1 12 11 21 L8 40 Q-23 38-42 27 Q-42 29-40 31 Q-49 32-52 28 L-39 21 Q-49 22-58 16Z','#fffaf0');
    draw(c,'M26 27 Q40 12 58 14 Q54 19 47 20 Q51 23 55 23 L42 28 L44 29 Q35 34 31 34Z',cream);
    draw(c,'M-36-14 Q-18-45 19-36 L12-32 L20-27 L8-29 L12-24 Q3-26-10-24 Q-6-27-3-30 Q-21-28-36-14Z','#fffef6');
    // Blush and twin vermilion stripes echo Kohaku's human form.
    for(const side of [-1,1]) {
      begin(c,side<0?-14:42,15,0,side<0?1:.7,.54);
      const blush=c.createRadialGradient(0,0,1,0,0,17);
      blush.addColorStop(0,'#ff8b7b');
      blush.addColorStop(1,'#ff907700');
      oval(c,0,0,17,17,blush);
      c.restore();
    }
    draw(c,'M-43 5 Q-33 10-21 10 Q-25 16-39 14Z M-37 16 Q-24 18-21 17 Q-28 24-37 20Z M51 3 Q49 7 44 8 Q48 12 55 7Z M55 11 Q49 13 44 13 Q47 17 56 15Z','#ed403e');
    oval(c,-13.8,14.7,2.2,1.15,'#fff9e6');
    oval(c,40.5,12.9,1.41,.84,'#fff9e6');
    c.restore();
    draw(c,face,null,ink,2.23);
    // A little windblown tuft between the ears.
    const tip=sin(r.t*2.94)*1.6+r.pace*sin(r.step)*1.35;
    draw(c,new Path2D(`M-28-33 Q-32-37 ${-29+tip}-41 Q-25-37-15-39
      Q-21-43 ${-18+tip}-48 Q-12-43-4-44 Q5-46 10-42`),cream,ink,1.96);
    draw(c,'M-17-40 Q-11-40-7-39 Q-14-36-18-35 L-16-37 L-24-36Z','#f0d7e2');
    // Shrine flame.
    draw(c,'M14-36 Q15-28 21-24 Q19-21 14-15 Q11-20 7-24 Q13-28 14-36Z M4-27 Q4-20 11-16 Q3-18 2-21Z M24-28 Q24-21 17-17 Q25-18 26-23Z',red);
    draw(c,'M14-28 L16-24 L14-20 L11-24Z','#ffd15e');
    eye(c,r,-1);
    eye(c,r,1);
    c.save();c.clip(path(face));muzzle(c,r);c.restore();
    draw(c,'M60 22 Q55 29 40 30 Q31 41 17 42',null,ink,2.23);
    bow(c,r);
  }

  function sleepingTail(c,r) {
    // Kohaku nestles her nose into the soft underside of her third tail.
    const tip=2.8*sin(1.7*r.t-.5);
    const plume=new Path2D(`M-74-58 Q-73-37-38-33 Q-21-26 8-24
      Q49-18 83 ${-29+tip} Q79 ${-28+tip} 73 ${-32+tip}
      Q95 ${-32+tip} 100 ${-59+tip}
      Q117 ${-27+tip} 89-11 Q93-8 100-13 Q89-1 48-2
      Q33 1 4-2 Q-42 2-61-13 Q-61-8-56-6 Q-89-12-92-51
      Q-89-45-84-43 Q-85-56-74-58Z`);
    draw(c,plume,grad(c,0,-36,0,-1,'#fff9e8','#f5e4ed','#d5b9d1'));
    c.save();c.clip(plume);
    draw(c,'M-96-25 Q-57-19-40-18 L-54-21 Q-34-16 8-11 L2-16 Q23-10 64-9 L61 10 L-92 10Z','#9a7cac63');
    draw(c,'M-72-38 Q-50-23-21-19 L-34-19 L-26-15 Q-59-22-72-38Z',cream);
    draw(c,'M116-72 L32-38 L32-23 L43-19 Q36-13 28-14 Q40-10 46-13 L38-6 L50-10 Q49-6 44-1 L122 9Z',
        grad(c,95,-56,98,-2,'#ffb35e','#fd493d','#e52940','#a8244c'));
    draw(c,new Path2D(`M32-27 Q91-21 100 ${-57+tip} Q103-21 67-18 Q69-20 73-21 Q55-18 32-27Z`),'#ffd78d');
    draw(c,'M86-19 Q92-22 95-28',null,'#ffc794',1.8);
    c.restore();
    draw(c,plume,null,ink,2.1);
  }

  function rig(t,o) {
    const mood=o.mood??'neutral',sleep=mood==='sleep';
    const pace=sleep?0:clamp(o.walk??0,0,1);
    const step=o.step??t*8;
    const breath=sin(t*(sleep?1.86:2.68));
    const bow=clamp(o.crouch||0,0,1),bob=(1-pace)*breath*1.35+3.75*pace*cos(step*2)+11*bow;
    const nod=(sleep ? .017 : .033)*sin(t*2.08-.3);
    const angle=(o.tilt??0)+nod+(sleep ? -.08 : .04*pace*sin(2*step));
    const rouse=o.rouse||0;
    const hx=sleep ? 32+14*rouse : 46+pace*6+.85*sin(1.43*t);
    const hy=sleep ? -52+breath*1.17-42*rouse : -101+bob*.83+pace*5;
    return {t,mood,sleep,pace,step,breath,bob,hx,hy:hy+12*bow,angle,rouse,bound:o.bound||0,seaFriend:o.seaFriend,wave:o.wave||0};
  }
  function drawFox(ctx,x,y,s,t,o={}) {
    const r=rig(t,o), dir=o.dir<0?-1:1;
    const {hx,hy,angle,pace,sleep}=r;
    const point=(u,v)=>[x+dir*s*(hx+u*cos(angle)-v*sin(angle)),y+s*(hy+v*cos(angle)+u*sin(angle))];
    const points={head:point(0,0),nose:point(27,15),mouth:point(27,24),feet:[x,y]};
    if(o.measure)return points;
    const c=ctx;
    begin(c,x,y,0,s*dir,s);
    c.lineJoin=c.lineCap='round';
    if(o.shadow!==false){
      oval(c,-24,0,145,13,'#6e224b1a');
      oval(c,-14,0,105,9.3,'#70234827');
      oval(c,0,.7,78,6.6,'#501f4038');
    }
    begin(c,0,r.bob);
    if(!sleep)tail(c,2,r);
    tail(c,1,r);tail(c,0,r);
    c.restore();
    if(!sleep){
      leg(c,true,true,r);leg(c,false,true,r);
    }
    begin(c,0,r.bob);
    torso(c,r);
    c.restore();
    if(!sleep){
      leg(c,true,false,r);leg(c,false,false,r);
      begin(c,36+pace*5,-69+r.bob,.026*sin(2.4*t));
      bib(c,r);
      c.restore();
    }
    begin(c,hx,hy,angle);
    head(c,r);
    c.restore();
    if(sleep)sleepingTail(c,r);
    c.restore();
    return points;
  }
  globalThis.drawFox=drawFox;
})();

