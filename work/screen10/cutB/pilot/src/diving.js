// The falling tide. Fixed marks and both ends of a shot are in island
// coordinates. Below the surface the camera gently follows the bubble.
{
const pearl='#fffce2',ice='#aafffc',abyss='#192f54';
const leap=(a,b)=>{const q=phase(a,b);return 4*q*(1-q)};
const between=(a,b,q)=>[lerp(a[0],b[0],q),lerp(a[1],b[1],q)];
const wash=(y,Y,...stops)=>{
  const g=c.createLinearGradient(0,y,0,Y);
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));return g
};

function pearlAir(x,y,r){
  if(r<.4)return;
  dot(x,y,r,'#adffff25','#94f7ff',max(1,r*.14));
  e(x-r*.39,y-r*.54,r*.34,r*.17,pearl,null,0,-.58);
  dot(x+r*.51,y+r*.48,r*.14,ice)
}

// Each fin beats in a different plane. A push from the tail precedes
// the small roll of the back. The open mouth lands at x = -56.
function anthias(x,y,a,s,q=0,rose=false,turn=1){
  const beat=sin(t*11+q),scale=abs(s);
  save(x,y,a,s*turn,scale);
  const rind=rose?'#ad265c':'#a1332d',back=rose?'#ff477a':'#ff9229';
  save(35,0,.15*beat,.84+.16*cos(t*11+q),1);
  path('M-7 0Q20 -25 36 -21Q27 0 36 21Q19 27 -7 0Z',back,rind,3);
  line('M12 0L29 -12M14 4L29 14',pearl,3);end();
  path('M-19 -12Q-10 -49 22 -21L26 -9L29 22L2 26Z',back,rind,3);
  const body='M-53 4Q-43 -21 -16 -22Q12 -25 43 0Q21 22 -7 22Q-38 23 -53 4Z';
  path(body,wash(-21,22,back,rose?'#ff7b99':'#ffd643',pearl),rind,3);
  save();c.clip(new Path2D(body));
  line('M-5 -23Q-18 -6 -5 23M21 -18Q9 -5 24 17',pearl,10);
  line('M5 -23Q-9 -6 6 22',rind,3);end();
  dot(-31,-5,9,pearl,rind,2);dot(-33,-4,6,abyss);dot(-35,-7,2.4,'white');
  line('M-51 8Q-42 12 -39 7',rind,2.5);
  save(-7,4,.34*beat);path('M0 0Q4 -6 23 -2Q14 15 0 9Z',back,rind,2);end();
  end()
}

// A fan of coral, cups of sponge and long leaves anchored at the same
// rock. The current is strongest at the free tips.
function garden(x,y,s,j){
  save(x,y,0,s,abs(s));
  for(let i=0;i<6;i++){
    save(14*i,2,.19*i-.63+.1*sin(t*1.65+j+i*.6),.74+.28*seed(i+j),.44+.76*seed(7*i+j));
    const blade='M0 0C-42 -69 27 -109 -5 -207C70 -119 -13 -88 0 0Z';
    path(blade,wash(-206,0,i%2?'#aaf686':'#5cffd6','#1eb4a3','#0b4078'),'#165d85',3);
    line('M0 -7C-19 -74 22 -122 -2 -193','#fffdb768',3);
    end()
  }
  save(-27,4,-.36+.44*seed(j)+.03*sin(t*2+j),.68+.54*seed(j+77));
  const fan='M0 0Q-12 -48 -1 -131M-5 -43Q-53 -60 -44 -120M-46 -79Q-74 -82 -71 -105M-4 -80Q31 -84 32 -112M-4 -21Q52 -22 55 -65M6 -83Q18 -93 13 -122';
  line(fan,'#8e375d',19);line(fan,wash(-127,-3,'#ffec9b','#ff8876','#ec3770'),14);
  line('M-10 -41Q-8 -54 -10 -67M-51 -84L-49 -113M28 -107L27 -97','#fff4cc',3.3);
  for(const [a,b] of [[-1,-131],[-44,-120],[-71,-105],[32,-112],[55,-65],[13,-122]]){
    dot(a,b,8,'#ffc980');dot(a-2,b-2,4,pearl)
  }
  end();
  for(let i=0;i<3;i++){
    save(58+19*i,-2,.39*i-.2,.84,[.84,1.08,.56][i]*(.64+.65*seed(j-51)));
    path('M-13 2Q-22 -49 -20 -86L20 -86Q16 -39 12 0Z',
      wash(-90,0,'#ff95cb','#bd68dd','#482d8a'),'#3c4279',3.5);
    e(0,-86,21,10,'#55247e','#ffbece',5);e(-6,-88,9,4,'#391961');
    for(let k=0;k<4;k++)dot(9*cos(4*k),-69+13*k,4,'#78399a');
    end()
  }
  for(let i=0;i<6;i++){
    const a=54*i-125,b=17*seed(i+j);
    e(a,b,47,24,wash(b-25,b+13,'#6bc6d1','#386799','#19345d'),'#144270',3);
    e(a-12,b-15,15,4,'#a8fff497',null,0,-.19)
  }
  end()
}

// A moving meniscus crosses the painting as the friends go under.
// Draw through the whole 32:9 width including the panorama wings.
function lagoon(depth,dark=false){
  const t=u;
  if(depth<=0||env.track)return;
  worldSpace();
  const top=1140-1204*depth,left=env.panorama?-1080:-100,right=1920-left;
  const edge=new Path2D();edge.moveTo(left,top);
  for(let x=left;x<right;x+=128){
    const y=top+17*sin(t*3+x/143);
    edge.quadraticCurveTo(x+65,y-32,x+128,y)
  }
  const sea=new Path2D(edge);sea.lineTo(right+144,1200);sea.lineTo(left,1200);sea.closePath();
  save();c.clip(sea);
  c.fillStyle=dark?wash(0,1090,'#478cc4','#275caf','#303095','#181958','#141644'):
    wash(0,1080,'#9bfff2','#11c8d2','#0696bf','#13528c','#102e6c');
  c.fillRect(left,-50,right-left,1220);
  glow(1120,-48,898,dark?'#6ad5ff':'#fffad1',.47);
  const moon=env.night||0;
  if(moon>.01){
    save();c.globalAlpha*=moon;
    c.fillStyle='#18275a45';c.fillRect(left,-50,right-left,1220);
    save(1373+18*sin(.72*t),0);
    path('M-54 -5H68L-94 1060L-857 1060Z',wash(0,1040,'#e1faff96','#c6efff37','#92cef80a'));
    path('M-91 -5H-68L-556 969L-722 969Z',wash(0,970,'#e3faff71','#cbecff34','#ceffff00'));
    for(let i=0;i<38;i++){
      const q=seed(i+4),z=.59+.38*sin(2*t+i);
      e(59*sin(5*q+3*i)-77*q+16*cos(t+i),198*q*q,4+31*z,1+2*z,'#e6ffffbe')
    }
    end();end()
  }
  for(let i=0;i<(env.panorama?25:14);i++){
    const x=left+181*i+47*sin(t*.71+i*71),tilt=(1220-x)*.47+39*cos(t*.83+2*i);
    save(x,0);
    const w=17+83*seed(i+4);
    path('M0 -5L'+w+' -5L'+(w*2-tilt)+' 1050L'+(-w-tilt)+' 1050Z',wash(0,1050,'#fbfff52e','#bcfffc12','#a2fffa00'));
    end()
  }
  // Small moving patches of light threaded by the surface ripples.
  for(let i=0;i<(env.panorama?96:62);i++){
    const x=left+seed(i+25)*(right-left)+38*sin(t+i),y=9+114*seed(i+68)**2;
    e(x,y+5*cos(2*t+i),14+68*seed(i+42),2+7*seed(i+77),'#effff84c',null,0,.04*sin(i+t))
  }
  for(let i=0;i<34;i++){
    const x=left+fract(.026*t+.023*i)*(right-left),y=285+77*sin(t*.8+i*.18)+158*seed(i);
    save(x,y,.2*sin(t*2+i),.63+.59*seed(i+29));
    path('M-12 0Q7 -18 28 -1Q13 13 -12 1L-21 8V-10Z',dark?'#122a7066':'#0c648b75');end()
  }
  const fall=(1-depth)*353,drift=56*sin(.48*t);
  for(let i=0;i<(env.panorama?33:18);i++){
    const x=left+139*i+drift*.49,y=903-285*seed(i+28)+fall;
    save(x,y,.06*sin(i),1.26);
    path('M-117 419L-88 65Q-48 21 -34 55L-11 0Q31 -17 76 41L91 371Z',wash(0,382,'#18578089','#132f65'));
    line('M-16 17L-41 64L-49 57L-63 87','#64e9eb3f',7);
    end()
  }
  const bottom=899+fall;
  save(0,bottom);
  path('M-1120 104Q-495 -244 149 14Q526 137 892 17Q1201 -42 1591 27T3140 -16V411H-1120Z',
    wash(-48,197,dark?'#616cca':'#42bdd5','#2672a7','#142f69'));
  for(let i=0;i<(env.panorama?122:73);i++){
    const x=left+seed(81+i)*(right-left),y=82+99*seed(i+22);
    e(x+drift,y,6+15*seed(i),3,'#aaf7f659')
  }
  end();
  for(const [x,y,s] of [[-911,910,1.55],[-490,956,-1.2],[-216,948,.87],[24,927,-1.73],
    [284,1006,1.38],[596,1052,-.81],[987,990,.61],[1352,1030,-.9],[1644,991,-1.31],
    [1884,951,1.84],[2180,1011,-1.53],[2440,951,1.31],[2831,866,-1.96]]){
    if(x>=left-198&&x<=right+198)garden(x+drift,y+fall,s,x)
  }
  if(dark){
    for(let i=0;i<(env.panorama?13:7);i++){
      const tx=left+90+i*310+47*cos(.71*t+i);
      const q=fract(.035*t+seed(i+11)),ty=855-977*q;
      const beat=sin(t*3.48+i),color=i%2?'#ff8fd4':'#85faff';
      save(tx,ty,.13*sin(t*.83+i),.47+.38*seed(i+20),.71);
      c.globalAlpha*=.78*sin(PI*q);
      glow(0,-29,115,color,.64);
      for(let k=-2;k<=2;k++){
        const d=9*sin(2.6*t+.6*i+k*.41);
        const strand=new Path2D();strand.moveTo(15*k,0);
        strand.bezierCurveTo(13*k+d,36,16*k-2*d,51,14*k+d,78-6*abs(k)+12*beat);
        line(strand,color,2.7);dot(14*k+d,78-6*abs(k)+12*beat,3,pearl)
      }
      save(0,-4,0,1+.12*beat,1-.16*beat);
      path('M-54 1C-54 -77 53 -77 54 1Q39 18 27 3Q13 17 1 4Q-12 17 -26 2Q-40 16 -54 1Z',color+'95',pearl,3);
      line('M-43 -17Q-36 -41 -13 -43',pearl,3.8);
      for(let j=0;j<4;j++)dot(-27+18*j,-11,3.8,ice);
      end();end()
    }
  }
  for(let i=0;i<(env.panorama?117:74);i++){
    const q=fract(seed(i+40)+t*(.03+.048*seed(20+i))),x=left+(right-left)*seed(i+128)+25*sin(i+q*8),y=1090-1130*q;
    const r=sin(q*PI)*(3+10*seed(11+i));
    if(i%4===0)pearlAir(x,y,r);
    else dot(x,y,.28*r,i%3?'#d4ffff99':'#fffbabce')
  }
  end();line(edge,'#78f3edc2',25);line(edge,'#f3ffff',8);
  end()
}

