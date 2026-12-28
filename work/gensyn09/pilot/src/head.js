/* Kohaku's head. Fixed line art is cached separately from live paths.
   Pass the same seconds, head transform and options to both layers. The caller
   places the neck. lookX/Y are local [-1,1], tilt is clockwise in radians.
   wind and explicit blink are [0,1]. Leave blink unset for natural blinks. */
;(function () {
  'use strict';
  const ink = '#46233b', dark = '#371c32', cream = '#fff5eb',
        gold = '#ffbd46', red = '#ef3c35';
  const {sin, cos, PI, exp} = Math;
  const tau = 2 * PI;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const mix = (a,b,f) => a+(b-a)*f;
  const paths = new Map();

  // String literals are reusable. Animated shapes are passed as uncached Path2D.
  function path(d) {
    if (typeof d !== 'string') return d;
    if (!paths.has(d)) paths.set(d, new Path2D(d));
    return paths.get(d);
  }
  function draw(c,d,fill,stroke,width=1.6){
    const p = path(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.lineWidth=width; c.strokeStyle=stroke; c.stroke(p); }
  }
  function oval(c,x,y,rx,ry,col,angle=0) {
    const shape = new Path2D();
    shape.ellipse(x,y,rx,ry,angle,0,tau);
    c.fillStyle=col;
    c.fill(shape);
  }
  function stops(g,a) {
    for(let i=0;i<a.length;i++) g.addColorStop(i/(a.length-1),a[i]);
    return g;
  }
  function grad(c,x,y,X,Y,...a) {
    return stops(c.createLinearGradient(x,y,X,Y),a);
  }
  function pulse(t,m,w) {
    const d = (t-m)/w;
    return exp(-d*d);
  }

  // The longest locks trail the wind. Individual tips have different periods
  // and a little delay, so they open up and overlap on the return stroke.
  function drawHairBack(c,t,o={}) {
    c.save();
    if(o.tie){
      const f=clamp(o.tie,0,1);
      c.translate(-30*f,1);c.rotate(.19*f);c.scale(1-.39*f,1-.23*f)
    }
    c.lineJoin=c.lineCap='round';
    const wind = clamp(o.wind ?? .3,0,1);
    const lean = sin(clamp(o.tilt??0,-.55,.55));
    const a=sin(t*1.73)*(.9+wind*3.1)+sin(t*2.35)*1.5 + lean*12;
    const b=sin(t*1.73-.85)*(2.2+wind*4)+sin(t*2.31-1)*2 + lean*21;
    const f=sin(t*1.73-1.6)*(3+wind*8)+sin(t*2.29-1.6)*2.5;
    const v=-wind*18+f + lean*69;
    const x=-49-wind*9+b;
    const y=151-wind*16+f*.42;
    const paint=grad(c,0,4,-21,184,'#795887','#a084b3','#e5c7e4','#fff4d8');
    const silhouette = new Path2D(`M-39-21 Q-24-54 32-37 C64-18 46 15 52 49
      C${61+a} 82 ${75+b} 78 ${58+b} 112 Q${58+b} 101 ${52+b} 96
      C${64+b} 132 ${50+v} 157 ${24+v} 162 Q${36+v} 151 ${32+v} 133
      Q${23+v} 173 ${-10+v} 177 Q${7+v} 171 ${7+v} 145
      C${-8+v} 174 ${-23+v} 163 ${-38+v} 169 Q${-18+v} 159 ${-22+v} 136
      C${-50+v} 176 ${-90+v} 175 ${-93+v} ${y-6}
      Q${-81+v} ${y+4} ${-64+v} ${y-7}
      C${-78+v} ${y-5} ${-99+v} ${y-4} ${-104+v} ${y-28}
      C${-86+v} ${y-10} ${x-13} 106 ${x-17} 87
      Q${x-21} 67 ${x-16} 59 Q${x-22} 65 ${x-25} 78
      C${x-30} 53 -60 43 -53 28 Q-58-9-39-21Z`);
    draw(c,silhouette,paint);
    c.save();
    c.clip(silhouette);
    draw(c,new Path2D(`M-34-4 C-38 49 ${x-10} 69 ${x-5} 89
      Q${x-2} 123 ${-70+v} ${y-16}
      Q${-60+v} ${y-24} ${-57+v} ${y-18}
      Q${-85+v} ${y+3} ${-101+v} ${y-24}
      Q${-82+v} ${y-9} ${-72+v} ${y-30}
      C${x+2} 91 ${x-35} 86 -52 28 L-57 43 Q-57 26 -49 21 Z`),
      grad(c,-49,48,-55,142,'#c7b1d0','#f4e3e7','#fff6e6'));
    draw(c,new Path2D(`M-44 27 C${x-28} 92 ${x+37} 118 ${-65+v} ${y-7}
      Q${-46+v} ${y-14} ${-40+v} ${y-28} M${x-16} 58 Q${x-10} 45 -53 38`),
      null,'#806292',1);
    draw(c,new Path2D(`M${-90+v} ${y-2} C${-79+v} ${y+4} ${-52+v} ${y+1} ${-39+v} ${y-20}
      Q${-58+v} ${y+34} ${-90+v} ${y-2}Z M32-11 Q61-8 49 37
      Q${47+a} 61 ${61+b} 72 Q${66+b} 82 ${60+b} 94
      C${47+b} 67 39 85 32-11Z`),'#f4e3ed');
    draw(c,new Path2D(`M35 64 C${37+a} 86 ${62+b} 111 ${28+v} 162
      Q${52+b} 121 35 64Z M8 112 Q${28+v} 154 ${-3+v} 179
      Q${38+v} 160 ${35+b} 101 Q${32+v} 135 ${20+v} 138Z
      M${-19+b} 106 Q${-9+v} 135 ${-50+v} 159 Q${-14+v} 145 ${-19+b} 106Z`),'#a48ab988');
    draw(c,new Path2D(`M${x-13} 72 Q${x-8} 96 ${x-16} 108
      Q${x-13} 90 ${x-19} 79Z M${-68+v} ${y+3} Q${-37+v} 144 ${-32+v} 121
      Q${-35+v} 148 ${-68+v} ${y+3}Z M${61+b} 77 Q${62+b} 90 ${57+b} 94
      L${56+b} 84Z`),'#fffdf3');
    c.restore();
    draw(c,silhouette,null,ink,1.9);
    // Free strands outside the larger locks.
    draw(c,new Path2D(`M-51 26 C${x-45} 78 ${x+11} 101 ${-72+v} ${y-34}
       C${x+6} 105 ${x-39} 74 -51 26Z M${x+5} 84 C${-37+v} 153 ${-39+v} 174 ${-86+v} 181
       C${-41+v} 177 ${-31+v} 149 ${x+5} 84Z`),'#88709c');
    c.restore();
  }

  // The outer ear tips follow the base with a quick damped flick.
  function ear(c,t,side,mood,wind,listen=0) {
    const far=side>0;
    const u=(t+(far ? .17 : 0))%9.4;
    const twitch=.22*pulse(u,1.56,.075)-.09*pulse(u,1.68,.105)
      +.15*pulse(u,1.87,.08)+(far ? .08 : .29)*pulse(u,6.43,.15)-.07*pulse(u,6.64,.12);
    const droop=mood==='sad' ? .59 : mood==='sleep' ? .53 : mood==='annoyed' ? .44 :
      mood==='surprised' ? -.16 : mood==='curious' ? (far ? -.1 : .28) :
      mood==='wink' ? (far ? .2 : 0) : mood==='laugh' ? .18 : 0;
    c.save();
    c.translate(far?28:-26,-34);
    c.scale(far ? -.84 : 1,far ? .97 : 1);
    c.rotate(-droop-twitch*(mood==='sleep' ? .17 : 1)+.022*sin(t*2+side)+side*wind*.034*sin(t*3)
      +listen*(far?.18:-.37));
    const earPath = 'M-15 17 C-30 6-37-23-27-62 Q-25-67-22-65 C-9-58 18-27 21-4 Q8 18-15 17Z';
    draw(c,earPath,grad(c,-24,-44,8,-2,'#fff0e3',cream,'#d7c5dc','#a487b0'),ink,2.1);
    c.save();
    c.clip(path(earPath));
    draw(c,'M-40-29 L-29-43 L-28-34 L-24-42 L-21-38 L-20-45 Q-8-44 0-33 L-1-40 L13-28 L-12-72 L-32-72Z',
      grad(c,-28,-64,-11,-34,'#301e38','#513046','#92505d'));
    draw(c,'M-30-31 Q-27-57-23-62 Q-15-58-7-46 Q-18-56-22-57Z','#d58e76');
    draw(c,'M-34-25 Q-25-36-15-43 Q-28-36-25-40 Q-36-32-34-25Z','#fff7cc');
    draw(c,'M-16 7 C-26-8-26-37-21-49 Q-9-43 7-6 Q4 4-16 7Z',
      grad(c,-16,-47,-14,-2,'#842d47','#e65d64','#ffb18e'), '#874454',1.25);
    draw(c,'M-21-46 Q-10-30-5-17 L-12-25 L-9-18 L-18-27 L-17-21 L-21-30 Q-24-32-21-46Z','#b63955');
    draw(c,'M-24-28 Q-21-19-17-16 L-18-22 L-11-15 L-14-23 Q-5-15-2-4 L-3 5 L-19 6 Q-21-1-29-6 L-24-7 Q-29-10-30-18 L-23-13Z',
      '#ffe1dc','#a97a8c',1);
    draw(c,'M-28-13 L-20-8 L-21-20 L-17-11 L-15-14 L-9-8 L-10-14 L-5-7 L-9 0 L-21-1Z','#fff8ee');
    draw(c,'M-28-32 Q-32-16-26-6 L-31-12 Q-35-23-28-32Z','#fff8ee');
    c.restore();
    draw(c,earPath,null,ink,1.8);
    c.restore();
  }

  function blinkAmount(t) {
    // Unequally spaced single and double blinks. Lids reopen more slowly.
    const u=t%17.9;
    for(const beat of [2.77,6.12,6.41,10.66,13.85,16.19]) {
      const dt=u-beat;
      if (dt>-.093&&dt<.139) return .5+.5*cos(PI*dt/(dt<0?.093:.139));
    }
    return 0;
  }
  function eye(c,t,side,o,mood) {
    const far=side>0, happy=mood==='laugh', wink=mood==='wink'&&!far;
    const surprised=mood==='surprised', annoyed=mood==='annoyed';
    const sleepy=mood==='sleep', smug=mood==='smug';
    const joyful=happy || wink;
    const shut = sleepy||joyful ? 1 : clamp(o.blink??blinkAmount(t),0,1);
    const arch = joyful ? -1.12 : .82;
    // A quick glance and a softer return between longer holds.
    const glance=.17*(pulse(t%8.7,2.2,.19)-pulse(t%8.7,6.6,.24));
    const gazeX=clamp((o.lookX??0)+glance,-1,1);
    const gazeY=clamp(o.lookY??0,-1,1);
    const aperture=surprised ? 1.21 : annoyed ? .63 : smug ? .68 :
      mood==='happy' ? .86 : mood==='neutral' ? .88 : .95;
    const open=aperture+.012*sin(2.17*t)-gazeY*.041;
    const top=7-14*open;
    const inner=mix(3.9,3.8,shut);
    const upperIn=mix(top-.15,3.8+arch*5.2,shut);
    const upperOut=mix(top-2.6,1.3+arch*5.2,shut);
    const outer=mix(-1.85,1.2,shut);
    const lowerIn=mix(10.3,upperIn,shut);
    const lowerOut=mix(9.8,upperOut,shut);
    const lashWidth=mix(3.4,2.4,shut);
    const lid=`M-12.4 ${outer} C-7.9 ${upperOut} 5.2 ${upperIn} 11.8 ${inner}`;
    const browTilt = annoyed ? .43 : mood==='sad' ? -.32 : mood==='curious' ? (far ? .17 : -.23) :
      smug ? (far ? .24 : -.13) : mood==='wink' ? .16 : .055;
    const browLift=surprised ? -3 : annoyed ? 2 : smug ? (far ? 1.5 : -1) :
      mood==='curious' ? (far ? 1.6 : -2) : mood==='sad' ? 1 : 0;
    c.save();
    const front=o.front||0;
    c.translate(mix(far?27.7:-7,side*18,front),6+(far?.1:0));
    c.scale(far?-.77-.17*front:1-.06*front,far?.97:1);
    // Warm orbital shadow and a tapered lid crease.
    oval(c,-.2,0,13,9.3,'rgba(182,72,78,.10)',.09);
    draw(c,new Path2D(`M-13 ${upperOut-1.6} Q-8 ${upperOut-6.2} 3 ${upperIn-1}
      Q-7 ${upperOut-4.1}-13 ${upperOut-1.6}Z`),'#c46e68');
    if (shut<.985) {
      const shape = new Path2D(lid+` C8.6 ${lowerIn} -7.3 ${lowerOut} -12.4 ${outer}Z`);
      c.save();
      c.clip(shape);
      draw(c,shape,grad(c,0,-4,0,8,'#b484a5','#fdf8f6','#fffef6'));
      // Amber irises, narrower in perspective on the far side.
      // Tiny, conjugate eye movements are phase-locked with the ear flicks.
      // A fixed gaze near the boundary leaves very little room for them.
      const u=t%9.4;
      const glance=1.5*pulse(u,1.66,.25)-1.4*pulse(u,6.51,.19)+.17*sin(t*4);
      const dx=gazeX*3.65 + glance*(1-Math.abs(gazeX))*(surprised ? .1 : .75);
      c.translate((far ? .16 : 1.36)-side*dx,(surprised ? .6 : 1.1)+gazeY*2.65);
      c.scale((surprised ? .78 : .97)*(far ? 1.08 : 1),surprised ? .78 : .96);
      oval(c,0,0,7.58,8.48,'#491d30');
      oval(c,0,.2,6.51,7.32,grad(c,0,-7,0,8,'#3a1830','#8c2935','#ec692c','#ffe267'));
      draw(c,'M-6.1 1.2 Q-6.2 6.7 0 7.2 Q6.1 6.8 6.2 1.2 Q3.8 5-.1 5.2 Q-4.2 5.1-6.1 1.2Z','#ffde69');
      // Deliberately long, vertical pupils.
      const pupil=surprised?1.8:2.55+.18*sin(t*1.6);
      oval(c,0,-.8,pupil,5.86,'#36172a');
      draw(c,'M-3.1-1.8 Q-.5 3.6 0 5.5 Q.3 3.7 3.1-1.2 L0-5.3Z','#36172a');
      draw(c,'M-5-1.3 Q.4-6.2 5.4-1.9 Q-.3-8-5-4Z','#a45a72');
      // Catchlights stay in world orientation when the eye shape mirrors.
      c.scale(-side,1);
      const glint=1+.09*sin(t*3.4)+.24*pulse(u,1.28,.19);
      oval(c,-3.22,-2.62,2.08*glint,1.97*glint,'#fffefa');
      oval(c,3.99,.23,.88,.79,'#fff1c1');
      draw(c,'M3.3 2 L3.7 3.7 L5.3 4 L3.7 4.4 L3.3 5.8 L2.9 4.4 L1.5 4 L2.9 3.7Z','#fffbe1');
      c.restore();
      draw(c,new Path2D(`M-12.4 ${outer} C-8.3 ${lowerOut-1.8} 1.4 ${lowerIn+.05} 6.7 ${lowerIn-2.5}
        Q-8.6 ${lowerOut+.55}-12.4 ${outer+1.8}Z`),'#8f4950');
      if(shut<.55) draw(c,new Path2D(`M-7.3 ${lowerOut-3.8} l-3.2 .22 l1.98-1.5Z`),'#743946');
    }
    // A thick lid tapers to a point at the tear duct.
    draw(c,new Path2D(lid+` C5.3 ${upperIn-1.8} -6.4 ${upperOut-lashWidth-1.5} -11.2 ${outer-lashWidth}
      Q-14.2 ${outer-lashWidth-.4} -18.3 ${outer-lashWidth-4.6}
      Q-17.35 ${outer-lashWidth-.5} -14.1 ${outer-.3}
      L-17.9 ${outer-1.5} Q-15.5 ${outer+1.7} -11.6 ${outer+2.6}
      Q-10.9 ${outer+2.8} -10.6 ${outer+2}Z`),dark);
    draw(c,new Path2D(`M-11 ${outer-1} q-2.8-2.2-2.9-6.5 q1.7 3.4 4.3 4.9Z`),dark);
    // Eyebrows and soft brow highlight.
    c.translate(-.25,-14.5+browLift+.25*sin(2*t));
    c.rotate(browTilt);
    draw(c,'M-11 1 C-5-4 3-3.1 10-1.3 Q12-.7 11 1.4 C4.5 .4-3-2.9-11 1Z','#7c3e51');
    draw(c,'M-10 1 Q-7-2 0-2.5 Q-4-1.8-10 1Z',ink);
    c.restore();
  }

  function mouth(c,mood,t) {
    c.save();
    c.translate(13,31);
    const line='#8c3842';
    if(mood==='hush'){
      oval(c,0,1,3.8,4.7,'#994751');oval(c,0,3,2.4,1.7,'#fc9690')
    }else if(mood==='pout'){
      draw(c,'M-9 2Q-4 -1 0 1Q4 -2 9 2',null,line,2.1);
      draw(c,'M-2 4H3',null,'#f59685',1.8)
    }else if(mood==='laugh'||mood==='happy'||mood==='wink'){
      const laugh=mood==='laugh';
      c.scale(laugh ? 1.03 : .9,laugh ? 1+.075*sin(t*16) : mood==='wink' ? .58 : .76+.035*sin(t*4.4));
      c.translate(0,laugh?-2:0);
      const smile='M-11-3 Q-4-.4 1-1.8 Q6-1.8 10-3 Q7 9 2 10 Q-5 10-11-3Z';
      draw(c,smile,'#8e2940',ink,1.35);
      c.save();
      c.clip(path(smile));
      oval(c,0,9.6,9,5.9,'#ff7388');
      oval(c,2,5.8,3,1,'#ffacac');
      draw(c,'M-10-3 Q-2-1 10-3 L7 .2 L5 3.8 L4 .6 Q0 1-4 .2 Q-4.4 3-5.7 4 Q-7 2-7.8-.4Z','#fffdf8');
      c.restore();
    } else if (mood==='surprised'||mood==='curious'||mood==='sleep') {
      const big=mood==='surprised';
      c.scale(big ? 1 : .56,big ? 1 : mood==='sleep' ? .39+sin(2.4*t)*.1 : .51);
      draw(c,'M-4 3 C-4-5 6-7 6 2 C6 9-4 9-4 3Z','#923449',line,1.26);
      oval(c,.5,4.6,3,1.66,'#ff8b93');
      oval(c,.3,-1.7,2.4,.84,'#fff2e1');
    } else if (mood==='annoyed'||mood==='sad') {
      c.translate(0,1);
      draw(c,'M-8 2 Q-4-1.5 0-1.8 Q5-2 7 1.3 Q.9-.4-1 .4 Q-3 .3-8 2Z',line);
      if (mood==='annoyed') draw(c,'M-6 .1 Q-6 3.4-3.7 4 L-2-.9Z','#fff',line,.9);
    } else {
      c.rotate(mood==='smug' ? .19 : .035);
      draw(c,'M-10.6-2 Q-8-1-4.1.1 Q-.8 1.6 3 0 Q7-.8 9.2-2.3 Q6 1.3 2 1.8 Q-4 3-10.6-2Z',line);
      if (mood==='smug') {
        draw(c,'M-8-1 Q-3 5 1 4 Q5 4 10-2 Q0 3-8-1Z','#fffaf3',line,.94);
        draw(c,'M-12-2 Q-11-3-9-3',null,line,1);
      }
    }
    c.restore();
    oval(c,14,mood==='laugh'?42:37.5,2.6,.87,'#fff2da',-.08);
  }

  function face(c,t,o,mood) {
    const faceShape='M-39-5 Q-42-49-2-49 C26-49 43-31 42-5 L41 9 Q40 17 38 24 Q35 35 14 49.2 Q10 51.3 6 49.8 C-6 44.6-22 38-31 26 Q-37 18-39-5Z';
    draw(c,faceShape,grad(c,-3,-12,6,47,'#f8b193','#ffdbbe','#ffdfc5','#ffd5b5'),ink,1.8);
    c.save();
    c.clip(path(faceShape));
    draw(c,'M-41 33 L-42-38 L39-38 L41-2 Q30-8 26-18 Q26-14 32-10 Q21-12 17-24 Q14-13 2-9 L5-15 Q-9-9-16-9 L-13-15 Q-27-4-28 15 Q-27 30-3 45Z',
      grad(c,0,-12,0,42,'#e79582','#f3a18e','#ec8a81'));
    // Horizontal bands of warmth across the cheekbones.
    for(const side of [-1,1]) {
      c.save();
      const blush=mood==='wink'||mood==='laugh';
      c.translate(side<0?-13.5:34.5,17.1);
      c.scale(side<0?1:.7,.54);
      const flush=stops(c.createRadialGradient(0,0,1.9,0,0,17),[blush?'#ff756f':'#fc9181','#fc8e817d','#ff937b00']);
      oval(c,0,0,17,17,flush);
      c.scale(1,1.8);
      draw(c,'M-4-1 l-1.6 3 M0-1.5 l-1.4 3.2 M4-1.4 l-1.5 3.1',null,'#e6747380',.85);
      c.restore();
    }
    // Small lacquer-coloured kitsune cheek markings.
    draw(c,'M-29 12 Q-24 17-17.5 19 Q-22 20-29 17Z M-28 19 Q-24 22-18.5 23 Q-21.5 24-25 23Z M41 13 Q38 17 33 19 Q36 19.5 40 17Z M40 18 Q37 22 33.6 23 Q36 24 40 22Z','#dd4644');
    oval(c,-13.7,15.8,1.7,.76,'#fff2dc',-.19);
    oval(c,33.2,15.2,1.24,.65,'#fff4d8',-.07);
    c.restore();
    eye(c,t,-1,o,mood);
    eye(c,t,1,o,mood);
    c.save();c.translate(-13*(o.front||0),0);
    // Nose and reflected light below it.
    draw(c,'M15 13.8 Q16 17.6 18.5 19.7 Q18 22 14.3 22.2 Q12.8 18.8 15 13.8Z','#f4ac8b');
    draw(c,'M17.3 18.7 Q20.2 20.2 15.9 21.3',null,'#b06157',1.17);
    oval(c,15,17.4,1.4,.95,'#fff5dc',.59);
    mouth(c,mood,t);c.restore();
  }

  function fringe(c,t,wind,tilt) {
    const a=sin(t*1.83)*(.52+wind*.77);
    const b=sin(t*1.8-.84)*(.88+wind*1.7) + tilt*4;
    const d=sin(t*1.8-1.53)*(2+wind*4)-wind*3+sin(t*2.52)*.85 + tilt*22;
    // Outer shape includes both side-locks so highlights connect over the crown.
    const crown=new Path2D(`M-53 24 Q-59-5-45-31 C-34-53-4-64 17-54
      Q40-53 48-23 Q53-11 53 7 L50 4
      C${46+a} 24 ${62+b} 36 ${55+d} 55
      Q${54+d} 46 ${51+b} 43
      Q${53+d} 65 ${31+d} 84
      C${48+d} 54 ${34+b} 48 ${40+a} 20
      Q${42+a} 8 39-2 Q29-11 27-25
      Q26-19 31-14 Q21-16 17-29
      Q14-17 ${1+a}-12 L${6+a}-20
      Q${-4+a}-14 ${-17+a}-13
      Q-13-17-10-22 Q-24-11-27 2
      C${-34+a} 13 ${-23+a} 32 ${-33+b} 48
      Q${-41+b} 65 ${-25+d} 86
      Q${-41+d} 80 ${-44+b} 61
      Q${-46+d} 67 ${-42+d} 74
      Q${-55+b} 63 ${-51+b} 39
      Q${-52+b} 44 ${-57+b} 48 L-53 24Z`);
    draw(c,crown,grad(c,-9,-57,0,88,'#fff5df','#fff4ed','#f9e8e7','#f7e3ed'),ink,1.82);
    c.save();
    c.clip(crown);
    // Silhouette shadows and folds.
    draw(c,new Path2D(`M-59 30 Q-39 14-45-8 Q-31 7-35 22
       C${-38+b} 39 ${-49+b} 65 ${-23+d} 76 L-24 90 L-60 92Z
       M-27 0 Q-34 2-36 11 Q-35-9-21-19 Q-37-12-43 4
       Q-41-17-23-23 L-26-18 Q-7-30 6-37
       Q-9-29-12-19 Q-3-23 4-30 Q2-22-9-16
       L-4-20 Q-8-16-16-14 Q-3-17 6-23
       Q15-24 17-38 Q20-26 26-19 L27-24 Q31-12 40-7
       Q38-25 30-34 Q43-25 44-1
       Q47 18 ${42+a} 31 C${39+b} 50 ${52+b} 59 ${33+d} 80
       L28 82 L32 26 L-22 10 L-26 35 L-30 46Z`),
       grad(c,-3,-41,0,81,'#f5dfe6','#ccb7d4','#a98ab6','#efbfd0'));
    draw(c,new Path2D(`M33-50 Q58-24 50 11
       Q${63+b} 46 ${54+d} 58 Q${54+d} 54 ${46+b} 36
       Q50 13 46-8 Q40-36 30-35 Q32-37 39-32 L32-42Z`),
       grad(c,32,-35,47,45,'#f2dfeb','#d8c3d9','#b294bf'));
    draw(c,new Path2D(`M-52-30 Q-47-19-52 15 L-38-4 L-43 17 Q-35 10-34 3
       C-32 19 ${-49+b} 32 ${-37+b} 68 L-50 37 Q-47 32-54 57Z`),
       '#f5e1e6');
    // A broken band of soft shadow below the specular streak.
    draw(c,'M-51-23 Q-28-39 2-37 Q-12-35-24-28 L-32-26 L-28-30 Q-39-28-51-16Z M21-42 Q38-37 43-25 Q25-35 21-42Z',
       '#e5ccda');
    draw(c,'M-47-26 Q-29-44 2-44 Q-6-44-13-37 L-19-36 L-18-39 L-28-33 L-29-35 L-39-29 L-38-32Z M22-46 Q32-44 38-37 L32-38 L32-37 Q28-39 22-46Z',
       '#fffef9');
    draw(c,'M-50-14 Q-33-52-9-55 Q-28-53-41-29 L-34-36 Q-44-23-50-14Z M-8-53 Q3-56 13-52 Q-2-54-16-44Z','#fffce4');
    draw(c,new Path2D(`M-45 0 Q-48 22-42 32 Q-41 13-45 0Z M-42 38 Q${-42+b} 56 ${-37+b} 65 L${-39+b} 51Z M49 14 Q${45+b} 31 ${50+b} 41 L${50+b} 33Z`),'#fffdf3');
    // Interior ink strokes taper where locks overlap.
    draw(c,new Path2D(`M13-47 Q7-32-17-23 Q-8-25 3-32 Q-22-13-27 2
      Q-29-5-10-24 Q-16-21-28-20 Q4-30 13-47Z
      M-42-5 Q-34-17-24-18 Q-38-14-42-5Z
      M17-51 Q10-57-17-34 Q1-52 13-51Z M17-27 Q15-35 20-44 Q17-36 17-27Z
      M21-45 Q30-42 36-26 Q29-39 21-45Z M40-3 Q40-20 32-27 Q42-20 40-3Z
      M-36 8 C-31 23 ${-46+b} 33 ${-42+b} 56 Q${-42+b} 42 ${-35+b} 28 Q-31 21-36 8Z
      M46 8 C${46+a} 20 ${40+b} 23 ${46+b} 47 Q${41+b} 30 ${46+b} 23 Q49 12 46 8Z`),'#9d7995');
    c.restore();
    draw(c,new Path2D(`M-31-5 C${-44+a} 18 ${-21+b} 38 ${-27+b} 56
      Q${-27+b} 42 ${-31+b} 32 Q${-39+a} 10-31-5Z
      M41 0 Q${38+a} 4 ${44+a} 35 Q${36+a} 22 41 0Z`),'#967085');
    // A few very fine hairs breaking the silhouette.
    draw(c,new Path2D(`M-28-46 Q-4 ${-69+a} 16-53 Q0 ${-65+a}-28-46Z
      M32-49 Q50-34 56 10 Q46-37 32-49Z
      M-54 28 Q${-65+b} 67 ${-41+d} 85 Q${-64+b} 70-54 28Z`),'#826184');
  }

  function ribbon(c,t,wind,tilt) {
    c.save();
    c.translate(-43,-9);
    const twist=.035*sin(t*2.9)+.06*wind*sin(t*4.3);
    const bend=-wind*.22+twist;
    // Two folded strips of silk tied at the base of the ear.
    c.rotate(twist);
    c.save();
    c.rotate(bend);
    draw(c,'M-3-1 C-13 8-29 9-35 22 L-27 21 L-28 29 Q-9 24-2 2Z',
      grad(c,-23,10,-16,26,'#d63441','#fb5941','#a62041'),ink,1.8);
    draw(c,'M-23 23 Q-20 14-8 12 Q-20 17-23 23Z','#ffba66');
    draw(c,'M-5-3 Q-19-22-31-16 C-29-12-34 2-29 7 Q-22 14-6 3Z',
      grad(c,-19,-16,-24,8,'#ff8154','#ee302f','#b21c42'),ink,1.65);
    draw(c,'M-30-13 Q-20-11-8 0 Q-20-7-27-4 Q-25-10-30-13Z','#ac1a3b');
    draw(c,'M-29 7 Q-25-4-10 2 Q-25 12-29 7Z','#791a39');
    draw(c,'M-7 2 C-7-11-1-24 8-25 Q21-16 17-9 Q13-1 0 3Z',
      grad(c,2,-23,12,-2,'#ff7241','#f43032','#a9203e'),ink,1.85);
    draw(c,'M-3-2 Q7-10 8-22 Q11-15 6-7 Q4-2-3-2Z','#ad193d');
    draw(c,'M-5-7 Q-2-24 7-23 L4-20Z M-28-15 Q-17-16-9-6 Q-21-14-28-15Z','#ffce7e');
    draw(c,'M14-15 Q15-8 4-2 Q17-4 14-15Z','#821733');
    c.restore();
    // Bell and braided cord hang independently from the silk.
    c.save();
    c.rotate(.28-bend+.09*sin(t*3.4-.8)-tilt*.87);
    draw(c,'M-1 2 Q-8 9 .5 20 Q8 9 2 2 M0 18 L0 28',null,ink,3.8);
    draw(c,'M-1 2 Q-8 9 .5 20 Q8 9 2 2 M0 18 L0 28',null,'#f03833',1.8);
    draw(c,'M-3 15 L3 15 L3 20 L-3 20Z',gold,ink,1.1);
    c.translate(0,29);
    const bell=grad(c,-4,-7,4,8,'#fff6b8','#ffca45','#d86120','#ffa14c');
    draw(c,'M-8 0 A8 8 0 1 1 8 0 A8 8 0 1 1-8 0Z',bell,ink,1.5);
    draw(c,'M-8-2 Q0 0 8-2',null,'#ab461d',1.5);
    draw(c,'M-7 .5 Q0 2 7 .5',null,'#fff1a1',1.35);
    oval(c,1,3.1,1.78,1.78,ink);
    draw(c,'M1 3 L1 7',null,ink,1.6);
    oval(c,-3.3,-4.4,2.2,1.15,'#fffbea',-.57);
    c.restore();
    // Gilt five-petalled plum knot.
    for(let i=0;i<5;i++) {
      draw(c,'M0 1 C-7-5-4-10 0-9 C4-10 7-5 0 1Z',
        i%2?'#f78336':'#ffd765',ink,1.25);
      c.rotate(tau/5);
    }
    oval(c,0,0,3.3,3.3,'#a52739');
    oval(c,-.3,-.6,2.16,2.16,red);
    oval(c,-1,-1.45,1.12,1.12,'#fff7e2');
    c.restore();
  }

  function drawHead(c,t,o={}) {
    const mood=o.mood??'neutral', wind=clamp(o.wind??.3,0,1);
    const tilt=clamp(o.tilt??0,-.67,.67);
    c.save();
    c.lineJoin=c.lineCap='round';
    ear(c,t,1,mood,wind,(o.listen||0)+(o.earLead||0));
    ear(c,t,-1,mood,wind,o.listen);
    if(o.back){
      // The waves are on the far side of the island. Seen from behind,
      // her loose hair lies over the collar and the bow changes sides.
      drawHairBack(c,t,o);
      draw(c,'M-55 19 C-69-82 56-86 53 5 Q58 63 29 104 Q38 72 26 54 Q26 107-8 128 Q7 98-5 60 Q-16 106-53 112 Q-33 98-39 62 Q-50 67-55 83 Q-53 42-55 19Z',
        grad(c,0,-53,-9,113,'#fff9e6','#f4e3ec','#bda0c7','#fae6e5'),ink,1.9);
      draw(c,'M-48 18Q-45-39-6-48Q-37-27-48 18M-23 95Q-4 40-19 8Q1 55-23 95M21-42Q47-24 47 20Q39-25 21-42','#fffdf4');
      draw(c,'M-34-17Q-44 12-29 54M-3-39Q23-6 15 67M29 5Q44 37 35 58',null,'#b098bb',1.45);
      c.scale(-1,1);if(!o.noBow)ribbon(c,t,wind,-tilt);c.restore();return;
    }
    face(c,t,o,mood);
    if(o.gust){c.save();c.translate(-8*o.gust,-10*o.gust);c.rotate(-.16*o.gust)}
    fringe(c,t,wind,tilt);
    if(o.gust)c.restore();
    if(!o.noBow)ribbon(c,t,wind,tilt);
    c.restore();
  }
  globalThis.drawHairBack=drawHairBack;
  globalThis.drawHead=drawHead;
})();

