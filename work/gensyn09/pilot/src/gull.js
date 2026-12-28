/* The aviator. The feet stay centred on the carry point while the body
   pitches, breathes and flaps. Use t in seconds and o.fly in [0,1].
   The return value also locates the beak and head for visual effects. */
;(function () {
  'use strict';
  const {sin,cos,PI,max,min,exp}=Math, tau=2*PI;
  const ink='#39213b', dark='#28182f', cream='#fffdf3', slate='#6d628b',
        gold='#ffbd40', leather='#753244';
  const mix=(a,b,f)=>a+(b-a)*f;
  const limit=(v,a,b)=>max(a,min(v,b));
  const pulse=(t,m,w)=>exp(-((t-m)**2)/(w*w));
  const cache=new Map();
  function path(d) {
    if(typeof d!=='string')return d;
    if(!cache.has(d))cache.set(d,new Path2D(d));
    return cache.get(d);
  }
  function draw(c,d,fill,stroke,width=1.9) {
    const p=path(d);
    if(fill){c.fillStyle=fill;c.fill(p);}
    if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p);}
  }
  function oval(c,x,y,rx,ry,col,angle=0,stroke,width) {
    const p=new Path2D();
    p.ellipse(x,y,rx,ry,angle,0,tau);
    draw(c,p,col,stroke,width);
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

  function feet(c,side,r) {
    const {angle,fly,bob}=r;
    const px=side*(15-4*fly);
    const x=side*12*cos(angle)-27*sin(angle)-px;
    const y=side*12*sin(angle)+27*cos(angle)-53+bob;
    const far=side>0;
    begin(c,px,0);
    const leg=new Path2D(`M${x-4} ${y} Q${x-5} ${y*.6} -4-6 L3-6 Q${x+2} ${y*.57} ${x+5} ${y}Z`);
    draw(c,leg,far?'#c75429':'#f8922d',ink,1.8);
    draw(c,new Path2D(`M${x-3} ${y+4} L-2-9`),null,'#ffe774',1.25);
    // The folded webs curl into a grip at the end of the take-off.
    c.translate(0,-7);
    c.scale(1-fly*.29,1+fly*.38);
    const foot=new Path2D(`M-4-3 Q-9 0-7 5 Q-6 7-2 7
      L${3-fly*5} 7 Q${6-fly*6} ${8+fly*2} ${9-fly*6} ${6+fly*2}
      Q${16-fly*5} ${8+fly*3} ${19-fly*9} ${6+fly}
      Q${26-fly*10} ${5+fly} ${20-fly*7} ${2-fly}
      Q${16-fly*4} ${-1-fly*4} 4-2 Q0-5-4-3Z`);
    draw(c,foot,grad(c,0,-3,2,7,'#ffde68','#ff9b26','#d95328'),ink,1.82);
    draw(c,new Path2D(`M${8-fly*5} ${7+fly} Q${9-fly*3} ${2-fly} ${5-fly} 2
      M${16-fly*6} ${6+fly} Q${18-fly*7} ${2-fly} ${12-fly*4} ${1-fly}`),null,'#8a3932',1.44);
    oval(c,1.8,-1.03,3.8,1.25,'#fff2a1');
    c.restore();
  }

  function body(c,r) {
    // Short, fan-shaped tail and rounded breast.
    begin(c,-44,7,-.14*r.fly+.076*sin(r.t*3.1)+.08*r.wing*r.fly);
    const tail='M14-6 Q-9-3-31-14 Q-44-20-42-9 Q-39-5-34-4 Q-46-5-43 2 Q-43 7-34 7 Q-36 13-27 15 Q-16 17 2 14Z';
    draw(c,tail,grad(c,-31,-12,-28,15,'#fffaf0','#a2aecb','#69618c'),ink,2.1);
    draw(c,'M-40-3 Q-30-2-18 5 Q-31 2-40-3Z M-34 6 Q-26 7-20 11 Q-32 10-34 6Z',ink);
    c.restore();
    const torso='M-11-40 C-36-35-56-26-63-8 L-68-10 L-64-3 Q-68-1-72-1 Q-70 3-65 5 C-55 32-27 43 2 42 C39 41 59 23 54-7 Q49-36 26-40Z';
    draw(c,torso,grad(c,-9,-18,0,45,'#eee4e1','#fffdf4','#fff4ed','#cfbfd9'));
    c.save();c.clip(path(torso));
    draw(c,'M-75-37 L-19-40 L14-16 Q-9-3-13 12 Q-20 25-32 27 Q-13 39 22 33 Q-58 56-75-13Z','#afa5c8');
    draw(c,'M-23-15 Q13 7 39-12 L62-21 L70-48 L-13-40Z','#b18aab61');
    draw(c,'M-1 35 Q21 40 43 23 Q19 35 1 32 L5 34Z','#fffded');
    draw(c,'M32-3 Q46-6 48 7 Q45 2 43 4 L44 7 Q39-1 32-3Z','#fff');
    c.restore();
    draw(c,torso,null,ink,2.17);
  }

  // The sleeve of overlapping coverts rotates with the upper arm. The
  // longer primary feathers lag at the wrist, opening on the power stroke.
  function wing(c,r,far) {
    const {fly,t}=r;
    if(!fly&&far)return;
    const beat=12*t-(far ? .075:0);
    const flap=cos(beat);
    const counter=(far?-1:1)*r.angle*.85;
    const arm=mix(.307+.035*sin(t*2.52),-.479-.72*flap,fly)+counter;
    const wrist=fly*(.08+.31*sin(beat-.64))-.145*(1-fly);
    const span=mix(.58,1,fly)*(far ? .9:1);
    begin(c,far?21:-14,far?-4:-3,0,(far?1:-1)*span,far ? .82:1);
    c.rotate(arm);
    // Folded far wing remains behind the body until it clears the back.
    if(far)c.scale(.3+fly*.70,.65+fly*.35);
    // Four overlapping primaries, each with a small white window.
    begin(c,50,-2,wrist);
    const fan=(.73+.32*fly+.09*fly*sin(beat-.65));
    c.scale(1,fan);
    const outer='M-17-10 C10-15 33-10 61-19 Q77-24 70-12 Q67-6 58-2 Q70-5 63 5 Q59 10 51 12 Q60 13 52 20 Q47 25 36 25 Q40 31 27 33 Q5 33-13 23Z';
    const tips=grad(c,25,-20,32,31,'#827695','#3a2f50','#29213b');
    draw(c,outer,tips);
    c.save();c.clip(path(outer));
    draw(c,'M-9-28 Q13-15 38-15 L50-11 L27-6 L40-3 L24 7 L34 9 L19 18 L23 21 Q10 26-1 35 L-28 25Z',
      grad(c,6,-14,8,19,'#b4bfd2','#807ea6','#625983'));
    draw(c,'M2-6 Q25-6 38-12 Q29-4 9-2Z M11 7 Q29 3 35 3 Q19 8 11 7Z','#e7e5ef');
    draw(c,'M67-6 Q47 3 35 3 Q48-1 67-6Z M55 11 Q44 15 34 15 Q47 12 55 11Z M42 24 Q36 26 24 24Z','#1e213e');
    oval(c,62.2,-12,5.25,2.33,cream,-.42);
    oval(c,54,4.4,4.2,2.03,cream,-.41);
    oval(c,45,17.5,3.5,1.71,'#dad9eb',-.21);
    c.restore();
    draw(c,outer,null,ink,2.1);
    c.restore();
    const fore='M-7 16 C-22 8-20-17-1-23 Q19-31 43-19 Q55-14 66-15 Q76-10 67-4 Q62 0 57 0 Q68 4 58 10 Q54 12 47 12 Q57 17 47 21 Q42 24 31 22 C17 28 3 26-7 16Z';
    draw(c,fore,far?grad(c,0,-21,12,24,'#c7c4d4','#8787b1','#746892'):
      grad(c,0,-21,11,26,'#d7e1ea','#9daecd','#8882aa'));
    c.save();c.clip(path(fore));
    draw(c,'M-22-21 C-13-3 15 11 37 10 L32 13 Q45 18 51 12 L60 28 L22 33 L-25 16Z','#7869947b');
    draw(c,'M-12-10 Q-4-32 23-22 L19-22 Q40-17 58-17 Q43-9 25-13 L31-9 Q19-6 7-12 L11-8 Q-9-15-12-10Z',far?'#d3d5ec':cream);
    draw(c,'M-3-4 Q6 3 17 3 Q13 5 8 4 Q4 4-3-4Z M24-4 Q32 1 39-2 Q38 1 32 1 Q26 1 24-4Z M18 10 Q23 14 29 13 Q26 15 21 14Z','#fffaf0ba');
    draw(c,'M56-7 Q49 3 39 0 Q47 4 56-7Z M47 12 Q40 11 34 9 Q39 14 47 12Z',slate);
    c.restore();
    draw(c,fore,null,ink,2.15);
    c.restore();
  }

  function streamers(c,r) {
    // The scarf's two split ends have a slight time offset.
    const {fly,t}=r;
    for(let i=1;i>=0;i--){
      const m=fly*.96+sin(t*2.7)*.07;
      // Blend wave amplitudes instead of multiplying the clock by a
      // changing frequency. Even a late take-off stays continuous.
      const wave=offset=>mix(sin(t*3.75-i*.7-offset),sin(t*5.35-i*.7-offset),fly);
      const a=wave(0), b=wave(1), d=wave(1.9);
      const h=7+fly*4;
      const tip=-(i?73:94)-4*a-7*fly;
      const y=3+8*d+3*m, tangent=.29*b;
      const middle=.48*tip;
      const near=a*h, crest=b*h-4;
      begin(c,-22,-22,i?-.39+.46*m:.14+.19*m,1,i ? .84:1);
      // Parallel edges share a centreline. The last 20 px are a straight
      // fork whose tangent follows the passing wave, preserving its shape.
      const edge=tip+20;
      const fabric=new Path2D(`M-2-9 C-16 ${near-9} ${middle+13} ${crest-11} ${middle} ${crest-9}
        C${middle-9} ${crest-7} ${edge+10} ${y-9+10*tangent} ${edge} ${y-9}
        L${tip} ${y-9-20*tangent} L${tip+10} ${y-10*tangent} L${tip} ${y+9-20*tangent} L${edge} ${y+9}
        C${edge+10} ${y+9+10*tangent} ${middle-9} ${crest+11} ${middle} ${crest+9}
        C${middle+13} ${crest+7} -16 ${near+9} -2 9Z`);
      draw(c,fabric,i?grad(c,-74,0,0,0,'#ff453b','#c6213e','#821937'):
        grad(c,-95,0,0,0,'#ff6545','#e72d39','#ff4834','#a4233a'));
      c.save();c.clip(fabric);
      draw(c,new Path2D(`M${tip-3} ${y-20*tangent+4} L${edge} ${y+3}
        C${edge+10} ${y+3+10*tangent} ${middle-9} ${crest+5} ${middle} ${crest+3}
        C${middle+13} ${crest+1} -12 ${near+5} -2 1 L2 30 L-120 36Z`),'#8f173957');
      draw(c,new Path2D(`M${edge} ${y-7} C${edge+10} ${y-7+10*tangent} ${middle-9} ${crest-5} ${middle} ${crest-7}
        C${middle+13} ${crest-9} -13 ${near-7} -9-5
        C-21 ${near-6} ${middle+13} ${crest-6} ${middle} ${crest-4}
        C${middle-9} ${crest-2} ${edge+10} ${y-6+10*tangent} ${edge} ${y-7}Z`),'#ff9b69');
      if(!i) {
        begin(c,edge,y,Math.atan(tangent));
        draw(c,'M-5-15 V15 M0-15 V15',null,'#ffda79',2.1);
        c.restore();
      }
      c.restore();
      draw(c,fabric,null,ink,1.9);
      c.restore();
    }
  }

  function collar(c,r) {
    const cloth='M-26-26 Q-18-32 20-31 Q47-32 53-18 Q59-13 51-9 L52-6 Q49 5 18 2 Q-13-.5-28-14Z';
    draw(c,cloth,grad(c,-16,-7,43,-17,'#94173b','#f43432','#ff6d44','#bd1e3c'),ink,2.1);
    draw(c,'M-8-13 Q20-5 50-16 Q30-4 1-7 L13-4 Q-4-7-8-13Z','#ac1a3e');
    draw(c,'M16-3 Q31-1 48-7 Q37 1 16-3Z M-18-15 Q-9-10-6-3 Q-15-6-18-15Z','#ffba7d');
    begin(c,-26,-20,.08*sin(r.t*3.1));
    draw(c,'M-9-5 Q-1-16 7-10 Q14-1 8 7 Q4 13-7 9 Q-11 0-9-5Z',
      grad(c,0,-12,0,11,'#ff7658','#eb233d','#932044'),ink,2);
    draw(c,'M-6-4 Q2-4 5-10 Q4-4-5-1Z','#ffc286');
    c.restore();
  }

  function lens(c,far,r) {
    // Brass housings, leather buffer, blue glass and reflected sky.
    begin(c,far?31:-.5,far?-27:-29.6,far ? .21:-.19,far ? .75:1,far ? .94:1);
    const rim='M-17 1 C-17-12-10-16 0-16 Q17-16 17-2 Q18 13 3 14 Q-15 16-17 1Z';
    draw(c,rim,grad(c,0,-15,0,15,'#f8ab56','#824038','#542640'),ink,2.16);
    oval(c,.4,-.8,14.4,13.4,grad(c,0,-15,0,13,'#fff291','#ffba39','#b35527','#ffe480'),0,ink,1.27);
    oval(c,.8,-1,11.58,10.46,grad(c,0,-11,0,10,'#1c3559','#155e84','#20b8cb','#93f1f0'),0,ink,1.57);
    draw(c,'M-9 1 Q-5-2 2-1 Q7 0 11-.2 Q6 7 0 6 Q-5 6-9 1Z','#41becd66');
    draw(c,'M-9-3 Q-7-11 1-10 L-8 1Z M2-10 L6-8 L-5 5 L-7 3Z','#a8f3fbac');
    const reflected=r.angle*3+.4*r.fly*r.wing;
    oval(c,-3.3+reflected,-7.2,3.8,1.66,'#fffef7',-.53);
    oval(c,7,3,1.28,1.28,'#f5fff0');
    oval(c,-13.1,-1,.86,.86,'#fff3bc');
    oval(c,14.1,-.28,.88,.88,'#fff7b1');
    draw(c,'M-7 11 Q2 14 9 10',null,'#fff6b8',1.33);
    const glint=pulse(r.t%4.84,far?1.12:.9,.13);
    if(glint>.02) {
      begin(c,-6.8,-8.8,.22,glint);
      draw(c,'M0-8 Q.5-.6 7 0 Q.5 .4 0 7 Q-.5 .4-7 0 Q-.5-.8 0-8Z',cream);
      c.restore();
    }
    c.restore();
  }
  function goggles(c,r) {
    // A leather strap curves down across the side of the crown.
    draw(c,'M-44-13 Q-27-18-9-34 L-2-16 Q-18-6-46 2Z',
      grad(c,-45,-6,-22,-20,'#955147','#783541','#4f2741'),ink,1.97);
    draw(c,'M-44-11 Q-29-14-13-28',null,'#f99e5a',1.55);
    draw(c,'M-43-2 L-39-3 M-36-4 L-32-5 M-29-6 L-25-8',null,'#d58c60',1.21);
    begin(c,-24,-14,-.47);
    draw(c,'M-6-7 H5 V7 H-6Z',gold,ink,1.51);
    draw(c,'M-3-4 H5 V4 H-3Z',leather,ink,1.05);
    draw(c,'M-6 0 H1',null,'#fede7a',2.1);
    c.restore();
    draw(c,'M9-34 Q22-39 28-32 L27-25 L11-25Z',leather,ink,1.8);
    draw(c,'M14-30 Q20-34 25-28',null,'#ffbc5c',2.1);
    lens(c,true,r);lens(c,false,r);
  }

  function blink(t) {
    const u=t%9.51;
    for(const beat of [1.32,4.7,4.95,7.89]){
      const dt=u-beat;
      if(dt>-.079&&dt<.103)return .5+.5*cos(PI*dt/(dt<0 ? .079:.103));
    }
    return 0;
  }
  function eye(c,r,far) {
    const {mood,t}=r;
    const shut=mood==='sleep'||mood==='happy';
    const wide=mood==='surprised', cross=mood==='annoyed';
    const smug=mood==='smug';
    const blinkNow=shut?1:blink(t);
    const open=cross ? .71:smug ? .68:1;
    const tilt=cross ? .37:smug?(far ? .14:-.1):0;
    begin(c,far?32:3,far?-.75:-.4,0,far?-.75:1,far ? .95:1);
    c.rotate(tilt);
    oval(c,0,1.3,14,13.4,'#af92962c',.09);
    if(!shut&&blinkNow<.958) {
      const edge=9.4-20*open;
      const y1=mix(edge+2.3,2,blinkNow), y2=mix(edge+1.23,2,blinkNow);
      const arc=mix(edge-2.7,10,blinkNow);
      const b1=mix(13,7.3,blinkNow), b2=mix(17,7.3,blinkNow);
      const shape=new Path2D(`M-13 ${y1} Q-1 ${arc} 11.6 ${y2}
        C${mix(12.3,3.2,blinkNow)} ${b1} ${mix(-9,-5,blinkNow)} ${b2}-13 ${y1}Z`);
      draw(c,shape,grad(c,0,-8,0,10,'#c7c7d9','#fffef7','#fffdf9'),ink,1.62);
      c.save();c.clip(shape);
      const glance=2.2*pulse(t%9.51,2.52,.46)-3.4*pulse(t%9.51,6.17,.23);
      c.translate((far?-.93:3.75)+(far?-1:1)*glance,wide ? .01:4);
      const size=wide ? .68:smug ? .95:.85;
      c.scale((far?-1.14:1)*size,size);
      oval(c,0,0,6.53,8.75,grad(c,0,-6,0,9,'#171b32','#373349','#a45539'),0,ink,1.3);
      oval(c,0,-.7,4.57,6.92,dark);
      oval(c,-2.61,-2.31,1.92,1.92,cream);
      oval(c,2.64,4,.93,.93,'#fff6dc');
      c.restore();
      // Heavy lids sell the self-satisfied expression.
      draw(c,new Path2D(`M-14 ${y1+.3} Q${mix(-8,-2,blinkNow)} ${arc+.6} 12.3 ${y2}
        Q10.7 ${y2+.2} 10.1 ${y2+1.8} Q${mix(-4.3,-2,blinkNow)} ${arc+2.4}-13 ${y1+2.1}Z`),dark);
    } else {
      const curve=mood==='happy'?'M-12 5 Q-2-9 11 4 Q-4-1-12 5Z':
        'M-12 2 Q-6 7 11 2 Q2 13-12 2Z';
      draw(c,curve,dark,dark,1.29);
    }
    const raise=wide?-13.7:smug?(far?-8:-10.44):cross?-7.7:-9.1;
    c.translate(0,raise+.31*sin(3*t));
    c.rotate(cross ? .19:smug&&far ? .13:-.11);
    draw(c,'M-12 1 Q-6-4 3-2.4 L9-3 Q11-2 10 1.6 Q3 .1-1 0 Q-8 0-12 1Z',ink);
    c.restore();
  }

  function beak(c,r) {
    const {mood,t}=r;
    const grin=mood==='smug', laugh=mood==='happy', cross=mood==='annoyed', gawk=mood==='surprised';
    begin(c,19,15,grin ? .013:cross?-.08:-.04,.97,.91);
    // The lower bill swings from a hinge tucked into the cheek.
    const jaw= (laugh ? .24+.05*sin(17*t):gawk ? .50:grin ? .05:0);
    begin(c,-2,1,jaw);
    draw(c,'M-3-1 C10 6 36 2 47 5 Q45 14 33 16 C21 18 2 11-3-1Z',
        grad(c,17,6,16,16,'#ffb32f','#f68026','#c9492c'),ink,1.95);
    draw(c,'M4 3 Q23 19 42 8 Q26 20 9 10Z','#ffe17b');
    c.restore();
    if(laugh||gawk||grin){
      c.save();c.scale(1,grin ? .47:1);
      const mouth=new Path2D(`M-4-2 Q28-3 43 2 Q33 ${10+jaw*39} 13 ${9+jaw*14} Q3 9-4-2Z`);
      draw(c,mouth,'#7f273c',ink,2.1);
      c.save();c.clip(mouth);
      oval(c,14,laugh?14:16,14,7,'#ff7b78');
      c.restore();c.restore();
    }
    const corner=grin?-2.1:cross?3.4:0;
    const bill=new Path2D(`M-6 ${corner}
       Q3 ${4+corner} 7-2 Q11-9 18-6 Q25-5 37-3
       Q53-2 53 9 Q53 14 48 15 Q49 9 43 8
       C26 7 16 15-6 ${corner}Z`);
    draw(c,bill,grad(c,21,-4,20,11,'#ffed86','#ffc138','#f79427','#f26428'));
    c.save();c.clip(bill);
    draw(c,'M-7 0 Q18 6 34 3 Q46 2 54 11 L51 20 L12 17Z','#e97621');
    draw(c,'M8 1 Q14-7 24-3 L20-2 Q34-3 44 1 Q15-2 8 1Z','#fff1a7');
    oval(c,38,7.52,6.2,3.8,'#de3b2e',-.19);
    oval(c,16,-1.7,2.58,1.27,'#803731',-.24);
    oval(c,26,-1.8,1.54,.75,'#ad5623',.1);
    c.restore();
    draw(c,bill,null,ink,1.92);
    if(grin) draw(c,'M-10-1 Q-7-4-3-3',null,ink,1.79);
    if(cross)draw(c,'M-12 9 Q-11 5-5 3',null,ink,1.7);
    c.restore();
  }

  function head(c,r) {
    const face='M-43-13 Q-39-38-11-40 Q26-48 38-25 Q47-11 44-.6 Q51 15 38 25 C28 37-6 36-29 25 Q-41 22-49 14 L-42 14 Q-52 8-52 2 Q-48 4-43 3 L-47-2 Q-44-1-43-13Z';
    draw(c,face,grad(c,-10,-34,3,33,'#fefaea','#fffefa','#fef6ef','#ddcddd'));
    c.save();c.clip(path(face));
    draw(c,'M-47-22 Q-30-14-27-5 Q-17-1-18 2 Q-34 2-36 8 Q-30 14-21 13 L-27 16 Q-12 28 17 26 Q35 27 42 16 L42 47 L-56 34Z','#aaa4bf70');
    draw(c,'M-39-34 L42-32 L38-14 Q32-9 20-12 Q14-15 13-13 Q5-8-10-11 L-45 3Z','#91849d7d');
    draw(c,'M-39 6 Q-21 1-14 3 L-20 8 L-13 9 L-19 12 Q-35 11-39 6Z','#fffefa');
    draw(c,'M8 17 Q18 26 33 19 Q24 32 12 28 L14 25 L-1 24Z','#aa729329');
    const blush=c.createRadialGradient(-13,10,.5,-13,10,13);
    blush.addColorStop(0,'#ff856bbf');blush.addColorStop(1,'#ff927500');
    oval(c,-13,10.4,14,8,blush);
    draw(c,'M-18 9 L-20 12 M-13 9 L-15 12 M-8 8 L-10 11',null,'#e764568f',1.23);
    c.restore();
    draw(c,face,null,ink,2.25);
    // Slicked-back tuft catches the wind behind the goggles.
    begin(c,-20,-34,.043*sin(4*r.t)+.075*r.fly*r.wing,1,.76);
    draw(c,'M0 5 Q-22 8-30-3 Q-19 1-14-2 Q-28-3-36-16 Q-22-9-9-13 Q-16-18-15-23 C-7-17 8-20 17 1',
      grad(c,-23,-15,-19,4,cream,'#fff9ed','#c2b9d1'),ink,1.94);
    draw(c,'M-23-8 Q-11-5-7-8 L-8-5 Q-3-4 0 0 L-8-3Z',cream);
    c.restore();
    eye(c,r,false);eye(c,r,true);
    goggles(c,r);
    beak(c,r);
  }

  function drawGull(c,x,y,s,t,o={}) {
    const dir=o.dir<0?-1:1,fly=limit(o.fly??0,0,1);
    const mood=o.mood??'smug', sleep=mood==='sleep';
    const wingPhase=cos(12*t);
    const bodyBob=1.48*sin(t*(sleep?1.9:3.1))+(sleep?6:0);
    const bob=mix(bodyBob,2.4*wingPhase,fly);
    const angle=(o.tilt??0)+.023*sin(3.14*t)+.028*wingPhase*fly;
    const r={t,fly,mood,wing:wingPhase,bob,angle};
    const nod=mood==='smug'?-.105:mood==='annoyed' ? .11:sleep ? .26:0;
    const headAngle=nod+(o.peer??0)*.92+.027*sin(2.92*t-.6)-.31*angle;
    const hy=-38+.65*sin(3.54*t)+fly*1.25*wingPhase+(sleep?6:0);
    const hx=14+fly*5-(sleep?3:0)+(o.peer??0)*16;
    const anchor=(u,v)=>{
      const h=hx+u*cos(headAngle)-v*sin(headAngle);
      const k=hy+u*sin(headAngle)+v*cos(headAngle);
      return [x+s*dir*(h*cos(angle)-k*sin(angle)),y+s*(-53+bob+h*sin(angle)+k*cos(angle))];
    };
    const points={feet:[x,y],head:anchor(0,0),beak:anchor(67,22)};
    if(o.measure)return points;
    begin(c,x,y,0,s*dir,s);
    c.lineJoin=c.lineCap='round';
    if(o.shadow!==false&&fly<.99){
      c.save();c.globalAlpha*=1-fly;
      oval(c,-8,0,71,9,'#75254a24');
      oval(c,0,1,44,5,'#64193737');
      c.restore();
    }
    feet(c,1,r);feet(c,-1,r);
    begin(c,0,-53+bob,angle);
    wing(c,r,true);body(c,r);wing(c,r,false);
    streamers(c,r);collar(c,r);
    begin(c,hx,hy,headAngle);
    head(c,r);
    c.restore();c.restore();c.restore();
    return points;
  }
  globalThis.drawGull=drawGull;
})();