function capsule(x,y,r,squeeze){
  if(r<.004)return;
  save(x,y,.024*sin(3*t),r*531*squeeze/100,r*393/(100*squeeze));
  const g=c.createRadialGradient(0,0,9,0,0,100);
  for(const [d,f] of [[0,'#aaffff03'],[.7,'#80fcff0d'],[.9,'#a4fdff38'],[.97,'#c7ffff99'],[1,'#44dcffc4']])g.addColorStop(d,f);
  dot(0,0,100,g,'#1c70ad',2.2);dot(0,0,99.2,null,'#f3ffff',1.45);
  line('M-95 7Q-99 -50 -55 -78','#ffd7f8',2.9);
  line('M-51 81Q24 122 82 48','#85ffff',3);
  line('M-34 90Q-13 99 4 96','#fff9b2',2);
  e(-61,-66,16,4.7,'#ffffffcd',null,0,-.74);dot(-78,-45,3.8,pearl);
  e(64,68,11,3.5,'white',null,0,-.73);
  for(const [dx,dy] of [[-89,42],[39,-91],[84,-52]])star(dx,dy,3.3+3*sin(3*t+dx)**4,pearl,.4);
  end()
}

// 71. Sumi inflates their diving bell in three breaths. An inquisitive
// fish taps on the glass. Kani returns the knock and calls a whole shoal.
extra(71,'The Bubble Expedition',28,()=>{
  const sea=ease(6.23,9.78)-ease(20.81,23.62);
  lagoon(env.world?ease(6.23,9.78):sea,!!env.world);
  const close=nearCamera(),on=ease(4.73,6.52)-ease(23.37,25.09);
  const z=lerp(1,max(.91,.54/actorSize),sea);
  const air=islandX(912-27*close),sand=islandY(848);
  const cx=air+sea*(islandX(931+132*sin(.63*t)*(1-.66*close))-air);
  const cy=lerp(sand-196,islandY(530+38*sin(1.48*t)),sea)-on*(76-41*close)
    +134*arch(6.02,9.88)+89*arch(20.47,23.56);
  const breath=arch(.29,1.44)+arch(1.8,2.65)+arch(3.08,4.03);
  const puff=arch(1.43,1.89)+arch(2.62,3.15)+arch(3.98,4.77);
  const expand=.18*ease(1.32,1.99)+.23*ease(2.57,3.22)+.59*ease(3.85,5.25);
  const squash=1+.046*puff-.016*breath+.017*on*sin(3*t)+.079*arch(23.98,24.92);
  const bob=sin(2.69*t),reach=gate(12.54,16.42,.84);
  const gx=cx-94*z,gy=lerp(sand,cy+(217+13*bob)*z,on);
  const sx=cx+139*z,sy=lerp(sand+8,cy+(199+32*sin(t*2.88))*z,on);
  const tap=leap(13.33,14.07)+leap(14.69,15.39);
  const kx=cx+z*(327+89*reach+39*tap),ky=lerp(sand+19,cy+z*(152-61*reach+22*cos(2.55*t)),on);
  const startle=leap(11.98,12.77),dive=gate(5.41,9.17,.92),returning=gate(20.51,24.31,1.11);
  const g=girl({shadow:!on,dir:1,rest:.64*gate(4.42,25.45,1.68),lean:.15*breath-.17*puff+.16*reach-.17*startle+.087*sea*bob,
    bend:26*arch(4.34,5.61)+34*arch(24.67,25.55),lookX:.9,lookY:.86-.79*sea-.91*returning-.7*gate(15.91,20.44,.65),
    tilt:.09*bob+.19*dive-.19*returning,wind:.18+.38*sea,listen:breath+startle,rustle:.59*dive-.72*returning,energy:.24*on,
    lead:arm([0,'hang'],[1.87,'point'],[3.86,'hang'],[4.73,'wave'],[6.12,'out'],[8.1,'reach'],[10.9,'point'],
      [13,'cheek'],[15.51,'point'],[17.26,'wave'],[20.32,'wave'],[21.83,'up'],[23.75,'hang'],[25.31,'wave'],[27.39,'hang']),
    near:arm([0,'hip'],[4.32,'surprise'],[6.2,'out'],[9.33,'shy'],[12.4,'surprise'],[13.8,'hip'],[18.39,'shy'],[22.7,'out'],[25.16,'hip']),
    mood:pick([0,'curious'],[2.64,'happy'],[4.02,'surprised'],[5.98,'laugh'],[7.68,'sleep'],[9.12,'curious'],[12.03,'surprised'],
      [13.31,'happy'],[15.61,'laugh'],[17.34,'surprised'],[18.74,'happy'],[21.1,'laugh'],[24.95,'surprised'],[25.96,'happy'])},gx,gy,S*z);
  if(!on)shade(sx,sy,97,.23);
  sumi(sx,sy,{lookX:-.86+1.79*gate(9.22,21.42,1.27),lookY:-.65*expand+.89*dive,
    squash:.79*breath-.82*puff+.26*sea*sin(3*t)+.71*arch(24.52,25.48),tilt:-.16*breath+.22*puff+.14*on*cos(2.23*t),
    wave:gate(5.27,8.04)+gate(10.49,11.86)+gate(15.82,20.04)+gate(25.71,27.68),
    mood:pick([0,'happy'],[.63,'sleep'],[1.31,'surprised'],[1.97,'sleep'],[2.56,'surprised'],[3.11,'sleep'],[3.89,'surprised'],
      [5.24,'happy'],[9.53,'laugh'],[11.57,'happy'],[14.06,'surprised'],[15.48,'laugh'],[17.42,'happy'],[24.81,'shy'],[26.62,'laugh'])},z);
  crab({direction:win(8.76,21.58)?1:-1,shadow:!on,lift:arch(4.06,5.58)+startle+tap+gate(21.86,23.9),
    rim:.36*sea,wave:gate(16.08,20.15)+gate(25.99,27.46),dance:gate(5.35,7.53)+gate(25.24,25.97),
    mood:pick([0,'happy'],[1.48,'surprised'],[3.24,'sly'],[4.28,'surprised'],[5.59,'happy'],[7.44,'sleep'],[9.01,'normal'],
      [11.99,'surprised'],[13.03,'sly'],[15.49,'surprised'],[16.71,'happy'],[24.93,'surprised'],[25.88,'happy'])},kx,ky-80*startle*z,1.5*z);
  const free=ease(2.48,5.05),pop=ease(24.85,25.24);
  const bx=lerp(sx-15,cx,free),by=lerp(sy-68+20*breath,cy,free);
  save();c.globalAlpha*=1-pop;
  capsule(bx,by,z*(expand+.13*pop),squash);end();
  if(env.world)roundAir(g.head[0],g.head[1]+13,195*pop,.13*sin(2*u));
  if(win(8.99,21.24)){
    const entry=ease(9.1,11.97),out=ease(15.46,20.43);
    const fx=cx+z*(599+740*(1-entry)+724*out+38*startle+94*(leap(13.69,14.55)+leap(15.05,15.87)));
    const fy=cy+z*(-145*(1-entry)-163*out+18*sin(2*t));
    const turn=1-2*ease(15.55,16.09);
    anthias(fx,fy,.19*sin(t*3),z*1.28*gate(8.99,21.24,.81),0,true,(turn<0?-1:1)*(.35+.65*abs(turn)));
    for(let i=0;i<14;i++){
      const q=phase(15.21+i*.13,19.36+i*.13);
      if(!q||q===1)continue;
      const theta=.19-q*3.58,r=1.13+.14*sin(i*8.01);
      const x=cx+z*(573*r*cos(theta)+381*(1-q)**7-476*q**7);
      const y=cy+z*(416*r*sin(theta)+24*sin(i*5.2+t*2));
      anthias(x,y,.63*cos(theta),z*(.66+.23*seed(i))*min(1,q*7,(1-q)*7),i,i%4===0)
    }
  }
  for(const a of [11.98,13.68,15.04])burst(cx+529*z,cy+2*z,t-a,81*z,true);
  shock(kx-8*z,ky-144*z,11.98,1,z);shock(...g.ear,4.12);heart(sx-36,sy-195,25.47,1.26);
  for(let i=0;i<16;i++){
    const q=phase(24.87,26.52),a=TAU*i/16;
    pearlAir(bx+(459+120*q)*cos(a),by+(302+81*q)*sin(a)-176*q,(13+10*seed(i))*sin(PI*q))
  }
  for(const a of (env.world?[6.21]:[6.21,23.27]))for(let i=-1;i<=1;i++)splash(air+i*283,islandY(947),t-a,.97)
},17.97,3,[[1.4,'drop'],[2.63,'drop'],[4.01,'magic'],[6.26,'splash'],[9.29,'bell'],[11.98,'drop'],[13.68,'hop'],[15.04,'hop'],[16.27,'magic'],[20.96,'bell'],[23.28,'splash'],[24.9,'pop']]);

