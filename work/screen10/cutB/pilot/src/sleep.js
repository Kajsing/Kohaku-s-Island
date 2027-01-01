// The sleeping and waking casts use the same skeleton. The head lifts,
// then the torso, and only then do the legs take the weight.
function napKohaku(x=islandX(620),y=islandY(780),opts={}){
  const s=opts.s??S,up=clamp(opts.rise||0),roll=clamp(opts.roll||0);
  const rec=1-smooth((up-.054)/.54),rest=1-smooth((up-.52)/.48);
  const reach=1-smooth((up-.14)/.56),spread=1-smooth((up-.18)/.81);
  const hush=.5-.5*cos(u*1.72),lift=roll*rec;
  const lean=(1.502+.035*hush)*rec-.43*lift+.23*archRise(up);
  const a=opts.tilt||0;
  function archRise(v){return sin(PI*smooth((v-.42)/.55))}
  if(!opts.measure&&spread>.001){
    save(x,y,0,s);c.globalAlpha*=spread;
    const silk=c.createLinearGradient(0,-95,0,45);
    silk.addColorStop(0,'#812751');silk.addColorStop(.74,'#b3293e');silk.addColorStop(1,'#e94d42');
    const mat='M-393 7Q-338 -85 -267 -78L251 -78Q272 -84 300 -48L357 24Q363 42 310 41L-389 41Q-421 35 -393 7Z';
    e(-10,14,390,43,'#36194577');
    for(let i=0;i<36;i++)line('M'+(-385+20*i)+' 36l-4 18',i%2?'#f48754':'#ffce7e',7);
    path(mat,silk,ink,4);line('M-372 6Q-322 -70 -269 -66H266L337 26H-390Z','#ffb54d',6);
    line('M-360 5Q-319 -55 -270 -55H255L315 15H-370Z','#f58064',4);
    for(let i=-5;i<5;i++){
      const cx=65*i;
      path('M'+cx+' 7l19 -13l19 13l-19 10Z',null,'#f8914c',3)
    }
    // A soft indigo bolster with a plum blossom and a pair of silk cords.
    save(215,-39,.06,1,1+.32*(1-rec));
    const silk2=c.createLinearGradient(0,-28,0,56);
    silk2.addColorStop(0,'#ffc471');silk2.addColorStop(.22,'#ac78b1');silk2.addColorStop(1,'#6a326c');
    path('M-103 -42C-34 -21 19 -31 87 -42Q115 -52 104 -18Q101 -1 113 31Q25 51 -93 42Q-105 30 -98 8L-112 -27Z',silk2,ink,4);
    line('M-94 30Q11 54 109 22M84 -34Q79 4 99 32','#ffdc78',4);
    for(let j=0;j<5;j++)e(63+12*cos(j*TAU/5),4+12*sin(j*TAU/5),7.4,11,'#ffd3c4',null,1,j*TAU/5-PI/2);
    dot(63,4,5,gold);
    line('M104 -26Q118 -12 119 11','#ffbd5b',3);
    dot(119,11,8,gold,ink,2);line('M119 18l7 16','#fabf4e',7);
    end();end()
  }
  const p=girl({...opts,rest,sway:-(opts.roll||0)*15,lean:lean+(opts.lean||0)*up,
    tilt:a-.67*rec+.23*lift,wind:(env.wind??.28)*(1-.83*rest),
    direction:1,dir:1,walk:(opts.walk||0)*up,
    shadow:up>.75,mood:opts.mood||(up<.35?'sleep':'neutral'),lookX:opts.lookX??.54,lookY:opts.lookY??.3,
    lead:mixArm(opts.lead||'hang',[2.39,3.98,3.58,'loose'],reach),
    near:mixArm(opts.near||'hip',[1.92,2.77,2.82,'fist'],reach),
    tailAngle:-.495*rec+.33*lift+(opts.twist||0),tailTurn:1+.16*rec+(opts.fan||0),
    rustle:(opts.rustle||0)+.62*lift,handFront:false,cuddle:0},x,y,s);
  // Geometry from the painted neck joint. Other scenes can actually take
  // the silk from her hair, even while she is rolling over in her sleep.
  const turn=lean+a-.67*rec+.23*lift;
  const point=(dx,dy)=>[
    p.head[0]+s*(-44*sin(lean)+dx*cos(turn)-(dy-44)*sin(turn)),
    p.head[1]+s*(44*cos(lean)+dx*sin(turn)+(dy-44)*cos(turn))];
  return {...p,bow:point(-43,-9),face:point(0,0),tip:point(50,-77),lip:point(10,27),turn}
}

// The pennant is the same one that gets tucked away after sunrise.
function summitPennant(x,y,s=1,tilt=0,short=false,emblem=1){
  if(s<.004)return;
  save(x,y,tilt,s);
  if(short)c.translate(0,83);
  line(short?'M0 23L0 -271':'M0 0L0 -271',ink,12);line(short?'M0 23L0 -271':'M0 0L0 -271','#f3ac4b',7);
  for(const yy of [-61,-161,-212,-262]){
    line('M-6 '+yy+'h12','#c47933',6);
    line('M-5 '+(yy-2)+'h10','#ffefae',3)
  }
  dot(0,-274,10,gold,ink,3);dot(-3,-277,4,'#fffada');
  save(2,-257,.025*sin(4*u));
  const wave=7*sin(u*4.92),waft=14*sin(u*4.92-1.6);
  const flag='M0 0Q41 '+(-17+wave)+' 82 '+(5+wave)+'Q122 '+(21+waft)+' 155 '+(22+waft)+'Q122 '+(32+waft)+' 82 '+(52+wave)+'Q41 '+(64+wave)+' 0 92Z';
  path(flag,'#45f1ed','#2b629c',6);c.save();c.clip(new Path2D(flag));
  path('M0 51Q25 23 48 52Q64 65 96 34T175 18V89H0Z','#208bdb');
  line('M0 51Q25 23 48 52Q64 65 96 34T175 18','#fffdf0',7);
  line('M8 -3V87','#fffdc6',5);
  save(48,33+wave*.4,.12*sin(5*u),short?1.31:1);c.globalAlpha*=emblem;
  const q=new Path2D();
  for(let i=0;i<10;i++){
    const r=i%2?13:30,theta=TAU*i/10;
    q.lineTo(r*sin(theta),-r*cos(theta))
  }
  q.closePath();path(q,gold,'#673844',4);
  dot(0,-4,6,'#fff9c9');end();end();end();end()
}


