{
  // Routes are specified in island pixels. The actors, carried objects and
  // airborne props all share the same local coordinates after conversion.
  const route=(...keys)=>{
    let distance=0;
    for(let i=1;i<keys.length;i++){
      const [a,x0,y0]=keys[i-1],[b,x1,y1]=keys[i];
      const x=roamX(x0),y=roamY(y0),dx=roamX(x1)-x,dy=roamY(y1)-y;
      const len=hypot(dx,dy),dt=b-a;
      if(t<=b||i===keys.length-1){
        const q=clamp((t-a)/dt),r=min(.34,.44/dt);
        const d=q<r?q*q/(2*r):q>1-r?1-r-(1-q)**2/(2*r):q-r/2;
        const f=d/(1-r),walk=min(1,len/(dt*248))*min(1,q/r,(1-q)/r);
        return {x:x+dx*f,y:y+dy*f,step:(distance+len*f)*PI/139,walk,dir:dx<0?-1:1}
      }
      distance+=len;
    }
  };
  const hero=(g,o)=>girl({walk:g.walk,step:g.step,dir:g.dir,energy:.26*g.walk,...o},g.x,g.y);
  const kani=(k,o,jump=0,s=1.48)=>crab({walk:k.walk,direction:k.dir,...o},k.x,k.y-jump,s);
  const arcLine=(x,y,x2,y2)=>'M'+x+' '+y+' L'+x2+' '+y2;
  const strokePole=(d,width=14)=>{
    line(d,ink,width+6);line(d,'#a35229',width);line(d,'#ffc05b',width*.42)
  };
  function maple(x,y,a,s,i){
    save(x,y,a,s);
    path('M0 26 L-37 14 L-25 8 L-45 -13 L-17 -10 L-22 -31 L-9 -21 L1 -50 L12 -20 L23 -30 L18 -10 L43 -16 L26 8 L38 14Z',
      ['#f64a25','#ff9724','#ffcb32','#de3039'][i%4],'#a6322c',3.3);
    line('M-3 39 L1 -30 M0 14 L23 -2 M0 14 L-23 -2','#823822',4);
    line('M-5 -13 L1 -33 L6 -15','#ffdc56',3.6);end()
  }
  function broom(x,y,tx,ty){
    const a=atan2(x-tx,ty-y),len=hypot(tx-x,ty-y);
    save(x,y,a);
    strokePole('M0 -114V'+(len-80),15);
    dot(0,-115,13,gold,ink,4);
    save(0,len);
    path('M-15 -140 Q-19 -58 -80 -12 Q-20 8 68 -5 Q16 -65 15 -140Z','#ed9733','#64253b',6);
    for(let j=-3;j<=3;j++)line('M'+j*3+' -111 Q'+j*7+' -52 '+j*18+' -11',j%2?'#ffde72':'#a44f2c',6);
    line('M-19 -117Q0 -111 19 -117 M-25 -85Q0 -77 25 -85','#972342',13);
    line('M-19 -117Q0 -111 19 -117 M-25 -85Q0 -77 25 -85','#ff523b',6);
    end();end()
  }

  function leafMark(center,i){
    const side=seed(232+i)*2-1;
    const reach=max(460,roamX(1539)-roamX(1050)),gap=max(151,67/actorSize);
    return [center+Math.sign(side)*lerp(gap,reach,abs(side)),
      roamY(762+seed(i+191)*76)-55*(1-abs(side))**3,side]
  }
  // The next gust travels across the actual scattered leaves from left to
  // right. They tumble away in depth, leaving the last three by her sleeve.
  farewells.set(23,(age,q)=>{
    const center=max(roamX(1050),roamX(907)+317);
    for(let i=0;i<64;i++){
      const [x,y,side]=leafMark(center,i),wind=seed(i+531),lift=seed(i+411);
      const start=.17*(1+side)+.105*seed(i+44);
      const d=clamp((q-start)/(.385+.161*wind));
      if(d===1)continue;
      const f=smooth(d),curl=sin(PI*f),a=i+22+f*(7+11*wind);
      const dx=f*(560+530*wind)+59*curl*sin(11*f+i);
      const dy=f*(95+180*lift)+curl*(27+117*lift+26*sin(9*f+i));
      const s=(.84+.5*seed(i+4))*(1-smooth((d-.18)/.82));
      save(x+dx/actorSize,y-dy/actorSize,a,s,s*(1-.74*curl*sin(a)**2));
      c.globalAlpha*=1-smooth((d-.57)/.43);
      maple(0,0,0,1,i);end()
    }
  });

  // 23. The tidy pile grows eyes and tiptoes back after the sweeper.
  // One gust reaches the beach before the broom. The landing marks match the first sweep.
  function driftIn(q,i,x,y,z){
    const from=islandX(env.panorama?-1140:-94);
    const d=smooth((q-.12-.31*seed(i+77)-.15*z)/.419);
    return [lerp(from,x,d),y-(1-d)*(170+395*seed(81+i))/actorSize-78*sin(PI*d)*sin(i+10*d)/actorSize,5*(1-d)]
  }
  windfall=q=>{
    for(let i=0;i<64;i++){
      const z=seed(i+4),x=roamX(400+990*z),y=roamY(767+seed(i+110)*55);
      const [a,b,r]=driftIn(.77*q,i,x,y,z);maple(a,b,i+r,.84+.5*z,i)
    }
  };
  extra(23,'The Leaf Pile Blinks',19,()=>{
    const g=route([0,325,777],[.75,325,777],[7,1240,798],[9.1,1240,798],[11.95,725,810],[14.5,725,810],[16.65,907,805],[19,907,805]);
    const k=route([0,1585,787],[4.3,1585,787],[6.8,1415,801],[9,1415,801],[12,1050,813],[19,1050,813]);
    k.x=max(k.x,g.x+317);
    const work=gate(.17,7.28),sweep=.5+.5*sin(6.85*t),startle=arch(8.83,9.67);
    const finish=ease(17.67,18.86);
    const p=hero(g,{dir:1,lead:mixArm(mixArm('grip','far',work*sweep),'hang',finish),lockLead:1,
      near:arm([0,'hip'],[8.75,'hip'],[9.13,'surprise'],[12.6,'surprise'],[13.6,'shy'],[15,'hip']),
      lookY:.81,lean:.19*work*sweep-.21*startle+.23*gate(7.5,8.85),tilt:.16*gate(7.5,9.02),
      bend:16*work*sweep,jump:98*startle+56*arch(12.36,13.2),
      mood:pick([0,'happy'],[6.1,'smug'],[7.94,'curious'],[8.88,'surprised'],[12.78,'laugh'],[16.1,'wink'],[16.6,'happy'])});
    const tip=p.lead[0]+37+work*(55+99*sweep);
    if(finish<1){
      save(...p.lead,-.43*finish,1-finish);
      broom(0,0,tip-p.lead[0],g.y-31*(1-work)-startle*66-p.lead[1]);end()
    }
    const pop=arch(12.27,13.66),jump=619*pop;
    if(t<7.6)kani(k,{direction:-1,mood:'sly',wave:gate(.5,2.1)});
    const emerge=gate(7.45,12.42);
    shade(k.x,k.y,184*gate(5.2,12.97,.65));
    for(let i=0;i<64;i++){
      const z=seed(i+4),x0=roamX(400+990*z),y0=roamY(767+seed(i+110)*55);
      const h=1-i/64,dx=(seed(i+38)-.5)*(377-267*h);
      const x1=k.x+dx,y1=k.y-22-162*h+33*seed(i+13);
      const follow=ease(6.22,7.2),caught=clamp((t-.58-z*5.61)/.76);
      const scatter=phase(12.27+i*.002,14.4+seed(281+i)*1.78);
      const x=lerp(lerp(x0,max(x0,min(x1,g.x+335+dx)),caught),x1,follow);
      const y=lerp(y0,y1,caught)-sin(PI*caught)*104+12*sin(10*t)*k.walk;
      // Fan the fallen leaves around the dancer, keeping his eyes and claws clear.
      const [land,floorY]=leafMark(k.x,i);
      const [a,b,r]=t<1.6?driftIn(env.source==null?.25+t*.68:.77+t*.19,i,x,y,z):[x,y,0];
      maple(lerp(a,land,scatter),lerp(b,floorY,scatter)-
        sin(PI*scatter)*(290+290*seed(i+143)),i+r+18*scatter+4*caught,.84+.5*z,i);
    }
    if(emerge>.001){
      save(k.x,k.y-145+12*sin(10*t)*k.walk,0,emerge);
      const blink=1-.96*(arch(8.45,8.74)+arch(11.98,12.25));
      for(const sign of [-1,1]){
        e(34*sign,0,32,41*blink,cream,ink,6);e(34*sign-10,1,16,24*blink,ink);
        if(blink>.5)dot(34*sign-15,-9,6,'#fff')
      }end()
    }
    shock(p.head[0]+77,p.head[1]-81,8.87,1,1.35);
    burst(k.x,k.y-98,t-12.31,285);
    if(t>12.29){
      shade(k.x,k.y,79);
      glow(k.x,k.y-jump-58,185,'#fffada',.95*pop);
      kani(k,{direction:-1,mood:'happy',shadow:false,dance:gate(13,18.64),lift:pop},jump)
    }
    if(t>14.1){
      const land=ease(14.1,15.65),drift=ease(17.85,18.99);
      if(drift<1)maple(p.head[0]+43+195*(1-land)+286*drift/actorSize,
        p.head[1]-65-470*(1-land)-(59*drift+43*sin(drift*PI))/actorSize,
        .32+8*(1-land)+8*drift,1.28*(1-drift**2),1);
      heart(k.x,k.y-145,15.45,1.43);heart(k.x+75,k.y-130,16.01,1.08)
    }
  },8.34,1,[[7.92,'drop'],[8.92,'hop'],[12.31,'pop'],[15.6,'bell']]);

  function flower(x,y,r,angle,col='#ffd1db'){
    save(x,y,angle,r/50);
    for(let i=0;i<5;i++){
      path('M0 0 Q-34 -21 -8 -50 L0 -42 L8 -50 Q35 -21 0 0Z',col,col==='#ffd12e'?'#942935':'#af3052',col==='#ffd12e'?6.1:3.3);
      line('M0 -6V-24','#f37668',3);c.rotate(TAU/5)
    }
    dot(0,0,13,gold,'#ad3d35',3);dot(-4,-4,4,cream);end()
  }
  function summerHat(x,y,a,s,d){
    save(x,y,a,s*d,s);
    save(-78,-10,.2*sin(t*9));
    path('M0 0 Q-89 -35 -184 -1 L-158 10 L-170 37 Q-70 -4 0 24Z','#128b93',ink,5);
    line('M-12 8Q-92 -18 -164 4','#7fe3cf',5);end();
    e(0,2,146,29,'#ffe07d',ink,12-6*actorSize);
    e(0,1,126,21,'#e89b41','#bb6131',4);
    path('M-90 0 Q-80 -95 0 -95 Q80 -95 90 0 Q0 26 -90 0Z','#ffd574',ink,12-7*actorSize);
    line('M-74 -44 Q0 -17 74 -44 M-54 -70Q0 -53 54 -70','#d68b32',5);
    line('M-52 -59Q-27 -87 -1 -84','#fff2ab',8);
    path('M-86 -28 Q0 -3 86 -28 L90 1 Q0 28 -90 1Z','#0a969c',ink,5);
    line('M-78 -17Q0 3 81 -17','#6ef5db',4);flower(-62,-15,33,.44);end()
  }
  function gust(x,y,d,intensity){
    if(intensity<.01)return;
    save(x,y,0,d,1);c.globalAlpha*=intensity;
    const shape='M-288 2 Q-171 -32 -56 0 T47 -36 C43 -78 -20 -53 3 -32 M-219 42 Q-92 23 -18 50 M-129 66 Q8 101 79 42';
    line(shape,'#257ca950',12);line(shape,'#f1ffff',6);
    for(let i=0;i<5;i++)maple(-233+i*57,-3+54*sin(t*7+i*2),i+t*7,.46,i);
    end()
  }

  // 24. A runaway sun hat carries its rescuer back like a parachute.
  extra(24,'A Sun Hat Parachute',20,()=>{
    const g=route([0,318,773],[2.67,600,787],[3,600,787],[7.38,1395,785],[9.36,1395,785],[13.1,992,800],[14.59,992,800],[17.95,704,805],[20,704,805]);
    const k=route([0,1070,828],[2.1,1210,805],[3.32,1210,805],[6.68,1574,787],[8.02,1574,787],[11.52,890,790],[13.06,1014,801],[20,1014,801]);
    const sail=phase(8,13.94),stack=ease(11.87,13.94),catching=ease(2.11,6.85);
    const flying=gate(7.87,13.94,.59),back=t>=9.2;
    // A crosswind turns the hat into a little basket. The next gust
    // rolls it back over Kani's head in time to brake their descent.
    const roll=PI*(ease(9.14,10.03)+ease(11.33,12.24));
    const basket=(1-cos(roll))*.5;
    const balance=gate(14.17,18.39,.51),rock=balance*sin(4.79*t);
    const leave=phase(18.14,19.37),hop=arch(18.14,19.37);
    const close=smooth((actorSize-.45)/.2),rider=1-.31*nearCamera();
    const duck=close*gate(9.19,12.88,.8);
    g.x-=206*close*gate(5.35,11.31,1.28);
    const p=hero(g,{dir:back?-1:1,lockLead:gate(2.3,8.35)+gate(10.21,18.17),
      lead:arm([0,'hang'],[1.9,'shade'],[2.62,'up'],[3.56,'reach'],[6.1,'reach'],[6.82,'up'],[7.94,'hang'],[8.6,'wave'],[8.98,'up'],[9.55,'up'],[10.6,'wave'],[11.57,'up'],[13.13,'up'],[13.94,'shade'],[15.4,'lift'],[17.73,'shade'],[18.5,'wave'],[19.8,'hang']),
      near:arm([0,'hip'],[2.5,'surprise'],[4,'out'],[8,'hip'],[8.95,[-1.99,-2.79,-3,'open']],[9.54,[-1.99,-2.79,-3,'open']],[10.49,'surprise'],[12.89,'out'],[13.96,'surprise'],[14.84,'out'],[18.23,'shy'],[19.9,'hip']),
      lookY:-.84*gate(2.14,6.36)+.9*gate(6.43,8.36)-.89*gate(8.47,18.93)+.81*leave,
      lean:.13*g.walk-.23*arch(8.05,9.26)+.08*rock,tilt:-.14*flying-.33*gate(8.42,12.85,.62)+.17*balance-.12*rock,
      jump:103*arch(6.08,7.2),bend:74*duck+33*arch(13.93,14.48)+16*arch(17.91,18.22),
      mood:pick([0,'happy'],[2.15,'surprised'],[3.58,'annoyed'],[6.85,'sad'],[7.41,'happy'],[8.18,'surprised'],[10.42,'curious'],[13.72,'surprised'],[14.46,'wink'],[15.06,'laugh'],[18.14,'surprised'],[19.3,'happy'])});
    const landing=g.x-330;
    const headX=p.head[0]-6-12*balance-14*g.walk;
    const x=lerp(lerp(k.x,headX,stack)+min(142,62/actorSize)*sin(sail*TAU*1.6)*sin(PI*sail),landing,1-(1-leave)**2);
    const height=lerp(k.y,p.head[1]-59,stack)-101*arch(6.44,7.38);
    const drift=lerp(height,islandY(273+109*basket)+108*sin(t*3.1),sin(PI*sail)**.76);
    const avoid=close*gate(7.98,13.97,.54)*(1-smooth((abs(x-p.head[0])-278)/202));
    const ceiling=islandY(211-85*basket+97*max(0,-sin(roll)));
    const clear=p.head[1]-59-(119+104*basket)*gate(8.75,13.91,.73);
    const y=lerp(lerp(drift,max(ceiling,min(drift,clear)),avoid),g.y+18,leave*leave)-(134-56*close)*hop;
    const hx=lerp(p.head[0],x,catching)+108*sin(TAU*catching)*sin(PI*catching)+179*rider*sin(roll);
    const h0=lerp(p.head[1]-76,y-(134-126*basket)*rider,catching)-min(910,332/actorSize)*arch(2.11,6.85);
    const hy=lerp(h0,max(islandY(121),h0),close*gate(2.11,6.85));
    const d=t<8.03?1:-1;
    gust(hx-123*d,hy-19,d,gate(2.08,5.84,.73)+gate(8,12.42,.78)*(1-.69*duck));
    if(flying>.01)shade(x,k.y,79*flying);
    if(leave>0)shade(landing,g.y+18,59*rider,.19*leave);
    crab({mood:pick([0,'happy'],[3.1,'surprised'],[5.2,'sly'],[8.05,'surprised'],[10.05,'happy'],[11.53,'surprised'],[12.61,'happy'],[13.94,'sleep'],[14.78,'sly'],[18.14,'happy']),
      walk:k.walk*(1-flying),shadow:t<8,lift:gate(5.83,19.99,.64)*(1-basket),wave:basket,rim:basket*.78,direction:back&&t<19.36?-1:1},x,y,1.48*rider);
    const hat=1-ease(19.33,19.82);
    if(hat>.01)summerHat(hx,hy,roll+.055*sin(t*3)+.49*sin(5*t)*arch(2.11,6.85)+.22*flying*sin(t*3.3)+.1*rock,hat*lerp(1,rider,catching),d);
    shock(p.head[0]-87,p.head[1]-54,2.14,-1,1.25);
    shock(x+130,y-126,8.21,1,1.25);burst(x,y-131,t-6.73,127);
    burst(x,y-13,t-13.93,155);heart(x+138,y-69,14.65,1.27);heart(x+86,y-68,15.31,.88);
    burst(hx,hy,t-19.4,109)
  },11.04,1,[[2.16,'drop'],[6.44,'hop'],[6.81,'pop'],[8.1,'hop'],[13.94,'bell'],[18.14,'hop']]);

  // 25. Five origami cranes decide they would rather be crabs.
  function paperCrane(x,y,a,s,flap){
    save(x,y,a,s);
    path('M-54 9L-4 -87L59 2Z','#fa8798','#812f50',6);
    path('M-23 23L-125 -40L-14 -7L75 0L42 34Z',cream,ink,6);
    path('M-109 -32L45 18L42 29L-20 21Z','#ed8380');
    path('M33 31L70 -79L123 -49L86 -51Z',cream,ink,6);
    path('M70 -79L123 -49L86 -51Z','#ec353a',ink,4);
    path('M43 14L67 -48L69 -29Z','#ff9d9c');
    save(0,0,-.18,.98,flap);
    path('M-64 4L-20 -119L49 10Z','#fff2e1',ink,6);
    path('M-24 -104L-8 9L43 7Z','#f5595d');
    path('M-23 -106L-55 1L-14 7Z','#fffefc');
    path('M-23 -90L-16 5L-9 7Z','#ffd29b');
    end();end()
  }
  function paperCrab(x,y,a,s,flap,copy=0){
    save(x,y,a,s);
    for(let d of [-1,1]){
      save(0,0,0,d,1);
      path('M38 5L102 7L120 38L76 23L85 48L42 24Z','#d83436',ink,6);
      const reply=d===-1?copy:0;
      save(47,-7-21*reply,flap*.31*(1-reply)-.65*reply);
      path('M-2 14L28 -69L44 -36L74 -58L57 -2Z','#ff5337',ink,6);
      path('M8 3L43 -29L58 -9Z','#ffb54d');
      end();end()
    }
    path('M-73 -15L-37 -45H37L73 -15L51 34H-51Z','#ff4733',ink,6);
    path('M-68 -11L0 23L69 -11L48 31L-47 31Z','#ffc35c');
    for(let d of [-1,1]){dot(24*d,-42,19,cream,ink,5);dot(24*d+4,-41,10,ink)}
    line('M-14 -5Q0 10 14 -5',ink,6);end()
  }
  const paperGap=()=>roamX(1135)-roamX(1025);
  const paperMark=(x,y,i,gap)=>[x-(i+1.1)*gap-58,y-43*gap/297+23*sin(i*.88)];
  // Another little wave. At the height of each jump the paper turns
  // edge-on and the five cranes unfold again, one wingbeat apart.
  farewells.set(25,(age,q)=>{
    const gap=paperGap(),s=gap/297,kx=max(roamX(1559),roamX(761)+5*gap+313);
    for(let i=4;i>=0;i--){
      const [x,y]=paperMark(kx,roamY(793),i,gap);
      const d=clamp((q-.071*i-(i===4?.12:0))/(i===4?.59:.705));
      if(d===1)continue;
      const jump=sin(PI*clamp(d/.36)),fold=smooth((d-.074)/.232);
      const fly=smooth((d-.18)/.82),wing=sin(13*age-i*.77),rise=smooth(d/.36);
      const close=nearCamera();
      const dx=((31-74*close)*jump+(361+(2-i)*58)*fly)/actorSize;
      const dy=(rise*(57+117*close)+19*jump+fly*(124+16*i)+13*wing*sin(PI*fly))/actorSize;
      const size=s*(1+(.54*close-.18)*rise)*(1-smooth((d-.39)/.61));
      shade(x+dx,y+43*s,112*s*(1-rise));
      save(x+dx,y-dy,-.19*jump+.12*sin(2*PI*fly),size*(.04+.96*abs(cos(PI*fold))),size);
      if(fold<.5)paperCrab(0,0,0,1,sin(11*(22+age)+i));
      else paperCrane(0,0,0,1,.29+.69*wing);
      end()
    }
  });
  extra(25,'Paper Crab Parade',22,()=>{
    const g=route([0,1510,768],[5.49,438,786],[10.49,438,786],[14.13,761,804],[22,761,804]);
    const k=route([0,805,834],[3.3,804,834],[8.46,1210,812],[10.66,1210,812],[14.21,1559,793],[22,1559,793]);
    const fold=ease(5.32,6.42),cast=ease(6.7,7.99);
    const p=hero(g,{dir:t<5.53?-1:1,lockLead:1,lead:arm([0,'tea'],[1.33,'grip'],[4.08,'grip'],[5.3,'tea'],[6.39,'spell'],[7.06,'throw'],[8.5,'reach'],[9.3,'point'],[10.45,'hang'],[14.28,'hang'],[14.95,'wave'],[16.68,'spell'],[19,'shy'],[22,'hang']),
      near:arm([0,'hip'],[6.22,'waist'],[7.15,'out'],[8.8,'hip'],[17.23,'surprise'],[18.16,'shy']),
      mood:pick([0,'happy'],[5.2,'smug'],[8.2,'happy'],[14.8,'curious'],[15.7,'surprised'],[17.3,'laugh'],[20.3,'happy']),
      lean:.17*arch(6.57,7.55)+.23*arch(19.15,20.44),lookY:.58-.98*gate(5.8,9.2),jump:88*arch(17.24,18.05)});
    const gap=paperGap(),size=gap/297;
    // Let Kohaku cross behind Kani first, then make room for the parade.
    k.x=lerp(k.x,max(k.x,g.x+5*gap+313),ease(5,7));
    const leap=arch(14.55,15.28)+.83*arch(17.33,18.05);
    const light=gate(14.58,20.72,.72);
    glow(k.x,k.y-66-151*leap,199,'#99fcff',.6*light);
    kani(k,{direction:win(3.43,8.4)||win(10.73,14)?1:-1,rim:light,lift:gate(14.34,17.62),dance:gate(19.72,21.88),
      wave:gate(17.62,19.14,.28),glance:-.76*gate(18.31,20.56,.3),
      mood:pick([0,'happy'],[7.02,'surprised'],[11,'normal'],[14.3,'sly'],[17.35,'happy'],[18.71,'surprised'],[19.8,'happy'])},leap*151+195*arch(18.75,19.92));
    const a=p.lead[0],b=p.lead[1]-102+38*gate(.32,5.17,.82);
    if(fold<1){
      save(a,b,-.22+.16*sin(t*4)+2.5*fold,1-fold);
      path('M-89 -74H89V74H-89Z','#fee8cb',ink,6);
      path('M-85 72L86 -71V72Z','#fc6a69');flower(-31,-22,35,.14);end()
    }
    if(fold>0)paperCrane(a,b,0,fold*(1-cast),.86);
    burst(a,b,t-5.73,157,true);
    for(let i=0;i<5;i++){
      const launch=6.77+i*.49,fly=phase(launch,launch+2.39),flip=15.07+i*.47;
      if(t<launch)continue;
      const land=ease(launch+1.94,launch+2.43);
      const bob=(1+sin(7.7*t-i*1.21))*11*(1-ease(14,14.54));
      const hop=arch(flip,flip+.69)+arch(17.87+i*.24,18.61+i*.24);
      const [dx,markY]=paperMark(k.x,k.y,i,gap),dy=markY-bob;
      shade(dx,dy+43*size,112*land*size);
      const x=lerp(a,dx,smooth(fly)),y=lerp(b,dy,smooth(fly))-sin(PI*fly)*(282+i*53)*size-187*hop*size;
      const s=size*min(1,fly*7);
      const turn=ease(flip+.22,flip+.42);
      if(env.night&&s>.04)glow(x,y-38*s,146*s,'#ffb698',.38*env.night);
      save(x,y,0,.04+.96*abs(cos(PI*turn)),1);
      if(turn<.5)paperCrane(0,0,-.26*sin(TAU*fly),s,.18+.78*sin(10*t-i)*(.35+.65*(1-land)));
      else paperCrab(0,0,.12*sin(12*t+i)*gate(17.4,21.8),s,sin(11*t+i),gate(18.32+i*.24,20.52+i*.14,.25));
      end();
      burst(x,y,t-flip-.15,183*size,true);
      if(t>18)heart(dx,dy-96*size,18.75+i*.29,1.3*size)
    }
    shock(p.head[0]+83,p.head[1]-50,15.69,1,1.17);
    if(win(14.51,15.5))magic(k.x-73,k.y-199-leap*151,gate(14.51,15.5)*1.12)
  },16.42,3,[[5.8,'magic'],[7.12,'bell'],[14.79,'hop'],[15.38,'pop'],[15.85,'pop'],[16.32,'pop'],[16.79,'pop'],[17.26,'pop'],[19,'bell']]);

  function wateringCan(x,y,a,s){
    save(x,y,a,s);
    for(let [col,w] of [[ink,21],['#64e2d7',11]]){
      line('M-58 98 C-179 92 -108 7 -57 45 M-45 33 Q0 -42 43 33',col,w)
    }
    path('M49 85L158 -8L176 7L78 114Z','#16a6b0',ink,6);
    path('M141 0L157 -37L204 7L164 16Z',gold,ink,6);
    path('M-69 27H65L83 119Q-3 148 -87 119Z','#1e9fa8',ink,6);
    path('M-56 49L-12 49L-35 119L-71 115Z','#65dbcd');
    line('M-72 34H68',ink,17);line('M-72 34H68','#6fe6d9',8);
    flower(17,85,33,0,cream);end();
    return [x+s*(180*cos(a)+15*sin(a)),y+s*(180*sin(a)-15*cos(a))]
  }
  function goldenFlower(x,y,a,s,breath,sneeze,nod=0){
    if(s<.01)return;
    save(x,y,a,s);
    for(let i=0;i<13;i++){
      c.rotate(TAU/13);
      path('M-33 -77 Q-65 -152 0 -188 Q64 -153 33 -77Z',i%2?'#ffbf2c':'#ffe142','#9e4222',6);
      path('M-13 -87Q-24 -132 3 -158Q12 -129 22 -83Z','#fc8923')
    }
    end();save(x,y,a,s);
    dot(0,0,109,'#873a39',ink,7);dot(0,-8,97,'#b95639');
    for(let i of [-1,1]){
      e(67*i,16,20,11,'#ff815a');
      if(sneeze>.27)line('M'+i*60+' -42L'+i*32+' -23L'+i*60+' -10',ink,13);
      else{
        const blink=1-smooth(nod/.75);
        if(blink>0){
          e(i*39,-24,18,24*blink,ink);dot(i*39-4,-24-8*blink,7*blink,cream)
        }
        if(blink<1){
          save(i*39,-24);c.globalAlpha*=1-blink;
          line('M-17 0Q0 19 17 0',ink,10);end()
        }
      }
    }
    if(breath+sneeze>.22){
      e(-4,41,17+34*sneeze,21+28*sneeze,ink);
      e(-8,50+17*sneeze,12+16*sneeze,7+7*sneeze,'#ff8374')
    }else line('M-31 31Q-3 69 29 31',ink,11);
    end()
  }
  if(typeof walkSunflower!=='undefined')walkSunflower=goldenFlower;
  // Two small answers to the sneeze. A glint on each flower in turn
  // separates these two from the last specks of drifting pollen.
  function tinyBloom(x,y,a,s,at){
    if(s<.01)return;
    const shine=gate(at,at+1.1,.53),unit=s*(1+.18*shine);
    glow(x,y-48*unit,unit*377,'#ffce37',.72*shine);
    goldenFlower(x,y,a-.17*shine,unit,0,0);
    for(let i=0;i<3;i++){
      const d=phase(at+.127*i,at+.127*i+.77);
      if(!d||d===1)continue;
      const b=-2.79+1.14*i+.27*d,r=(214+96*d)*unit;
      star(x+r*cos(b),y+r*sin(b),unit*(i===1?116:83)*sin(PI*d),i===1?'#fffbdc':'#ffdf67',.5*d-.32)
    }
  }
  function stemLeaf(x,y,s,d,age){
    save(x,y,.16*sin(age*4.4+1.7*d+s),d*s,s);
    path('M0 0Q20 -178 193 -119Q151 30 0 0Z','#7dc832','#245735',7);
    path('M9 -5Q101 -54 176 -110Q131 18 9 -5Z','#329959');
    line('M-5 5Q64 -55 140 -94 M73 -56L87 -106 M74 -52L140 -44','#306635',6);end()
  }
  function flowerBed(root,ground,s){
    shade(root,ground,162*s);
    e(root,ground,128*s,27*s,'#b4653e','#783746',4*s);
    for(let i=0;i<8;i++)dot(root+(i-4)*23*s,ground-13*s,12*s,i%2?'#e59a5b':'#955131')
  }
  function sunflower(root,ground,s,age,grow,open,sniff=0,blast=0,nod=0){
    const tilt=(.068*sin(age*2.7)+.33*sniff-.55*blast-.11-.48*nod)*grow;
    const fx=root+544*s*sin(tilt),fy=ground-577*s*grow*cos(tilt);
    if(grow>.002){
      const stalk='M'+root+' '+ground+' C'+(root+97*s)+' '+(ground-265*s*grow)+' '+(fx-105*s)+' '+(fy+196*s*grow)+' '+fx+' '+fy;
      line(stalk,'#235b3a',45*s);line(stalk,'#54ad38',31*s);line(stalk,'#aed938',10*s);
      stemLeaf(root+27*s,ground-grow*147*s,s*grow,-1,age);
      stemLeaf(root+17*s,ground-grow*213*s,s*grow,1,age);
      stemLeaf(lerp(root,fx,.46),ground-grow*302*s,s*grow*.76,-1,age);
      dot(fx,fy,73*s*grow,'#65b72a','#285731',8*s);
      goldenFlower(fx,fy,tilt,s*open,sniff,blast,nod)
    }
    return [fx,fy]
  }
  // The last full-sized flower bids the pair goodbye. Its stalk curls
  // back down into the seed bed, leaving their two little flowers behind.
  farewells.set(26,(age,q)=>{
    const root=roamX(1348),ground=roamY(797),s=.355/actorSize;
    const nod=smooth((q-.10)/.22)*(1-smooth((q-.39)/.24));
    const fold=1-smooth((q-.51)/.4),bed=1-smooth((q-.79)/.2);
    if(bed>.001)flowerBed(root,ground,s*bed);
    if(fold>.001)sunflower(root,ground,s*fold,21+age,1,1,0,0,nod);
    // At a direct cut there is no walk pose to carry the small flowers.
    // Let them lift from their original marks like the pollen in the sneeze.
    if(!env.trip&&age<1.38){
      const gx=min(roamX(786),root-302)-159*nearCamera();
      const kx=max(gx+227,roamX(936)-148*nearCamera());
      const {head}=girl({measure:true},gx,roamY(793));
      const a=smooth(age/1.26),b=smooth(age/1.38);
      goldenFlower(head[0]-53-74*a,head[1]-57-138*a,.22-2*a,.33*(1-a),0,0);
      goldenFlower(kx+109*b,roamY(802)-164-169*b,-.25+.14*sin(6*(21+age))+2*b,.31*(1-b),0,0)
    }
  });
  // 26. One tiny seed, a great big sneeze and two new blooms.
  extra(26,'Bless You, Sunflower!',21,()=>{
    const root=roamX(1348),ground=roamY(797),s=.355/actorSize;
    const water=gate(5.41,7.89,.62),grow=ease(7.5,10.55),open=ease(9.03,11.1);
    const sniff=gate(11.9,14.46,.78),blast=gate(14.03,15.92,.36),fling=arch(14.55,16.19);
    const g=route([0,325,781],[5.41,1234,794],[8.46,1234,794],[10.61,945,823],[14.55,945,823],[16.19,661,781],[17.56,661,781],[20.33,786,793],[21,786,793]);
    g.x=min(g.x,root-302)-159*nearCamera()*ease(8.76,11.86);
    const k=route([0,1180,807],[2.65,1386,795],[4.3,1530,787],[10,1530,787],[12.15,1124,824],[14.27,1124,824],[15.87,817,820],[17.77,817,820],[20.41,936,802],[21,936,802]);
    k.x=max(g.x+227,k.x-148*nearCamera()*ease(10,12.16));
    flowerBed(root,ground,s);
    if(t<7.8){
      save(lerp(k.x,root,ease(1.37,2.4)),lerp(k.y-152,ground-25,ease(1.37,2.4))-165*arch(1.37,2.4),t*2,1-ease(7.36,7.8));
      e(0,0,34,55,'#512942',ink,6);e(-6,0,9,47,'#ffe9b7');end()
    }
    const [fx,fy]=sunflower(root,ground,s,t,grow,open*(1+.2*arch(10.49,11.25)),sniff,blast);
    const p=hero(g,{dir:1,walk:g.walk*(1-fling),lockLead:gate(-1,9.37),
      lead:arm([0,'grip'],[5.22,'grip'],[5.9,'far'],[7.75,'far'],[8.35,'grip'],[9.5,'up'],[11,'point'],[13,'shade'],[15,'wave'],[16.26,'hang'],[18,'tea']),
      near:arm([0,'hip'],[10.52,'surprise'],[12,'hip'],[14.1,'out'],[16,'shy']),
      lean:.19*water-.32*fling+.17*arch(16.19,16.74),lookY:.75-1.6*grow+1.57*gate(16.24,17.76,.49),tilt:-.14*grow,
      bend:23*water+37*arch(16.11,16.57),jump:196*fling,energy:fling,
      mood:pick([0,'happy'],[7.6,'curious'],[9.17,'surprised'],[11.37,'laugh'],[12.72,'curious'],[14.24,'wink'],[16.21,'annoyed'],[17.75,'laugh'])});
    if(t<9.3){
      const [x,y]=wateringCan(...p.lead,.53*water-.11,1-ease(8.43,9.3));
      for(let i=0;i<14;i++){
        const q=fract(t*1.93+seed(i));
        if(water>.02)e(lerp(x,root,q)+seed(i+8)*53-26,lerp(y,ground,q*q),8*water,14*water,'#2cbcf3','#e6fbff',3)
      }
      splash(root,ground,t-6.15,.84)
    }
    const hop=247*arch(14.27,15.87),bouquet=ease(15.89,16.36);
    kani(k,{lift:1-ease(1.38,1.98)+bouquet,shadow:hop<1,direction:win(0,4)||t>11.8?1:-1,
      mood:pick([0,'sly'],[3.51,'happy'],[8.73,'surprised'],[11.37,'happy'],[14.1,'sleep'],[16.4,'surprised'],[18,'happy']),dance:gate(17.7,20.86)},hop);
    burst(fx,fy,t-10.56,242*s);shock(p.head[0]+87,p.head[1]-35,9.45,1,1.23);
    if(t>14){
      for(let i=0;i<27;i++){
        const d=phase(14+i*.017,15.88+seed(i+53)*1.76);
        const x=lerp(root-241*s,roamX(320+seed(i)*683),d),y=lerp(ground-454*s,roamY(748+seed(i+7)*94),d)+224*s*sin(d*TAU)*(seed(i+36)-.7);
        if(d>0&&d<1)flower(x,y,s*(21+27*seed(i+3))*sin(PI*d),i+12*d,'#ffd12e')
      }
      gust(lerp(fx,roamX(336),phase(14.25,15.85)),ground-248*s,-1,gate(14.25,15.85));
      tinyBloom(p.head[0]-53,p.head[1]-57,.22,.33*ease(16.18,16.69),16.81);
      tinyBloom(k.x,k.y-164-hop,-.25+.14*sin(6*t),.31*bouquet,16.19);
      heart(k.x+76,k.y-182,17.92,1.35)
    }
  },11.59,1,[[2.35,'drop'],[6.15,'splash'],[7.85,'magic'],[10.53,'bell'],[14.24,'pop'],[16.19,'drop'],[17.93,'bell']]);

  function note(x,y,a,s,col){
    save(x,y,a,s);
    path('M-3 -26 L42 -43 V24 C42 46 2 52 3 28 Q4 11 31 14 V-20 L7 -11 V38 C8 58 -34 64 -33 42 Q-34 25 -3 26Z',col,ink,4);
    dot(-21,37,5,cream);end()
  }
  function chime(x,y,angle,s,col,intensity,front,reelIn=0){
    if(s<.01)return;
    save(x,y,angle,s);
    const body='M-128 67 C-143 24 -118 -131 0 -131 S143 24 128 67 Q0 105 -128 67Z';
    if(!front){
      glow(0,-24,286,col,.43+.45*intensity);
      // The paper strip and Kani use the same pivot as the bell.
      save(0,0,0,1,1-.93*reelIn);
      line('M0 0 L0 187',cream,6);
      save(0,175);
      path('M-31 -5H31L27 135L-34 128Z',col,ink,6);
      path('M-26 84L27 66V102L-31 117Z','#ffffff89');
      flower(-1,37,21,.5,cream);end();
      line('M-37 299H37',ink,13);line('M-37 299H37',gold,7);
      end();
      const bodyColor=c.createLinearGradient(-115,0,124,0);
      bodyColor.addColorStop(0,col);bodyColor.addColorStop(.51,'#fffada');bodyColor.addColorStop(1,col);
      path(body,bodyColor,ink,9);
      e(0,65,123,26,'#663058',ink,5);
      e(0,65,97,16,'#f9b051');
      dot(0,86,24,gold,ink,5)
    }else{
      line('M-124 64Q0 112 124 64',col,21);
      line('M-124 68Q0 119 124 68',cream,6);
      line('M-91 -27Q-83 -79 -35 -99','#fffcf1',16);
      e(-98,9,10,16,'#fff');
      dot(0,-135,24,gold,ink,5);dot(-8,-142,7,'#fff')
    }
    end()
  }
  const chimeColors=['#4bf0ec','#ff91ba','#ffe057','#7acbff'];
  function chimeRail(s,retract=0){
    const row=islandY(351-173*nearCamera());
    const left=roamX(714)-376*s,right=roamX(1464)+376*s;
    const top=row-197*s,mid=row+106*s;
    const cordAt=x=>{
      const q=(x-left)/(right-left);
      return top+2*q*(1-q)*(mid-top)
    };
    const center=(left+right)*.5,r=(right-left)*.5*(1-retract),y=cordAt(center+r);
    if(retract<.999){
      save();c.globalAlpha*=(retract?1-smooth((retract-.75)/.25):1);
      const rope='M'+(center-r)+' '+y+' Q'+center+' '+(top+mid-y)+' '+(center+r)+' '+y;
      line(rope,ink,19*s);line(rope,gold,10*s);
      for(let d of [-1,1]){
        const tip=center+d*r;
        glow(tip,y,169*s,'#ffb82d',.79);
        halo(tip,y,94*s);flower(tip,y,62*s*(1-.64*retract),.3+d*4*retract,cream)
      }
      end()
    }
    return [714,964,1214,1464].map((x,i)=>{
      const bx=roamX(x),hook=row-(i===0||i===3?106:57)*s;
      return {bx,top:cordAt(bx),bottom:hook+338*s}
    })
  }
  function chimeThread({bx,top},x,y,size,angle){
    if(size<.01)return;
    const thread=arcLine(bx,top,x+135*size*sin(angle),y-135*size*cos(angle));
    line(thread,'#f4af5a',9*size);line(thread,cream,3*size)
  }
  // Follow the same four hanging points all the way up. The last, blue
  // bell hesitates before the two flower knots gather up the empty cord.
  farewells.set(27,(age,q)=>{
    const s=.35/actorSize,posts=chimeRail(s,smooth((q-.73)/.26));
    for(let i=0;i<4;i++){
      const post=posts[i],col=chimeColors[i];
      const d=clamp((q-.144*i-(i===3?.045:0))/.276);
      if(d===1)continue;
      const f=smooth(d),size=s*(1-smooth((d-.22)/.78));
      const angle=.13*sin(PI*d)*sin(2*PI*d);
      const x=post.bx-135*size*sin(angle);
      const y=lerp(post.bottom,post.top,f)+31*s*sin(PI*d);
      chimeThread(post,x,y,size,angle);
      chime(x,y,angle,size,col,.45*sin(PI*d),false,smooth(d/.8));
      chime(x,y,angle,size,col,0,true)
    }
  });
  // 27. The last glass wind chime has a very unusual clapper.
  extra(27,'The Fourth Chime',23,()=>{
    const times=[4.13,7.03,9.92,12.76],cols=chimeColors;
    const g=route([0,318,779],[2.5,549,777],[4.35,549,777],[6.76,799,796],[7.38,799,796],[9.63,1049,813],[10.23,1049,813],[12.52,1299,808],[17.95,1299,808],[20.7,777,819],[23,777,819]);
    const k=route([0,416,786],[3.3,714,800],[4.83,714,800],[6.33,964,811],[7.74,964,811],[9.23,1214,808],[10.58,1214,808],[12,1464,789],[18.79,1464,789],[21,999,815],[23,999,815]);
    const lift=ease(12.76,13.68)*(1-ease(16.76,17.69)),release=arch(16.76,17.69);
    const hiccup=arch(18.31,18.64),s=.35/actorSize;
    g.x-=175*nearCamera();
    const pose={dir:win(16.9,20.72)?-1:1,lockLead:1,lookY:-.81+.96*gate(17,21),
      lead:arm([0,'spell'],[.89,'up'],[2.62,'up'],[3.72,'point'],[12.64,'point'],[13.42,'shade'],[13.99,'lift'],[15.03,'lift'],[15.71,'spell'],[16.43,'throw'],[17.37,'up'],[18.5,'hang'],[21.31,'wave']),
      near:arm([0,'waist'],[3.5,'hip'],[12.87,'hip'],[13.49,'surprise'],[14.12,'spell'],[15.11,'spell'],[17,'out'],[18,'hip']),
      mood:pick([0,'smug'],[1.9,'happy'],[12.92,'surprised'],[14.54,'annoyed'],[16.37,'curious'],[17.14,'laugh'],[21.4,'happy']),
      jump:75*arch(13.01,13.89)+62*arch(16.09,16.9),tilt:.09*sin(4*t),lean:.15*arch(16.14,16.99)};
    save();c.globalAlpha*=ease(.42,1.39);
    const posts=chimeRail(s);end();
    const bells=posts.map((post,i)=>{
      const age=t-times[i],hit=gate(times[i]-.12,times[i]+2.02,.37);
      const intensity=hit+(i===3?lift:0);
      const angle=(.061+.27*hit+.12*(i===3?lift:0))*sin(5.3*age)*(1-ease(17.38,22.47));
      const start=.72+i*.5,appear=ease(start,start+.58);
      return {...post,x:post.bx-137*s*sin(angle),y:post.bottom-49*hit*s,angle,size:s*appear,age,intensity}
    });
    const b=bells[3];
    let cx=k.x,cy=k.y-37*hiccup,grip=0;
    const crabSize=lerp(1.48,1.54*s,lift);
    for(let i=0;i<4;i++){
      const f=bells[i],col=cols[i],x=f.x,y=f.y;
      chimeThread(f,x,y,f.size,f.angle);
      const reelIn=i===3?lift:0;
      chime(x,y,f.angle,f.size,col,f.intensity,false,reelIn);
      if(i<3)chime(x,y,f.angle,f.size,col,f.intensity,true);
      const hop=i===3 && f.age>=0?1-ease(16.76,17.69):arch(times[i]-.59,times[i]+.59);
      if(hop>.001){
        const held=299*s*(1-.93*reelIn);
        const grasp=lerp(held*cos(f.angle)+70*crabSize,48*s,reelIn**5);
        // In close-ups a single claw can span the whole width of the strip.
        const holdOffset=max(0,36*crabSize-37*s);
        cx=lerp(k.x,x-held*sin(f.angle)+holdOffset,hop);
        cy=lerp(k.y,y+grasp,hop)-63*s*release;
        grip=clamp(3*hop)*(1-smooth((reelIn-.75)*4))
      }
      burst(x,y,f.age,263*s,i%2===0);
      for(let j=0;j<3;j++){
        const d=phase(times[i]+j*.22,times[i]+1.73+.22*j);
        if(d>0&&d<1)note(x+(120+191*d)*s,y-s*(110+487*d),.2*sin(9*d),1.24*s*sin(PI*d),col)
      }
    }
    const p=hero(g,pose);
    if(t<3.8)magic(...p.lead,gate(0,3.8,.56));
    shade(k.x,k.y,84);
    kani({...k,x:cx,y:cy},{mood:pick([0,'happy'],[11,'sly'],[12.71,'surprised'],[16.8,'happy'],[18.27,'surprised'],[19.08,'sly']),
      lift:grip,shadow:false,wave:lift,direction:t<12?1:-1},0,crabSize);
    if(env.bellCrown&&t>=17.53){
      const f=phase(17.53,18.34),fall=f*f,bonk=arch(18.34,18.74);
      globalThis.wearKaniCrown(lerp(b.x,cx,f),lerp(b.y+22*s,cy-crabSize*76,fall)-44*bonk,crabSize*.78*ease(17.53,17.92),-.32*(1-fall)+.21*bonk)
    }
    chime(b.x,b.y,b.angle,b.size,cols[3],b.intensity,true);
    shock(p.head[0]+103,p.head[1]-38,13.11,1,1.32);
    doubt(b.x+244*s,b.y-22*s,13.56);
    if(win(15,17.15)){
      const d=ease(16.11,16.9);
      magic(lerp(p.lead[0],b.x,d),lerp(p.lead[1]-19,b.y,d),gate(15.27,17.16,.41)*1.12)
    }
    burst(b.x,b.y,t-16.79,314*s,true);
    if(win(18.41,20.31)){
      const q=phase(18.41,20.31),nx=b.bx+(nearCamera()*2-1)*(29+74*q+31*sin(7*q))*s;
      const ny=k.y-80-(421*s+87*nearCamera())*sqrt(q);
      glow(nx,ny,126*s,cols[3],.62*sin(PI*q));
      note(nx,ny,-.24+.36*sin(7*q),1.74*s*sin(PI*q)**.62,cols[3])
    }
    heart(k.x,k.y-155,20.7,1.25)
  },14.45,3,[[.8,'magic'],[4.13,'bell'],[7.03,'bell'],[9.92,'bell'],[12.76,'pop'],[16.35,'magic'],[17.69,'hop'],[18.42,'bell']]);

  function treasureMap(x,y,angle,s){
    if(s<.01)return;
    save(x,y,angle,s);
    path('M-97 -69L97 -61L83 67L-84 71Z','#ffe8a6','#692e32',6);
    for(let d of [-1,1]){
      save(d*85,-2,0,d,1);
      path('M-6 -73Q17 -84 19 -67L12 62Q6 83 -11 73Z','#d58e47',ink,5);
      line('M1 -63L-3 62','#ffe8a6',7);end()
    }
    for(let i=0;i<7;i++)dot(-62+i*13,15+23*sin(.86*i),6,'#824529');
    line('M12 -51L58 -3M11 -5L57 -48','#de2930',14);end()
  }
  function chest(x,y,s,open){
    save(x,y,0,s);
    save(0,-137,0,1,1+.69*open);
    path('M-196 0 Q-206 -106 -126 -111H126Q206 -106 196 0Z','#98342b',ink,8);
    const lid='M-169 -24Q-163 -99 -113 -87H113Q163 -95 169 -24Z';
    path(lid,'#ca5530');
    save();c.globalAlpha*=open;path(lid,'#5e2538');end();
    for(let d of [-1,1])line('M'+d*121+' -7V-109',gold,24);
    line('M-192 -5H192','#ffcd57',17);end();
    if(open>.01){
      save(0,-133,0,1,open);
      for(let i=0;i<12;i++){
        const x=-165+i*29;
        dot(x,-12-36*seed(i),29,gold,'#ad461f',6)
      }end()
    }
    path('M-196 -125H196L167 0H-167Z','#853039',ink,8);
    line('M-172 -85H174 M-168 -38H166','#cb5831',21);
    line('M-181 -8H181M-198 -129H198 M-136 -133L-117 -9 M136 -133L117 -9','#723236',34);
    line('M-181 -8H181M-198 -129H198 M-136 -133L-117 -9 M136 -133L117 -9',gold,21);
    path('M-38 -144H38V-80L0 -56L-38 -80Z',gold,ink,6);
    dot(0,-111,15,ink);line('M0 -108V-84',ink,13);end()
  }
  // The bevel catches the sky while the stamped pattern rolls past it.
  function goldCoin(x,y,a,s,rock=0){
    if(s<.01)return;
    save(x,y,.19*rock,s*(.959-.22*abs(rock)),s);
    // A real square opening. Both faces and the passing glint use the
    // same mask, so the water or sand can be seen behind the passenger.
    c.rotate(a);
    c.clip(new Path2D('M-503 -503H503V503H-503Z M-66 -66V66H66V-66Z'),'evenodd');
    c.rotate(-a);
    const rim=c.createLinearGradient(-67,-194,52,191);
    rim.addColorStop(0,'#ffe792');rim.addColorStop(.24,'#ffbd2e');
    rim.addColorStop(.56,'#d16a1a');rim.addColorStop(.84,'#84311b');rim.addColorStop(1,'#e78a20');
    const edge=19+58*abs(rock);
    dot(edge,0,204,rim,'#70263a',9);
    for(let i=0;i<18;i++){
      const b=(i+fract(a*36/TAU)-9)*PI/18;
      const px=202*cos(b),py=202*sin(b);
      line(arcLine(px,py,px+edge*.9,py),'#ffde66',4)
    }
    const metal=c.createLinearGradient(-140,-158,121,184);
    metal.addColorStop(0,'#de7313');metal.addColorStop(.14,'#ffc429');
    metal.addColorStop(.34,'#fff78c');metal.addColorStop(.45,'#ffd73a');
    metal.addColorStop(.75,'#f39212');metal.addColorStop(.91,'#ffc331');metal.addColorStop(1,'#ffe98c');
    dot(0,0,205,metal,'#792f2e',9);dot(0,0,188,null,'#fff3ac',8);
    dot(0,0,163,metal,'#b8561a',8);dot(0,0,155,null,'#fff39a',5);
    save(0,0,a);
    path('M-96 -96H96V96H-96Z','#91411f','#aa561a',6);
    path('M96 -96V96H-96L-76 76H76V-76Z','#ffe873');
    path('M-76 -76H76V76H-76Z','#ba5a24','#863933',7);
    path('M-70 -70H70V70H-70Z','#1d6386','#90fdff',6);
    for(let i=0;i<4;i++){
      c.rotate(PI*.5);
      path('M-33 -125L0 -151L33 -125L0 -104Z','#ed8520','#a6481a',5);
      path('M-29 -126L0 -148L28 -126Z','#fff388');
      dot(99,-99,11,'#fff2a1','#b3551d',4)
    }
    end();
    line('M-158 -97Q-113 -166 -42 -179 M-21 -184L-8 -185','#fffde3',14);
    line('M90 164Q138 149 175 66','#e37514',10);
    const sweep=fract(phase(9.06,10.48)+phase(11.61,12.42)+phase(14.03,15.46)+phase(18.52,19.69)+phase(20.18,21.08));
    const shine=sin(PI*sweep);
    if(shine>.001){
      save();c.beginPath();c.arc(0,0,200,0,TAU);c.clip();
      c.translate(582*(sweep-.5),0);c.globalAlpha*=.55*shine;
      path('M-141 208L35 -208H93L-83 208Z M-62 208L114 -208H136L-40 208Z','#fffede');
      end();
      glow(-136,-133,117,'#fff19c',.85*shine);
      star(-136,-133,63*shine,'#fffef2',-.16);
      star(133,128,29*shine,'#fff9b7',.23)
    }
    end()
  }
  // A knuckle of the cherry tree breaks the surface. Both ridges of the
  // bark and the little sprig give under the weight of the coin.
  function cherryRoot(x,y,s,strike){
    const emerge=gate(.17,21.54,1.31);
    if(!emerge)return;
    save(x,y,0,s,s*emerge);c.globalAlpha*=smooth(emerge*2.7);
    shade(-312,0,193,.27);
    save(-144-12*strike,0,0,1-.032*strike,1-.11*strike);
    path('M-373 -2C-279 -18 -251 -64 -216 -64Q-239 -78 -273 -73Q-223 -105 -179 -77C-111 -137 -28 -116 0 -81Q12 -49 75 1Q-9 -4 -51 -39Q-96 -63 -153 -35Q-248 5 -373 -2Z',
      '#a05a35','#512d3b',10);
    path('M-236 -40Q-168 -65 -133 -88Q-52 -130 -10 -79Q-78 -108 -130 -66Q-154 -49 -236 -40Z','#dc903a');
    line('M-300 -22Q-207 -51 -176 -52M-119 -85Q-73 -113 -26 -88','#ffcd74',7);
    line('M-189 -48Q-156 -41 -127 -64Q-90 -81 -55 -71 M-41 -64Q-15 -54 8 -28','#764133',7);
    save(-120,-95,.11*sin(4*t)+.67*strike);
    path('M0 0Q-48 12 -82 -45Q-19 -58 0 0Q12 -73 64 -69Q57 -9 0 0Z','#7dc832','#245735',6);
    line('M-58 -33L0 0L42 -50','#f4eb5f',5);end();end();
    e(-471,2,47,7,'#d58c4d');e(-438,9,23,5,'#ffde87');e(-90,2,29,6,'#edaf67');
    for(let i=0;i<12;i++){
      const d=phase(17.09+i*.009,17.55+seed(i+61)*.37),height=sin(PI*d);
      if(d>0&&d<1)dot(-145-427*(seed(i+5)-.31)*d,-66*(1-d)-(63+115*seed(i))*height,10*height,i%2?gold:'#fff1ad')
    }
    star(-165,-83,83*arch(17.06,17.36),'#fff9c2',.24);end()
  }
  // 28. A treasure hunt ends with a dizzy ride inside a giant coin.
  extra(28,'Kani’s on a Roll',23,()=>{
    const root=roamX(1380),ground=roamY(799),s=.347/actorSize;
    const g=route([0,363,776],[6.26,1172,797],[12.72,1172,797],[18.49,589,799],[23,589,799]);
    const k=route([0,546,799],[5.41,1552,784],[9.67,1552,784],[23,1552,784]);
    const roll=route([0,1380,799],[10.78,1380,799],[12.81,1002,827],[17.21,382,790],[23,382,790]);
    const dig=gate(5.62,7.44),rise=.19*ease(5.14,5.86)+.81*ease(6.04,8.05),open=ease(8.09,8.78)*(1-ease(21.18,21.63));
    // The sand swallows the chest behind him, until the returning coin calls it back.
    const buried=ease(12.04,13.47)-ease(19.72,20.91)+ease(21.57,22.37),recall=ease(19.43,20.16),flight=phase(19.74,21.21);
    const toss=ease(8.66,9.89),join=ease(9.69,10.64),drop=phase(10.73,12.86);
    const close=smooth((actorSize-.45)/.55);
    g.x+=close*(168*ease(13.33,17.42)-124*gate(4.38,11.86,1.37));
    const over=arch(10.61,13)*(.86*close+.14*smooth((actorSize-.45)/.2));
    const strike=arch(17.062,17.38),rock=arch(17.1,17.68)-.53*arch(17.68,18.15)+.18*arch(18.15,18.56);
    const bounce=105*arch(12.86,13.63)+49*arch(13.65,14.18)+46*arch(17.23,17.58)+13*arch(17.58,17.9);
    const free=ease(19.21,20.33),y=roll.y-s*(113+96*toss+407*toss*(1-drop)+374*arch(10.72,12.82)+bounce)-438*over;
    // Let the coin reach the root at speed. Pick the point of contact
    // upstream of the original full-turn landing, even at close zoom.
    const radius=205*s,stopSpin=(roamX(382)-root)/radius,level=Math.round(stopSpin/TAU)*TAU;
    const impact=min(roamX(382),root+level*radius-272*s),run=phase(12.81,17.1);
    const travel=(run<.1?run*run/.2:run-.05)/.95;
    const rolling=t<12.81?roll.x:lerp(roamX(1002),impact,travel);
    const recoil=1-(1-phase(17.24,18.45))**2;
    const pivot=lerp((rolling-root)/radius,level,recoil)-.045*strike+.061*arch(18.06,18.45);
    const x=root+pivot*radius;
    g.x+=max(0,level-stopSpin)*205*s*ease(13.13,18.49);
    if(t<7.6){
      c.save();c.globalAlpha*=1-ease(4.81,5.55);
      for(let i=0;i<21;i++){
        const d=i/21;
        if(d>t/6.17)continue;
        e(roamX(395+933*d),roamY(828+27*sin(11*d)),27*s,12*s,'#ba5741','#8c342d',3*s)
      }
      save(root,ground,0,s,.5*s);
      line('M-113 -113L113 113M-113 113L113 -113',ink,49);
      line('M-113 -113L113 113M-113 113L113 -113','#ff452d',31);
      end();c.restore()
    }
    if(rise>0&&buried<1){
      const pit=gate(12.04,13.47,.36)+gate(19.72,20.91,.37)+gate(21.54,22.37,.19);
      save(root,ground,0,s);
      shade(0,0,204*rise*max(1-buried,pit));
      if(pit>0)e(0,0,224*pit,22*pit,'#995337');
      save();
      c.clip(new Path2D('M-261 -381H261V10Q0 21 -261 10Z'));
      chest(0,265*(1-rise)+279*buried,1,open);end();
      if(pit>0){
        save(0,0,0,pit);
        path('M-234 1Q-153 16 -75 6Q-30 3 12 13Q106 -2 234 4Q51 56 -234 1Z','#de8a48');
        line('M-162 9Q-53 4 15 15M62 7Q134 -3 193 4','#ffdd8a',9);end()
      }
      end()
    }
    if(win(4.51,6.17)){
      const f=gate(4.51,6.17,.54);
      save(root,ground+117*s-111*s*arch(4.55,6.17),0,s);
      c.globalAlpha*=f;
      path('M-279 36Q-131 -54 19 3Q121 -39 268 19Q20 78 -279 36','#79e5dd99');
      line('M-279 36Q-131 -54 19 3Q121 -39 268 19','#f0ffff',12);
      for(let j=0;j<14;j++)dot(-215+31*j,23*seed(j)*sin(9*t+j),4+6*seed(j+7),'#fffcec');
      end()
    }
    const sift=dig+gate(21.55,22.39,.24);
    if(sift>0)for(let i=0;i<24;i++){
      const z=fract(t*1.35+seed(i)),h=sin(PI*z);
      dot(root+(seed(i+61)-.5)*635*s*z,ground-172*s*h*seed(i+7),sift*(6+seed(i+2)*16)*s*h,i%3?'#e3954c':'#ffce87')
    }
    cherryRoot(impact+16*s,roamY(790),s,strike);
    const p=hero(g,{dir:t>11.94?-1:1,lockLead:1,lead:arm([0,'spell'],[4.96,'spell'],[6.15,'point'],[8.34,'point'],[9.24,'shade'],[11,'reach'],[11.83,'up'],[12.61,'point'],[17.22,'point'],[18.89,'tea'],[19.64,'throw'],[21.44,'shy']),
      near:arm([0,'hip'],[8,'hip'],[9.14,'surprise'],[13.23,'out'],[18,'hip'],[20.55,'shy']),
      rest:.74*gate(11.15,12.89,.44),lookY:.75-1.6*gate(8.74,13.2)-1.34*gate(19.76,20.85),
      tilt:.1*sin(3*t)*(1-ease(21.37,22.27)),
      mood:pick([0,'curious'],[5,'happy'],[8.83,'surprised'],[11.07,'wink'],[12.36,'surprised'],[17.45,'curious'],[20.57,'laugh'],[21.87,'happy'])});
    treasureMap(p.lead[0]+37,p.lead[1]-62,.13*sin(t*4.29),1-ease(5.26,6.12));
    // With Kani clear, the coin shrinks to pocket size. Leave room for
    // the same arc over her ears in a wide view and in close-ups.
    if(t>=19.21&&flight<1){
      const go=smooth(flight),returning=1-ease(21.10,21.21);
      const loft=max(569*s,min(y-islandY(122),638));
      const spot=d=>{
        const f=smooth(d),windUp=s*recall*(1-f);
        return [lerp(x,root,f)-89*windUp,lerp(y,ground-153*s,f)-loft*4*d*(1-d)-52*windUp]
      };
      const [mx,my]=spot(flight);
      const unit=s*(1-.76*recall)*returning;
      shade(mx,roll.y,185*unit*(1-go));glow(mx,my,345*unit,'#ffe342',.65);
      goldCoin(mx,my,pivot+TAU*(go+recall),unit,.43*sin(PI*flight));
      if(flight>0)for(let i=1;i<=8;i++){
        const d=flight-.019*i;
        if(d>0){
          const [px,py]=spot(d);
          star(px,py+12*s*sin(i*3),s*(31-2*i)*sin(PI*flight),i%2?'#ffd634':'#fffacd',i*.43)
        }
      }
    }
    star(root,ground-152*s,83*s*arch(21.03,21.53),'#fffbc8',.36);
    if(toss>0&&t<19.21){
      const air=clamp((roll.y-y-209*s)/(460*s));
      shade(x,roll.y,185*s*toss*(1-.43*air),.21*(1-.58*air));glow(x,y,345*s*toss,'#ffe342',.65*toss);
      goldCoin(x,y,pivot,s*toss,rock);
      halo(x,y,235*s*toss,gate(8.83,10.81))
    }
    const stagger=gate(20.31,22.72,.39),drift=stagger*sin((t-20.38)*5.97)*s;
    const qx=lerp(lerp(k.x,x,join),x+285*s,free)+86*drift,qy=lerp(lerp(k.y-35*dig*abs(sin(t*11)),y,join),roll.y,free);
    const spinCrab=t<19.21?pivot*join+.19*rock:.28*arch(19.21,20.33);
    const size=lerp(1.48,1.22*s,join*(1-free));
    const cy=qy-216*s*arch(9.68,10.65)-242*s*arch(19.21,20.33);
    save(qx,cy,.26*drift,1-.16*abs(rock),1);c.rotate(spinCrab);
    crab({direction:t<5.4||t>20?1:-1,walk:k.walk+stagger,lift:dig*(.6+.4*sin(11*t)),shadow:t<9.7||t>20.3,
      mood:pick([0,'happy'],[5.62,'sly'],[8.71,'surprised'],[11,'angry'],[13,'surprised'],[17.38,'sleep'],[20.48,'happy']),wave:gate(20.64,22.04)},0,53*s*join*(1-free),size);
    end();
    burst(root,ground-125*s,t-8.51,312*s);
    if(win(17.15,19.65))for(let i=0;i<5;i++){
      const a=i/5*TAU+6*t;
      star(x+109*s*cos(a),y-92*s+34*s*sin(a),33*s*gate(17.15,19.65,.3),'#fff25d',a)
    }
    shock(p.head[0]+113,p.head[1]-77,9.22,1,1.36);
    burst(x,y,t-19.25,217*s,true);
    // Let them smile at one another for a beat before the long walk.
    const love=1-ease(21.91,22.37);
    if(love>0)heart(qx,cy-136,20.48,1.29*love)
  },10.71,1,[[5.87,'drop'],[8.54,'bell'],[9.78,'hop'],[10.68,'pop'],[12.93,'drop'],[17.46,'bell'],[19.28,'magic']]);

  // 29. A fox lantern, a silk theatre screen and a monster with a soft heart.
  function foxLamp(x,y,a,s){
    save(x,y,a,s);
    glow(0,0,289,'#ffb223',.78);
    line('M-51 -63 Q-36 -202 0 -163 Q36 -202 51 -63',ink,15);
    line('M-51 -63 Q-36 -202 0 -163 Q36 -202 51 -63',gold,6);
    line('M0 81V152',ink,19);line('M0 81V152',gold,10);
    path('M-7 125L-31 185H31L7 125Z','#ffb627',ink,6);
    for(let d of [-1,1]){
      save(0,0,0,d,1);
      path('M12 -67 L99 -143 L96 -19Z','#ee4325',ink,9);
      path('M54 -68L86 -115L82 -38Z','#fff2a1');end()
    }
    const body=c.createRadialGradient(-13,-12,16,0,0,115);
    body.addColorStop(0,'#fff484');body.addColorStop(.71,'#ff9b24');body.addColorStop(1,'#db1a29');
    e(0,0,111,102,body,ink,8);
    path('M-99 -23 Q-79 -73 -3 -12 Q68 -65 102 -30 Q95 50 0 79 Q-76 53 -99 -23Z','#fff7af');
    for(let d of [-1,1]){
      save(0,0,0,d,1);
      line('M22 18Q44 -9 63 8',ink,9);line('M55 32L76 23','#f35b39',9);end()
    }
    path('M-18 37Q0 24 18 37Q0 69 -18 37Z',ink);
    line('M-47 99H47',ink,21);line('M-43 99H43',gold,7);end()
  }
  function shadowCrab(x,y,a,s,kind,lift,catchKiss,answer=0){
    if(s<.01)return;
    const col='#3e2143';
    let claw;
    save(x,y,a,s);
    for(let d of [-1,1]){
      save(0,0,0,d,1);
      for(let j=0;j<4;j++){
        const h=12*sin(14*t+j*2.7+d);
        line('M'+(18+j*11)+' 5Q'+(51+j*19)+' 7 '+(71+j*20)+' '+(63-10*j+h),col,13)
      }
      const raised=max(lift,kind,d<0?catchKiss:answer);
      const px=124-22*raised,py=-13-66*raised;
      if(d<0)claw=[x-s*(px*cos(a)+(py-42)*sin(a)),y+s*((py-42)*cos(a)-px*sin(a))];
      line('M49 1Q134 11 '+px+' '+py,col,21);
      save(px,py,.06-.28*raised);
      path('M-32 2Q-34 -54 8 -67L2 -22L35 -51Q67 -5 19 22Q-24 34 -32 2Z',col);end();
      end()
    }
    save(0,-46,.18*sin(5*t)+.18*lift);
    line('M0 3Q-9 -23 2 -44',col,8);
    path('M0 -34Q-28 -29 -41 -58Q-9 -62 0 -34Q8 -67 41 -65Q29 -36 0 -34Z',col);
    end();
    e(0,0,89,52,col);
    for(let d of [-1,1]){
      save(0,0,0,d,1);
      e(29,-38,24,29,col);
      e(29,-38,12,16,'#ffea8b');dot(26,-38,6,col);
      save(29,-55,-.33+.64*max(kind,answer));line('M-21 0H21',col,11);end();
      end()
    }
    const smile=max(kind,answer)*39-19;
    line('M-27 21Q0 '+(21+smile)+' 27 21','#fff6ae',7);
    if(kind>.01){
      glow(0,-135,115,'#ff8250',.87*kind);
      littleHeart(0,-136,(2.27+.3*sin(t*8))*kind)
    }
    end();return claw
  }
  function screen(x,y,s,open,lit){
    if(open<.01)return;
    save(x,y,0,s*open,s);
    for(let d of [-1,1]){
      save(0,0,0,d,1);
      strokePole('M254 -431V0 M211 0H295',12);
      dot(254,-431,21,gold,ink,5);end()
    }
    path('M-255 -409H255V-53H-255Z','#db3942',ink,8);
    const silk=c.createRadialGradient(0,-197,50,0,-203,349);
    silk.addColorStop(0,'#fff6bc');silk.addColorStop(1,'#ee9463');
    path('M-231 -388H231V-75H-231Z',silk,'#ffda78',6);
    for(let j=-4;j<=4;j++)flower(53*j,-398,12,.24,cream);
    c.globalAlpha*=.25*(1-lit);
    path('M-231 -388H231V-75H-231Z','#362343');end()
  }
  extra(29,'Temple Shadow Play',23,()=>{
    const g=route([0,1543,778],[5.35,512,791],[10.49,512,791],[12.37,333,771],[13.17,333,771],[15.35,563,784],[20.15,563,784],[22.75,768,795],[23,768,795]);
    const k=route([0,843,815],[5.68,1038,817],[7.54,1038,817],[10.84,872,802],[12.82,872,802],[15.42,978,828],[20.61,978,828],[22.69,919,814],[23,919,814]);
    g.x-=153*nearCamera();
    const lit=gate(6.39,20.78,.74),set=gate(5.48,21.9,.76),open=gate(4.81,21.43,1.14);
    const jump=arch(10.47,11.43),sorry=ease(14.55,16.86),love=ease(16.6,17.15);
    const bounce=arch(9.66,10.57)+arch(11.29,12.25),catchKiss=gate(15.91,17.26,.39);
    const arms=gate(8.73,12.85,.51),stand=gate(5.52,21.21,.86);
    const visitor=env.sumiVisit||0,reply=visitor*gate(7.86,8.74,.22)*(.76+.24*cos(12*t));
    const pose={dir:t<5.24?-1:1,lockLead:1,lookY:.3-.9*lit,
      lead:arm([0,'grip'],[5.5,'grip'],[6.1,'far'],[7,'point'],[9.3,'point'],[11,'wave'],[13,'hip'],[14.9,'spell'],[16.15,'throw'],[17.12,'up'],[19,'shy'],[21.44,'far'],[22,'grip']),
      near:arm([0,'hip'],[10,'hip'],[10.8,'surprise'],[13,'fist'],[16.4,'out'],[18,'shy'],[22,'hip']),
      jump:147*jump,bend:28*arch(11.38,11.93),lean:-.24*jump+.2*arch(15.33,16.38),
      mood:pick([0,'happy'],[6.32,'smug'],[8.65,'curious'],[10.48,'surprised'],[12.88,'annoyed'],[14.48,'wink'],[15.17,'happy'],[16.84,'laugh'],[19.67,'happy'])};
    const p=hero(g,{...pose,measure:true});
    const lx=lerp(baseX+(p.lead[0]-pivotX)*actorSize,700+105*nearCamera(),set);
    const ly=lerp(baseY+(p.lead[1]-pivotY)*actorSize+55,691,set);
    // The stage puts the small actor in the light even at a distant camera.
    const stageX=(lx+1140)/2,raisedY=685+48*nearCamera();
    k.x=max(k.x,islandX(lx+88),g.x+257);
    k.y=lerp(k.y,islandY(raisedY),stand);
    const stageY=baseY+(k.y-pivotY)*actorSize;
    const onStage=baseX+(k.x-pivotX)*actorSize;
    let claw;
    worldSpace();
    shade(1370,789,258*open);
    screen(1370,789,1,open,lit);
    if(lit>0){
      const beam=c.createLinearGradient(lx,0,1139,0);
      beam.addColorStop(0,'#fff69c9e');beam.addColorStop(1,'#ffcb6925');
      save();c.globalAlpha*=lit;
      path('M'+lx+' '+ly+' L1138 402V713Z',beam);
      for(let i=0;i<38;i++){
        const q=fract(u*.48+seed(i));
        star(lerp(lx,1138,q),lerp(ly,427+seed(53+i)*273,q),3.7*sin(PI*q),'#fffdfa')
      }end();
      const grow=clamp((1040-onStage)/161);
      const sh=.56+.51*grow+.07*sorry;
      // A small second silhouette, with the same curl as the arm behind the bucket.
      if(visitor&&win(7.04,8.8)){
        const wave=gate(7.04,8.8,.46)*visitor;
        save();c.beginPath();c.rect(1142,404,456,307);c.clip();
        c.translate(1554,713);c.rotate(.15*sin(11*t)*wave);c.scale(1,wave);
        path('M-28 3C-53 -55 18 -77 -29 -127Q-43 -142 -26 -144C39 -117 -2 -47 23 3Z','#442645');
        for(const [x,y,r] of [[-17,-41,5],[-10,-61,4],[-7,-83,3],[-13,-109,2]])dot(x,y,r,'#ffd991');
        end()
      }
      claw=shadowCrab(1370+23*(1-2*grow),600-37*bounce,.047*sin(5.3*t)*grow,lit*sh,love,arms,catchKiss,reply)
    }
    if(stand>.01){
      save(stageX,828,0,(1080-lx)/380,(828-stageY)/118);
      c.globalAlpha*=smooth(stand*3);
      shade(0,0,156);
      path('M-159 0L-146 -104H146L159 0Z','#762139',ink,5);
      for(let j=-2;j<=2;j++){
        line('M'+(j*56)+' -90v68','#a83a42',35);
        flower(j*56,-57,16,.22,gold)
      }
      path('M-168 -118H168V-96H-168Z','#ffc56b',ink,5);
      line('M-162 -115H162',cream,5);line('M-156 -7H156',gold,9);end()
    }
    if(set>.01){
      shade(lx,795,63*set);
      save(lx,796,0,set);
      path('M-55 0L-32 -54H33L55 0Z','#8a2330',ink,5);
      line('M-51 -52H51M-49 -9H49',gold,8);end()
    }
    end();
    hero(g,pose);
    worldSpace();
    foxLamp(lx,ly,.14*sin(10*t)*(1-set),.33);
    if(claw && win(15.23,17.24)){
      const d=ease(15.67,16.61),hold=ease(16.66,17.18),arc=arch(15.67,16.61);
      const startX=baseX+(p.mouth[0]-pivotX)*actorSize+23*actorSize;
      const startY=baseY+(p.mouth[1]-pivotY)*actorSize;
      const x=lerp(lerp(startX,claw[0],d),1370,hold);
      const y=lerp(lerp(startY,claw[1],d)-166*arc,495,hold);
      const scale=gate(15.23,17.24,.31);
      glow(x,y,96,'#ffb74e',.86*scale);
      littleHeart(x,y,scale*(.95+.37*arc),-.24*sin(8*d));
      burst(claw[0],claw[1],t-16.62,67)
    }
    glow(onStage,stageY-92*actorSize-27*bounce,55+44*actorSize,'#ffce57',.84*lit);
    end();
    kani(k,{direction:t<7.4||t>13.1?1:-1,mood:pick([0,'normal'],[6.55,'curious'],[8.1,'sly'],[12.93,'sad'],[16.51,'happy']),
      lift:arms,dance:love,wave:gate(18,21)+reply},27*bounce/actorSize);
    shock(p.head[0]+88,p.head[1]-32,10.48,1,1.29);
    doubt(k.x+127,k.y-147,13.07);

  },17.83,3,[[5.88,'drop'],[6.7,'magic'],[10.48,'hop'],[13.42,'drop'],[15.77,'magic'],[16.7,'bell']]);
}