// The knotted part of the tail follows the belly with a small delay.
// The coronet dips with the neck and the fan beats twice per swish.
function seaPony(x,y,s,a,bow,smile,turn){
  const edge='#6b2654',golden='#ffbe49',salmon='#ff596e',beat=sin(14*t);
  save(x,y,a,s*(turn<0?-1:1)*(.39+.61*abs(turn)),s);
  glow(0,-28,173,'#ffb438',.43);
  save(27,-13,.06*beat,.89+.12*cos(t*14),1);
  path('M-16 -23Q32 -65 41 -38Q74 -29 45 -6Q65 15 33 17L0 32Z',
    wash(-48,31,'#ffeb9c','#ff7188','#c14386'),edge,3.8);
  line('M-3 -5L33 -32M4 -2L42 -19M4 3L35 6','#fff0b0',3);end();
  save(5,37,.21*sin(t*4.31-.7));
  const tail='M-11 -7C-4 40 77 19 76 63C75 116 -3 100 19 63Q31 44 49 64';
  line(tail,edge,20);line(tail,wash(-9,90,salmon,'#ff933b',golden),13);
  line('M70 53C81 88 47 104 26 86','#fff1ac',4.4);dot(49,64,5.9,pearl);end();
  path('M-11 -78C53 -73 17 -31 36 4Q51 38 29 62Q-4 54 -30 36C-79 -1 -6 -37 -11 -78Z',
    wash(-78,65,'#ef4569','#ff7d43','#ffd457','#ff934c'),edge,4.2);
  path('M-8 -50C15 -30 -50 -3 4 46C-25 41 -72 8 -8 -50Z','#fff2c4');
  line('M-36 2L-15 5M-31 16L-13 18M-23 27L-6 28','#ffa36f',3);
  for(let i=0;i<5;i++){
    const dx=16+9*sin(i*1.5);
    dot(dx,-31+i*19,5.7,'#d85250');dot(dx,-33+i*19,4.3,'#fff797')
  }
  save(6,-80,-.55*bow+.05*sin(5*t));
  path('M-36 -14Q-57 -56 -28 -55Q-22 -83 -1 -62Q20 -72 15 -47Q53 -55 32 -26L14 -3Z',
    wash(-71,-18,golden,'#ff5268','#c94472'),edge,4.2);
  line('M-22 -39L-30 -48M-6 -45L-6 -58M8 -34L23 -40','#ffe5a0',3);
  const brow='M-66 16C-64 -51 24 -61 33 -2C39 51 -18 56 -45 39L-85 52Q-92 43 -93 31Z';
  path(brow,wash(-44,47,golden,'#ffad3b','#ff854d','#ffd175'),edge,4.6);
  line('M-56 -10Q-27 -44 5 -25','#fff1b1',5.2);
  e(-90,41,9,16,salmon,edge,3,-.24);e(-94,42,3.9,9,edge,null,0,-.24);
  e(1,21,12,6,'#fa5c70');e(-2,19,4.2,2,pearl);
  if(smile||bow>.7)line('M-46 6Q-34 -14 -21 4',edge,5.4);
  else{
    e(-31,-1,17,20,pearl,edge,3.6);e(-35,0,11,15,abyss);e(-34,9,7,4,'#1799ac');
    dot(-38,-6,5,'white');dot(-30,3,2.4,pearl)
  }
  line('M-44 27Q-33 34 -20 23',edge,3);
  for(const [a,b] of [[6,-18],[15,-8],[6,-4]])dot(a,b,3.3,pearl);
  end();end()
}

function roundAir(x,y,r,spin){
  if(r<=.05)return;
  save(x,y,spin,r/100);
  const g=c.createRadialGradient(0,0,45,0,0,100);
  g.addColorStop(0,'#a8fdff00');g.addColorStop(.79,'#75e7ff16');g.addColorStop(1,'#9bfcffa8');
  dot(0,0,99,g,'#163d85',3.3);dot(0,0,97,null,ice,2.4);
  line('M-84 -32Q-75 -65 -41 -82',pearl,6);
  line('M44 79Q64 68 78 47','#ffc1c8',5);
  dot(-88,-15,4,pearl);star(72,-64,10,pearl);end()
}

// Keep the lagoon floor under their feet until the next destination is known.
diveWalk=(route,index)=>{
  if(route.story!==71||!env.world)return;
  const depth=index===71?1:1-smooth(route.age/route.seconds);
  lagoon(depth,true);
  env.diveMask=depth
};
diveMask=(p,r)=>roundAir(p.head[0],p.head[1]+13,195*r,.13*sin(2*u));