// Kani's night off
{
  const musk='#542348',butter='#fff4c9',jade='#59e4dc',honey='#ffb74c';
  const skip=(a,b)=>{const f=phase(a,b);return f*4*(1-f)};
  const meet=(a,b,f)=>[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];
  const ux=()=>islandX(620),uy=()=>islandY(780);
  function paint(y,h,...colors){
    const g=c.createLinearGradient(0,y,0,h);
    colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
    return g
  }
  function fizz(x,y,r,b,stop=false){
    if(r<.1)return;
    glow(x,y,r*1.65,'#46bcff',.31);
    save(x,y,.23*sin(t*4.44),r*(1-b*.2),r*(1+b*.16));
    dot(0,0,1,paint(-1,1,'#ffffff8c','#9cdbff31','#3c88d55b','#43fbf580'),butter,.038);
    line('M-.86 .15Q-.82 .71 -.28 .77','#8aceff',.067);
    line('M-.73 -.52Q-.51 -.8 -.22 -.81','#fffef2',.094);
    e(-.43,-.52,.17,.1,'#fff',null,0,-.55);
    line('M.41 .76Q.68 .59 .74 .37','#ff9eb2',.09);
    dot(.55,-.55,.069,'#fff');
    if(stop){
      line('M-.27 -.19Q0 .01 .27 -.19',ink,.049);
      e(.08,.2,.11,.08,'#7e417e')
    }
    end()
  }
  function ripple(x,y,f){
    if(f<.004)return;
    for(let i=0;i<2;i++)e(x,y,(160-57*i)*f,(18-7*i)*f,'#36e8f229',cream,4*f)
  }
  function hushRing(x,y,start,scale=1){
    const f=phase(start,start+1.12);
    if(f<.003||f>.999)return;
    const r=scale*(40+97*f);
    for(let i=0;i<9;i++){
      const a=i/9*TAU+.12;
      star(x+r*sin(a),y-r*cos(a),scale*14*sin(PI*f),i%2?'#ffffa2':cream,.57*f)
    }
  }

  // 76. The last yawn, a cautious tap, then a conspiratorial wave.
  // The bubble proves she's asleep. A second one catches Sumi out.
  extra(76,'Is She Asleep Yet?',26,()=>{
    const x=ux(),y=uy(),rest=1-ease(2.4,6.53);
    const yawn=gate(.42,3.83,.81),ear=gate(10.27,12.58,.59)+gate(20.62,22.69,.55);
    const rustle=gate(20.64,22.93,.74);
    const p=napKohaku(x,y,{rise:rest,tilt:.24*yawn+.055*sin(18*t)*ear,
      mood:pick([0,'happy'],[1.13,'sleep'],[2.62,'curious'],[4.43,'sleep']),lookX:.93,
      near:mixArm('hip','yawn',yawn),lead:mixArm('hang','up',yawn),
      listen:ear,roll:.32*rustle,rustle:.68*rustle
    });
    const lamplight=gate(5.41,12.31,1.51);
    glow(x+227,y-34,192,'#ffb14b',.37*lamplight);
    const near=x+476,tap=gate(9.38,10.82,.48);
    const jump=skip(10.52,11.38),jig=skip(17.88,18.42)+skip(20.43,21.13);
    const run=gate(4.41,8.48,.61)+gate(13.13,15.85,.56)+gate(22.53,25.64,.69);
    const start=max(islandX(1170),near+197);
    const kx=lerp(lerp(start,near,sandStep(t,4.41,8.48)),max(near+82,islandX(951)),sandStep(t,13.13,15.85))
      +91*jump+77*(ease(10.52,11.38)-ease(13.21,15.85))-80*ease(22.53,25.64);
    const ky=islandY(807)-157*tap-121*jump-74*jig;
    const sx0=max(islandX(1415),kx+345);
    const climb=ease(17.44,20.44),sea=islandY(env.panorama?976:945);
    const sx=lerp(sx0,max(kx+288,islandX(1122)),climb);
    const sy=lerp(sea,islandY(811),climb)+209*(1-ease(15.65,17.42))-156*skip(17.44,18.68)-64*skip(18.68,19.05);
    const reserve=gate(20.45,22.68,.37),rise=gate(15.14,18.72,.87);
    if(t>15.14){
      ripple(sx0,sea,rise);shade(sx,islandY(811),125,.16*climb);
      save();c.beginPath();c.rect(sx-410,sea-1907,820,1907);c.clip();
      const shy=gate(16.06,17.56,.36)+reserve;
      sumi(sx,sy,{noTrack:t<16.35,lookX:-1,lookY:-.36,tilt:.18*shy,
        walk:gate(18.78,20.63,.24)+gate(22.54,25.75,.41),
        wave:gate(17.51,20.51,.7)+gate(23.01,25.2,.43),hold:shy,
        mood:pick([0,'shy'],[17.45,'laugh'],[20.39,'sad'],[22.74,'happy']),
        squash:.64*arch(18.51,18.99)+.87*reserve-.28*skip(17.44,18.68)},1.25);
      end();
      splash(sx0,sea,t-17.41,.84)
    }
    const bobX=p.lip[0]+121,bobY=p.lip[1]-63;
    const touch=gate(9.44,10.7,.32),still=gate(20.53,22.68,.43);
    shade(kx,islandY(807),83,.19*(1-max(jump,tap,jig)));
    crab({direction:t<13.13||win(20.7,22.65)?-1:1,walk:run,shadow:false,back:win(15.34,17.17),
      pat:{x:(kx-bobX-62)/1.44,y:max(-90,(bobY-ky+39)/1.44),amount:touch},
      mood:pick([0,'happy'],[2.31,'sleep'],[3.64,'surprised'],[4.43,'sly'],[8.02,'normal'],[10.5,'surprised'],[12.92,'sly'],[16.91,'happy'],[20.37,'surprised'],[22.61,'sly']),
      wave:gate(1.22,2.21)+gate(13.55,17.76,.53)+gate(18.02,19.87),
      grip:{x:19,y:-54,amount:still},glance:-.82*still,
      rim:.86*gate(5.23,10.99,.44)
    },kx,ky,1.44);
    if(win(6.48,10.53)){
      const air=ease(6.48,7.36),pin=arch(9.87,10.49);
      const r=air*(61+11*sin(t*4.3))+29*ease(9.54,10.04);
      fizz(p.lip[0]+65+54*air,bobY+42*(1-air),r,.13*sin(t*5)-.92*pin);
      if(r>30){
        save(bobX,bobY,0,r);
        c.globalAlpha*=touch;
        line('M.27 -.92Q.89 -.81 .95 -.24','#fff2ab',.076);end()
      }
      if(pin>0)star(bobX+r*.78,bobY+r*.51,39*pin,cream,t*2)
    }
    hushRing(bobX,bobY,10.49,.89);
    shock(kx+119,ky-137,10.64,1,.95);
    doubt(kx,ky-123,7.65);
    const pop=ease(18.43,18.86)*(1-ease(20.41,20.51));
    if(pop>.01){
      const f=phase(18.43,20.51);
      const qx=sx-112-76*f,qy=sy-132-164*f,r=(f*46+48)*pop;
      glow(qx,qy,r*1.7,'#66d5ff',.31*pop);
      fizz(qx,qy,r,.17*sin(8*t));
      save(qx,qy,.17*sin(8*t),r);
      line('M-.97 -.17Q-.8 -.94 -.06 -1','#fff496',.106);
      line('M.95 .19Q.82 .86 .12 .99','#bffbff',.083);end()
    }
    hushRing(sx-182,sy-296,20.47,.84);
    if(t>20.44){
      shock(sx+117,sy-142,20.55,1,.84);shock(kx-102,ky-120,20.55,-1,.87)
    }
    if(t>23.19){
      const bx=p.lip[0]+104,by=p.lip[1]-75;
      fizz(bx,by,(47+11*sin(t*3))*gate(23.19,25.99,.65),.23*sin(4*t),true)
    }
  },10.07,3,[[.43,'bell'],[9.52,'hop'],[10.48,'pop'],[17.44,'splash'],[20.38,'pop'],[23.03,'bell']]);

  function plumBow(x,y,a,s,tied=0){
    if(s<.008)return;
    const folded=sin(u*5.26);
    save(x,y,a,s);
    for(const side of [-1,1]){
      save(0,0,.13*folded*side+.15*tied,side,1);
      const flit=18*sin(5*t+1.3*side)*(1-tied);
      const sash='M1 4Q29 19 44 31Q68 44 '+(66+flit)+' 81L47 69L32 83Q37 41 -1 16Z';
      path(sash,paint(1,82,'#a02240','#df2948','#ff7e42'),musk,4);
      line('M42 54L'+(61+flit*.64)+' 47','#fff6a4',5);
      const loop='M8 -2C54 -51 75 -48 82 -8Q91 32 67 34Q45 33 8 8Z';
      path(loop,paint(-31,34,'#ffd168','#ff5040','#d6273a','#7f2341'),musk,4);
      path('M7 1Q30 -17 65 -13Q42 -8 35 -3Q48 -3 63 13Q42 3 7 7Z','#862040');
      line('M59 -32Q80 -17 70 27','#ffe175',4);
      line('M47 -29Q57 -35 61 -28','#ffefe0',4);end()
    }
    for(let i=0;i<5;i++){
      save(0,0,i*TAU/5);
      path('M0 0Q-16 -23 -5 -25L0 -22L5 -25Q17 -21 0 0Z',i%2?'#fff5b4':'#ffc244',musk,1.9);end()
    }
    dot(0,0,9,'#ffb03f',musk,1.7);dot(-2,-2,4,cream);end()
  }
  function nightPetals(x,y,r,f,n,colour=cream){
    if(f<.004||f>.999)return;
    for(let i=0;i<n;i++){
      const a=i*TAU/n+1.5*f,dist=r*sqrt(f)*(.57+.43*seed(i+4));
      e(x+dist*cos(a),y+dist*sin(a)+91*f*f,14*sin(PI*f),5*sin(PI*f),i%2?'#ff8daa':colour,musk,1.5,a+f*7)
    }
  }

  // 77. A gust unties the knot. The ribbon suits a crab very well.
  // Sumi borrows it too, then gently steers it back to the same ear.
  extra(77,'A Borrowed Hair Bow',26,()=>{
    const x=ux(),y=uy();
    const f0=ease(3.83,6.97),f1=ease(11.42,12.58),f2=ease(19.52,20.85);
    const f3=ease(21.57,23.24),free=win(3.83,23.24);
    const wind=gate(.37,5.64,1.4)+gate(17.79,22.07,.83);
    const p=napKohaku(x,y,{noBow:free,rustle:.82*wind,listen:gate(3,5.61,.62)+gate(22.32,24.19,.47),
      gust:.57*wind,roll:.13*arch(2.78,4.35)+.38*arch(22.66,24.81)});
    const dance=gate(7.85,10.74,.44),bow=arch(9.46,10.27);
    const first=max(islandX(818),x+528),right=roamX(1170),returnX=max(x+461,islandX(785));
    const kx=lerp(lerp(first,right,sandStep(t,4.09,6.92)),returnX,sandStep(t,15.92,19.67))
      +48*sin(6.39*t)*dance-39*bow+70*ease(23.37,25.32);
    const ky=islandY(809)+17*bow-80*skip(6.46,7.23)-78*skip(11,11.86)-57*skip(19.95,20.88);
    const chase=sandStep(t,3.8,6.85),retrieve=sandStep(t,16.21,19.65);
    const sx=lerp(lerp(max(x+882,islandX(1129)),max(right+359,islandX(1391)),chase),max(returnX+321,islandX(1039)),retrieve)
      +34*sin(t*4.56)*gate(13,15.67,.67)+51*ease(23.52,25.46);
    const sy=islandY(789)-91*skip(12.19,12.96)-64*skip(13.45,14.18)-48*skip(14.18,14.99);
    const surprise=arch(7.13,7.82),shy=gate(14.91,16.25,.25);
    const run=gate(3.83,6.94,.37)+gate(16.16,19.69,.55)+gate(23.36,25.52,.46);
    const toss=gate(10.47,12.09,.61),help=gate(19.85,21.92,.45);
    const kopt={walk:run,direction:t<4.2||win(16.17,25)?-1:1,shadow:false,
      rim:.69*gate(5.85,8.48,.61),glance:-gate(5.32,8.53,.61),
      grip:{x:45,y:-64,amount:gate(7.67,9.43,.57)},
      lift:toss+help,dance,wave:gate(13.53,15.54,.34),
      mood:pick([0,'normal'],[3.86,'surprised'],[7,'sly'],[8.75,'happy'],[11,'surprised'],[12.63,'happy'],[15.72,'surprised'],[17.45,'normal'],[23.58,'sly'])};
    const so={walk:run,lookX:-.98,lookY:-.84*gate(3.18,7.24,.84)+.52*gate(7.5,10.98,.61)-.75*gate(11,14.57,.79),
      hold:shy,squash:.71*surprise+.43*arch(12.89,13.43)+.58*shy,
      wave:gate(8.42,11.36,.41)+gate(13.37,14.99,.53)+gate(24.14,25.55,.48),
      tilt:.22*sin(t*5.56)*gate(12.69,15.68,.37)-.21*shy,
      mood:pick([0,'happy'],[3.96,'shy'],[6.91,'laugh'],[11.43,'neutral'],[12.75,'laugh'],[15.24,'shy'],[19.48,'neutral'],[23.67,'happy'])};
    const points=sumi(sx,sy,{...so,measure:true},1.18);
    const crown=[kx+8*sin(t*4.21),ky-125-30*ease(7.5,8.48)+16*ease(11.04,11.44)-23*toss-34*help];
    const transfer=meet(meet(meet(meet(p.bow,crown,f0),[points.top[0],points.top[1]-14],f1),crown,f2),p.bow,f3);
    const flutter=gate(3.84,6.98,.87)+gate(21.53,23.23,.57);
    const bx=transfer[0]+71*sin(4*t)*flutter-17*arch(12.19,12.96);
    const by=transfer[1]-(317-77*nearCamera())*arch(3.83,6.97)-171*skip(11.42,12.58)-137*skip(19.52,20.85)-191*arch(21.57,23.24);
    const assist=gate(11.65,13.08,.41)+gate(18.92,19.99,.36);
    if(assist>.001)so.reachL=meet(points.left,[max(sx-252,bx-39),max(sy-292,by+9)],assist);
    shade(kx,islandY(809),96,.17);shade(sx,islandY(789),113,.19);
    crab(kopt,kx,ky,1.47);sumi(sx,sy,so,1.18);
    if(free){
      const large=ease(3.83,4.8)-ease(22.17,23.24);
      const angle=p.turn*(1-large)+.21*large*sin(t*5.62)+.34*bow+.35*flutter*sin(t*5.1)+TAU*ease(11.46,12.56);
      plumBow(bx,by,angle,lerp(.49,1.04-.08*gate(6.78,11.58,.51),large),1-flutter);
      if(large>.91)star(bx+74,by-17,21*gate(7.36,8.17,.22)+23*gate(13.08,13.91,.37),butter,4*u)
    }
    for(let k=0;k<8;k++){
      const q=phase(.72+k*.23,5.51+k*.22);
      if(q>0&&q<1){
        const px=lerp(islandX(305),sx,q);
        const py=y-232-120*sin(PI*q)+79*sin(q*TAU+2.29*k);
        e(px,py,22*sin(PI*q),9*sin(PI*q),'#ffd7cf',musk,1.3,17*q+k)
      }
    }
    nightPetals(kx,ky-106,156,phase(6.95,7.9),9);
    nightPetals(sx,sy-148,183,phase(12.53,13.52),11);
    nightPetals(p.bow[0],p.bow[1],115,phase(23.2,24.17),7);
    shock(kx+110,ky-117,4.22,1,1.13);
    shock(sx+109,sy-152,15.81,1,.92)
  },8.58,3,[[3.71,'magic'],[6.97,'bell'],[11.18,'hop'],[12.6,'bell'],[19.55,'hop'],[21.56,'magic'],[23.25,'drop']]);


  function nightBell(x,y,s,a=0,ring=0){
    if(s<.003)return;
    save(x,y,a,s);
    glow(0,-29,112,'#ffec92',.3+.68*ring);
    line('M-16 -84Q-26 -115 0 -115Q22 -115 16 -84',musk,14);
    line('M-16 -84Q-26 -115 0 -115Q22 -115 16 -84',jade,7);
    dot(0,-47,53,paint(-89,-6,'#ffeeb4','#ffcb55','#f37e38','#ce4f2c'),musk,6);
    path('M-52 -46Q0 -29 52 -46L54 -35Q0 -13 -54 -35Z',butter,'#853732',4);
    dot(0,-19,10,musk);line('M0 -16L0 5',musk,5);
    e(-19,-76,16,7,'#fffada',null,1,-.38);
    if(ring>.01){
      for(const d of [-1,1]){
        save(0,-42,0,d,1);
        for(let i=0;i<2;i++){
          const r=ring*(119+46*i);
          line('M'+(r+51)+' -48q35 41 0 90',i?'#fbfaac':'#ffffff',12*ring)
        }
        end()
      }
    }
    end()
  }
  function shellSteps(x,y,amount,strength){
    if(strength<.001)return;
    for(let i=0;i<8;i++){
      const side=i%2===0?1:-1;
      const count=(i>>1);
      const old=fract(.34*t+seed(i));
      e(x+(-51+37*count)*(1+amount)+side*21*old,y+side*7-29*old,
        7*strength*sin(PI*old),4*strength*sin(PI*old),i%2?'#ffdc97':'#ffaf50')
    }
  }

  // 78. They cleared the three little bells. Neither had counted the
  // one buried at the end of the string. The first awake ear gets a hush.
  extra(78,'On Tiptoe',26,()=>{
    const x=ux(),y=uy(),Y=islandY(807);
    const start=islandX(1380+146*nearCamera());
    const finish=max(x+537,islandX(846));
    const gap=(start-finish)/3;
    const steps=(z,a,b,d)=>[sandStep(z,a,a+1.36),sandStep(z,b,b+1.57),sandStep(z,d,d+1.77)];
    const jumps=(a,b,d)=>[skip(a,a+1.36),skip(b,b+1.57),skip(d,d+1.77)];
    const [h1,h2,h3]=jumps(2.64,5.51,9.52);
    const [k1,k2,k3]=steps(t,2.64,5.51,9.52);
    const [v1,v2,v3]=jumps(4.17,7.36,11.44);
    const [s1,s2,s3]=steps(t,4.17,7.36,11.44);
    const near=nearCamera(),sy0=islandY(798)-77*near;
    const lead=clamp(.24/actorSize),sz=1-.43*near;
    const kJump=155*h1+181*h2+212*h3,plus=skip(15.54,16.98),flee=skip(19.34,20.04);
    const kin=lerp(0,98*sz,ease(13.71,15.29));
    const back=gate(7.51,9.3,.65),tie=gate(16.85,19.05,.74),celebrate=gate(13,15.48,.41);
    const kx=start-gap*(k1+k2+k3)+77*(1-ease(.27,2.01))+25*back*(1-near)-kin+sz*(88*ease(15.55,16.98)+48*ease(19.34,20.07)-88*ease(21.54,24.56));
    const ky=Y-kJump-238*plus-56*flee-13*abs(sin(t*6))*celebrate-19*near;
    const sJump=175*v1+196*v2+217*v3;
    const sx=start-gap*(s1+s2+s3)+max(208*sz,gap)+227*lead*(1-ease(.41,2.59))
      +(1-near)*41*sin(3*t)*celebrate-44*sz*ease(21.91,24.52);
    const sy=sy0-sJump-111*skip(15.93,16.87);
    const freeze=gate(15.9,19.54,.41);
    const scare=gate(16.34,18.99,.84);
    const p=napKohaku(x,y,{listen:gate(7.22,8.52,.38)+scare,
      roll:.17*arch(7.24,8.6)+.91*scare,tilt:.1*sin(17*t)*scare,rustle:.67*scare});
    const stepWalk=gate(.42,2.43,.67)+gate(13.66,15.41,.63)+gate(21.55,24.98,.65);
    const little=finish-167*sz;
    const land=gate(0,25.9,.97);
    // The bells share a braided turquoise cord. The back one wobbles
    // when an arm catches it. The hidden one rolls into the open.
    const stir=gate(6.96,9.61,.39),stop=ease(8.42,8.91);
    const f=ease(14.98,15.74),rattle=gate(15.32,18.07,.6);
    const slide=ease(15.34,16.97);
    const littleX=little-30*slide*sz,littleY=Y+7-72*skip(15.19,16.16)-31*skip(16.16,16.71);
    const pulse=sin(21*(t-6.82))*stir*(1-stop);
    const ss=.86*sz;
    const points=Array.from({length:3},(_,i)=>[start-(i+.5)*gap,Y+7+4*sin(3*i)]);
    const ends=[...points,[littleX,littleY]];
    save();c.globalAlpha*=land;
    for(let j=0;j<3;j++){
      const [a,b]=ends[j],[d,h]=ends[j+1];
      const q=new Path2D();q.moveTo(a,b-58*ss);
      const taut=j===0?gate(7.41,8.96,.52):0;
      q.bezierCurveTo(a-31,b+37-84*taut,d+17,h+12-63*taut,d,h-(j===2?26*f:58*ss));
      line(q,musk,10);line(q,'#3dd1b3',6);
      c.setLineDash([6,14]);line(q,'#fff69e',3.3);c.setLineDash([])
    }
    for(const [i,[a,b]] of points.entries()){
      shade(a,b,57*sz,.24);
      nightBell(a,b,ss,i===1?-.2:i===0?.46*pulse:.17,.16*(i===1?1-h1:i===0?stir:h3))
    }
    e(littleX,Y+8,78*ss,11,'#aa63416e');
    save();c.beginPath();c.rect(littleX-188,Y-370,376,380);c.clip();
    const glint=gate(15.47,16.79,.44);
    if(glint>0)glow(littleX,littleY-16,119*ss,'#ffb921',.75*glint);
    nightBell(littleX,littleY+(1-f)*71,.85*ss,-.62*slide-.96*arch(15.32,16.91)+(.72-.33*ease(16.49,18.07))*sin(14*t)*rattle,rattle);
    if(glint>0)star(littleX+4*ss,littleY-42*ss,49*glint*ss,cream,1.4*t);
    end();
    if(f<1){
      save(little,Y+2,0,sz*(1-f),sz*.85);
      path('M-94 4Q-64 -18 -46 -11Q-19 -41 22 -17L37 -21L43 -13Q62 -17 84 1Q21 17 -94 4Z','#d58d70','#993f59',3);
      line('M-51 -6Q-27 -25 -3 -20M21 -11L31 -9','#ffeda3',5);end()
    }
    end();
    shellSteps(little,Y,.43,gate(15,16,.21));
    shellSteps(kx,Y,1,gate(4.01,4.59,.18)+gate(11.28,12,.21));
    shade(kx,Y,97*sz,.21-.12*clamp((Y-ky)/160));
    const kWalk=stepWalk+gate(2.28,4.12,.41)+gate(5.22,7.31,.41)+gate(9.14,11.52,.33);
    const peep=gate(3.95,5.46,.33)+gate(7.16,9.39,.31)+gate(12.11,14.01,.36);
    crab({direction:win(4.33,5.27)||win(7.45,9.16)||win(12,14.5)||win(19,22.07)?1:-1,
      shadow:false,walk:kWalk,glance:.81*peep-.84*freeze,
      rim:.68*peep,dance:celebrate,lift:clamp(kJump/146)+plus,
      grip:{x:16,y:-46,amount:tie},
      mood:pick([0,'normal'],[2.17,'sly'],[3.12,'surprised'],[4.13,'happy'],[5.46,'sly'],[7,'surprised'],[9.33,'normal'],
        [11.57,'sly'],[12.98,'happy'],[15.51,'surprised'],[18,'sad'],[21.25,'happy']),
      wave:gate(1.38,2.37,.28)+gate(8.55,9.45,.24)+gate(19.08,21.32,.37)
    },kx,ky,1.49*sz);
    shade(sx,sy0,114*sz,.2-.09*clamp(sJump/130));
    const so={walk:gate(.33,2.65,.43)+gate(3.82,5.48,.32)+gate(7,8.93,.32)+gate(11.14,13.41,.37)+gate(21.75,24.6,.47),
      mood:pick([0,'shy'],[3.45,'happy'],[6.82,'neutral'],[7.94,'shy'],[11,'happy'],[13.33,'laugh'],[15.42,'shy'],[21.58,'happy']),
      lookX:-1,lookY:.27+.65*stir-.71*freeze,tilt:-.16*stir-.2*freeze,
      wave:gate(9.53,10.75,.41)+gate(12.89,14.99,.37)+gate(21.56,22.94,.37),
      hold:freeze,squash:.81*arch(3.82,4.49)+.71*arch(8.68,9.27)+.86*arch(13.01,13.7)+.63*freeze-.29*clamp(sJump/100)
    };
    const re=gate(8.01,9.68,.46);
    if(re>.001){
      const p0=sumi(sx,sy,{...so,measure:true},1.15*sz);
      so.reachR=meet(p0.right,[points[0][0],Y-89*ss],re)
    }
    sumi(sx,sy,so,1.15*sz);
    if(win(15,18.17)){
      hushRing(littleX,littleY-34,15.44,1.31);
      for(let j=0;j<4;j++){
        const f=phase(15.51+j*.26,17.34+j*.26);
        if(f>.002&&f<1){
          save(littleX-51-153*f+24*sin(9*f+j),littleY-87-267*f,.34*sin(t*4.82+j),1.23*sin(PI*f)*sz);
          line('M6 3V-51Q27 -55 31 -33',musk,14);
          line('M6 3V-51Q27 -55 31 -33',butter,7);
          e(-5,2,14,10,gold,musk,3,-.24);end()
        }
      }
    }
    shock(kx+84,ky-139,15.79,1,1.13);
    shock(p.tip[0]+66,p.tip[1]-31,16.82,1,1.16);
    if(win(17.5,20.21))fizz(p.lip[0]+112,p.lip[1]-72,46*gate(17.5,20.21,.56),.23*sin(5*t),true)
  },16.47,3,[[2.68,'hop'],[5.51,'hop'],[7.21,'drop'],[9.66,'hop'],[11.75,'hop'],[15.58,'bell'],[19.35,'hop']]);


  // 79. Only the two rings are visible before the paper rolls up.
  // The finished portrait will turn up in the morning.
  function mahlStick(x,y,b){
    save(x,y);
    path('M-211 -17H211Q223 -14 221 1Q223 15 211 17H-211Q-225 15 -221 -3Q-221 -14 -211 -17Z',
      paint(-17,17,'#ffe7a7','#fda743','#a54c3b'),musk,5);
    line('M-209 -10H211','#ffe69c',4);
    for(const d of [-1,1]){
      save(0,0,0,d,1);
      path('M187 -18H201V18H187Z',b?jade:'#37224f',musk,3);
      dot(216,1,13,gold,musk,3);dot(213,-2,5,cream);end()
    }
    end()
  }
  function inkwell(x,y,s){
    if(s<.004)return;
    save(x,y,0,s);shade(0,1,72,.19);
    path('M-41 -76C-36 -49 -87 -35 -52 1Q0 21 52 1C87 -35 36 -53 41 -76Z',
      paint(-67,5,'#fff6b8','#f4904e','#bf3450','#682346'),musk,5);
    e(0,-71,51,14,'#5a2743',honey,5);e(0,-69,45,9,'#2458c4',cream,2);
    line('M-45 -30Q-41 -51 -22 -50',butter,5);
    path('M-30 -53Q9 -43 34 -49Q38 -12 23 -19Q19 -21 19 -38Q-17 -33 -30 -53Z','#2855bd');
    path('M0 -43l14 17L0 -12L-14 -26Z',cream,musk,2);dot(0,-26,6,'#213691');end()
  }
  function sumiBrush(x,y,a,s,dip){
    if(s<.005)return;
    save(x,y,a,s);
    const handle='M-10 -66Q-19 -153 -9 -255Q0 -283 9 -255Q19 -153 10 -66Z';
    path(handle,'#852ba3',musk,5);line('M-4 -92Q-10 -215 -4 -250','#eda3ec',5);
    for(const yy of [-232,-215,-187,-108])line('M-12 '+yy+'h24',gold,7);
    path('M-18 -89H18L21 -70H-21Z','#125b91',musk,4);line('M-19 -74H19',gold,7);
    path('M-18 -69Q-32 -58 -17 -31Q-6 -15 0 0Q31 -24 17 -69Z',
      paint(-72,-2,'#be8248','#ffd390',cream,'#9cc9fb'),musk,4);
    line('M-12 -57Q-14 -36 2 -24','#fff5dc',3);
    if(dip>.01){
      c.globalAlpha*=dip;
      path('M-22 -39Q-12 -48 -4 -34Q6 -50 11 -44L18 -53Q23 -23 0 0Q-3 -9 -22 -39Z','#224caa',musk,3)
    }
    end()
  }
  function brushMarks(cx,cy,s,open,eyes,ears,ready){
    const high=144*open;
    save(cx,cy,0,s);
    shade(0,179*ready,187,.17);
    save(0,0,0,1,.03+.97*ready);
    for(const d of [-1,1]){
      line('M0 -89L'+(202*d)+' 186','#55304e',18);
      line('M0 -89L'+(202*d)+' 186','#d48043',10)
    }
    line('M-164 63H164','#823643',18);end();
    path('M-192 '+(-high)+'H192V'+high+'H-192Z',paint(-198,181,'#d7946b','#ffefb5','#fff5cd','#fffcdf','#e3b17a'),musk,5);
    save();c.beginPath();c.rect(-191,-high,382,high*2);c.clip();
    for(const d of [-1,1]){
      const x=d*175;
      line('M'+x+' -139V136','#e6a959',4);
      line('M'+(x-d*7)+' -139V136','#be7752',2);
      for(const yy of [-102,97]){
        for(let i=0;i<5;i++)dot(x-d*24+12*cos(i*TAU/5),yy+12*sin(i*TAU/5),8,'#ffcb94');
        dot(x-d*24,yy,7,'#ec9252')
      }
    }
    for(const i of [0,1]){
      if(eyes[i]<.001)continue;
      const a=i?72:-72;
      save(a,-11);
      const q=new Path2D();if(eyes[i]>=.9999)q.arc(0,0,52,0,TAU);else q.arc(0,0,52,-PI*.5,TAU*eyes[i]-PI*.5);
      line(q,'#142e7c',21);line(q,'#1c77db',13);
      if(eyes[i]>=.92)line('M-43 22Q-27 53 5 54','#5dcbff',5);
      end()
    }
    if(ears>.002){
      const f=clamp(ears*1.7),v=clamp((ears-.37)*1.62);
      line('M-17 55Q-13 67 0 54Q13 68 20 52','#1a65a7',9*f);
      for(let d of [-1,1]){
        const lineOut=d===1?v:ease(20.4,21.21);
        if(!lineOut)continue;
        save(0,0,0,d,1);
        for(let j=0;j<3;j++){
          const h=48+20*j;
          const length=d>0?lineOut:ease(20.4+.27*j,20.67+.27*j);
          if(length>0)line('M'+(d>0?83:151-68*length)+' '+h+'l'+(length*68)+' '+(length*(j-1)*15),'#1c57b9',7+.58*j)
        }
        dot(130,53,8*lineOut,'#258ede');
        if(d<0){save(148,68,.1,lineOut*.61);path('M0 10Q-33 11 -23 -27L-8 -11L9 -28Q27 3 0 10Z','#1354b1');end()}
        end()
      }
    }
    end();mahlStick(0,-high-14,false);mahlStick(0,high+14,true);end()
  }

  extra(79,'Eight Arms and a Brush',27,()=>{
    const x=ux(),y=uy(),Y=islandY(809),z=min(1.13,.53/actorSize);
    const center=max(islandX(1062),x+811*z+211*nearCamera());
    const reach=gate(7.85,19.34,.73),fidget=gate(5.52,8.57,.44);
    const bang=skip(18.14,19.28);
    napKohaku(x,y,{listen:gate(18.63,20.33,.51),roll:.19*arch(18.54,20.07)});
    const ready=ease(1.06,3.37)-ease(24.26,26.42),open=ease(2.48,4.27)-ease(23.7,25.48);
    const pack=gate(.17,26.83,.56),cy=Y-(21+170*ready)*z;
    const kX=center-(279+99*(1-ready))*z;
    const stamp=gate(19.87,21.74,.47);
    const kx=kX-76*bang*z+14*ease(20.3,21.5)*z+66*stamp*z;
    const pull=gate(1.14,4.45,.64)+gate(23.12,26.26,.61);
    const ky=Y-z*(39*pull+57*skip(2.83,3.59)+158*bang+62*skip(20.19,20.99));
    const dodge=gate(11.46,14.57,.82);
    const sx=center+(346+86*(1-ready)+32*arch(15.24,17.1)+91*dodge)*z;
    const sy=Y-(22+143*reach+25*arch(10.49,11.67)+66*bang)*z;
    const cupX=center+193*z,cupY=Y+12*z;
    const fA=phase(8.82,11.18),fB=phase(12.01,14.42),blot=ease(18.27,18.99);
    save();c.globalAlpha*=pack;
    brushMarks(center,cy,z,open,[fA,fB],blot,ready);inkwell(cupX,cupY,.86*z);end();
    const drawEye=(f,d)=>[center+z*(d*72+52*sin(TAU*f)),cy+z*(-11-52*cos(TAU*f))];
    const tipA=drawEye(fA,-1),tipB=drawEye(fB,1),cup=[cupX,cupY-56*z];
    const load=gate(3.47,6.53,.61),aim=ease(7.56,8.82),second=ease(11.18,12.01);
    const slip=skip(6.11,7.77),miss=ease(14.43,15.79),chance=ease(17.39,18.34),fall=ease(18.39,20.08);
    const dz=[cupX+z*(251-106*load),cupY-z*(71+299*slip)];
    const inked=gate(5.38,20.75,.41);
    const tip=meet(meet(meet(meet(meet(dz,cup,load),meet(tipA,tipB,second),aim),[sx+134*z,sy-65*z],miss),[center,cy+53*z],chance),cup,fall);
    tip[1]-=z*(119*arch(7.51,8.81)+60*arch(11.19,12.02)+221*arch(14.45,15.78)+187*arch(17.44,18.33)+138*arch(18.41,20.05));
    const a=key([0,.27],[3.42,.38],[4.61,.12],[5.49,.09],[6.02,.16],[7.81,.07],[8.65,1.99],[10.98,1.91],[11.3,.52],[11.86,.42],[12.75,.71],[13.62,.92],[14.43,.57],[15.58,.22],[17.22,.13],[18.26,1.47],[19.95,.12],[26,.08])+TAU*ease(6.14,7.73)+.08*sin(t*4.77);
    const grip=[tip[0]+145*z*sin(a),tip[1]-145*z*cos(a)];
    const scan=gate(4.99,8.51,.64),hand=gate(1.29,20.22,.84),show=gate(15.68,19.23,.57);
    const so={walk:gate(.89,3.26,.47)+gate(23.57,26.29,.49),hold:gate(20.67,22.72,.39),
      tilt:.21*sin(5*t)*scan+.22*show-.15*reach+.28*dodge,squash:.68*arch(4.21,5.57)+.45*arch(7.27,8.03)-.23*reach,
      mood:pick([0,'happy'],[4.41,'shy'],[5.62,'sad'],[7.94,'neutral'],[14.57,'happy'],[17.51,'sad'],[19.64,'shy'],[21.44,'laugh'],[25.43,'happy']),
      lookX:-1+1.86*gate(15.18,17.94,.61),lookY:.5*sin(2.8*t)*reach-.68*slip,
      wave:gate(20.36,22.28,.6)+gate(24.93,26.67,.67)};
    const pts=sumi(sx,sy,{...so,measure:true},1.26*z);
    if(hand>.001){
      const hold=1-slip**.41,pass=gate(15.03,17.96,.28)+(1-ease(3.21,4.35));
      so.reachL=meet(pts.left,grip,hand*hold*(1-pass));
      so.reachR=meet(pts.right,grip,hand*hold*pass)
    }
    // The six rear arms catch the brush, then four of them brace on the sand.
    if(scan>0||reach>0){
      so.backArms=Array.from({length:6},(_,j)=>{
        const d=j<3?-1:1,depth=j<3?2-j:j-3;
        const up=scan*(.84+.16*sin(t*7.61+j)),planted=depth<2?reach:0;
        const span=95+depth*56+22*sin(j+9*t);
        const touch=sx+d*(38+59*depth)*z;
        const high=sy-(319-71*depth+28*sin(7*t+j))*z;
        return [lerp(sx+d*span*z,touch,planted),lerp(high,Y-15*z,planted),max(up,planted)]
      })
    }
    shade(sx,Y,123*z,.2);sumi(sx,sy,so,1.26*z);
    shade(kx,Y,103*z,.19);
    const mark=phase(20.4,21.21),dab=gate(19.65,21.79,.73);
    const stainX=lerp(kx+62*z,center-151*z,dab),stainY=lerp(ky-56*z,cy+(48+40*mark)*z,dab);
    crab({direction:t<25.1?1:-1,walk:pull,
      balance:{x:(stainX-kx)/(1.48*z),y:(stainY-ky)/(1.48*z),f:dab},
      shadow:false,lift:pull,dance:gate(21.05,22.17,.41),wave:gate(5.45,7.55,.47),
      glance:-.78*gate(5.69,14.32,.68),rim:.54*gate(9.28,12.43,.67),
      mood:pick([0,'normal'],[3.86,'happy'],[5.98,'surprised'],[8.51,'sly'],[12.4,'happy'],[16.97,'normal'],[18.12,'surprised'],[20.34,'happy'],[23.18,'sly'])
    },kx,ky,1.48*z);
    sumiBrush(...tip,a,z*pack,inked);
    if(blot>.001){
      save(kx,ky,0,z*gate(18.71,23.76,.43));
      e(14,-46,17,13,'#1c64c9',musk,3,.36);dot(35,-32,7,'#5fbdfd');end();
      save(stainX,stainY,.1,z*gate(18.91,21.5,.34));
      path('M0 10Q-24 13 -15 -19L-5 -9L10 -19Q19 5 0 10Z','#216bdb','#143484',3);end()
    }
    for(let i=0;i<14;i++){
      const f=phase(18.17+i*.017,18.75+.029*i);
      if(f<=0||f>=1)continue;
      const hitX=kx+(seed(i)-.41)*95*z;
      const hitY=ky-(24+55*seed(i+2))*z;
      dot(lerp(center,hitX,f),lerp(cy+55*z,hitY,f)-(26+seed(i+11)*128)*sin(PI*f)*z,(9+6*seed(i))*z,'#187bd8','#8ee7fb',2)
    }
    shock(kx-78*z,ky-98*z,18.44,-1,z);doubt(sx+138*z,sy-183*z,19.29,true);
    if(win(5.39,8.6))nightPetals(sx,sy-209*z,196*z,phase(6.19,7.95),10,'#4ef4ff');
    if(win(21,24))star(center+144*z,cy-56*z,27*z*gate(21.24,22.74,.65),cream,u)
  },15.77,3,[[.43,'drop'],[3.48,'hop'],[5.43,'drop'],[6.28,'magic'],[8.13,'hop'],[11.31,'bell'],[14.49,'bell'],[18.23,'splash'],[21.41,'pop'],[25.48,'drop']]);


  // 80. The ridge is made of fur. Anchor both climbers on the animated
  // tail contour, so the rope stays taut even when the sleeper turns.
  function ledge(x,y,o,i,v){
    const twist=o.roll,wind=(env.wind??.28)*.17;
    const lean=1.502+.035*(.5-.5*cos(u*1.72))-.43*twist+.017*sin(u*1.53);
    const spine=lean*.41-.495+.33*twist+o.twist;
    const hx=x+S*(-twist*15+sin(u*1.35)*2.8);
    const hy=y+S*(-90+1.6*(sin(u*2.62)+.19*sin(u*5.2)));
    const phase=u*(1.71-i*.092)-i*.86+.15*sin(u*.71-i);
    const sway=sin(u*.89+i)+.54*sin(phase),wag=o.wag[i];
    const a=(i?.165:.75)+sway*.072+wind*.053+(o.rustle+.62*twist)*(i?-.16:.12)+wag*.54;
    const dx=14*sin(phase),dy=20*sin(phase-1.08)+6*sway-5*wind-34*wag;
    const px=lerp(-185+.47*dx,-277+dx,v)*(i?1.19:.93)*(1+wind*.04)*.78;
    const py=lerp(-61+.54*dy,-101+dy,v)*(.98+.03*sin(u*1.29+i*.9-.6))*.78;
    const p=(-18+px*cos(a)-py*sin(a))*(1.16+o.fan),q=-5+10*i+px*sin(a)+py*cos(a);
    return [hx+S*(p*cos(spine)-q*sin(spine)),hy+S*(p*sin(spine)+q*cos(spine))]
  }
  function climbRope(x1,y1,x2,y2,slack,s=1){
    const q=new Path2D();
    q.moveTo(x1,y1);
    q.quadraticCurveTo((x1+x2)*.5+17*sin(5*t),(y1+y2)*.5+slack,x2,y2);
    line(q,'#422035',13*s);line(q,'#ffb544',8*s);
    save();c.setLineDash([11*s,8*s]);line(q,'#fff8c4',5*s);end();
    dot(x1,y1,9*s,gold,musk,3*s);dot(x2,y2,8*s,gold,musk,3*s)
  }
  extra(80,'Sleeping Mountains',29,()=>{
    const x=ux(),y=uy(),Y=islandY(813),near=nearCamera();
    const z=1-.31*near;
    const startK=max(x+509,islandX(1051)),startS=max(startK+312,islandX(1377));
    const stretch=gate(2.07,21.82,2.38),brace=arch(18.3,19.97),release=arch(19.72,20.57);
    const after=gate(20.3,22.69,.75)*sin(11*(t-20.28));
    const rollover=gate(19.48,24.52,1.58),turn=gate(19.59,25.19,.99);
    const plant=gate(15.82,20.09,.53),peg=skip(15.67,16.33);
    const strain=.14*gate(8.76,19.82,.77),bend=.28*gate(10.98,20.37,.64);
    const o={listen:gate(17.39,21.34,.73),roll:rollover,
      tilt:-.13*brace+.24*turn,rustle:.23*after,
      back:turn>.52,headTurn:1-.32*sin(PI*turn),
      twist:-.055*stretch+.71*gate(7.5,20.18,2.61)-.26*brace+.57*release+.19*after,
      fan:(.57-.26*near)*stretch,
      wag:[-.17*peg-.17*brace+.41*release+.18*after-strain,-bend+.31*release-.24*after,.1*after]};
    const p=napKohaku(x,y,o);
    const shoulder=ledge(x,y,o,1,.62),ridge=ledge(x,y,o,0,.64),peak=ledge(x,y,o,0,.79);
    const kJump=skip(5.43,6.83),stumble=skip(7.59,8.48),climb=skip(9.43,11.23);
    const run=sandStep(t,.64,4.81),srun=sandStep(t,.96,5.64);
    const cross=gate(.42,5.83,1.41),cross2=gate(.98,6.91,1.61);
    const startA=[lerp(startK,x-(528-72*near),run),Y+max(62,77*near)*cross-13*abs(sin(t*11))*cross];
    const startB=[lerp(startS,x-252+41*near,srun),Y+max(82,96*near)*cross2-17*abs(sin(9.5*t))*cross2];
    let up=meet(startA,shoulder,sandStep(t,5.43,6.83));
    up=meet(up,ridge,sandStep(t,9.43,11.23));
    // The mat stays put. His wobble sends him up over the red flowers.
    const extraLift=1-smooth((actorSize-.41)/.36);
    up[0]-=(44-337*extraLift)*stumble+13*climb;
    up[1]-=97*kJump+(51+91*extraLift)*stumble+116*climb+25*ease(5.43,6.83);
    
    let low=meet(startB,shoulder,sandStep(t,10.36,12.41));
    low[1]-=164*skip(10.36,12.41);
    
    const tumble=phase(20.06,22.31),roll=phase(20.31,22.83);
    const pop=tumble*(1.09-.09*tumble),sPop=roll*(1.11-.11*roll);
    const stopK=max(x+675,islandX(1135)),stopS=max(x+422,islandX(906)),landK=stopK+84,landS=stopS-28;
    const beachY=islandY(804);
    const bounce=113*skip(22.31,23.01)+48*skip(23.01,23.44);
    const sBounce=74*skip(22.83,23.58);
    const kx=lerp(up[0],landK+108*ease(22.31,23.47),pop)-158*ease(25.06,28.2);
    const ky=lerp(up[1],beachY,pop)-(396-98*near)*4*tumble*(1-tumble)-bounce;
    const sx=lerp(low[0],landS+87*ease(22.83,23.67),sPop)-55*ease(25.56,28.18);
    const sy=lerp(low[1],beachY+21,sPop)-(263-43*near)*4*roll*(1-roll)-sBounce;
    const joy=gate(16.43,18.79,.51),flying=gate(20.1,22.86,.42),ssk=gate(11.1,12.25,.36),aww=gate(23.32,25.23,.42);
    const goK=gate(.61,4.89,.51)+gate(5.84,10.58,.57)+gate(25.08,28.36,.74);
    const goS=gate(.99,5.77,.57)+gate(8.42,10.43,.67)+gate(25.52,28.08,.54);
    const kScale=1.49*z*(1-.18*gate(5.41,20.57,.96));
    const sScale=1.21*z*(1-.19*gate(6.39,20.79,.96));
    const take=ease(12.87,14.61),drive=ease(15.27,16.24);
    const down=phase(20.27,23.08),show=ease(10.84,13.89);
    const bp=[sx-127*sScale,sy+5*sScale],kp=[kx+77*kScale,ky+61*kScale];
    const post=meet(meet(bp,kp,take),[peak[0]+68*z,peak[1]+79*z],drive);
    const dropX=lerp(stopK,stopS,.52),dropY=beachY-1;
    const fx=lerp(post[0],dropX,smooth(down)),fy=lerp(post[1]-64*z*take*(1-drive)-118*skip(12.87,14.61)-93*peg,dropY,smooth(down))-(335-116*near)*4*down*(1-down);
    const fscale=(.59+.40*show)*z;
    const angle=(1-take)*(-.16+.11*sin(t*4.8))-.14*arch(14.82,16.03)+.23*brace+.37*after+TAU*smooth(down)+.32*sin(17*t)*gate(22.86,23.79,.32)+.13*ease(22.81,23.2);
    // Hold the rug still across the whole sleeping sequence.
    const moon=gate(5.33,19.86,1.1);
    glow(kx,ky-65*kScale,145*kScale,'#a8f4ff',.61*moon);
    const kopt={walk:goK,shadow:false,glance:-.85*gate(4.12,11.48,.46)+.45*gate(13,15.28,.63),
      direction:t<5.41||t>23.01?-1:1,back:win(6.27,7.66),
      mood:pick([0,'sly'],[4.62,'normal'],[7.34,'surprised'],[8.51,'sly'],[10.71,'happy'],[15.33,'normal'],
        [16.18,'happy'],[19.28,'surprised'],[23.18,'sad'],[25.12,'happy'],[27.27,'sly']),
      wave:gate(2.16,4.46,.57)+gate(11.6,12.98,.44)+gate(25.93,27.17,.54),
      dance:joy,lift:clamp(kJump+climb)+flying,
      rim:.98*gate(5.24,21.27,.79)};
    const so={walk:goS,shadow:false,wave:joy+ssk+gate(26.56,28.59,.53),hold:aww,
      mood:pick([0,'happy'],[5.16,'shy'],[8.84,'neutral'],[12.61,'happy'],[16.39,'laugh'],[19.1,'shy'],[20.13,'sad'],[23.17,'shy'],[25.09,'happy']),
      lookX:-1+1.87*gate(9.34,28.9,.61),lookY:-.81*gate(4.4,19.93,.87)+.69*flying,tilt:.16*skip(10.36,12.41)-.18*aww+.12*joy*sin(6.4*t),
      squash:arch(10.03,10.69)*.73-.32*ssk+.43*arch(12.23,12.89)+.84*arch(22.82,23.21)+.53*aww};
    const hands=sumi(sx,sy,{...so,measure:true},sScale);
    
    const sk=meet(hands.left,[fx+sin(angle)*123*fscale,fy-cos(angle)*123*fscale],1-take);
    so.reachL=sk;
    const flags=gate(13.71,16.58,.48);
    if(flags){
      kopt.scoop=flags;kopt.swingClaw=[max(21,min(107,(fx+sin(angle)*123*fscale-kx)/kScale)),min(-14,(fy-cos(angle)*123*fscale-ky)/kScale)]
    }
    const flipA=TAU*smooth(clamp((tumble-.04)/.86)),flipB=-TAU*smooth(clamp((roll-.02)/.91));
    const l=gate(.12,23.84,.96);
    if(l>.001){
      save();c.globalAlpha*=l;
      const knot=[kx-43*kScale*cos(flipA),ky-44*kScale-43*kScale*sin(flipA)];
      const dx=hands.right[0]-sx,dy=hands.right[1]-sy+78*sScale;
      const given=[sx+dx*cos(flipB)-dy*sin(flipB),sy-78*sScale+dx*sin(flipB)+dy*cos(flipB)];
      climbRope(...knot,...given,87-75*gate(5.08,15.51,.85)+27*sin(6*t)*goK+11*joy,1.05*z);
      end()
    }
    const shadowK=clamp(1-(beachY-ky)/241),shadowS=clamp(1-(beachY-sy)/222);
    if(shadowK)shade(kx,Y+max(62,77*near)*cross,94*z,.18*shadowK);
    if(shadowS)shade(sx,Y+max(82,96*near)*cross2,134*z,.19*shadowS);
    if(t>22.52)shade(dropX,dropY+2,43*z,.27*ease(22.52,23.1));
    glow(kx,ky-57*kScale,118*kScale,'#ffe690',.63*gate(5.43,20.45,.64));
    // Rotate each falling actor about their own centre of mass.
    save(kx,ky-44*kScale,flipA);c.translate(-kx,-ky+44*kScale);crab(kopt,kx,ky,kScale);end();
    save(sx,sy-78*sScale,flipB);c.translate(-sx,-sy+78*sScale);sumi(sx,sy,so,sScale);end();
    summitPennant(fx,fy,fscale,angle);
    if(plant>.01)star(fx-31*z,fy-246*z,33*plant*gate(16.33,17.42,.51),butter,2*t);
    if(t>16.13&&t<18.22)hushRing(peak[0],peak[1]-211*z,16.31,.86*z);
    shock(kx+84*z,ky-136*z,19.56,1,z);shock(sx-131*z,sy-138*z,19.78,-1,z);
    for(const [a,px,q] of [[6.79,shoulder[0],.67],[11.16,ridge[0],.51],[22.29,landK,1.26],[22.83,landS,1.13],[23.09,dropX,.76]]){
      if(a>20)shellSteps(px,beachY,.54,gate(a,a+.78,.23));
      nightPetals(px,a>20?beachY:a>10?ridge[1]:shoulder[1],108*q,phase(a,a+1.05),9)
    }
    if(t>24.98)fizz(p.lip[0]+124,p.lip[1]-81,57*gate(24.98,28.82,.74),.17*sin(3*t),true)
  },17.06,3,[[.83,'drop'],[5.37,'hop'],[7.62,'hop'],[9.41,'hop'],[11.64,'drop'],[16.27,'bell'],[20.03,'magic'],[22.36,'drop'],[23.13,'pop']]);


  // A last little wobble, then the bamboo sinks into the soft sand.
  farewells.set(80,(age,q)=>{
    const x=ux(),kx=max(x+675,islandX(1135)),sx=max(x+422,islandX(906));
    const dx=lerp(kx,sx,.52),dy=islandY(804)-1,z=1-.31*nearCamera();
    const dip=smooth((q-.11)/.78),wobble=sin(q*20)*sin(PI*q);
    const glint=sin(PI*dip);
    shade(dx,dy+2,43*z,.27*(1-dip));
    save();c.beginPath();c.rect(dx-347,dy-400,694,404);c.clip();
    summitPennant(dx,dy+303*dip*z,.99*z,.13-.36*dip+.18*wobble);end();
    if(glint>.005){
      e(dx,dy,87*glint*z,11*glint*z,'#b0604555',honey,2.4*z);
      for(let i=0;i<11;i++){
        const f=(2.7*q+seed(i))%1;
        dot(dx+(i%2?1:-1)*z*(8+101*f),dy-z*(29+41*seed(i+2))*4*f*(1-f),z*(5+4*seed(i+6))*glint*sin(PI*f),i%3?honey:butter)
      }
    }
  });

}
