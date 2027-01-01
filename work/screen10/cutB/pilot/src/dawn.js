// Morning, chapter three. The objects from the party reach the beach
// before Kohaku wakes up. Each episode has its own punch line, even in Island Life.
{
const rose='#ff5962',indigo='#392046',teal='#24d6cf',butter='#fff7c0';
const arc=(a,b)=>{const d=phase(a,b);return 4*d*(1-d)};
const mix=(p,q,v)=>[lerp(p[0],q[0],v),lerp(p[1],q[1],v)];
const link=(x,y,X,Y)=>'M'+x+' '+y+'L'+X+' '+Y;
function glaze(x,y,X,Y,...stops){
  const g=c.createLinearGradient(x,y,X,Y);
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
  return g
}
function sparkle(x,y,r,m,rot=-.21){
  if(m<.01)return;
  save(x,y,rot,m);
  const p=new Path2D();
  for(let n=0;n<10;n++){
    const a=PI*.2*(n-2.5),d=r*(n%2?.54:1);
    p.lineTo(cos(a)*d,sin(a)*d)
  }
  p.closePath();path(p,'#ffec70','#a54732',5);
  path('M0 0L0 '+(-r+5)+'L'+(.33*r)+' '+(-.28*r),'#fffbb0');end()
}
function tiptoe(x,y,start,dir){
  if(!win(start,start+.9))return;
  const f=phase(start,start+.9);
  save(x,y,0,dir,1);c.globalAlpha*=1-f;
  for(let i=0;i<5;i++){
    const q=seed(i+43);
    e((31+95*q)*f,-(36+75*seed(i+33))*4*f*(1-f),15-6*q,6.1,'#ffefbb',null,0,1.16*(f-.5))
  }
  end()
}
// The paw-shaped pail has a near lip and a far lip. Draw the contents
// between them in cast space so its occupants can enter and leave at will.
function pail(x,y,a,s,front){
  save(x,y,a,s);
  if(!front){
    e(0,-153,118,25,'#57dcd3',ink,6);
    e(0,-151,106,17,'#24365f')
  }else{
    path('M-113 -151Q0 -114 113 -151L89 -17C85 12 -84 0 -89 -17Z',
      glaze(-113,0,113,0,'#1c558b','#22afbf','#98f5ee','#38bee3','#2355a0'),indigo,6);
    path('M-114 -153Q-8 -123 114 -153V-130Q0 -100 -114 -130Z','#8affef',indigo,5);
    line('M-96 -143Q-39 -133 -18 -134','#f0ffff',7);
    line('M-85 -26Q-11 -7 85 -26','#3c638e',9);
    path('M-27 -57Q-39 -77 -19 -90Q-11 -106 5 -96Q37 -81 26 -59Q21 -51 1 -58Q-17 -51 -27 -57Z','#ffde79',ink,4);
    for(let i=-1;i<=1;i++)e(i*30,-105+12*abs(i),9,12,'#ffe095',ink,3,.44*i);
    const wire='M-102 -112C-155 11 151 11 102 -112';
    line(wire,ink,13);line(wire,gold,6);
    line('M-37 -29Q3 -18 37 -29',ink,19);line('M-37 -29Q3 -18 37 -29',rose,11);
    for(let i of [-1,1])dot(102*i,-112,11,gold,ink,4)
  }
  end()
}
function whisk(x,y,a){
  save(x,y,a);
  line('M0 -140V55',ink,18);line('M0 -140V55','#be672e',12);
  line('M3 -128V55','#ffdc6b',4);
  dot(0,-139,15,teal,ink,5);
  path('M-17 10Q-16 67 -76 100Q-20 137 70 111Q24 77 19 10Z','#ffbc48',ink,5);
  for(let j=-3;j<=3;j++)line('M'+(j*5)+' 25Q'+(j*6)+' 79 '+(j*17)+' 106',j%2?'#cb5e31':'#ffec83',6);
  line('M-21 25Q0 33 21 25M-28 47Q0 57 28 47',ink,13);
  line('M-21 25Q0 33 21 25M-28 47Q0 57 28 47',rose,7);end()
}

// 86. A last swipe launches the sweeper with the confetti. His two
// attempts to clamber out give Sumi time to notice the missing crab.
extra(86,'Who Tidied Up?',26,()=>{
  const base=islandY(815),gx=islandX(620);
  const px=max(islandX(920),gx+715),sx=px-236;
  const start=max(islandX(1440),px+447),stop=px+320;
  const stride=sandStep(t,.64,8.47,.15);
  const sweep=gate(.55,8.8,.47),sw=sin(4.63*t),heave=gate(8.43,10.64,.52);
  const scoop=arch(8.53,9.66),go=ease(9.63,10.66);
  const bat=arch(11.62,12.19)+.65*arch(12.54,13);
  const kick=gate(13,15.46,.75),pop=arc(14.68,16.22),out=ease(14.68,16.22);
  const leave=ease(22.01,25.64);
  const back=lerp(px+309,max(px+396,islandX(1364)),leave);
  const kx=lerp(lerp(lerp(start,stop,stride)-39*scoop,px,go),back,out);
  const ky=base-16*abs(sw)*sweep-323*arc(9.63,10.66)-91*bat-327*pop-33*arc(16.22,16.69);
  const ka=.68+sweep*(.04+.43*sw)-1.44*arch(8.47,9.31)+1.4*arch(9.31,9.83);
  const side=sweep*.91+.84*gate(8.52,9.84,.21),kwalk=gate(.61,8.4,.37)+gate(22.01,25.63,.66);
  const bx=px+27*sin(12*t)*kick+31*bat;
  const ba=-.18*bat+.28*kick*sin(12*t)-.46*arch(14.7,15.26);
  const sy=base+1-52*arc(10.49,11.31)-51*arc(14.78,15.42);
  const tug=gate(12.87,15.67,.43);
  const p=napKohaku(gx,islandY(780),{rise:ease(17.16,19.74),roll:.47*arch(10.41,12.44),lookY:.86,
    tilt:.17*gate(19.25,21.97,.92),mood:pick([0,'sleep'],[18.05,'surprised'],[19.64,'curious'],[21.75,'laugh'],[24.69,'happy']),
    lead:arm([0,'hang'],[18.29,'cheek'],[19.42,'point'],[21.05,'hang'],[22.02,'wave'],[24.84,'hip']),
    near:arm([0,'hip'],[20.57,'shy'],[24.7,'hip'])});
  shade(px,base+1,129,.23);pail(bx,base,ba,1,false);
  const so={mood:pick([0,'happy'],[9.37,'surprised'],[11.11,'sad'],[14.91,'surprised'],[16.42,'laugh'],[17.73,'shy'],[21.88,'laugh']),
    lookX:.87-1.82*gate(18.14,20.12,.92),lookY:-.86*(pop+go*(1-ease(10.27,10.66))),wave:gate(.13,2.4,.33)+gate(20.3,22.17,.54),
    tilt:.14+.27*tug+.2*gate(10.96,12.68,.7),squash:.23*bat+.43*arch(14.15,14.67)};
  const sr=sumi(sx,sy,{...so,measure:true},1.26);
  so.reachR=mix(sr.right,[bx-100*cos(ba)+106*sin(ba),base-100*sin(ba)-106*cos(ba)],tug);
  shade(sx,base,117);sumi(sx,sy,so,1.26);
  const hinge=ky-82-15*heave;
  const dye=['#ff356c','#fca32d','#2ae2ee','#faead7','#9059dd'];
  if(t<11.38)for(let i=0;i<47;i++){
    const z=seed(223+i),j=seed(i+18),home=lerp(px+147,start-144,z);
    const h=phase(8.99+.57*j,10.34+.42*j),spin=sin(PI*h);
    const x=min(home,lerp(start,stop,stride)-132-82*j-27*sw*sweep);
    const y=base+(seed(123+i)-.5)*64-28*abs(sw)*sweep*smooth((home-x)/92);
    save(lerp(x,bx+126*(j-.5),h),lerp(y,base-40,h)-(319+j*124)*spin,
      i*.82+17*spin+sw*sweep,1-ease(10.7,11.2));
    path('M-21 -10L13 -12L24 4L-16 9Z',dye[i%5],ink,2.4);end()
  }
  if(t<9.97)whisk(kx-75,hinge,ka);
  else whisk(lerp(kx-75,bx+27,ease(9.97,10.82)),lerp(hinge,base-157,ease(9.97,10.82)),
     lerp(.68,.28,ease(9.97,10.82))+TAU*ease(9.97,10.82)+.12*sin(7*t)*kick+ba);
  if(ky<base-9)shade(kx,base,63,.17);
  crab({lift:heave+pop+bat,grip:{amount:min(1,side),x:48,y:-53-9*heave},
    walk:kwalk,shadow:ky>=base-9,mood:pick([0,'sly'],[8.89,'surprised'],[16.41,'sad'],[20.41,'surprised'],[22.54,'happy']),
    direction:t<15.15||t>17.31&&t<22?-1:1,wave:gate(17.5,19.31)},kx,ky,1.54);
  pail(bx,base,ba,1,true);
  tiptoe(start-70,base,1.03,1);tiptoe(stop-42,base,9.56,1);tiptoe(px+287,base,16.22,1);
  shock(sx+65,sy-195,10.37,1,1.27);doubt(sx+62,sy-233,11.53,true);
  doubt(p.head[0]+103,p.head[1]-45,19.49,true);
  // One last glint gives away the hiding place.
  const starFall=ease(15.63,20.47),twirl=sin(PI*starFall),rise=1-(1-phase(14.72,15.92))**2;
  sparkle(lerp(px,kx,starFall)+176*twirl*sin(t*4.12),lerp(base-123-414*rise,ky-152,starFall)-75*twirl,
    45,gate(14.66,25.77,.54),3.7*twirl+.14*sin(4*t));
  shock(kx+81,ky-142,20.49,1,1.3);
},15.39,2,[[2.66,'drop'],[8.92,'hop'],[10.61,'pop'],[12.41,'drop'],[14.72,'hop'],[16.27,'drop'],[20.5,'bell']]);

farewells.set(86,(a,q)=>{
  const x=max(islandX(920),islandX(620)+715),y=islandY(815);
  save();c.globalAlpha*=1-smooth(q);
  shade(x,y+1,129,.23);pail(x,y,0,1,false);whisk(x+27,y-157,.28);pail(x,y,0,1,true);end()
});

// 87. The last three shakes build three towers. A sand fox looks back.
const castleX=()=>islandX(814)-121*nearCamera();
function foxFort(x,y,v,peek,raised,planted=1){
  if(v<.001)return;
  save(x,y);
  const brown='#894335',sand='#ffc467',cap='#ffe9a7';
  shade(0,0,243*v,.16);
  function wall(w,h){
    const fill=glaze(-w,1,w,-12,'#dc7a37','#ffcc77','#ffe797','#e39948','#be6039');
    const d='M'+(-w-12)+' 0L'+(-w+11)+' '+(-h)+'H'+(w-11)+'L'+(w+12)+' 0Q0 24 '+(-w-12)+' 0Z';
    path(d,fill,brown,6);
    for(let i=0;i<42;i++)dot(w*(2*seed(i)-1)*.92,-h*seed(i+43),1+2*seed(i+16),i%2?'#e08a42':'#fff7b2');
    e(0,-h,w-4,12,cap,brown,5)
  }
  // Sunken blocks are clipped against the same line as the sand pile.
  save();const clip=new Path2D();clip.rect(-345,-570,690,582);c.clip(clip);
  const ht=smooth(v*1.41),base=229*(1-ht);
  save(0,base);
  wall(165,125);
  line('M-159 -86Q0 -68 159 -86','#ae573c',14);
  line('M-159 -91Q0 -73 159 -91','#ffeaa4',7);
  path('M-48 8V-31C-44 -99 44 -99 48 -31V8Z','#804233',brown,6);
  line('M-57 8V-31C-53 -110 53 -110 57 -31V8',cap,9);
  end();
  for(const d of [-1,1]){
    const gain=smooth((v-(d<0?.08:.35))/.59);
    save(171*d,13+244*(1-gain),-.04*d);
    wall(64,189);
    for(const n of [-1,0,1]){
      const x=n*45;
      path('M'+(x-13)+' -185v-22l26 -3v26Z',sand,brown,4)
    }
    path('M-18 -108V-140Q0 -174 18 -140V-108Q0 -100 -18 -108Z',brown);
    line('M0 -144V-111','#ec8b49',4);
    end()
  }
  const up=smooth((v-.26)/.74);
  save(0,-111+base+253*(1-up));
  wall(97,139);
  path('M-82 -81L-112 -215Q-106 -230 -29 -159L31 -159Q108 -230 112 -215L82 -81Q0 1 -82 -81Z',
    glaze(-110,-90,105,-104,'#cc733a','#ffbd5b','#ffe392','#c07438'),brown,5);
  for(const d of [-1,1]){
    save(0,0,0,d,1);
    path('M47 -150L94 -194L86 -136Z','#da7140',brown,4);
    line('M24 -98Q39 -124 61 -102','#743434',11);
    for(let j=0;j<3;j++)dot(41+8*j,-81+3*(j%2),4,rose);
    end()
  }
  path('M-16 -87Q0 -92 16 -87Q0 -65 -16 -87','#733036');
  line('M-26 -72Q-14 -59 0 -76Q14 -59 26 -72',brown,5);
  end();end();
  if(raised>.01){
    const sink=244*(1-smooth((v-.08)/.59));
    summitPennant(-249+37*planted,-220+47*planted+sink,.72*raised,-.11+.08*sin(u*3.1)-.13*planted)
  }
  if(peek>0){
    for(let i=0;i<13;i++)e((i-6)*41,11+3*sin(i),37*peek,11*peek,i%2?sand:cap);
    line('M-255 17Q-199 26 -154 13M112 17Q178 29 229 9','#ce7c49',6*peek)
  }
  end()
}
extra(87,'Sand in Her Tails',25,()=>{
  const base=islandY(812),fx=castleX(),close=nearCamera();
  const gx=max(islandX(1074),fx+611+144*close);
  const shake=gate(.78,2.52,.62)*.53+gate(4.66,6.58,.44)*.81+gate(8.47,11.06,.65);
  const wag=shake*sin(13.71*t),twist=gate(12.79,13.68,.37);
  const flipped=t>=13.23,body=flipped?-1:1;
  const curious=gate(2.44,4.24,.57)+gate(6.6,8.29,.49);
  const scoop=arch(4.06,5.46),wait=gate(5.42,8.73,.63);
  const build=.17*ease(2.03,3.69)+.23*ease(5.38,7.23)+.6*ease(9.13,12.77);
  const kx=fx+lerp(-490,-310,sandStep(t,.05,4.27))+42*scoop+139*ease(18.14,20.36);
  const sx=fx+lerp(372,391,sandStep(t,1.79,4.04))-21*wait+29*gate(8.97,11.47,.74);
  const jump=arc(16.08,17.04),leap=arc(18.14,20.36),carry=ease(18.14,20.36);
  const watch=ease(12.41,13.8),lift=gate(16.97,19.41,.63),stand=ease(19.2,20.61);
  const ky=base+7-109*jump-193*carry-247*leap;
  const p=girl({dir:body,near:arm([0,'back'],[3.21,'hip'],[4.47,'back'],[7,'hip'],[8.24,'back'],[11.27,'hip'],[13.42,'surprise'],[15.51,'shy'],[19.64,'hip']),
    lead:arm([0,'hip'],[2.26,'wave'],[4.07,'hip'],[6.71,'cheek'],[8.1,'hip'],[10.62,'reach'],[12.23,'hang'],[14.15,'point'],[16.49,'wave'],[18.4,'hang'],[21.45,'cheek']),
    mood:pick([0,'neutral'],[1.38,'annoyed'],[2.64,'curious'],[4.78,'annoyed'],[7.06,'surprised'],[8.36,'annoyed'],[10.97,'happy'],[12.48,'curious'],[13.88,'surprised'],[16.4,'laugh'],[19.12,'curious'],[20.3,'wink'],[21.86,'happy']),
    lean:.2*shake+.24*curious+.26*gate(13.86,15.77,.57),tilt:-.14*wag+.14*curious-.2*gate(14.44,16.33),
    jump:64*arc(12.85,13.69),sway:36*wag,watchStep:.7*twist,tailTurn:(1-.64*twist)*(1+.18*shake),
    headTurn:1-.23*twist,energy:shake,rustle:2.08*wag,tailAngle:.24*wag,stance:17*shake,
    lookX:.41-1.24*curious,lookY:.27+.65*watch+.56*curious},gx,base);
  if(win(1.16,12.9)){
    const send=(a,l,n)=>{
      const q=phase(a,a+l);
      if(q<=0||q>=1)return;
      const air=sin(PI*q);
      const x=lerp(gx-285+86*sin(13*a),fx+(seed(126+n)-.5)*471,q)+49*cos(n)*air;
      const y=lerp(base-254+62*sin(6.17*a),base-166*build,q*q)-air*(106+139*seed(n));
      const size=(7+10*seed(51+n))*smooth(air*3.58);
      dot(x,y,size,n%2?'#ffc35e':'#ffeba0','#be6a35',2.8)
    };
    for(let i=0;i<168;i++){
      const n=seed(38+i);
      send(i<20?1.19+n*.95:i<62?4.98+n*1.29:8.73+2.32*n,.74+.67*seed(617+i),i)
    }
  }
  const wave=gate(12.74,16.27,.62);
  const so={walk:gate(1.78,4.04,.46),mood:pick([0,'neutral'],[1.63,'surprised'],[5.06,'happy'],[9.12,'surprised'],[11.88,'shy'],[15.77,'laugh'],[18.48,'happy']),
    wave:wave+gate(20.64,23.95,.68),lookX:.9-1.87*gate(2.3,17.49,.72),lookY:-.86*gate(6.13,23.23,.56),
    squash:.27*abs(sin(t*7.7))*wait+.4*gate(9.84,11.86),tilt:-.17*wait};
  const sy=base+17-59*arc(15.91,16.72);
  const rest=sumi(sx,sy,{...so,measure:true},1.23);
  so.reachL=mix(rest.left,[fx+184,base-65+32*sin(t*7.72)],wait);
  shade(sx,base+16,117);sumi(sx,sy,so,1.23);
  foxFort(fx,base,build,smooth(build*4.68),stand,ease(22.94,23.89));
  const urge=gate(4.48,7.77,.33);
  crab({direction:1,walk:gate(.1,4.13,.53)+leap,lift:jump+lift+gate(9.22,11.37),
    mood:pick([0,'normal'],[2.7,'sly'],[8.56,'surprised'],[12.16,'happy'],[13.42,'sly'],[19.03,'happy']),
    wave:gate(12.28,15.16,.41)+gate(21.33,24.46,.4),pinch:{1:urge*(.5+.5*sin(9*t))},
    shadow:ky>base-5},kx,ky,1.56);
  for(const [a,d] of [[2.27,-1],[5.98,1],[9.85,1],[10.23,-1],[11.62,1]])tiptoe(fx+d*127,base,a,d);
  shock(p.head[0]+111,p.head[1]-103,13.73,1,1.87);
  shock(kx-61,ky-105,8.64,-1,1.4);doubt(p.head[0]-128,p.head[1]-36,6.94,true);
  burst(fx-187,base-390,t-20.46,136);
},21.7,1,[[2.16,'drop'],[5.68,'drop'],[9.32,'magic'],[13.66,'pop'],[16.08,'hop'],[18.15,'hop'],[20.56,'bell']]);
farewells.set(87,(a,q)=>{
  const v=1-smooth((q-.11)/.89);save();c.globalAlpha*=smooth(v*3);
  foxFort(castleX(),islandY(812),v,smooth(v*4),smooth((v-.38)/.62));end();
  seaLace(castleX(),islandY(804)-58,351+123*actorSize,smooth(q/.54)*smooth((1-q)/.36),184)
});

// 88. A lacquered breakfast tray. Kani's stumble sends the pancakes up
// one by one. The second time Kohaku deliberately deals one to each friend.
function tray(x,y,r){
  save(x,y,r);
  const wood=glaze(-173,0,169,0,'#74203f','#dc2b32','#ff7951','#ba2340','#741733');
  for(const d of [-1,1]){
    save(0,0,0,d,1);
    line('M155 -22Q176 -48 206 -24Q227 5 159 -3',ink,18);
    line('M155 -22Q176 -48 206 -24Q227 5 159 -3',gold,9);
    path('M103 -21H132L149 2H108Z',wood,ink,5);end()
  }
  e(0,-32,177,22,'#66223c',ink,5);
  path('M-174 -36Q-12 -21 174 -36L158 -10Q0 6 -158 -10Z',wood,ink,5);
  line('M-171 -32Q0 -17 171 -32',gold,5);
  for(const j of [-3,-2,-1,0,1,2,3])dot(43*j,-15-.45*j*j,3,butter);end()
}
function flapjack(x,y,r,s,cap=false){
  if(s<.003)return;
  save(x,y,r,s);
  const crust=glaze(-88,0,88,0,'#bc4e29','#ffad40','#ffd067','#ed942c','#a34228');
  path('M-88 -12H88V0C87 24 -87 24 -88 0Z',crust,indigo,5);
  e(0,-14,88,19,'#ffb747','#702d30',4);
  e(0,-17,77,13,'#c85b29');
  e(0,-19,72,11,'#eb9033');
  line('M-61 -8Q-29 -2 16 -1','#fff7a4',5);
  if(cap){
    path('M-59 -15Q-66 -2 -48 6V21Q-42 34 -35 19V6Q-34 2 -12 7Q-5 5 -1 16Q6 24 11 14Q13 1 36 4Q64 2 65 -14Q11 -34 -59 -15Z','#a13f2b','#682642',4);
    line('M-48 -2Q-40 -5 -39 7M-24 0Q-3 -3 0 7','#ffb47a',4);
    path('M-32 -19L4 -28L34 -17V-4L-5 3L-32 -5Z','#ffe473','#a74e2a',4);
    path('M-32 -19L4 -29L34 -17L-5 -9Z','#fffccc');
    if(t<21.48){dot(36,-31,17,'#e72446',indigo,4);dot(31,-35,5,'#fffdae');
    line('M37 -46Q30 -68 56 -74','#488a46',5);
    e(48,-62,19,6,'#76b544','#234a3f',3,-.47)}
  }
  end()
}
const breakfastX=()=>islandX(620)+773-79*nearCamera();
extra(88,'Breakfast in Bed',27,()=>{
  const base=islandY(815),gx=islandX(620),stop=breakfastX();
  const start=max(islandX(1352),stop+152-51*nearCamera());
  const first=sandStep(t,.38,4.27),second=sandStep(t,6.31,9.75);
  const move=.47*first+.53*second,step=gate(.37,4.28,.6)+gate(6.31,9.76,.74);
  const dip=arc(3.91,4.65),kick=arc(4.65,5.51),catchIt=arch(6.08,6.58),settle=ease(9.93,11.44);
  const x=lerp(start,stop,move);
  const angle=.034*step*sin(9*t)+.18*dip-.18*kick+.066*catchIt;
  const y=base-(106+8*step*abs(sin(t*7.64))-43*dip+62*kick-34*catchIt)*(1-settle);
  const kx=x-265-57*ease(11.13,13.68),sx=x+321+66*ease(11.13,13.68);
  const ky=base-76*kick-91*arc(23.22,24.06),sy=base-53*arc(6.12,6.8);
  const finish=gate(17.18,23.12,.51),bite=ease(21.57,22.58);
  const startled=gate(4.33,6.58,.22),follow=gate(17.06,20.54,.63);
  const wake=ease(12.74,16.33)*.57+.43*ease(23.1,25.89);
  const smell=gate(10.47,15.51,1.35);
  const p=napKohaku(gx,islandY(780),{rise:wake,roll:.18*arch(5.58,7.17)+.25*smell,tilt:.16*smell-.08*finish,
    lookY:.86-1.42*follow,mood:pick([0,'sleep'],[13.42,'curious'],[15.51,'happy'],[17.11,'smug'],[19.35,'happy'],[21.87,'laugh'],[24.42,'happy']),
    lead:arm([0,'hang'],[15.02,'cheek'],[16.61,'spell'],[17.57,'lift'],[18.39,'throw'],[19.64,'spell'],[21.55,'spell'],[22.53,'sip'],[23.18,'sip'],[25.18,'wave'],[26.74,'hang']),
    near:arm([0,'hip'],[15.4,'shy'],[17.21,'out'],[18.44,'hip'],[21.72,'shy'],[24.28,'hip'])});
  // Follow the tray handles precisely. Let go after the little feet land.
  const rightGrip=[x+200*cos(angle)+15*sin(angle),y+200*sin(angle)-15*cos(angle)];
  const leftGrip=[x-200*cos(angle)+15*sin(angle),y-200*sin(angle)-15*cos(angle)];
  const support=1-ease(11.07,11.73);
  const so={walk:step,wave:gate(12.64,14.18,.74)+gate(23.45,25.67,.67),lookX:-.93,
    lookY:.23-1.24*(startled+follow)+.63*gate(8.81,10.7),squash:.35*(dip+catchIt)+.3*settle*(1-ease(11.12,12.41)),
    mood:pick([0,'happy'],[4.41,'surprised'],[6.28,'laugh'],[8.47,'happy'],[11,'shy'],[16.6,'happy'],[17.34,'surprised'],[19.41,'laugh'],[21.87,'happy'],[23.96,'laugh'])};
  const relaxed=sumi(sx,sy,{...so,measure:true},1.26);
  const reach=gate(18.73,23.57,.78),offer=mix([sx-137,sy-175],[sx-61,sy-68],bite);
  so.reachL=mix(mix(relaxed.left,rightGrip,support),offer,reach);
  shade(sx,base,118,.2);
  const hands=sumi(sx,sy,so,1.26);
  const keyGrip=mix(leftGrip,[kx+69,ky-144+72*bite],1-support);
  crab({walk:step,wave:gate(12.34,14.06)+gate(24.14,25.75),lift:gate(17.29,21.82,.38),direction:win(12,16.8)?-1:1,
    balance:{x:(keyGrip[0]-kx)/1.52,y:(keyGrip[1]-ky)/1.52,f:support+gate(18.37,23.49,.42)},
    pinch:{'-1':dip},shadow:ky>=base-5,mood:pick([0,'sly'],[4.12,'surprised'],[6.56,'happy'],[8.26,'normal'],[12.64,'happy'],[17.45,'surprised'],[20.3,'happy'])},kx,ky,1.52);
  shade(x,base,175,.22*(.44+.56*settle));
  const stone=lerp(start,stop,.47)-268;
  if(start-stop>471){
    const show=1-ease(5.41,7.1);
    e(stone,base-3,35*show,14*show,'#88647a',ink,3);e(stone-6,base-9,24*show,8*show,'#ccbad8')
  }
  tray(x,y,angle);
  const onTray=(a,b)=>[x+a*cos(angle)-b*sin(angle),y+a*sin(angle)+b*cos(angle)];
  const tea=onTray(-112,-61);
  prop('teacup',tea[0],tea[1]-47*arc(4.88,5.77),1.31,angle-.1*kick);
  if(smell>0){
    save();c.globalAlpha*=smell;
    for(let i=0;i<8;i++){
      const v=fract(t*.47+i/8),a=sin(PI*v);
      const tx=lerp(tea[0],p.lip[0]+54,v),ty=lerp(tea[1]-87,p.lip[1]+35,v)-147*a+16*sin(10*v);
      save(tx,ty,sin(v*9),a);line('M-14 3Q-6 -19 12 -7Q33 10 -6 21Q-35 33 -12 57','#fffaf0a9',8);end()
    }end()
  }
  // The stack separates without changing the order in the air or on landing.
  for(let i=0;i<3;i++){
    const a=4.66-.04*i,b=5.79+.18*i,f=phase(a,b),leap=4*f*(1-f);
    const up=17.62-.21*i,fl=phase(up,19.84+.13*i),land=4*fl*(1-fl);
    const plate=onTray(26,-49-36*i);
    plate[1]-=(109+83*i)*leap;
    plate[0]+=(i-1)*70*leap+42*leap;
    const target=i===0?[keyGrip[0],keyGrip[1]-19]:i===1?[hands.left[0],hands.left[1]-19]:[p.lead[0],p.lead[1]-22];
    const dest=i===0?[kx,ky-41]:i===1?[sx-12,sy-81]:p.lip;
    const here=mix(plate,mix(target,dest,bite),smooth(fl));
    const ate=ease(22.09+.18*i,22.53+.18*i);
    const size=(1-ate)*(1-.19*fl);
    flapjack(here[0],here[1]-(238+75*i)*land,angle+.15*sin(TAU*f)+TAU*smooth(fl)+.12*finish*sin(t*4.5+i),size,i===2);
    if(ate>0&&ate<1)for(let j=0;j<4;j++)dot(here[0]+(j-1.5)*39*ate,here[1]-38*sin(PI*ate)+31*ate,6*sin(PI*ate),'#fbb23a',ink,1.8)
  }
  shock(kx-69,ky-117,4.41,-1,1.61);
  shock(sx+73,sy-174,17.4,1,1.43);
  magic(...p.lead,gate(16.27,18.64,.63)*.8);
  tiptoe(stone,base,4.19,1);
  // A cherry misses the last bite. Kani gets an extra helping.
  const slip=ease(21.48,22.74),fly=arc(21.48,22.74);
  const grab=ease(23.33,24.26);
  const cherry=mix(mix([p.lead[0]+29,p.lead[1]-49],[kx,ky-119],slip),[kx,ky-47],grab);
  save(...cherry,.9*sin(2*t),gate(21.4,24.44,.08));c.translate(0,-183*fly-48*arc(22.73,23.24));
  dot(0,0,20,'#fb204a',ink,4);dot(-8,-7,7,cream);line('M0 -19Q4 -42 29 -41','#276235',5);
  e(22,-37,17,7,'#87cf5b','#366636',2,-.54);end();
},18.45,1,[[4.47,'hop'],[6.13,'drop'],[11.31,'drop'],[16.83,'magic'],[19.96,'bell'],[22.47,'pop'],[23.24,'hop']]);
farewells.set(88,(a,q)=>{
  const x=breakfastX(),y=islandY(815);
  save();c.globalAlpha*=1-smooth(q);
  shade(x,y,175);tray(x,y,0);prop('teacup',x-112,y-61,1.31);end()
});

// 89. The two blue circles painted at night are windows. Reserve their
// interiors in the paper with an even-odd clip, not duplicate actors.
const printX=()=>islandX(1050)+106*nearCamera();
function amberRoll(x,y,r=1,twirl=0){
  save(x,y,0,r);
  const wood=glaze(0,-17,0,17,'#ffb938','#ffe491','#bc643a','#8e4230');
  path('M-213 -17H213V17H-213Z',wood,indigo,3.8);
  line('M-207 -8H206','#fff0ad',3);
  for(const d of [-1,1]){
    save(0,0,0,d,1);
    line('M198 -14V14M207 -14V14','#9f4b39',4);
    e(215,0,12,22,gold,indigo,3);
    dot(216,8*sin(twirl),6,rose,ink,2.1);end()
  }
  end()
}
function bigPicture(x,y,top,bottom,r,gaze,lid){
  if(bottom-top<.006)return;
  save(x,y,0,r);
  const blue='#284a84',light='#fcfbec',honey='#eb9a3e',dark='#312056',red='#ea4529';
  const page=new Path2D();page.rect(-192,top,384,bottom-top);
  c.clip(page);
  const holes=new Path2D();holes.rect(-194,-147,388,294);
  for(let d of [-1,1]){
    if(lid>.006){
      holes.moveTo(72*d+50,-7);
      holes.ellipse(72*d,-7,50,48*lid,0,0,TAU)
    }
  }
  c.clip(holes,'evenodd');
  path('M-192 -142H192V142H-192Z',glaze(-192,0,192,0,'#e4b46e','#fff5cd','#fffcdf','#fff5cd','#dbac6c'),indigo,3);
  path('M-177 -134H177V134H-177Z',null,honey,2);
  // A block print. The eyebrows are bent to match Kohaku's glare.
  for(let d of [-1,1]){
    save(0,0,0,d,1);
    path('M32 -65Q101 -123 140 -131Q157 -79 131 -26L44 -36Z',red,blue,4.7);
    path('M78 -68L137 -116Q144 -79 124 -51Z',light);
    path('M96 -65L136 -97L117 -51Z','#bc5b3e');
    line('M158 66Q166 17 161 -57',blue,3.7);
    for(let i=0;i<7;i++)e(161+9*(i%2===0?1:-1),53-16*i,11,4,i%2?honey:red,null,0,i%2?.69:-.71);
    path('M28 105L105 78L132 144H-4Z',red,blue,4);
    line('M34 118L105 101',gold,9);
    end()
  }
  path('M-125 -60Q-97 -87 -35 -83Q-6 -91 24 -83Q117 -88 136 -24L136 12Q151 43 159 56L124 55L136 78L99 70Q74 99 0 115Q-67 103 -94 71L-139 80L-120 58L-158 55Q-139 19 -138 -4Q-141 -45 -125 -60Z',light,blue,4);
  path('M-29 -74Q-80 -79 -98 -50Q-12 -61 0 -29Q37 -59 84 -53Q37 -92 -29 -74','#dcc5ac');
  path('M-22 -83Q-29 -94 -16 -101L4 -98L-2 -114Q24 -99 35 -77L0 -61Z',light,blue,3.4);
  path('M-21 45Q0 37 21 45Q8 62 0 62Q-4 62 -21 45Z',dark);
  line('M-43 65Q-23 84 0 61Q25 84 43 65',dark,4.8);
  for(const d of [-1,1]){
    save(0,0,0,d,1);
    e(76,51,30,9,'#f59676');
    line('M61 54L67 45M73 56L79 46M88 53L93 45',red,3);
    e(72,-7,57,55,glaze(0,-56,0,61,'#183464','#206b90','#53cdde'),dark,5.4);
    e(72,-7,53,51,null,'#92ffec',2.2);
    line('M33 -51Q63 -68 102 -60',blue,8);
    if(lid<.997){
      e(72+gaze*13*d,-5,35,43,dark);
      e(61+9*d*gaze,-25,12,10,light);dot(90+gaze*8*d,12,6,light)
    }
    end()
  }
  save(-133,-74,.16);
  path('M0 0Q-48 -52 -55 -13Q-64 58 -1 9Q41 44 43 -5Q47 -45 0 0',red,blue,4);
  dot(0,2,13,gold,blue,4);end();
  end()
}
const pictureScale=()=>1.81-.44*nearCamera();
extra(89,'A Very Fishy Portrait',26,()=>{
  const base=islandY(819),center=printX(),size=pictureScale();
  const tx=max(islandX(1370),center+145),approach=sandStep(t,.13,3.67);
  const x=lerp(tx,center,approach)+33*arch(20.37,21.85);
  const walk=gate(.17,3.7,.4),rise=ease(4.16,6.51);
  const pinch=gate(14.52,16.84,.67),release=ease(16.29,17.4);
  const reelY=base-186+4*walk*sin(12*t);
  const bottom=lerp(lerp(reelY,base-23,rise),base-23-282*size,release);
  const top=lerp(reelY,base-23-282*size,rise);
  const pend=phase(18.47,20.36);
  const rollY=lerp(top,base-29,pend*pend)-44*arc(20.36,20.87);
  const cy=base-23-141*size;
  const act=gate(7.21,17.71,1.31);
  const bob=gate(10.43,12.41,.63),blink=gate(11.13,11.88,.27),look=sin(t*3.86);
  const flash=gate(18,19.41,.52);
  const gDest=center-216*size-179;
  const step=sandStep(t,8.52,14.24),stepBack=sandStep(t,16.32,18.64);
  const gx=gDest-(1-step)*max(191,gDest-islandX(497))-stepBack*159;
  const lean=gate(8.47,10.22,.69)*.36+.19*gate(12.73,15,.71);
  const gWalk=gate(8.58,14.11,.76)+gate(16.33,18.65,.53);
  const go={dir:1,walk:gWalk,step:gx*PI/145,lockLead:1,lookX:.9-1.83*bob,lookY:.68-.51*act-.92*flash,
    mood:pick([0,'neutral'],[3.22,'curious'],[6.28,'happy'],[8.26,'surprised'],[9.56,'curious'],[10.67,'smug'],[11.48,'annoyed'],[12.26,'curious'],[14.45,'smug'],[16.73,'surprised'],[19.22,'laugh'],[22.92,'happy']),
    lean:lean-.22*arch(16.54,17.43),tilt:.28*gate(7.66,9.43,.57)-.22*bob,
    lead:arm([0,'hang'],[4.62,'shade'],[7.06,'point'],[9.82,'hip'],[11.97,'cheek'],[13.13,'point'],[14.92,'far'],[15.67,'far'],[16.62,'waist'],[17.11,'surprise'],[19.97,'point'],[22.68,'cheek'],[25.18,'wave']),
    near:arm([0,'hip'],[5.72,'shy'],[8.23,'hip'],[16.51,'surprise'],[19.52,'shy']),jump:68*arc(16.81,17.55)};
  const hand=girl({...go,measure:true},gx,base).lead;
  const width=72*size,eyeY=cy-7*size;
  const upK=ease(6.78,8.1),upS=ease(7.92,9.31);
  const dropK=phase(17.89,18.96),dropS=phase(18.37,19.63);
  const keyK=upK*(1-dropK*dropK),keyS=upS*(1-dropS*dropS);
  const kx=x-width+14*act*look-45*dropK,sx=x+width-14*act*look+57*dropS;
  const atop=(29+16*size)*ease(20.37,20.72);
  const ky=lerp(base,eyeY+54*size/1.81,keyK)-atop-42*arc(18.96,19.42)-149*arc(19.92,21.03)-92*arc(21.79,22.64);
  const sy=lerp(base,eyeY+98*size/1.81,keyS)-atop-55*arc(19.63,20.05)-165*arc(20.04,21.23)-82*arc(22.27,23.04);
  const hold=1-ease(3.76,4.51);
  const kScale=lerp(1.47,1.55*size/1.81,keyK),sScale=lerp(1.22,1.1*size/1.81,keyS);
  shade(x,base,218*size,.19);
  // Their feet are behind the roll at first. They hang in mid-air
  // for half a beat after she pulls the cord.
  if(t>=19.56)amberRoll(x,rollY,size,16*pend);
  crab({walk,grip:{amount:hold,x:39,y:-108},lift:flash,glance:1.55*look*act,wave:gate(10.04,11.33)+gate(23.03,25.32),
    shadow:ky>=base-1,mood:pick([0,'happy'],[5.12,'sly'],[8.26,'normal'],[10.43,'sly'],[12.22,'normal'],[15.53,'surprised'],[19.34,'sad'],[21.75,'happy']),direction:t<17.54?-1:1},kx,ky,kScale);
  const so={walk,lookX:-.87+act*(.84+look),lookY:-.42*act+.87*flash,wave:gate(10.42,11.96)+gate(23.48,25.72),squash:.53*arch(19.55,20.13),tilt:.17*act*look,
    mood:pick([0,'happy'],[4.46,'neutral'],[10.24,'laugh'],[12.56,'shy'],[15.91,'surprised'],[19.72,'shy'],[21.72,'laugh'])};
  const sh=sumi(sx,sy,{...so,measure:true},sScale);
  so.reachR=mix(sh.right,[sx+119,reelY+19],hold);
  so.reachL=mix(sh.left,[sx-97,reelY+16],hold);
  if(sy>=base-5)shade(sx,base,104);
  sumi(sx,sy,so,sScale);
  const holeOpen=gate(6.21,17.93,.89)*(1-blink);
  bigPicture(x,cy,(top-cy)/size,(bottom-cy)/size,size,-.86+.84*bob,holeOpen);
  const rodX=x-214*size;
  const hook=mix([rodX+9*sin(t*4.13),top+118*size],hand,pinch);
  save();c.globalAlpha*=gate(4.06,17.53,.61);
  const cord='M'+rodX+' '+top+'Q'+(rodX-31)+' '+(top+102)+' '+hook.join(' ');
  line(cord,indigo,11);line(cord,rose,6);dot(...hook,17,gold,ink,5);
  for(let i=-1;i<=1;i++)line(link(...hook,hook[0]+i*14,hook[1]+35),rose,8);
  end();
  if(t<19.56)amberRoll(x,rollY,size,16*pend);
  if(bottom>top+1)amberRoll(x,bottom,size,23*(rise+release));
  const p=girl(go,gx,base);
  doubt(p.head[0]+111,p.head[1]-31,8.53,true);
  shock(kx-85,ky-126,17.34,-1,1.49);
  shock(sx+74,sy-185,17.71,1,1.41);
  tiptoe(kx,base,18.93,-1);tiptoe(sx,base,19.61,1);
  tiptoe(kx,base,19.92,-1);tiptoe(sx,base,20.04,1)
},10.72,1,[[4.16,'drop'],[6.53,'bell'],[7.51,'hop'],[8.71,'hop'],[16.28,'pop'],[18.96,'drop'],[19.63,'drop'],[20.36,'drop']]);
farewells.set(89,(a,q)=>{save();c.globalAlpha*=1-smooth(q);amberRoll(printX(),islandY(819)-29,pictureScale(),16);end()})
// 90. No dialogue. The last glance is for the viewer. Keep all the busy
// movement to the first half and clear the space around her eyes at the end.
const basketX=()=>max(islandX(1083),islandX(620)+727);
function hamper(x,y,front){
  save(x,y);
  if(!front){
    shade(0,0,168,.19);
    e(0,-131,149,32,'#7c3e36',ink,5);
    e(0,-131,134,25,'#4e2940')
  }else{
    const d='M-145 -132Q0 -87 145 -132L122 -19Q97 22 -122 -12Z';
    path(d,glaze(-147,-70,147,-70,'#9b5535','#ffc462','#ffdc90','#c97335','#9d4536'),ink,5);
    save();c.clip(new Path2D(d));
    for(let i=-6;i<=6;i++){
      const n=i*25;
      line('M'+n+' -144L'+(.84*n)+' 4','#a33f256b',10)
    }
    for(let j=0;j<4;j++){
      const on=-24-27*j;
      const straw='M-158 '+on+'q152 37 310 0';
      line(straw,'#833c2c',7);line(straw,'#ffe193',3)
    }
    end();
    path('M-150 -132Q0 -91 150 -132V-113Q0 -76 -150 -113Z','#ee493d',ink,5);
    line('M-118 -119Q-37 -101 -5 -106','#ffb278',4);
    for(const d of [-1,1]){
      save(0,0,0,d,1);
      path('M59 -105L79 -108L69 -9L49 -7Z','#842a3f',ink,4);
      line('M67 -103L59 -10',gold,4);
      dot(64,-61,12,gold,indigo,3);dot(61,-64,4,cream);end()
    }
    path('M-10 -64L-18 -81Q-5 -80 -4 -74H7Q11 -84 19 -81L14 -65Q29 -38 0 -29Q-22 -34 -10 -64Z','#fffcce',ink,3);
    dot(-5,-56,3,ink);dot(7,-56,3,ink);dot(0,-39,3,ink)
  }
  end()
}
function hamperLid(x,y,a,s=1){
  save(x,y,a,s);
  const lid='M-157 5C-159 -64 150 -64 157 5Q0 41 -157 5Z';
  path(lid,glaze(-160,0,150,-23,'#742b39','#e5393d','#ff9153','#bd263d','#782545'),indigo,5);
  line('M-154 -2Q0 31 154 -2',ink,9);line('M-154 -2Q0 31 154 -2',gold,5);
  path('M-41 -42C-41 -81 41 -81 41 -42H30C25 -64 -25 -64 -30 -42Z','#ecad40',ink,5);
  for(const d of [-1,1])line('M'+(d*116)+' -16l'+(-d*38)+' -11','#ffcf80',5);
  end()
}
extra(90,'She Knew All Along',29,()=>{
  const gx0=islandX(620),gy0=islandY(780),base=islandY(814);
  const bx=basketX(),by=base-3;
  const hide=sandStep(t,.15,2.52),drop=ease(2.53,3.98);
  const lidUp=1-ease(4.08,5.51),bounce=arc(5.58,6.52),bonk=arc(6.56,6.88);
  const panic=gate(6.43,8.48,.46);
  const lidX=bx-218*lidUp-94*bounce,lidY=by-139+98*lidUp-282*arc(4.08,5.51)-158*bounce-42*bonk;
  const lidA=-.2*lidUp-.46*arch(4.08,5.51)+.33*bounce;
  const wake=ease(8.11,11.67),come=sandStep(t,11.78,14.57,.23);
  const step=gate(11.78,14.57,.56),kneel=ease(14.03,15.4)-ease(18.86,20.65);
  const meetK=gate(14.39,18.86,.71),meetS=gate(15.16,19.05,.72);
  const tickleK=arch(15.35,15.93)+arch(16.09,16.63);
  const tickleS=arch(16.66,17.19)+arch(17.23,17.75);
  const stroke=arch(17.94,18.68);
  const near=mixArm('out',[-1.09+.13*tickleK,-.5+.09*tickleK,-.42,'palm'],meetK);
  const lead=mixArm('reach',[1.46-.11*tickleS,1.31-.11*tickleS,1.31,'palm'],meetS);
  const gx=lerp(gx0,min(islandX(855),bx-413),come);
  const gy=lerp(gy0,islandY(802),come);
  const quiet=gate(23.74,28.96,.79);
  const secret=gate(24.67,28.72,.63);
  const wink=gate(25.71,27.34,.32);
  const a=arm([0,'hang'],[9.2,'yawn'],[10.8,'up'],[11.78,'hang'],[13.8,'hang'],[14.49,'reach'],[15.33,lead],
    [18.7,lead],[19.71,'wave'],[21.44,'wave'],[22.44,'hang'],[23.01,'hip'],[24.42,'hip'],
    [25.37,'far'],[27.44,'far'],[28.76,'hang']);
  const b=arm([0,'hip'],[9.48,'hip'],[10.81,'surprise'],[11.78,'hang'],[13.96,'hang'],[14.88,near],
    [18.1,near],[19.46,'shy'],[20.68,'hip'],[23.77,'hip'],[24.57,'shy'],[25.32,[.93,3.33,2.79,'point']],
    [27.62,[.93,3.33,2.79,'point']],[28.79,'hip']);
  const opt={dir:1,rise:wake,roll:.38*arch(5.43,7.77),walk:step,step:(gx-gx0)*PI/145,
    lead:a,near:b,lockLead:.12,rest:kneel,tilt:.11*arch(7.25,8.49)-.21*gate(14.62,16.14,.59)+.12*gate(16.34,17.69,.55)+.13*wink,
    lean:.027*stroke+.053*wink,lookX:.9-1.76*gate(14,16.78,.78)-.9*quiet,
    lookY:.63+.24*meetS-.66*quiet,energy:.26*stroke,
    mood:pick([0,'sleep'],[9.85,'curious'],[11.32,'happy'],[15.42,'laugh'],[16.68,'happy'],[17.98,'sleep'],[18.84,'happy'],[22.91,'neutral'],[24.12,'smug'],[25.77,'wink'],[27.08,'smug'],[28.07,'happy']),
    handFront:t>14.1,leadFront:t>14.1};
  const p=t<11.77?napKohaku(gx,gy,opt):girl(opt,gx,gy);
  // Contact patches move with the palms. Sumi squashes under each pat,
  // then the tentacles curl up again as the hand leaves.
  const approachK=sandStep(t,10.87,14.44),approachS=sandStep(t,11.21,15.38);
  const fromK=lerp(max(gx0+432,islandX(804)),bx-314,hide);
  const climb=ease(3.75,4.76),runaway=ease(5.84,7.32);
  const scramble=gate(7.11,8.43,.34);
  const ks=1.54,peak=arch(5.76,7.32);
  const jump=arc(3.75,4.76);
  const perch=lerp(fromK,lidX-12,climb);
  const kRun=sandStep(t,19.38,23.38,.19),sRun=sandStep(t,18.94,22.17,.23);
  const kMeet=gate(14.26,19.39,.94),sMeet=gate(15.29,19.14,.69);
  const kBefore=lerp(lerp(perch,bx-381+99*nearCamera(),runaway),gx-169,approachK);
  const kx=lerp(lerp(kBefore,p.near[0]-10,kMeet),bx-125,kRun);
  const launch=climb*(1-runaway);
  const kGround=base+51*arch(11.12,14.53);
  const kLift=lerp(kGround,lidY-54,launch)-165*jump-228*peak-42*scramble*abs(sin(t*11));
  const contact=gate(15.44,18.65,.53);
  const holdY=lerp(kLift,max(base-7,min(base+7,p.near[1]+118)),contact);
  const peekK=gate(25.44,27.67,.56),peekS=gate(25.91,28.27,.58);
  const ky=lerp(holdY,base-71,kRun)-89*peekK+154*gate(18.9,21.63,.69)+23*arc(20.24,21.16)-245*arc(21.54,22.88);
  const kWalk=gate(.17,2.48,.46)+gate(7.04,8.34,.48)+gate(10.89,14.62,.64)+gate(19.44,23.32,.72);
  const sx0=lerp(max(bx+391,min(islandX(1472),bx+478)),bx+337,hide);
  const sx1=lerp(sx0,gx+221,approachS);
  const sx=lerp(lerp(sx1,p.lead[0],sMeet),bx+125,sRun);
  const sy0=base+14+51*arch(11.46,15.38)+47*arc(19.05,21.28);
  let sy=lerp(sy0,base-53,sRun)-79*peekS-38*arc(5.71,6.61)-146*arc(20.19,21.84);
  const item=mix([sx-151,sy-205],[bx+15,by-54],drop);
  item[1]-=214*arc(2.53,3.98);
  const reach=1-ease(3.36,4.08),rollA=1.21-.89*drop+.24*sin(t*4.68)*(1-drop);
  const so={walk:gate(.17,2.52,.62)+gate(11.21,15.4,.74)+gate(18.9,22.12,.52),
    lookX:-1+1.93*gate(18.29,21,.51),lookY:-.86*gate(8.44,18.84,1.37),
    mood:pick([0,'neutral'],[3.32,'happy'],[5.46,'surprised'],[7.06,'shy'],[12.64,'happy'],[16.44,'sleep'],[18.87,'laugh'],[20.56,'happy'],[23.17,'sleep'],[26.07,'surprised'],[27.92,'sleep']),
    wave:gate(7.51,9.28,.6)+gate(18.16,20.17,.61),squash:.31*tickleS+.15*stroke+.4*bonk,
    tilt:.2*scramble-.1*meetS};
  const rest=sumi(sx,sy,{...so,measure:true},1.26);
  const caught=gate(15.97,18.71,.48);
  so.squash+=caught*max(-.62,min(.41,(p.lead[1]-rest.top[1]+4)/79));
  const top=sumi(sx,sy,{...so,measure:true},1.26).top;
  sy+=caught*max(-17,min(17,p.lead[1]+4-top[1]));
  const ss=1.26;
  const paw=mix(rest.left,[item[0]+83*cos(rollA),item[1]+83*sin(rollA)],reach);
  so.reachL=mix(paw,[lidX+106,lidY-21],gate(5.53,7.71,.53));
  const size=1-.23*sRun;
  const boxFront=t<10.48||t>21.57;
  const kani=()=>crab({walk:kWalk,shadow:false,back:t>22.48&&peekK<.26,direction:peekK>.26?-1:t<7.59||t>=14.28?1:-1,
    wave:gate(8.41,10.54,.56)+gate(18.63,20.07,.42),lift:gate(.21,3.82,.38)+panic,
    mood:pick([0,'sly'],[3.28,'happy'],[5.64,'surprised'],[7.71,'normal'],[11.91,'happy'],[15.52,'happy'],[17.94,'sleep'],[18.71,'happy'],[25.55,'surprised'],[27.28,'sly'])},kx,ky,ks*(1-.18*kRun));
  const sum=()=>sumi(sx,sy,so,ss*size);
  if(boxFront)hamper(bx,by,false);
  if(t>21.57){sum();kani()}
  if(!boxFront){
    hamper(bx,by,false);hamper(bx,by,true);
    // One point of Kani's star slips over the front rim, just where it fell.
    // The lid rocks on its right edge and settles as the point slips back.
    const peek=gate(15.08,18.86,.68),pat=peek*(tickleK+tickleS);
    if(peek>0){
      save(bx,by);
      const rim=new Path2D();rim.rect(-133,-148,137,103);c.clip(rim);
      sparkle(-86,-219+89*peek+2*pat,75,1,PI-.18);
      star(-99,-68+2*pat,32*arch(16.65,17.19),'#fff',.11);
      end()
    }
    const lift=11.6*peek+1.12*pat;
    hamperLid(lidX,lidY-lift,lidA+lift/157)
  }
  if(t<=21.57){
    if(abs(sy-base)<86)shade(sx,sy,104,.19);
    sum()
  }
  if(t<4.1){
    save(...item,rollA,.65*gate(-1,4.11,.36));amberRoll(0,0,1,rollA);
    path('M-174 -30H174V30H-174Z',glaze(0,-29,0,29,'#c47e45','#fff5cd','#fffcdf','#e0a461'),ink,5);
    for(let d of [-1,1]){
      const x=d*94;line('M'+x+' -28V28',ink,24);line('M'+x+' -28V28',rose,16)
    }
    for(let i of [-32,32])e(i,0,19,16,'#206b90','#392046',4);
    end()
  }
  if(t<4.2){
    const flight=ease(1.58,3.06);
    sparkle(lerp(kx,bx-45,flight),lerp(ky-166,by-35,flight)-176*arc(1.58,3.06),52,1-ease(2.93,3.38),-.21+5.73*flight)
  }
  const escape=gate(22.28,23.56,.54);
  if(boxFront){
    hamper(bx,by,true);
    if(escape)glow(bx-127,by-127,107,'#ffc252',.82*escape);
    hamperLid(lidX,lidY-25*escape,lidA+.16*escape)
  }
  if(t<=21.57){
    if(abs(ky-base)<109)shade(kx,ky,73,.16);
    kani()
  }
  shock(sx+62,sy-195,5.66,1,1.56);
  tiptoe(kx,base,7.32,-1);tiptoe(kx,base,14.33,-1);
  // They are asleep behind their basket, so the fox can show us
  // what she kept in the wide sleeve of her kimono.
  const turn=.48+.11*sin(u*3.1)+.25*(1-quiet);
  const flagX=p.lead[0]-34*sin(turn),flagY=p.lead[1]+34*cos(turn),sizeF=1.04*secret;
  const land=ease(25.35,25.58);
  if(secret>0)summitPennant(flagX,flagY,sizeF,turn,true,land);
  // The golden point that gave the game away becomes the star on the pennant.
  if(t>22.53&&land<1){
    const flight=ease(22.79,25.44),height=sin(flight*PI),release=ease(22.53,23.05);
    const x=lerp(bx-103-85*release,flagX+sizeF*(50*cos(turn)+141*sin(turn)),flight);
    const y=lerp(by-145-26*release,flagY+sizeF*(50*sin(turn)-141*cos(turn)),flight)-248*height;
    glow(x,y,115,'#ffb543',.72*release);
    sparkle(x,y,lerp(64,40,flight),release*(1-land),TAU*flight-.17);
    for(let i=1;i<=5;i++)star(x+21*i,y+11*sin(u*7+i),height*(18-2*i),butter,u+i)
  }
  const glint=arch(25.86,26.64);
  if(glint>0){
    glow(p.head[0]-83,p.head[1]-11,89,'#ffb74c',.48*glint);
    star(p.head[0]-79,p.head[1]-11,32*glint,'#fff688',.11);
    star(p.head[0]-79,p.head[1]-11,23*glint,'#fff',.11)
  }
},26.18,1,[[2.71,'drop'],[3.74,'hop'],[5.46,'drop'],[5.95,'pop'],[7.28,'hop'],[16.77,'bell'],[21.49,'hop'],[25.91,'bell']]);
farewells.set(90,(a,q)=>{
  const x=basketX(),y=islandY(814)-3;
  save();c.globalAlpha*=1-smooth(q);
  hamper(x,y,false);hamper(x,y,true);hamperLid(x,y-139,0);end()
});
}