// 72. Three beats and a curtsy. The impatient dancer goes a beat too
// early, tumbles, then gets it right when Sumi counts them in.
extra(72,'The Seahorse Waltz',24,()=>{
  const sea=ease(1.38,4.33)-ease(20.24,22.58);
  const paired=env.source===70&&!!env.world;
  lagoon(paired?1-ease(20.24,22.58):sea,true);
  const z=lerp(1,max(.84,.72/actorSize),sea);
  const X=islandX(988),ground=islandY(844-55*sea),gx=X-433*z,sx=X+513*z;
  const greet=arch(4.21,5.74),early=leap(6.56,7.88),oops=leap(7.88,8.48),hush=gate(8.49,11.38,.47);
  const count=arch(9.03,9.59)+arch(9.73,10.26)+arch(10.47,11.06);
  const sideStep=gate(11,17.26,.57),bow=arch(17.68,19.36);
  const beat=TAU*(t-11.12)/2.04,twist=TAU*ease(13.18,15.28);
  const hover=sea*(.56+.44*sin(2*t));
  const bob=sin(beat)*sideStep,skip=sideStep*((1+cos(beat*3))/2)**2;
  const gy=ground-10*hover,sy=ground-z*(47+18*hover+33*count)*sea;
  const drum=.59*bob+.63*count;
  const sO={lookX:-.89,lookY:.73-.67*sea-.63*early,walk:0,wave:gate(.21,1.56)+gate(3.21,5.38)+gate(18.9,21.04),
    squash:.67*count-.36*skip+.53*bow+.42*oops,tilt:-.13*bow+.19*drum+.13*sin(3*t)*sea,
    mood:pick([0,'happy'],[1.32,'surprised'],[3.06,'happy'],[6.72,'surprised'],[8.29,'shy'],[9.11,'neutral'],[11.12,'happy'],
      [13.66,'laugh'],[16.48,'happy'],[19.22,'shy'],[20.03,'happy'],[22.38,'laugh'])};
  const rest=sumi(sx,sy,{...sO,measure:true},1.13*z),direct=gate(8.64,17.65,.53);
  if(direct>0){
    sO.reachL=between(rest.left,[sx-z*(178+39*bob),sy-z*(133+83*drum)],direct);
    sO.reachR=between(rest.right,[sx+z*(141-39*bob),sy-z*(136-71*drum)],direct)
  }
  if(sea<1)shade(sx,ground,99,.23*(1-sea));
  sumi(sx,sy,sO,1.13*z);
  const g=girl({dir:1,shadow:!sea,rest:gate(2.42,22.42,1.96),
    lookX:.95,lookY:.85-.68*sea-.71*early+.36*oops,tilt:.21*greet-.19*early+.12*bob+.08*bow,
    lean:.12*sea+.28*bow-.17*early+.1*bob+.09*count,listen:greet+count,bend:17*skip+27*oops,
    wind:.35+.23*sea,rustle:.49*bob-.69*early,energy:.34*sideStep,
    mood:pick([0,'happy'],[1.76,'sleep'],[3.41,'curious'],[5.13,'happy'],[6.77,'surprised'],[8.21,'sad'],[9.11,'curious'],
      [10.87,'happy'],[13.42,'laugh'],[15.33,'happy'],[17.94,'sleep'],[19.11,'happy'],[21.56,'surprised'],[22.61,'laugh']),
    lead:arm([0,'hang'],[1.16,'spell'],[3.16,'cheek'],[4.62,'wave'],[6.16,'hang'],[7.45,'point'],[8.89,'cheek'],[10.23,'spell'],
      [11.24,'lift'],[13.02,'reach'],[14.28,'wave'],[15.26,'lift'],[16.23,'reach'],[17.85,'tea'],[19.54,'wave'],[21.62,'wave'],[23.78,'hang']),
    near:arm([0,'hip'],[3.67,'shy'],[6.34,'hip'],[7.43,'surprise'],[8.63,'shy'],[10.68,'hip'],[13.44,'out'],[16.09,'shy'],[22.67,'hip'])
  },gx,gy,S*z);
  const helm=(paired?1:ease(.31,1.62))-ease(22,22.62);
  roundAir(g.head[0],g.head[1]+13*z,195*z*helm,.13*sin(2*u));
  const middle=X+49*z,spread=149+39*bob;
  const r1=.5+.5*cos(twist),rot=sin(twist);
  const kx=middle-z*(cos(twist)*spread+67*early+51*oops+32*count);
  const ky=ground-z*sea*(170+142*rot+27*abs(rot)+61*skip+231*early+43*oops+20*greet-22*bow+18*count);
  const coast=1-ease(3.38,5.43)+ease(19.27,20.44);
  const px=middle+z*(cos(twist)*spread+72*early+304*coast);
  const py=ground-z*(242-153*rot+42*abs(rot)+51*skip+39*early-36*greet-32*bow+12*sin(2.7*t)+338*coast);
  const turn=1-2*gate(13.39,15.09,.49),show=ease(paired?1.12:3.16,4.53)-ease(19.37,20.53);
  // A thin oval catches the light beneath the two dancers.
  if(sea>0){
    save(middle,ground-29*z,0,z);c.globalAlpha*=sea;
    glow(0,-149,369,'#70a3ff',.26);
    for(let i=0;i<21;i++){
      const a=i/21*TAU+t*.58,fx=314*cos(a),fy=48*sin(a);
      glow(fx,fy,32,ice,.61);star(fx,fy,(5+6*sin(3*t+i)**2)*(1+.46*count),i%2?pearl:ice)
    }
    end()
  }
  const guest=()=>{if(show>0)seaPony(px,py,z*show*(1-.12*rot),.21*bob+.18*early-.11*count,greet+bow,sideStep>.1||bow>.27,turn)};
  if(rot>=0)guest();
  const ks=1.69*z*(1+.12*rot);
  // The failed leap rolls forward once before he settles onto his feet.
  save(kx,ky-57*ks,TAU*ease(6.56,7.85)+.11*bob+.23*oops);
  crab({direction:r1>.51?1:-1,shadow:!sea,lift:early+oops+skip,wave:gate(4.29,5.31)+gate(18.97,21.23),
    dance:sideStep+gate(22.69,23.77),rim:.27*sea,glance:-.86*hush,
    mood:pick([0,'sly'],[1.6,'surprised'],[3.22,'normal'],[5.37,'happy'],[6.23,'sly'],[7.03,'surprised'],
      [7.89,'sleep'],[8.47,'sad'],[10.38,'normal'],[11.93,'happy'],[17.88,'sleep'],[18.84,'happy'])},0,57*ks,ks);
  end();
  if(rot<0)guest();
  shock(kx,ky-157*z,7.74,1,z);shock(...g.ear,6.69,1,z);
  for(const a of [9.28,9.99,10.74]){
    const f=phase(a,a+1.23);
    if(f>0&&f<1)pearlAir(sx-z*(166+305*f),sy-z*(169+158*f),23*z*sin(PI*f))
  }
  if(direct>0)star(...sO.reachL,24*z*direct,pearl,.39);
  burst(middle,ground-241*z,t-15.29,174*z,true);
  heart(middle,ground-387*z,18.48,1.52*z);
  for(const a of [1.71,22.24])splash(X,islandY(942),t-a,1.65);
  if(t>21.59){
    const surf=gate(21.59,24,.34);
    e(gx,ground+3,198*surf,23*surf,'#2ca6c952','#e3ffff',3*surf);
    splash(gx,ground,t-22.28,1.13);
    for(let i=0;i<15;i++){
      const d=phase(22.13+i*.014,22.94+.54*seed(i+77));
      if(d>0&&d<1)pearlAir(gx+268*cos(TAU*i/15)*d,lerp(ground-269,ground,d)-174*sin(PI*d)*sin(TAU*i/15),20*z*sin(PI*d))
    }
  }
},12.53,3,[[.77,'magic'],[1.75,'splash'],[4.06,'bell'],[6.61,'hop'],[7.91,'pop'],[9.28,'drop'],[9.99,'drop'],[10.74,'drop'],[11.12,'hop'],[13.19,'hop'],[15.3,'magic'],[18.37,'bell'],[22.27,'splash']]);

// Every point has its own bend. The small star keeps one arm curled
// against its cheek until Kani stands in for it with one enormous claw.
function aster(x,y,s,angle,fifth,wave,child,smile,touch){
  if(s<.002)return;
  save(x,y,angle,s);
  const edge=child?'#9d2c43':'#932963',skin=child?'#ff8b36':'#e754a0';
  const base=(a,r)=>[r*sin(a),-r*cos(a)];
  const shape=new Path2D(),freckles=[];
  shape.moveTo(...base(-PI/5,36));
  for(let i=0;i<5;i++){
    const a=TAU*i/5;
    let r=i===4?lerp(32,85,fifth):i===0?78:84;
    const bend=(i===4?.31*wave:i===1?-.22*wave:i===0?.08*sin(t*3.48):0)+.03*sin(t*5+i);
    let mid=a+bend+(child?(.23*arch(16.76,17.42)-.29*arch(17.65,18.22)+.19*arch(18.86,19.36))*sin(a):0);
    if(i===4&&touch?.amount){
      // Keep the tip on the claw even as the star rocks and grows.
      const dx=touch.x-x,dy=touch.y-y;
      r=lerp(r,hypot(dx,dy)/s,touch.amount);
      mid=lerp(mid,TAU+atan2(dx,-dy)-angle,touch.amount)
    }
    shape.bezierCurveTo(...base(a-.44,39),...base(mid-.19,r+5),...base(mid,r));
    shape.bezierCurveTo(...base(mid+.18,r+5),...base(a+.43,39),...base(a+PI/5,36));
    if(r>52)for(let f of [.52,.71])freckles.push(base(lerp(a,mid,f),r*f))
  }
  path(shape,wash(-83,68,child?'#fff08c':'#ffcbbc',skin,child?'#f6503d':'#ac387e'),edge,4.7);
  for(const [fx,fy] of freckles){
    dot(fx,fy,4.4,edge+'75');dot(fx-1,fy-2,3.8,pearl)
  }
  e(0,3,33,27,child?'#ffd18d':'#ffa49b');
  for(const side of [-1,1]){
    save(side*14,-2);
    if(smile)line('M-7 0Q0 -11 7 0',ink,4.8);
    else{
      e(0,0,6.8,10.8,ink);dot(-2,-4,2.8,'white');
      if(fifth<.54)e(-1,7,5.6,3.8,ice)
    }
    e(8*side,13,7.6,4.1,'#ff746d');end()
  }
  line(smile?'M-8 9Q0 23 8 9':fifth<.54?'M-6 15Q0 8 6 15':'M-6 10Q0 15 6 10',ink,3.5);
  end()
}

// 73. Two big sisters surface to wave. The little one cannot answer.
// Kani's imitation works so well that the missing arm finally waves back.
extra(73,'One Arm Short',26,()=>{
  const close=nearCamera(),boost=max(1,.39/actorSize);
  const x=islandX(1068-34*close),y=islandY(848-31*close),shore=islandY(950);
  const gx=x-max(555,251/actorSize),gy=islandY(806);
  const sx=x+max(344,178/actorSize),sy=islandY(830);
  const search=gate(1.19,6.74,1.18),kneel=gate(2.07,24.53,1.49);
  const peep=gate(3.21,6.87,1.06),wait=gate(7.21,14.18,.74);
  const hide=arch(4.06,5.73),copy=gate(9.16,14.69,.55);
  const urge=arch(9.48,10.36)+arch(10.73,11.67)+arch(12.12,12.88);
  const open=ease(12.77,13.43),cheer=gate(13.45,17.42,.58);
  const parade=gate(18,21.82,.74),bye=gate(21.86,25.08,.67);
  const g=girl({dir:1,rest:kneel,tilt:.23*search+.11*wait-.14*arch(13.1,14.14)+.08*parade*sin(t*4),
    lean:.18*search+.21*wait-.11*cheer+.07*bye,bend:27*arch(2.03,3.51)+14*urge,
    wind:.26,listen:hide+.62*urge,lookX:.93,lookY:.97-.44*wait-.65*cheer-.35*gate(21.68,23,.5),
    lead:arm([0,'hang'],[1.82,'point'],[3.12,'hang'],[4.13,'point'],[6.15,'cheek'],[8.78,'tea'],[10.68,'point'],
      [12.4,'spell'],[13.51,'wave'],[15.33,'tea'],[17.17,'point'],[19.08,'hang'],[21.56,'wave'],[24.42,'wave'],[25.63,'hang']),
    near:arm([0,'hip'],[3.41,'shy'],[6.66,'hip'],[8.42,'shy'],[13.24,'surprise'],[15.38,'shy'],[19.55,'hip']),
    mood:pick([0,'neutral'],[.76,'curious'],[2.54,'surprised'],[3.45,'happy'],[4.76,'sad'],[7.62,'curious'],[9.53,'happy'],
      [10.84,'wink'],[11.41,'happy'],[12.98,'surprised'],[13.58,'laugh'],[16.71,'happy'],[18.73,'curious'],[21.49,'happy'],[23.53,'laugh'],[24.47,'happy'])},gx,gy);
  const startle=leap(2.39,3.29),joy=leap(13.33,14.11)+.54*leap(14.11,14.69);
  const so={mood:pick([0,'curious'],[2.37,'surprised'],[3.29,'happy'],[5.06,'sad'],[8.22,'shy'],[10.45,'happy'],[13.2,'laugh'],
    [16.12,'happy'],[21.47,'shy'],[22.62,'laugh'],[24.67,'happy']),lookX:-.95,lookY:.51-.67*joy+.33*parade,
    tilt:-.15*peep+.21*urge-.09*joy-.13*parade,squash:.38*hide-.42*startle+.62*urge-.5*joy+.26*bye,
    wave:peep+cheer+bye};
  shade(sx,sy,97,.22-.13*(startle+joy));
  sumi(sx,sy-62*startle-89*joy,so,1.12);
  const tiptoe=sandStep(t,6.47,8.77),back=sandStep(t,14.19,16.08);
  const travel=sandStep(t,16.82,19.28),shoreX=islandX(1110);
  const ks=1.61,little=.87*boost;
  const ready=gate(7.31,12.18,1.14);
  const gap=lerp(66*ks+76*little,146+46*boost,open)+92*ready;
  const kx=x-lerp(max(316,121/actorSize),gap,tiptoe)-back*max(85,57/actorSize-48);
  const ky=y+4+12*copy;
  // Hold out one claw on the third beat. The tip meets it before the smile.
  const offer=ease(11.61,12.04)-ease(13.13,13.43);
  const rock=arch(12.22,12.79)-.61*arch(12.79,13.32);
  const claw={x:52+3*rock,y:(y-(99-6*rock)*little-ky)/ks+11,f:offer};
  const touch={x:kx+(claw.x+14)*ks,y:ky+(claw.y-11)*ks,amount:ease(11.69,12.22)-ease(13.02,13.32)};
  const shockK=leap(2.46,3.16)+leap(13.37,14.14);
  const wave=gate(3.32,6.81,.51)+gate(14.76,16.64,.52)+bye;
  shade(kx,ky,63,.18-.1*shockK);
  crab({direction:1,shadow:false,walk:gate(6.43,8.84,.49)+gate(11.04,12.18,.27)+gate(14.14,16.13,.37),lift:shockK,
    grip:{x:51+7*urge,y:-44-37*urge,amount:copy},balance:claw,wave,
    mood:pick([0,'normal'],[2.43,'surprised'],[3.17,'happy'],[5.31,'sad'],[6.49,'sly'],[8.67,'normal'],[9.28,'happy'],
      [10.42,'sly'],[12.91,'surprised'],[13.9,'happy'],[19.22,'normal'],[21.33,'happy']),dance:parade},kx,ky-81*shockK,ks);
  const emerge=ease(1.49,2.52),sink=ease(22.28,23.48);
  const waveHome=peep+gate(15.15,23.27,.85);
  const arc=leap(17.03,17.94)+.64*leap(18.14,19.13);
  const h=boost*(.87+.34*open),roll=sin(5.42*t);
  const ax=lerp(x,shoreX,travel)+26*arc*boost;
  const floor=lerp(y,shore,travel),ay=floor-h*(56*emerge+69*joy-13*hide+144*arc+33*parade*abs(roll)+148*leap(21.39,22.26));
  if(emerge>0&&sink<1){
    const show=emerge*(1-sink);
    shade(ax,floor,72*h*show,.2-.11*arc);
    const first=.17*arch(9.71,10.24)+.36*arch(10.49,11.08)+ease(12.29,12.73);
    const tilt=.39*arc-.18*arch(17.94,18.62)+.14*roll*(joy+parade)+.33*hide-.2*wait+.11*open+.12*rock;
    // Let the arm clear the pincer on takeoff before the first full wave.
    aster(ax,ay,h*show,tilt,first,ease(13.67,14.09)*roll,true,win(12.56,13.72)||cheer>.23||parade>.2,touch);
    heart(ax-61*h,ay-21*h,10.17,.54*h*(1-ease(11.59,12)))
  }
  const small=1-.19*close,wide=133*boost*small;
  for(let i=0;i<2;i++){
    const side=2*i-1,delay=.27*i;
    const hello=gate(2.91+delay,5.97+delay,.57)+gate(15.19+delay,23.92+delay,.78)+.64*gate(8.13+delay,15.18+delay,.79);
    const rising=leap(19.62+delay,20.52+delay)+leap(21.11+delay,22.09+delay);
    const jolt=arch(17.9+delay*.52,18.55+delay*.52)+.62*arch(19.09,19.72);
    const x2=shoreX+side*wide*(1.28-.28*travel+.32*jolt),y2=shore-boost*(35+86*rising+16*jolt);
    if(hello>0){
      const rock=sin(6*t+delay);
      shade(x2,shore,67*boost*hello,.15);
      aster(x2,y2,small*boost*hello,.14*rock+side*.56*jolt,1,rock*waveHome,false,true)
    }
    for(const a of [2.91,5.61,15.2,22.13,23.42])splash(x2,shore,t-a-delay,.56*boost)
  }
  for(const a of [1.71,2.53])burst(x,y-34,t-a,79*boost);
  burst(x-58*h,ay-15*h,t-13.28,114*boost);
  shock(...g.ear,2.47);shock(kx+30,ky-137,2.43);
  splash(shoreX,shore,t-22.81,.95*boost)
},13.78,1,[[1.71,'drop'],[2.51,'pop'],[3.31,'splash'],[6.48,'hop'],[9.86,'hop'],[11.16,'hop'],[12.52,'hop'],[13.29,'magic'],
  [15.27,'drop'],[17.05,'hop'],[18.17,'hop'],[19.63,'bell'],[21.44,'hop'],[22.81,'splash'],[23.45,'splash']]);

// The breakers advance from screen right. Their feet flatten as the
// curl falls over, so the water continues inland after the crest stops.
function breaker(x,y,w,rush,flow,collapse){
  if(rush<.001||env.track)return;
  worldSpace();save(x,y,0,w);
  const reach=max(1080,((env.panorama?3030:2110)-x)/w);
  const foam='#f4fffe',teal='#12659d';
  const roll=sin(5*t),wind=cos(3.21*t),h=1-collapse;
  c.globalAlpha*=rush;
  const foot=291+92*flow+117*collapse+15*wind;
  const lip=new Path2D();
  lip.moveTo(-foot,71);
  lip.bezierCurveTo(-foot-88,17,-foot+56,-19,-foot+115,6);
  lip.bezierCurveTo(-foot+158,-28,-64,21,40,-54);
  lip.bezierCurveTo(117,-117,20,-219,-99,-143);
  lip.bezierCurveTo(-55,-285,104,-318+22*roll,219,-247);
  lip.bezierCurveTo(342,-168,390,-81,567,-107);
  lip.bezierCurveTo(682,-127,758,-182,900,-119);
  for(let i=900;i<reach;i+=360){
    const slope=1-smooth((i-900)/2210),swell=64*(1-slope);
    lip.bezierCurveTo(i+160,-79+swell+(61*seed(i)+34*wind)*slope,
      i+219,-128+swell-(107*seed(i+2)+28*roll)*slope,i+360,-119+swell+33*seed(i+13))
  }
  const face=new Path2D(lip);face.lineTo(reach+370,448);face.lineTo(-69,405);
  face.bezierCurveTo(-13,174,-foot+24,168,-foot,71);
  face.closePath();
  e(-71,85,foot+116,55,'#1c95b83a');
  save(0,0,0,1,.08+.92*h);
  path(face,wash(-284,208,'#bcfff5','#59edeb','#07adcf','#1a86c9','#389dd7ad','#67c6eb00'));
  save();c.clip(face);
  // Three opacities give the underside of the curl its glassy depth.
  path('M-110 -123C142 -371 349 3 -199 30L-138 -9Z','#1467a5a8');
  path('M-104 -157Q-3 -260 97 -189C208 -54 8 41 -158 31C-22 8 113 -94 -104 -157Z','#084f93aa');
  path('M-99 -147C103 -376 228 -113 319 -88Q444 -58 558 -89C397 -21 291 -45 193 -143Q55 -266 -99 -147Z','#e7fff09e');
  path('M71 -229Q206 -194 148 -70Q246 -165 71 -229Z','#49d0dc');
  line('M-33 -170C150 -227 164 5 -86 9','#92ffff',6);
  line('M-49 -173C145 -215 128 -19 -72 0','#44b8da',3);
  line('M64 -212Q177 -180 141 -90M167 -184Q192 -157 177 -131','#e1ffeb',4.6);
  for(let i=0;i<32;i++){
    const q=fract(t*.61+seed(i+4)),px=221+393*seed(4*i)-136*q,py=-57+99*seed(7*i)+34*q;
    const r=sin(q*PI);
    e(px,py,14+91*seed(i),2.7*r,i%3?'#8ff5efab':'#cfffff',null,0,-.22+.3*cos(i))
  }
  for(let i=0;i<61;i++){
    const q=fract(.64*t+seed(i+57)),a=-3.29+3.89*q,rad=114+95*seed(i+76);
    const dx=16-rad*cos(a),dy=-129+.62*rad*sin(a);
    dot(dx,dy,(3+7*seed(i))*sin(PI*q),'#c4fff2a1')
  }
  for(let i=573;i<reach;i+=330){
    save(i,-53+11*cos(t+i));
    line('M-98 -12Q-28 -18 13 -39T143 -35M-38 -2Q35 -27 63 -18','#c0ffff70',5);
    line('M-50 30Q44 26 132 -14','#c0ffff53',8);
    end()
  }
  end();
  line(lip,teal,26);line(lip,'#b4fff3',21);line(lip,foam,10);
  // Overhanging fingers break up and release separate drops.
  save(-100,-144,.09*wind);
  path('M-17 58Q-8 13 -45 45Q-28 -16 2 -34Q10 -64 41 -55Q57 -85 66 -72Q112 -112 141 -89Q105 -81 125 -65Q59 -44 95 -23Q64 -25 60 10Q18 -21 27 16Q0 5 -17 58Z',
    wash(-93,54,'#ffffff','#e9fff0','#8bf5f5'),foam,4);
  line('M-23 23Q-6 -19 20 -13M22 -34Q37 -55 54 -44M66 -62Q102 -84 118 -79',foam,8);
  end();
  for(let i=0;i<17;i++){
    const q=fract(t*.92+.072*i),dx=-59+240*q,dy=-228-48*sin(PI*q)+19*q+9*roll;
    e(dx,dy,13+17*seed(i),9+10*seed(i+48),i%3?foam:'#a7fff5',null,0,.8*q-.47);
    dot(dx-6,dy-14,4+10*seed(i+2),foam)
  }
  end();
  for(let i=0;i<44;i++){
    const q=fract(t*.86+seed(i+13)),dx=53-283*q-96*seed(i+27),dy=-(197+91*seed(7*i))*(.08+.92*h)+196*q*q-116*sin(PI*q)*h;
    const r=sin(PI*q)*(3+9*seed(3*i));
    e(dx,dy,r*.7,r*1.35,i%3?foam:'#70f3ff',foam,1.8,.91-1.6*q)
  }
  // White line of spent foam. This stays full width even at low tide.
  const ledge=new Path2D();
  ledge.moveTo(-foot-37,48);
  for(let i=0;i<14;i++){
    const a=53*i-foot;
    ledge.quadraticCurveTo(a-3,13+14*cos(3*t+i),a+45,35+19*sin(.58*i))
  }
  ledge.bezierCurveTo(647,19,785,-7,946,32);
  for(let i=946;i<reach;i+=397)ledge.bezierCurveTo(i+84,15,i+216,57,i+397,32);
  const suds=new Path2D(ledge);suds.lineTo(reach+454,412);suds.lineTo(3,414);
  suds.bezierCurveTo(-84,126,-foot+24,237,-foot-37,48);
  path(suds,wash(26,227,'#cafdf5','#69e0eca9','#08b7ed59','#108ce000'));
  line(ledge,foam,12);
  for(let i=0;i<39;i++){
    const q=fract(.68*t+seed(i+8)),dx=-foot+32+761*seed(i*4)-71*q;
    const dy=53+29*cos(i+1.2*t)+43*q;
    e(dx,dy,53*sin(PI*q),6*sin(PI*q),null,'#f5fffdd7',3.3);
    dot(dx-28,dy-8,5*sin(q*PI),foam)
  }
  end();end()
}

// 74. They can beat the tide. Probably. Sumi discovers a faster way,
// scoops up the one who tripped, and returns him to his own two feet.
extra(74,'Racing the Tide',25,()=>{
  const close=nearCamera(),a=actorSize;
  const start=1205-388*close,stop=461-81*close;
  const run=q=>.59*sandStep(q,4.06,8.33,.22)+.41*sandStep(q,8.64,13.19,.25);
  const progress=run(t),hurry=gate(4.01,8.39,.51)+gate(8.57,13.32,.56);
  const glance=gate(.42,3.98,.61)+gate(7.43,9.33,.55)+gate(13.36,20.33,.64)+gate(22.18,24.5,.51);
  const kGap=max(481*a,171),sGap=max(279*a,132);
  const home=lerp(start,stop,progress);
  const kPath=lerp(start,stop,run(t+.13))+kGap;
  const sPath=lerp(start,stop,run(t-.24))+kGap+sGap;
  const tide=gate(1.71,18.26,1.82),flood=gate(5.07,17.33,1.33);
  const width=.59+.43*close;
  const loss=ease(13.19,16.91),ride=ease(4.39,6.37)-ease(13.37,16.23);
  const waveY=859+8*sin(3.27*t),waveX=sPath+683*(1-ease(1.42,5.68))+874*ease(16.24,19.89);
  const takeOff=leap(4.52,6.29),landing=leap(15.59,16.51);
  const stoop=ease(9.54,10.43)-ease(10.47,11.71);
  const sBase=islandY(853),sx=lerp(islandX(sPath),islandX(kPath)+194,stoop)+21*sin(t*4.3)*ride;
  const sy=lerp(sBase,islandY(waveY-262*width),ride*(1-stoop))-74*takeOff-67*landing-58*stoop;
  const grab=ease(10.03,11.58)-ease(14.86,16.38),hold=gate(10.41,16.41,.63);
  const trip=leap(9.59,10.52),up=leap(10.42,11.82),swing=sin(4.1*t)*hold;
  const kBase=islandY(866),kx=lerp(islandX(kPath),sx-193+27*swing,grab);
  const ky=lerp(kBase,sy+13-16*swing,grab)-51*trip-123*up-71*landing;
  const flinch=leap(3.58,4.36),skid=gate(12.37,14.24,.61);
  const tiny=gate(19.62,23.1,.68),jump=leap(20.24,21.22),jitter=leap(20.62,21.42);
  if(tide>0)breaker(waveX,waveY,width,tide,flood,loss);
  // One last timid lap at the very end. All three overreact.
  if(tiny>0){
    const lip=sPath+87-(sGap+186)*arch(19.62,23.1);
    worldSpace();save(lip,879,.025*sin(4*t),tiny);
    const curl=4*sin(5*t);
    path('M-58 6C-13 -6 -29 -38 17 -38Q49 -38 46 -20Q32 -29 25 -17C20 -4 83 -18 109 -5Q166 1 199 8C142 17 -49 22 -58 6Z','#42cbdedb',pearl,2);
    path('M-29 -14Q-9 -48 24 -41Q54 -42 47 -18C39 -16 35 -32 23 -19Q12 -8 3 -18Q-9 -12 -13 -18Z','#e7ffff',pearl,2);
    line('M-13 3Q24 '+(-7+curl)+' 59 0T142 6','#c7fffc',3);
    for(let i=0;i<11;i++){const f=fract(1.46*t+.52*i);dot(27-61*f+16*cos(i),-19-24*sin(PI*f),3*sin(PI*f),pearl)}
    end();end()
  }
  const gx=islandX(home),gy=islandY(809-28*sin(PI*progress));
  const stride=PI*abs(start-stop)*progress/(max(71,158*a));
  const shake=arch(13.14,14.08)+arch(14.14,15.01);
  const g=girl({dir:-1,step:stride,walk:hurry,wind:.32+.5*hurry,
    tilt:.08*sin(3.1*t)-.18*glance-.2*skid+.21*shake,lean:.19*hurry-.21*skid-.1*glance+.19*gate(15.33,18.58,.78),
    headTurn:(glance>.5?-1:1)*(.68+.32*abs(1-2*glance)),tailTurn:1-.23*hurry,lookX:.78,lookY:.53-1.18*gate(5.11,14.03,.82)+.28*tiny,
    bend:32*arch(3.23,3.83)+31*arch(8.01,8.89)+37*arch(13.23,14.06)+47*arch(21.22,21.76),
    jump:74*flinch+161*jump,energy:.67*hurry+.44*jump,listen:glance,rustle:.74*hurry-.94*skid-.38*jump,
    near:arm([0,'hip'],[2.46,'shy'],[3.77,'surprise'],[4.64,'back'],[7.94,'hip'],[8.51,'surprise'],[10.23,'back'],
      [13.3,'out'],[14.84,'shy'],[17.11,'hip'],[19.98,'hip'],[20.77,'surprise'],[21.74,'shy'],[23.88,'hip']),
    lead:arm([0,'hang'],[2.66,'cheek'],[3.71,'wave'],[4.26,'point'],[7.17,'hang'],[8.13,'point'],[9.77,'hang'],
      [12.26,'reach'],[13.47,'up'],[14.13,'hang'],[16.33,'tea'],[19.04,'hang'],[20.72,'up'],[21.61,'point'],[23.21,'cheek'],[24.73,'hang']),
    mood:pick([0,'smug'],[1.04,'curious'],[2.62,'surprised'],[4.19,'happy'],[6.28,'laugh'],[7.93,'surprised'],
      [9.44,'annoyed'],[12.64,'surprised'],[13.36,'sleep'],[14.18,'curious'],[16.06,'happy'],[17.62,'laugh'],
      [19.25,'smug'],[20.15,'surprised'],[21.16,'sleep'],[21.84,'curious'],[22.48,'laugh'],[24.51,'happy'])},gx,gy);
  const sJump=leap(20.91,21.79),o={lookX:.86-1.75*gate(4.03,18.94,.97),lookY:-.36+.98*ride-.53*up+.9*tiny,
    walk:.84*hurry*(1-ride),tilt:.21*ride*sin(3*t)-.21*hold+.21*takeOff+.15*jitter,
    squash:.77*arch(4.01,4.58)-.68*takeOff+.61*trip+.49*arch(16.48,17.26)+.58*jump-.54*sJump,
    wave:gate(5.71,8.88,.75)+gate(16.96,19.09,.49)+gate(21.96,24.49,.62),
    mood:pick([0,'happy'],[2.77,'surprised'],[4.68,'sleep'],[5.46,'surprised'],[6.24,'laugh'],[9.63,'surprised'],
      [11.18,'happy'],[12.7,'laugh'],[15.33,'happy'],[17.09,'shy'],[19.88,'surprised'],[21.19,'sleep'],[22.12,'laugh'],[24.64,'happy'])};
  const sy1=sy-123*sJump;
  const reach=ease(9.65,10.41)-ease(16.37,16.91);
  if(reach>0){
    const p=sumi(sx,sy1,{...o,measure:true},1.06);
    // The catching arm reaches first to the wet sand, then under Kani.
    const saveIt=ease(9.53,10.47);
    o.reachL=between(p.left,[lerp(sx-157,kx+13,saveIt),lerp(sy+67,ky-4,saveIt)],reach);
    o.reachR=between(p.right,[sx+138+25*swing,sy-153-36*up],reach)
  }
  if(ride<1)shade(sx,sBase,102,(1-ride)*.19);
  sumi(sx,sy1,o,1.06);
  const kHop=leap(3.36,4.06)+leap(8,8.76)+leap(17.01,17.61);
  if(grab<1)shade(kx,kBase,63,(1-grab)*.2);
  const ky1=ky-68*kHop-193*jitter;
  save(kx,ky1-56,-.63*trip+.23*up+.14*hold*sin(4*t)+.18*landing);
  crab({direction:win(3.51,8.09)||win(8.98,14.64)||t>21.91?-1:1,shadow:false,walk:hurry*(1-grab),
    wave:gate(1.12,2.52)+gate(14.23,16.03)+gate(17.69,18.98),lift:kHop+trip+up+jitter,
    dance:gate(22.61,24.71),mood:pick([0,'sly'],[2.79,'surprised'],[4.64,'happy'],[8.07,'surprised'],[9.45,'sly'],
      [9.77,'surprised'],[10.39,'sleep'],[11.46,'surprised'],[12.84,'happy'],[16.41,'sly'],[17.81,'happy'],
      [20.48,'surprised'],[21.47,'normal'],[22.54,'happy'])},0,56,1.52);
  end();
  // Footfalls leave their spray at the point where they hit the shore.
  for(let i=0;i<14;i++){
    const mark=4.25+.64*i;
    if(win(mark,mark+.96)){
      const x=islandX(lerp(start,stop,run(mark))+(i%2&&i<9?kGap:0));
      splash(x,islandY(i%2&&i<9?865:807-28*sin(PI*run(mark))),t-mark,.46)
    }
  }
  for(const time of [4.52,6.11,15.73,16.53])splash(sx,sy,t-time,1.3);
  splash(kx,kBase,t-10.27,1.1);splash(kx,kBase,t-16.39,.82);
  shock(...g.ear,2.63,-1,1.34);shock(kx+4,ky1-146,9.65);
  shock(sx+7,sy1-184,20.21);heart(sx-71,sy-184,17.62,1.17);
  shock(kx+17,ky1-125,20.44);shock(...g.ear,20.16,-1,1.21)
},11.63,1,[[2.71,'drop'],[3.61,'hop'],[4.59,'splash'],[6.14,'splash'],[8.05,'hop'],[9.71,'pop'],[10.39,'splash'],
  [11.45,'bell'],[13.27,'drop'],[15.74,'splash'],[17.06,'hop'],[19.99,'drop'],[20.27,'hop'],[20.64,'hop'],[20.93,'hop']]);

// The three smooth stones catch the last rim of sunlight. Their carved
// marks repeat the three colours that meet at the end of the story.
const eveningLights=['#ffd761','#ff9de1','#ff906b'];
function seatStone(x,y,size,a,i,light){
  if(size<.005)return;
  save(x,y,a,size);
  const stone='M-63 -16Q-63 -33 -46 -36Q-17 -41 22 -38Q59 -39 62 -22L65 -8Q63 5 35 6L-32 6Q-66 6 -63 -16Z';
  path(stone,wash(-37,5,'#eeaa94','#96768d','#494375','#273561'),'#372550',2.45);
  path('M-61 -20Q-63 -33 -45 -36Q-15 -41 29 -38Q54 -37 59 -25Q50 -17 22 -19L-29 -17Q-50 -17 -61 -20Z',
    wash(-43,-14,'#ffe5bc','#dca699','#ad7f88'),'#975b6c',1.8);
  line('M-59 -26Q-57 -33 -42 -34Q6 -39 24 -36','#ffefc0',2.6);
  line('M-51 -15L-36 -14M18 -17Q36 -15 53 -19','#ffa788',2);
  line('M-56 -17L-52 -7L-42 2M42 -13L35 -7L37 4','#323363',2.6);
  for(let n=0;n<6;n++)e(-43+17*n,-28+3*cos(6.7*n+i),3.7,1.3,'#9b616974');
  const color=eveningLights[i];
  glow(0,-8,39,color,.12+.53*light);
  e(0,-7,11,7,'#3b2749');e(0,-8,9,5.7,color,'#fff2bb',1.5);
  dot(-3,-10,2.1,pearl);star(0,-8,11*light,pearl,-.15);
  for(const d of [-1,1])e(17*d,-8,3,2.8,color);
  end()
}

// Leave a trail along the actual curve already travelled, including
// the pause as a light leaves a hand, so a seek cannot leave an echo.
function wish(from,to,q,arc,size,color){
  if(q<=0||q>=1)return;
  const pos=r=>[lerp(from[0],to[0],r),lerp(from[1],to[1],r)-arc*4*r*(1-r)];
  const [x,y]=pos(q),strength=size*min(1,q*11,(1-q)*12);
  for(let i=1;i<=16;i++){
    const [dx,dy]=pos(max(0,q-.012*i));
    const r=(17-i)*strength;
    if(i%4===0)star(dx,dy+13*cos(3*i+9*q),1.08*r,color,.46);
    else dot(dx,dy,.34*r,color)
  }
  glow(x,y,121*strength,color,.67);glow(x,y,52*strength,color,.87);
  dot(x,y,14*strength,pearl);star(x,y,38*strength,pearl,.18*sin(5*t))
}

// 75. Sumi makes room for her friends, then steps aside as her house
// disappears. The empty place has been meant for her all along.
extra(75,'The Last Stone',29,()=>{
  const existing=max(1,min(3,env.world?.seats??1)),close=nearCamera();
  const a=actorSize,z=min(1,.594/a),seat=islandY(819);
  const ledges=[1120,1260,1400].map(islandX),rim=islandY(850);
  const come=ease(16.74,19.28),land=leap(16.74,19.28);
  const friends=ease(19.73,22.21)*(1-ease(26.95,28.56)),safe=ease(21.3,23.56);
  const rise=ease(27.65,28.98);
  const approach=sandStep(t,4.52,8.39),perch=ease(7.1,9.17);
  const setK=sandStep(t,6.39,9.14),jumpK=leap(8.43,9.43);
  const move=sandStep(t,.42,2.29),lift=ease(2.42,3.83);
  const first=phase(4.09,5.31),last=phase(5.88,7.13);
  const lean=arch(1.48,2.53),heave=arch(2.49,3.82);
  const toss=leap(3.96,4.71)+leap(5.78,6.42);
  const invite=gate(12.81,17.41,.63),apart=gate(10.21,17.19,1.38);
  const walkAway=sandStep(t,10.43,13.43);
  const gx=lerp(islandX(857-57*close),ledges[0],approach);
  const gy=islandY(810)+perch*(seat-islandY(810));
  const kx=lerp(ledges[0]+37*ease(.24,1.27),ledges[2],setK);
  const walkK=seat+(islandY(921+21*close)-seat)*gate(.31,9.42,.96);
  const ky=walkK-71*leap(.31,1.27)-127*jumpK;
  const ready=arch(16.02,16.79),landed=arch(19.27,20.13);
  const sx=lerp(islandX(1513+72*move-48*ease(7.21,9.18)+113*walkAway),ledges[1],come);
  const walkS=islandY(852+47*move-22*lift+39*walkAway);
  const sy=lerp(walkS,seat,come)
    -toss*47-land*max(422*z,173/a);
  const gazeUp=gate(22.64,27.23,1.14);
  const huddle=(1-.91*close)*friends;
  const girlX=gx+23*huddle/a,crabX=kx-28*huddle/a;
  const gs=S*lerp(1,z,perch),ks=1.55*z,ss=1.09*lerp(1,z,come);
  const kCall=arch(12.78,13.66)+arch(14.06,14.98),hesitate=arch(14.8,16.2);
  const inviteK=gate(13.13,16.57,.47);
  // Sumi fishes up only the missing seats. On a familiar shore she
  // brings two bright pearls out of the shallows instead.
  const hand=[],stone=[],carry=[];
  for(let i=1;i<=2;i++){
    const q=i===1?first:last,side=i*2-3,release=i===1?4.09:5.88;
    const present=i<existing,rise=ease(1.9,2.53);
    const coil=arch(release-.74,release-.21),flick=ease(release-.21,release);
    const armX=sx+side*max(107,80/a)-43*flick+26*coil;
    const armY=lerp(islandY(949),islandY(814+21*coil-32*flick),lift);
    const startX=islandX(1585)+side*max(107,80/a)-43;
    const startY=islandY(782);
    const releasePos=[lerp(startX,ledges[i],q),lerp(startY,rim,q)-155*4*q*(1-q)];
    const p=q===0?[armX,armY]:releasePos;
    const pickUp=gate(1.43,release+.47,.52);
    hand.push([armX,armY]);carry.push(pickUp);
    const bounce=leap(release+(i===1?1.22:1.25),release+(i===1?1.67:1.7));
    const point=present?[ledges[i],rim]:p;
    const shine=gate(12.78,19.94,.97)*(i===1?1:.52)+gate(21.73,27.61,1.51);
    const s=present?1:rise;
    const x=point[0],y=point[1]-11*bounce*(present?0:1);
    stone.push({x,y,s,tilt:present?0:side*(.13*heave+.29*sin(PI*q)+.07*bounce),shine,present,p});
    if(!present&&q<1&&rise>.05)shade(x,islandY(919-64*q),42/a,.12*rise);
    if(present||q===1)shade(x,rim,48/a,.26);
    if(!present&&t<4.2)splash(armX,islandY(943),t-2.51,.94);
    burst(ledges[i],rim-26/a,t-(i===1?5.31:7.13),108,present)
  }
  shade(ledges[0],rim,49/a,.29);
  seatStone(ledges[0],rim,1/a,0,0,gate(12.61,16.47,.56)+gate(21.71,26.86,.98));
  for(let j=0;j<2;j++){
    const {x,y,s,tilt,shine}=stone[j];
    seatStone(x,y,s/a,tilt,j+1,shine)
  }
  const stride=(ledges[0]-islandX(857-57*close))*PI/164;
  const g=girl({dir:1,walk:gate(4.57,8.13,.77),step:stride*approach,shadow:!perch,
    wind:.17+.19*apart,rest:perch*(1-rise),lean:.26*arch(27.54,28.97)+.1*lean+.12*invite+.19*friends+.13*landed-.088*gazeUp,
    tilt:.09*heave+.12*invite+.16*safe-.21*gazeUp,listen:toss+.67*invite,
    lookX:.87-.73*gazeUp,lookY:.88-.42*toss-.74*land-1.42*gazeUp-.31*friends,
    jump:40*leap(7.43,8.26),bend:23*arch(7.06,7.51)+21*landed,energy:.26*land,rustle:.51*land-.37*landed,
    lead:arm([0,'hang'],[1.13,'point'],[2.26,'hang'],[3.85,'cheek'],[5.62,'wave'],[7.06,'hang'],[9.37,'tea'],
      [11.77,'hang'],[12.71,'point'],[13.56,'wave'],[14.47,'point'],[15.33,'wave'],[16.52,'reach'],[18.12,'up'],
      [19.67,'tea'],[21.52,[.65,.27,.87,'palm']],[27.11,[.65,.27,.87,'palm']],[28.82,'hang']),
    near:arm([0,'hip'],[4.18,'surprise'],[5.92,'hip'],[9.33,'shy'],[12.37,'hip'],[15.46,'shy'],[18.14,'out'],[19.87,'shy']),
    mood:pick([0,'curious'],[2.86,'happy'],[4.21,'surprised'],[5.36,'laugh'],[7.15,'happy'],[10.94,'curious'],
      [11.71,'sad'],[13.01,'happy'],[14.69,'wink'],[15.39,'happy'],[17.24,'surprised'],[18.79,'laugh'],[20.52,'happy'],
      [21.72,'sleep'],[23.18,'curious'],[24.83,'happy'],[27.16,'sleep'],[28.02,'happy'])},girlX,gy,gs);
  const ko={direction:t<.53||win(6.58,10.64)||win(12.24,15.77)?1:-1,walk:gate(6.34,8.57,.44),
    lift:toss+jumpK+land,wave:gate(1.59,3.45)+inviteK+gate(19.28,20.04),
    grip:{x:44,y:-45,amount:friends},shadow:false,glance:-1.54*inviteK,rim:.19+.47*safe,
    mood:pick([0,'happy'],[1.96,'normal'],[3.92,'surprised'],[5.31,'happy'],[8.37,'sly'],[9.43,'happy'],[11.37,'sad'],
      [12.83,'normal'],[14.04,'happy'],[17.09,'surprised'],[18.64,'happy'],[21.49,'sleep'],[23.18,'normal'],[24.66,'happy'],[27.36,'sleep'],[28.19,'happy'])};
  const footK=ky-51*kCall*z,knuckle=[crabX-43*ks,footK-52*ks];
  shade(crabX,walkK,58*z,.21-.12*jumpK);
  crab(ko,crabX,footK,ks);
  const so={walk:gate(.42,2.21,.43)+gate(7.31,9.18,.37)+gate(10.54,13.36,.5),
    lookX:-.86+1.81*gate(10.08,14.27,.87)+.82*friends+.26*sin(t*3)*safe,
    lookY:.66-.87*toss-.48*invite-.81*friends-.75*gazeUp,
    tilt:-.15*heave-.23*toss+.14*apart-.17*hesitate-.16*land+.068*safe*sin(1.26*t),
    squash:.67*lean-.49*heave+.76*toss+.39*apart+.62*ready-.44*land+.81*landed+.16*friends,
    wave:gate(8.06,10.29,.49)+gate(16.98,19.69,.55),
    mood:pick([0,'happy'],[1.89,'neutral'],[2.56,'sleep'],[3.74,'surprised'],[5.25,'happy'],[7.44,'laugh'],[9.92,'shy'],
      [11.39,'sad'],[14.24,'surprised'],[15.42,'shy'],[16.46,'sleep'],[17.37,'happy'],[18.96,'laugh'],[20.11,'shy'],
      [21.73,'sleep'],[23.27,'surprised'],[24.41,'happy'],[27.46,'sleep'],[28.32,'happy'])};
  const p=sumi(sx,sy,{...so,measure:true},ss);
  for(let i=0;i<2;i++){
    const arm=i?'reachR':'reachL',base=i?p.right:p.left;
    if(carry[i]>0)so[arm]=between(base,hand[i],carry[i]);
    if(friends>0)so[arm]=between(base,i?knuckle:g.lead,friends)
  }
  if(come<1)shade(sx,walkS,90,.19*(1-land)*(1-come));
  if(come>0)shade(sx,seat,82*z,.23*come);
  so.moonRim=friends;
  sumi(sx,sy,so,ss);
  for(const [i,{p:[x,y],present}] of stone.entries()){
    if(present){
      const size=gate(1.91,i===0?5.53:7.36,.44);
      glow(x,y-22,89*size,ice,.61);pearlAir(x,y-21,26*size);star(x-8,y-28,19*size)
    }
  }
  // An invitation comes from each side. Sumi looks back as the two
  // lights get there and finds the vacant middle stone already glowing.
  const center=[ledges[1],seat-21];
  for(let i=0;i<2;i++){
    const start=12.89+.43*i;
    wish(i?knuckle:g.lead,center,phase(start,start+1.67),119,1.02,eveningLights[2*i]);
    burst(...center,t-start-1.67,88)
  }
  const wait=gate(14.33,19.34,.62);
  glow(...center,165,eveningLights[1],wait*.58);
  littleHeart(center[0],center[1]-63+9*sin(4*t),wait*1.36);
  if(win(12.42,14.1)){
    const d=phase(12.42,14.1);
    pearlAir(sx+55*ss,sy+ss*(-48+68*d*d),10*ss*sin(PI*d))
  }
  splash(islandX(1650),islandY(935),t-16.76,1.15);
  burst(sx,seat-26*z,t-19.29,142*z,true);
  // A hand, a claw and two tentacles. The three colours come
  // together above their heads and leave a single warm point of light.
  const origins=[g.lead,p.top,knuckle],spark=[ledges[1],islandY(493-103*close)];
  const size=max(.76,.44/a);
  for(let i=0;i<3;i++){
    const [x,y]=origins[i],weight=gate(21.67+i*.27,24.49,.62);
    glow(x,y,92*size,eveningLights[i],.6*weight);
    star(x,y,19*size*weight,pearl,.22);
    const q=phase(22.73+.26*i,25.27);
    wish([x,y],spark,q,(24+58*abs(i-1))*size,.87*size,eveningLights[i])
  }
  const final=gate(25.15,28.93,.74);
  if(final>0){
    const glowSize=final*size*(1+.11*sin(5.1*t));
    const [x,y]=spark;
    glow(x,y,211*glowSize,'#ffb353',.46);glow(x,y,97*glowSize,pearl,.72);
    littleHeart(x,y,1.87*glowSize);
    for(let i=0;i<3;i++){
      const a=i/3*TAU+1.18*t;
      star(x+68*size*cos(a),y+68*size*sin(a),17*glowSize,eveningLights[i],a)
    }
    for(let i=0;i<14;i++){
      const h=fract(.57*t+.071*i);
      const rx=x+size*(i%2?1:-1)*(89+58*h),ry=y+size*(282*h-33);
      star(rx,ry,11*glowSize*sin(PI*h),i%2?ice:pearl)
    }
  }
  burst(...spark,t-25.24,137*size);
  for(let i=0;i<3;i++){
    const q=phase(25.4+.22*i,28.43+.22*i);
    if(q>0&&q<1){
      const [x,y]=origins[i],color=eveningLights[i];
      glow(x,y,121*size,color,.39*sin(PI*q))
    }
  }
},21.97,2,[[.36,'hop'],[2.52,'splash'],[4.13,'hop'],[5.32,'drop'],[5.92,'hop'],[7.14,'drop'],[8.43,'hop'],[9.45,'bell'],
  [12.61,'drop'],[14.56,'bell'],[15,'bell'],[16.78,'splash'],[19.33,'hop'],[21.73,'bell'],[23.26,'magic'],[25.31,'bell']]);
}
