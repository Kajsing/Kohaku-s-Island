// Midnight on the beach. The two little leads perform at the front of the
// sand so their gestures and props read against the dark violet shore.
{
const plum='#402047',berry='#cc4165',teal='#4afbe4',ice='#f3ffff',rose='#ff87ae';
const alloy=(a,b,...colors)=>{
  const g=c.createLinearGradient(0,a,0,b);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
};
const kiss=(a,b)=>{const d=phase(a,b);return 4*d*(1-d)};
const tween=([x,y],[a,b],f)=>[lerp(x,a,f),lerp(y,b,f)];
const kc=()=>1.62-.39*nearCamera(),sc=()=>1.28-.31*nearCamera();
const windup=(a,b,px,py,m=1)=>{
  if(t<a||t>=b)return;
  const h=phase(a,b);
  for(let i=0;i<6;i++){
    const f=clamp(1.34*h-.3*seed(i)),q=(i-2.5)*.51;
    const r=m*(31+sin(PI*f*.65)*(126+64*seed(i+40)));
    star(px+sin(q)*r,py-cos(q)*r,20*m*sin(PI*f),i%2?teal:'#fff6a6',t*.81+i)
  }
};
function beachDust(x,y,d,m){
  if(m<.01)return;
  for(let i=0;i<11;i++){
    const z=fract(t*1.72+seed(i+52)),p=sin(PI*z);
    e(x-d*(38+161*z),y-(11+36*seed(i+20))*p,(3+7*seed(i))*p*m,6*p*m,i%2?'#ffcd82':'#fcb58c',null,1,.51*z)
  }
}
function checkered(x,y,angle,m){
  if(m<.01)return;
  save(x,y,angle,m);
  line('M0 16V-185',plum,13);line('M0 16V-185','#ef9655',6);dot(0,-183,9,gold,plum,4);
  const corners=(i,j)=>[3+31*i,-175+29*j+sin(5*t-i)*i*3+2*i];
  for(let j=0;j<3;j++)for(let i=0;i<4;i++){
    const q=new Path2D();q.moveTo(...corners(i,j));q.lineTo(...corners(i+1,j));q.lineTo(...corners(i+1,j+1));q.lineTo(...corners(i,j+1));q.closePath();
    path(q,(i+j)%2?ice:'#30204b',plum,2.1)
  }
  end()
}
// A copper key turns in perspective. Feet tick in opposing pairs and
// the small wheels keep spinning for two beats when the toy skids.
function littleRacer(x,y,size,dir,tick,lit,wound,stop,clap){
  if(size<=.003)return;
  save(x,y,-.15*stop,size*dir,size);
  shade(0,0,85);
  for(let side of [-1,1]){
    save(43*side,-17,tick*.51);
    dot(0,0,21,plum,ink,3);dot(0,0,13,'#c7eeff',ink,3);
    line('M0 -12V12M-12 0H12','#3189bf',5);dot(0,0,6,gold);end()
  }
  const bob=sin(tick)*3;
  save(0,-48+bob);
  line('M-16 -23V-69',plum,13);line('M-16 -23V-69','#ffbd40',7);
  save(-16,-72,0,.14+.86*abs(cos(wound)),1);
  for(const a of [-1,1]){
    e(19*a,0,18,16,null,plum,16);e(19*a,0,18,16,null,'#ffb126',10);
    e(18*a,-15,11,2,cream)
  }
  end();
  for(let a of [-1,1]){
    save(0,0,0,a,1);
    const v=-24-42*clap+4*cos(tick+a);
    line('M39 0Q91 37 96 '+v,plum,15);
    line('M39 0Q91 37 96 '+v,'#61cdda',8);
    save(96,v,.31-.29*clap);
    path('M7 16Q-34 7 -20 -29L-3 -8L13 -35Q40 0 7 16Z',alloy(-35,16,'#ffe568','#df602b'),plum,5);
    line('M13 -24Q27 -4 13 5',cream,4);end();end()
  }
  path('M-68 20Q-78 -33 -30 -38H28Q75 -38 69 18Q50 40 -68 20Z',alloy(-43,28,ice,'#28b9db','#114787'),plum,6);
  line('M-56 -21Q-46 -34 -22 -33H34',ice,4);
  for(let a of [-1,1]){
    dot(54*a,12,6,gold,plum,3);
    dot(23*a+7,-9,17,plum,'#93f5ff',4);
    if(lit>.05){glow(23*a+7,-9,22,teal,lit);dot(23*a+7,-9,8*lit,'#fff797')}
    else line('M'+(23*a-2)+' -9h18','#8e7c91',4)
  }
  line('M-9 12Q8 21 24 11',cream,4);
  end();end()
}
extra(81,'The Great Crab Race',26,()=>{
  const z=nearCamera(),s=kc(),h=sc(),r=1-.31*z;
  const start=islandX(947+206*z),back=islandY(783)-19*z,front=back+max(130,70/actorSize);
  const cue=gate(3.43,6.21,.57),walk=gate(5.18,13.28,.45);
  const dash=.49*sandStep(t,5.18,8.35)+.51*sandStep(t,8.26,10.64);
  const spur=.58*sandStep(t,5.35,7.82)+.42*sandStep(t,8.12,10.14);
  const run=sandStep(t,10.67,13.27),falter=sandStep(t,10.17,12.76);
  const retry=sandStep(t,14.01,15.77),catchUp=sandStep(t,17.13,20.49,.22);
  const pedal=sandStep(t,16.91,20.47,.24),jump=kiss(8.13,8.81)+.7*kiss(17,17.62);
  const goal=islandX(823+251*z),turn=islandX(1489)+88*z,stuck=islandX(1144+179*z);
  const home=sandStep(t,24.21,25.79);
  const toyX=lerp(lerp(lerp(lerp(start,turn,spur),stuck,falter),goal+8,pedal),islandX(958),home);
  const toyY=lerp(front+27*sin(TAU*spur)-22*sin(PI*falter)-31*kiss(5.35,5.94),islandY(938),home)-83*kiss(24.67,25.59);
  const approach=stuck-69*s;
  const kx=lerp(lerp(lerp(lerp(start,turn,dash),islandX(978+175*z),run),approach,retry),goal-15,catchUp)
      -31*arch(4.52,5.22)+38*arch(19.48,20.19);
  const ky=back+(.44*ease(14.03,15.55)-.44*ease(16.95,18.42))*(front-back)-110*jump-86*kiss(21.22,21.93);
  const turnBack=t<10.51||win(13.71,17.16);
  const turning=gate(15.05,17.06,.39),keyY=toyY-119*r;
  const prep=gate(.42,3.54,.73),stop=arch(12.23,13.09);
  const tick=106*spur+55*falter+66*pedal+42*home;
  const crank=3.5*PI*ease(.63,2.97)-3.5*PI*(.51*spur+.49*falter)+4*PI*ease(15.55,16.96)-4*PI*pedal;
  const winRace=gate(20.3,25.16,.71);
  const sx=lerp(islandX(828+173*z),islandX(1054+250*z),ease(14.55,17.92));
  const sy=back-49-max(107,68/actorSize)*gate(14.41,20.8,1.52)+62*ease(20.48,22.56)+74*prep;
  napKohaku(undefined,undefined,{roll:.43*arch(10.47,12.41),listen:gate(10.18,12.98),tilt:.07*sin(8*t)*gate(5.24,10.08)});
  const lineX=islandX(893+222*z);
  // One line for both laps. On the way home, they cross together.
  save(lineX,back-89,0,1,1+(front-back-180)/310);c.globalAlpha*=.78*gate(.1,22.1,1.36);
  for(let i=0;i<12;i++){
    save(0,i*31);path('M-29 0H29V30H-29Z',cream);
    path(i%2?'M-29 0H0V30H-29Z':'M0 0H29V30H0Z','#ad324a');end()
  }end();
  const flag=gate(2.76,24.21,.86),wave=gate(4.62,6.43,.49)+gate(18,23.48,.65);
  const pose={walk:gate(14.43,17.97,.45)+gate(19.21,20.76,.49),lookX:key([0,.93],[12.68,1],[19.1,1],[20.33,-.9]),lookY:.49+.4*prep,
   mood:pick([0,'happy'],[2.48,'shy'],[3.56,'happy'],[5.16,'laugh'],[7.94,'surprised'],[9.86,'happy'],[12.71,'sad'],[15.51,'surprised'],[17.11,'happy'],[19.75,'laugh'],[22.55,'happy']),
   wave:gate(6.56,11.87)+winRace,squash:.31*prep+.31*wave*cos(t*8),tilt:.23*prep-.16*wave,moonRim:.63};
  const arm=sumi(sx,sy,{...pose,measure:true},h);
  pose.reachR=tween(arm.right,[start-17*r,keyY-13+19*sin(crank)],prep);
  pose.reachL=tween(arm.left,[sx-h*111,sy-175*h+47*sin(t*9)*wave],flag);
  const pace=walk+gate(13.99,15.45)+gate(17.19,20.5);
  shade(sx,sy,97*h);sumi(sx,sy,pose,h);
  checkered(...pose.reachL,-.3+.68*wave*sin(t*7)+.63*cue,flag*(1.16-.37*z));
  beachDust(kx,back,turnBack?1:-1,pace);shade(kx,back+.44*(front-back)*turning,69*s,.19-.09*jump);
  beachDust(toyX,toyY,t<10.14?1:-1,gate(5.37,12.67)+gate(17,20.45));
  const lit=1-gate(12.55,16.97,.24);
  const wet=gate(8.63,11.76,.73);
  seaLace(lerp(turn-59/actorSize,stuck,ease(9.71,12.61)),front-37-19/actorSize,269,gate(7.81,12.45,.82),92);
  if(wet){
    for(let i=0;i<24;i++){
      const side=i%2?1:-1,f=fract(t*1.73+seed(i+8)),k=seed(i+82);
      const dx=toyX+side*r*(49+f*(118+153*k));
      const dy=toyY-r*(8+(61+99*k)*sin(PI*f));
      e(dx,dy,11*r*wet*sin(PI*f),24*r*wet*sin(PI*f),i%3?'#aaf4ff':'#fff',null,1,side*(1.8*f-.94))
    }
    e(toyX,toyY,123*r*wet,11*r,null,'#e1ffff',6*wet)
  }
  littleRacer(toyX,toyY,r*ease(.07,.89)*(1-ease(25.47,25.81)),t<10.14||t>24.14?1:-1,tick,lit,crank,stop,winRace);
  const grip={x:(toyX-kx-16*r)/s,y:(keyY-ky-7+17*sin(crank))/s,f:turning};
  crab({walk:pace,direction:turnBack?1:-1,shadow:false,balance:grip,
    mood:pick([0,'surprised'],[1.87,'sly'],[4.64,'happy'],[7.83,'surprised'],[10.31,'sly'],[13.14,'surprised'],[14.23,'normal'],[16.91,'happy']),
    lift:jump+gate(21.13,23.19),dance:gate(21.63,24.67),wave:gate(3,4.2)+gate(22.54,24.65),rim:.47},kx,ky,s);
  shock(toyX,toyY-156*r,12.7,-1,1.17);doubt(kx+22,ky-133*s,13.23,true);
  windup(16.81,17.63,stuck,keyY);
  if(win(19.54,21.21)){
    for(let i=0;i<18;i++){
      const v=phase(19.54+.19*seed(33+i),20.96+.21*seed(6+i));
      e(lineX+385*(seed(i)-.49)*v,front-343*sin(PI*v)*(.4+.6*seed(31+i)),7*sin(PI*v),15*sin(PI*v),[rose,teal,gold][i%3],null,1,i+v*11)
    }
  }
  // Sumi unpins the crest and gives them one victory wreath each.
  for(let j=0;j<2;j++){
    const p=ease(21.68+.21*j,22.58+.21*j),a=gate(21.51+.21*j,24.21+.11*j,.57);
    if(a>.003){
      const [x,y]=tween(arm.left,[j?toyX+89:kx-70,j?keyY-27:ky-117*s],p);
      save(x,y-142*sin(p*PI),sin(6*t)*.1,a*(1.33-.34*z));
      path('M-24 0L-39 60L-17 49L-8 66L7 14L21 66L34 44L49 55L27 -7Z',berry,plum,3);
      dot(0,0,38,'#f68e29',plum,4);dot(0,-3,31,'#fee561',cream,5);star(0,-4,26,cream);end()
    }
  }
  splash(islandX(958),islandY(919),t-25.39,1.17)
},19.74,3,[[.68,'drop'],[3.27,'bell'],[5.21,'hop'],[8.26,'hop'],[12.54,'drop'],[16.91,'pop'],[19.61,'bell'],[25.49,'splash']]);

// 82. A pearl of sea light becomes a miniature dance hall. The light
// follows their actual footfalls, then stutters to a halt as an ear moves.
function seaPearl(x,y,sc,f){
  if(sc<.003)return;
  save(x,y,.069*sin(3*t),sc);
  glow(0,0,231,'#26c8fd',.59);glow(0,0,138,'#63fbe6',.63);
  const ball=new Path2D();ball.arc(0,0,88,0,TAU);
  path(ball,alloy(-91,86,'#fcfff3','#58e9fc','#4849bb','#dc83fd'),plum,6);
  save();c.clip(ball);
  for(let j=-4;j<=3;j++){
    const cy=j*21+10,r=87*sqrt(max(.01,1-cy*cy/(89*89)));
    function p(a,h){return [r*sin(a),cy+h+8*cos(a)]}
    for(let i=0;i<10;i++){
      const a=i*.665+f+.34*(j%2);
      if(cos(a)<.05)continue;
      const tile=new Path2D();
      tile.moveTo(...p(a-.307,-10));tile.lineTo(...p(a+.307,-10));tile.lineTo(...p(a+.307,9));tile.lineTo(...p(a-.307,9));
      tile.closePath();
      path(tile,['#386dcee5','#7be3f7','#f9b9fb','#ffc98c','#efffff','#299ddd'][(i+j+6)%6],'#3256ad',1.8);
    }
  }
  end();
  line(ball,'#c4faff',5);
  star(-37,-48,32+9*cos(t*4),ice,.24);star(72,34,19,cream,.46);
  end()
}
function glintRing(x,y,r,beat,color){
  if(beat<=0||beat>=1)return;
  const h=sin(PI*beat);
  save(x,y,0,r*(.58+.9*beat));c.globalAlpha*=h;
  e(0,0,98,22,null,color,7-4*beat);e(0,0,84,17,null,cream,3);
  for(let m=0;m<13;m++){
    const a=TAU*m/13;
    dot(98*cos(a),20*sin(a)-24*sin(m*4)*h,m%3?4:8,m%2?color:cream)
  }
  end()
}
function starVeil(x,y,X,Y,w,a,col){
  if(a<.003)return;
  save();c.globalAlpha*=a;
  const grad=c.createLinearGradient(x,y,X,Y);grad.addColorStop(0,col+'10');grad.addColorStop(.9,col+'5a');grad.addColorStop(1,col+'26');
  path('M'+x+' '+y+' L'+(X-w)+' '+Y+' q'+w+' 23 '+(2*w)+' 0Z',grad);
  glow(X,Y,1.48*w,col,.42);e(X,Y,w,18,col+'6b',col,3);
  end()
}
extra(82,'Sea Sparkle Disco',25,()=>{
  const z=nearCamera(),s=kc(),h=sc(),foot=islandY(832);
  const wake=gate(4.08,17.93,1.51),dance=gate(5.07,17.97,.92),shush=gate(18,21.71,.42);
  const tip=gate(1.33,4.59,.77),light=gate(1.71,18.55,.61);
  const open=gate(2.84,18.37,.74),bounce=gate(10.43,15.92,.76);
  const countdown=gate(1.59,3.8,.51),after=gate(21.33,24.83,.77);
  const lead=gate(5.03,9.91,.54),answer=gate(6.32,10.81,.59);
  const beat=(t-5.22)*TAU/1.26;
  const pair=gate(10.67,15.73,1),flair=gate(15.1,17.83,.43);
  const mirror=sin(beat),pulse=cos(beat);
  const width=max(319,153/actorSize);
  const mid=islandX(1062+223*z);
  const arrive=1-sandStep(t,.05,2.38,.29);
  const chase=sin((t-10.43)*TAU/3.72)*bounce;
  const krest=mid-width*.76-118*arrive*(1-z);
  const srest=mid+width*.69;
  const kstep=(54*mirror-31)*lead+41*pair*mirror+17*after*sin(beat*.5);
  const sstep=-(71*pulse+37)*answer-51*pair*mirror;
  const kneel=gate(18.14,21.37,.57);
  const touch=gate(11.45,12.86,.51)+gate(13.92,15.21,.51);
  const partner=gate(11.04,13.21,.72)+gate(13.58,15.62,.68);
  const kx=krest+kstep+width*.29*chase+62*flair*.54+width*.38*partner;
  const sx=srest+sstep+width*.29*chase-64*flair-width*.33*partner;
  const khop=max(0,pulse)*lead*.6+max(0,pulse)*bounce+1.04*kiss(11.76,12.43)+1.11*kiss(14.19,14.95)+.76*kiss(16.09,16.79)+.81*kiss(17.02,17.71);
  const shop=.67*answer*max(0,mirror)+max(0,pulse)*pair+.87*kiss(15.62,16.34)+.74*kiss(16.56,17.17);
  const ky=foot-92*khop+26*kneel+27*arrive,sy=foot-104*shop+9*answer;
  const cx=mid+21*sin(t*3)*wake;
  const cy=foot-max(456,198/actorSize)-31*mirror*dance;
  const toss=ease(3.12,4.86),stop=ease(17.37,18.34);
  const lamp=[lerp(sx-122,cx,toss-stop),lerp(sy-161,cy,toss-stop)-172*kiss(3.12,4.86)];
  const sideEyes=gate(17.57,21.63,.37);
  const peek=arch(18.03,20.43);
  const fox=napKohaku(undefined,undefined,{roll:.89*peek,listen:gate(17.55,20.98,.49),tilt:.07*sin(2*beat)*gate(16.23,18.07),rustle:.44*peek});
  // A low semicircle hugs the wet sand. Each glint follows the next.
  if(light>.001){
    save(mid,foot);
    c.globalAlpha*=light;
    for(let i=0;i<57;i++){
      const a=TAU*i/57,spin=cos(beat*.36+i*.51);
      const x=width*1.43*cos(a),y=93*sin(a);
      const col=[ice,teal,'#ffb8ff','#7ecbff'][i%4];
      glow(x,y,45,col,.42);e(x,y,8+4*spin,4,col);
      if(spin>.67)star(x,y-31*(spin-.67),24*sqrt(spin-.67),ice,.14*t+i)
    }
    end()
  }
  if(open>.001){
    for(let j=-1;j<=1;j++){
      const dx=mid+width*(j*.92+.51*sin(.76*t+2*j));
      const dy=foot+21*cos(t*2+j);
      starVeil(...lamp,dx,dy,139,open*.92,[rose,teal,'#fff78b'][j+1]);
      glintRing(dx,dy,open,fract(beat/TAU+j*.33),j===1?rose:teal)
    }
  }
  if(wake>.001){
    save(mid,foot);
    // Prismatic flecks pass from one dancer to the other.
    for(let i=0;i<19;i++){
      const q=fract(t*.26+seed(11+i)),a=TAU*(i/19+.03*t);
      const x=width*1.14*cos(a),y=58*sin(a)-124*q*q;
      const col=[ice,teal,'#ffb8ff','#7ecbff'][i%4];
      star(x,y,wake*(7+11*seed(i+8))*sin(PI*q),col,t*.73+i)
    }
    end();
    glow(kx,ky-39,207,'#ffb65c',.66*wake);
    glow(sx,sy-97,221,'#91ffed',.69*wake)
  }
  shade(kx,foot,64*s);shade(sx,foot,102*h);
  const trip=fract(.5+beat/TAU);
  glintRing(kx-34,foot,lead+bounce+flair,trip,teal);
  glintRing(sx+18,foot,answer+pair+flair,fract(trip+.17),'#ffcaff');
  const angle=.13*answer*sin(beat)-.21*shush+.25*pair*sin(beat)+.14*flair*cos(beat);
  const pose={mood:pick([0,'shy'],[1.13,'happy'],[3.17,'surprised'],[4.67,'happy'],[7.06,'laugh'],[12.71,'happy'],[15.33,'laugh'],[17.78,'surprised'],[19.35,'shy'],[21.79,'happy']),
    walk:answer+bounce,tilt:angle,squash:.36*countdown*mirror+.41*dance*pulse+.78*kneel,
    lookX:-.68-.29*sideEyes,lookY:-.81*open+.52*tip+.44*after,hold:shush,moonRim:.67};
  const relax=sumi(sx,sy,{...pose,measure:true},h);
  const left=[sx-133*h, sy-h*(141+72*sin(beat))],right=[sx+131*h,sy-h*(141-72*sin(beat))];
  const shake=gate(21.36,24.18,.5);
  const throwBeat=gate(1.23,4.01,.71)+gate(17.41,18.73,.41);
  const showHand=tween([sx-101*h,sy-73*h],[sx-122,sy-158],throwBeat);
  pose.reachL=tween(tween(tween(relax.left,showHand,throwBeat),left,dance),[kx+54*s,ky-92*s],touch);
  pose.reachR=tween(tween(relax.right,right,dance),[sx+134*h,sy-h*(89+19*sin(.5*beat))],shake);
  sumi(sx,sy,pose,h);
  crab({shadow:false,direction:t<17.71||t>21.13?1:-1,lift:touch+.5*flair,wave:tip+pair*.51+after*.47,
    dance,walk:gate(.1,2.29)+lead+.6*pair,rim:.4+.59*dance,
    mood:pick([0,'normal'],[2.26,'surprised'],[5.18,'happy'],[10.31,'sly'],[13.56,'happy'],[17.68,'surprised'],[19.03,'sleep'],[21.32,'sly']),
    balance:{x:50,y:-79,f:touch}},kx,ky,s);
  if(dance>.01){
    glow(...pose.reachR,108,teal,.68*dance);
    glow(...pose.reachL,122,rose,.63*dance);
    star(...pose.reachR,18*pair,ice,beat)
  }
  if(touch)star(kx+52*s,ky-88*s,48*touch,cream,.17*t);
  seaPearl(...lamp,(.29+.76*(toss-stop))*(1-.18*z)*light,t*1.39);
  shock(fox.head[0]+71,fox.head[1]-59,17.74,1,1.27);
  if(after>.001){
    // One confiscated spark escapes between her fingers.
    const f=ease(21.95,23.91);
    const p=tween(pose.reachR,[kx+77,ky-117],f);
    const y=p[1]-217*sin(f*PI);
    glow(p[0],y,78,teal,.81*after);star(p[0],y,28*after,ice,.77*t);
    if(f>.91)windup(23.62,24.83,p[0],y,.68)
  }
},13.17,3,[[1.89,'pop'],[3.18,'magic'],[5.23,'hop'],[11.84,'bell'],[14.36,'bell'],[17.96,'drop'],[23.88,'pop']]);

// 83. The royal key is hidden in plain sight, hanging from the crown.
// Fixed world contacts follow the painted hinge, lock and crown peg.
function crownStandard(x,y,unfurl,side,breeze){
  if(unfurl<=.004)return;
  save(x,y,-.021*side,side*unfurl,unfurl);
  shade(0,0,45);
  line('M0 0V-399',plum,19);line('M0 0V-399','#f79037',11);
  line('M3 0V-396',cream,3);
  dot(0,-401,17,gold,plum,6);
  line('M0 -381H117',plum,15);line('M0 -381H117','#ffba4b',9);
  save(61,-376,.04*sin(t*4)+.26*breeze*side);
  path('M-54 0H54V181L0 232L-54 181Z',alloy(0,229,'#93325e','#fa5468','#9c2751'),plum,6);
  line('M-41 0V174L0 211L41 174V0 M-42 156H42','#ffbb49',6);
  for(const a of [-1,1]){
    save(0,0,0,a,1);
    line('M9 101Q35 118 36 83',gold,9);
    path('M35 88Q15 72 22 58L36 68L46 50Q64 76 35 88',gold);
    dot(10,79,8,cream);
    line('M9 109L29 129M14 103L36 116',gold,7);
    end()
  }
  e(0,97,26,17,gold);star(0,34,19,cream);end();
  end()
}
function seaKey(x,y,a,s,spark){
  if(s<.03)return;
  save(x,y,a,s);
  glow(0,0,156,gold,.4+.4*spark);
  const blade='M-17 -12H109V44H88V27H69V40H52V12H-17Z';
  path(blade,alloy(-12,39,'#fffcd5','#f8c64b','#ff813f'),plum,6);
  line('M0 -6H99',cream,4);
  dot(0,0,43,gold,plum,6);dot(0,0,29,'#237a9c',cream,4);
  path('M0 -20L19 0L0 20L-19 0Z',teal,plum,3);
  star(-24,-31,17+11*spark,cream,.28);
  end()
}
extra(83,'Kani’s Secret Kingdom',26,()=>{
  const z=nearCamera(),s=kc(),h=sc(),r=1-.31*z;
  const peg=[islandX(1307),islandY(676)],lock=[islandX(1269),islandY(699)];
  const greet=gate(1.42,4.23,.57),proud=gate(5.32,12.36,.41);
  const royal=gate(3.43,23.92,1.35);
  const freeze=gate(12.37,16.18,.34),blow=gate(11.48,13.07,.59);
  const retrieve=gate(15.23,21.27,.63),turn=ease(19.65,20.47);
  const pivot=gate(18.86,21.82,.74);
  const step=gate(.37,3.8,.4)+gate(6.39,8.1,.37)+gate(8.43,11.67,.43)+gate(13.24,14.4)+gate(16.37,18.43,.44)+gate(20.64,21.86)+gate(21.86,24.54,.56);
  const ax=key([0,947],[3.86,1123],[6.38,1123],[8.11,924],[8.42,924],[11.68,1168],[12.35,1236],[12.61,1236],[13.41,1174],[14.43,1153],[16.36,1153],[18.48,1103],[20.6,1103],[21.91,1220],[24.57,1034]);
  const ay=key([0,805],[3.86,794],[6.52,794],[8.1,810],[11.69,748],[12.35,734],[12.61,734],[13.41,805],[14.4,810],[16.39,810],[18.54,796],[20.63,796],[21.81,730],[24.49,802]);
  const march=gate(6.46,8.19,.31)+gate(8.54,11.55,.29);
  const rejoice=kiss(5.56,6.37)+kiss(20.74,21.52)+kiss(23.4,24.14);
  const nod=arch(4.29,5.87)+arch(23.73,24.97);
  const jump=.49*kiss(11.76,12.35)+kiss(12.53,13.41)+.31*kiss(13.41,13.78)+.43*kiss(14.55,15.17);
  const kx=islandX(lerp(ax,1067+(ax-924)*.37,z))-61*jump;
  const floorK=islandY(ay)+38*z;
  const ky=floorK-108*jump-91*rejoice-23*march*abs(sin(t*8));
  const sx=islandX(key([0,1404],[1.81,1388],[3.91,1224],[5.16,1224],[7.71,1398],[14.54,1398],[16.38,1382],[18.86,1397],[22.24,1397],[24.61,1322]))+71*z;
  const sy=islandY(key([0,773],[1.16,711],[3.93,782],[6.03,782],[7.71,773],[15.28,773],[16.54,770],[19.71,747],[23.25,747],[25.13,814]))+59*z;
  const chatter=gate(5.89,11.54,.56);
  const bow=arch(4.29,5.87)+arch(23.73,24.97);
  const snore=gate(12.64,15.18,.67);
  const fox=napKohaku(undefined,undefined,{roll:.64*snore,listen:gate(12.5,15.17,.43),tilt:.09*arch(14.55,15.99)});
  // Embroidered coronation path unfolds from the threshold to the old tree.
  if(royal>.001){
    const len=(islandX(1258)-islandX(881+125*z))*royal;
    const start=islandX(1258),y=islandY(734);
    const slope=atan2(islandY(817)-y,islandX(881+125*z)-start);
    save(start,y,slope,1,1);
    shade(len*.52,0,len*.42,.18);
    path('M0 -52H'+len+'V52H0Z',alloy(-52,52,'#851a4d','#d13d68','#a32252'),plum,4);
    for(const side of [-1,1])line('M0 '+side*38+'h'+len,gold,6);
    for(let i=1;i<len/117;i++)star(117*i-41,0,18,'#ffb96a');
    e(len,0,19*royal,55*royal,'#cf3760',gold,4);
    end()
  }
  crownStandard(islandX(827)+169*z,islandY(792)-84*z,royal*(1-.54*z),1,blow);
  crownStandard(islandX(1471)+112*z,islandY(801),royal*(1-.39*z),-1,blow);
  const remove=ease(1.3,4.97),hang=ease(21.68,23.21);
  const crownSize=lerp(.243/actorSize,.79*s,remove-hang);
  const rattle=gate(12.37,14.61,.39);
  const tilt=.16*(1-remove+hang)+.13*sin(5*t)*march+.34*jump-.21*nod-.46*arch(14.81,15.86)+.42*rattle*sin(14*(t-12.37));
  const top=[kx,ky-(75*s-8*nod)-18*arch(4.65,5.11)];
  const crown=tween(peg,top,remove-hang);
  crown[1]-=202*kiss(1.3,4.97)+217*kiss(21.68,23.21)+64*kiss(12.39,13.13)+22*kiss(13.13,13.58);
  const at=[crown[0]+37*crownSize,crown[1]-27*crownSize];
  const glimpse=gate(15.06,22.17,.38),toSumi=ease(15.25,16.59),toLock=ease(17.37,19.61),back=ease(20.58,21.55);
  const hinge=PI*turn;
  const keyScale=r*(1.68-.45*z),tipRadius=111*keyScale;

  const display=gate(15.49,18.64,.86);
  const resting=tween([sx-139*h,sy-161*h],[islandX(1288)+32*z,islandY(790)+18*z],display);
  const gripPoint=[lock[0]+tipRadius*(1-.49*pivot),lock[1]];
  const keyRing=tween(tween(tween(at,resting,toSumi),gripPoint,toLock),at,back);
  keyRing[1]-=217*kiss(15.25,16.59)+123*kiss(17.37,19.61)+153*kiss(20.58,21.55);
  const signal=gate(4.9,12.03,.71);
  const pose={mood:pick([0,'neutral'],[.82,'happy'],[4.12,'shy'],[5.34,'laugh'],[7.94,'happy'],[12.4,'surprised'],[13.39,'sad'],[15.51,'surprised'],[16.65,'happy'],[20.57,'laugh'],[23.06,'shy']),
   walk:gate(.35,4.05,.48)+gate(5.21,7.77,.5)+gate(14.61,16.34)+gate(16.49,18.78)+gate(22.18,24.58),
   tilt:.15*greet-.31*bow-.17*retrieve+.12*blow,lookX:-.87,lookY:-.84*greet+.56*chatter-.71*retrieve,squash:.61*bow-.23*arch(12.45,12.81),wave:signal,moonRim:.63};
  const rest=sumi(sx,sy,{...pose,measure:true},h);
  const pickUp=gate(.34,5.71,.89)+gate(21.31,23.96,.6);
  const present=gate(16.09,21.39,.52);
  pose.reachL=tween(tween(rest.left,at,pickUp),keyRing,present);
  pose.reachR=tween(rest.right,[sx+138*h,sy-h*(168+54*sin(6*t))],chatter);
  shade(sx,sy,97*h);sumi(sx,sy,pose,h);
  shade(kx,floorK,64*s);
  const dir=win(6.28,8.36)||t>21.96?-1:1;
  crab({shadow:false,direction:dir,mood:pick([0,'normal'],[1.13,'happy'],[3.18,'surprised'],[5.03,'sly'],[8.11,'happy'],[10.68,'sly'],[12.39,'surprised'],[13.29,'sad'],[15.38,'surprised'],[16.37,'happy'],[17.45,'normal'],[20.48,'happy'],[21.93,'surprised'],[22.38,'angry'],[23.75,'shy'],[24.29,'happy']),
   glance:-1.71*freeze+gate(21.91,23.98,.35),walk:step,wave:proud+gate(21.51,22.24),lift:rejoice+arch(14.23,15.07),dance:gate(24.28,25.89,.44),rim:.64},kx,ky,s);
  globalThis.wearKaniCrown(...crown,crownSize,tilt);
  if(glimpse){
    const reach=glimpse*min(1,toSumi*1.35+.14)*(1-.89*back)*keyScale;
    // The foreshortened blade vanishes into the lock, the bow turns over.
    save(...keyRing,-PI,1,.21+.79*abs(cos(hinge)));
    seaKey(0,0,0,reach*(1-.49*pivot),.55+.45*sin(t*5));end()
  }
  if(blow>0){
    for(let i=0;i<8;i++){
      const v=fract(t*1.31+seed(i)*3);
      save(islandX(1661-911*v),islandY(707+46*sin(5*v+i)),v*9+i,blow*1.12*r*sin(PI*v));
      sakuraPetal();end()
    }
  }
  windup(4.73,5.74,...top,1.31);
  shock(lock[0],lock[1]-64,12.41,1,1.43);
  const bump=arch(12.35,12.91);
  if(bump)star(lock[0]-19,lock[1]-69,52*bump,'#fff6b8',t);
  shock(fox.head[0]+132,fox.head[1]-59,12.66,1,.76);
  doubt(kx-63,ky-156*s,13.5,true);
  windup(15.14,16.13,...at,1.14);windup(20.32,21.06,...lock,.97);
  if(royal>.45)glow(crown[0]-67*s,crown[1]-41*s,113,'#ffb544',.63*proud);
},5.84,3,[[1.54,'drop'],[4.97,'bell'],[6.39,'hop'],[12.46,'drop'],[15.38,'magic'],[20.48,'bell'],[23.17,'drop']]);

// 84. A moonbeam pays out into a swing. Each push changes its velocity
// at the bottom of the arc, not its position at the top.
function skyMoon(){
  const m=env.panorama?[1541,156,31]:[1374,208,24];
  return {x:islandX(m[0]),y:islandY(m[1]),r:m[2]/actorSize}
}
function littleMoon(x,y,r,light=1,a=0){
  if(r<.01)return;
  save(x,y,a,r/100);
  glow(0,0,292,'#ffb465',.63*light);
  glow(0,0,174,'#fffcad',.82*light);
  dot(0,0,98,alloy(-100,100,'#ffffdf','#fff9c6','#ffe2a5','#ffc977'),'#fffbdd',5.7);
  for(const [x,y,v] of [[-36,-46,27],[-57,14,16],[42,-17,22],[34,27,9],[7,51,23],[63,16,6]]){
    dot(x,y,v,'#e4774a54');e(x-3,y+3,v*.84,v*.8,'#fff1c560');
  }
  save();c.globalAlpha*=.68;line('M-87 -3Q-81 -69 -21 -86',cream,8.5);end();
  star(61,-57,20+6*sin(3*t),ice,.07*t);end()
}
function wispCord(x,y,X,Y,bow,r,light){
  if(light<.004)return;
  const form=new Path2D();form.moveTo(x,y);
  const midX=(x+X)*.5+bow,midY=(y+Y)*.5+abs(bow)*.38;
  form.quadraticCurveTo(midX,midY,X,Y);
  save();c.globalAlpha*=light;
  line(form,'#554787',13*r);line(form,'#e6edff',8*r);line(form,'#fffbd0',3*r);
  for(let i=0;i<8;i++){
    const f=fract(i*.125+t*.16),a=1-f;
    const px=x*a*a+2*f*a*midX+X*f*f,py=y*a*a+2*f*a*midY+Y*f*f;
    if(i%2===0)glow(px,py,42*r,'#a0faff',.46);
    star(px,py,(5+5*cos(6*t+i))*r,ice,i+t)
  }
  end()
}
function forbidden(x,y,s,a){
  if(s<.01)return;
  save(x,y,a,s);
  dot(0,0,66,'#fffacf',plum,8);e(0,0,53,53,null,'#f6373e',12);
  path('M17 -36Q-5 -3 32 21Q-13 57 -30 11Q-41 -27 17 -36Z','#53446a');
  line('M-40 -41L41 40','#e63130',13);end()
}
function leafSwing(x,y,z,a,show,p){
  if(show<.002)return;
  save(x,y,a,z*show);
  path('M-149 -43Q-29 -7 0 -89Q29 -7 149 -43Q94 4 0 9Q-95 6 -149 -43Z',alloy(-83,12,'#fbfff7','#60e6da','#1081c1'),plum,6);
  line('M-127 -35Q-18 2 0 -68Q18 2 127 -35','#a1fff1',6);
  path('M-142 -19Q-67 3 0 -1Q81 6 144 -23Q126 48 -2 48Q-115 47 -142 -19Z',alloy(-8,50,'#c7ffff','#059c97','#1a567e'),plum,6);
  line('M-136 -11Q-11 24 136 -13',cream,7);
  line('M-111 16Q3 48 108 13','#ffd684',5);
  for(let i of [-1,1]){
    save(121*i,-9,.19*i,1,1);
    dot(0,0,19,'#ffb52e',plum,5);dot(-4,-5,9,cream);end()
  }
  dot(0,28,21,'#c7394e',plum,5);
  star(0,27,18,cream,.08);
  if(p>.01){
    glow(0,62,151,'#32ebe4',p*.81);
    for(let i=0;i<5;i++){
      const v=fract(t*1.72+i*.217);
      star((i-2)*42,41+93*v,14*sin(PI*v)*p,ice,v)
    }
  }
  end()
}
extra(84,'The Forbidden Swing',27,()=>{
  const z=nearCamera(),s=kc(),h=sc(),r=1.09-.44*z;
  const moon=skyMoon(),moony=moon.y+moon.r*.78;
  const wave=gate(.42,3.8,.74),ray=gate(1.11,4.27,.73);
  const drop=ease(1.82,4.47),reel=ease(19.73,23.18),out=drop-reel;
  const riser=gate(1.79,23.21,.86);
  const warn=gate(3.21,6.64,.74),push=gate(7.23,8.19,.28)+gate(11.56,12.26,.24)+gate(15.83,16.38,.21);
  const seat=gate(6.24,20.47,.84),board=ease(6.24,7.08),off=ease(19.55,20.48);
  const toss=kiss(19.55,20.48);
  const tick=(t-7.94)*TAU/4.14;
  const speed=.33*ease(7.23,8.33)+.4*ease(11.72,12.42)+.27*ease(15.87,16.51);
  const ret=1-ease(19.61,21.73);
  const pull=.1*arch(6.88,7.96);
  const swing=sin(tick)*speed*ret-pull+.021*cos(t*4.86)*gate(3.57,6.66);
  const floorSeat=islandY(792)-31*z;
  const length=(floorSeat-moony)*out+44*kiss(3.64,4.29)+21*kiss(7.06,7.43);
  const radius=(env.panorama?.82:.86)-z*.16,angle=swing*radius-(env.panorama?.27:0)*min(0,swing)**2;
  const x=moon.x+length*sin(angle),y=moony+length*cos(angle);
  const roll=-.48*angle-.06*sin(2*tick)*speed*ret;
  const skim=gate(9.39,18.48,.63);
  const duck=gate(10.05,11.99,.53)+gate(14.17,15.96,.51)+gate(18.3,19.81,.59);
  const catchKani=ease(18.36,20.51),saveIt=gate(19.65,23.91,.54);
  const startX=islandX(1064+137*z);
  const gentle=ease(21.86,23.83);
  const first=(env.panorama?196:0);
  const base=lerp(islandX(917+95*z),islandX(1047+first),ease(2.43,6.27));
  const move=gate(7.05,9,.51)+gate(11.28,13.07,.54)+gate(15.58,17.13,.53);
  const run=max(base,min(x-232*h,islandX(1259+first)));
  const sx=lerp(lerp(base,run,move),islandX(859+217*z),catchKani)
      +74*kiss(20.24,21.55)+max(343,126/actorSize)*gentle;
  const sy=islandY(825)+38*duck+49*kiss(20.42,20.99)-56*kiss(19.67,20.53)+103*z*gate(8.42,19.5,1.08);
  const hop=kiss(6.24,7.08);
  const lift=arch(21.73,23.81);
  const groundK=islandY(815);
  const start=lerp(startX,moon.x-202*r,ease(2.27,5.63));
  const krest=sx-h*63+31*sin(8*t)*gate(20.68,21.96);
  const landingX=lerp(krest,sx-max(315,138/actorSize),gentle);
  const landingY=lerp(sy-h*183,groundK,gentle)-91*lift;
  const kx=lerp(lerp(start,x,board),landingX,off);
  const ky=lerp(lerp(groundK,y,board)-169*hop,landingY,off)-366*toss;
  const shudder=arch(20.03,21.78);
  const fox=napKohaku(undefined,undefined,{roll:.71*shudder,listen:gate(19.26,22.58,.51),tilt:.11*shudder});
  if(env.night<.94){
    save();c.globalAlpha*=(1-env.night)*gate(.46,26.67,.67);
    littleMoon(moon.x,moon.y,moon.r,1);end()
  }
  // Release the two folded strands above Kani's reach.
  if(riser>.002){
    for(let j of [-1,1]){
      const knot=x+j*121*r*riser*cos(roll)+9*r*riser*sin(roll),bottom=y+j*121*r*riser*sin(roll)-9*r*riser*cos(roll);
      const slack=87*r*j*gate(1.87,4.41,.84)*sin(t*5)+54*r*j*gate(19.78,23.06,.94)*sin(t*7);
      wispCord(moon.x+j*moon.r*.28,moony,knot,bottom,slack,.91-.48*z,riser)
    }
    const r2=moon.r;
    for(let i of [-1,1]){
      const d=moony-3;
      dot(moon.x+i*r2*.29,d,8*r,cream,gold,4*r)
    }
    glow(moon.x,moony,r2*2.35,'#ffd583',riser*.33);
    e(x,groundK,127*r*(1-.41*abs(swing))*riser,17*r*riser,'#31164569');
    leafSwing(x,y,r,roll,riser,skim)
  }
  const face=pick([0,'happy'],[1.41,'surprised'],[3.58,'shy'],[6.1,'surprised'],[8.17,'happy'],[10.11,'laugh'],[12.86,'happy'],[16.37,'surprised'],[20.55,'shy'],[22.38,'happy']);
  const pose={walk:gate(2.13,6.28,.6)+move+gate(18.37,20.41,.32)+gate(21.89,23.95,.49),mood:face,
    lookX:clamp((kx-sx)/296+.5)*2-1,lookY:-.81*wave-.78*skim-.9*saveIt,
    tilt:.25*push-.28*duck+.17*warn*sin(11*t)-.19*shudder,squash:.84*duck+.63*shudder-.7*kiss(19.63,20.43),hold:duck,wave:.57*skim,moonRim:.49};
  const neutral=sumi(sx,sy,{...pose,measure:true},h);
  const right=[sx+163*h,sy-219*h+36*sin(t*3)];

  pose.reachR=tween(tween(tween(neutral.right,right,wave),[x-89*r,y+21*r],push),[kx+56*s,ky-16*s],saveIt);
  pose.reachL=tween(tween(neutral.left,[sx-(171-59*z)*h,sy-(174+62*z)*h+24*cos(7*t)],warn),[kx-51*s,ky-18*s],saveIt);
  if(ray>.01){
    const f=ease(1.16,2.1);
    const p=tween(pose.reachR,[moon.x,moony],f);
    wispCord(...pose.reachR,...p,-154*ray,r*.62,ray*(1-ease(2.1,2.81)));
    glow(...p,131,'#77f9fb',.73*ray);star(...p,41*ray,ice,t)
  }
  shade(sx,sy+56*kiss(19.67,20.53),113*h);sumi(sx,sy,pose,h);
  forbidden(...pose.reachL,warn*(1.17-.38*z),.13*cos(t*5));
  const held=gate(6.73,19.71,.31);
  const gesture={amount:held,x:119*r/s,y:-49};
  if(t<6.57||t>23.4)shade(kx,groundK,67*s);
  save(kx,ky,seat*roll+.24*hop-.34*toss);
  crab({shadow:false,direction:t<3.12||(t>19.47&&t<21.07)?-1:1,walk:gate(2.24,5.64,.49),
    grip:gesture,lift:hop+toss,wave:gate(3.32,5.21)+gate(24.26,26.81),
    mood:pick([0,'normal'],[1.44,'surprised'],[3.91,'sly'],[7.06,'happy'],[10.91,'sly'],[13.14,'happy'],[17.61,'surprised'],[20.71,'sad'],[23.78,'happy']),rim:.57},
    0,0,s);end();
  shock(fox.head[0]+121,fox.head[1]-62,20.46);
  shock(kx+74,ky-93*s,19.37,1,1.31);
  if(t>21.93)windup(22.84,24.53,moon.x,moony,1.04);
  const chime=gate(22.61,26.67,1.08);
  if(chime>0){
    for(let j=0;j<3;j++){
      const p=fract((t-22.61)*.71+j*.33);
      e(moon.x,moon.y,moon.r*(1.14+.95*p),moon.r*(1.14+.95*p),null,'#fff6b0',3.1*chime*sin(PI*p))
    }
  }
},15.18,3,[[1.81,'magic'],[4.18,'drop'],[6.24,'hop'],[7.14,'bell'],[12.11,'pop'],[16.27,'bell'],[19.64,'hop'],[20.59,'drop'],[23.18,'magic']]);

// 85. The moon itself is part of the background painting. A gentle
// scalloped cloud covers its spot while the little disc takes a bath.
function emptySky(m,a){
  if(a<.002)return;
  save(m.x,m.y,0,m.r/25);
  c.globalAlpha*=a;
  const g=c.createRadialGradient(0,0,28,0,0,89);
  g.addColorStop(0,'#1b2261');g.addColorStop(.58,'#292a69a6');g.addColorStop(1,'#29286f00');
  dot(0,0,90,g);
  const x=6*cos(.84*t);
  save(x,-5,0,1.04);
  const silk='M-98 8Q-89 1 -80 3Q-69 -20 -47 -17Q-31 -32 -11 -25Q0 -47 26 -36Q47 -33 42 -11Q66 -8 65 4Q83 8 103 11Q87 24 34 21Q11 36 -39 21Q-95 21 -98 8Z';
  path(silk,alloy(-38,33,'#989ce3','#555eab','#393772','#212971'));
  line('M-80 3Q-68 -20 -47 -17Q-31 -32 -11 -25Q0 -47 26 -36Q47 -33 42 -11','#acb9f4',2);
  line('M-23 -14Q-12 -26 2 -17Q16 -18 13 -6M37 -6Q47 -13 55 -9','#7278bf',2);
  path('M-83 12Q-69 1 -54 8Q-38 -2 -22 5Q-4 -9 16 5Q30 -1 42 13Q-18 25 -83 12Z','#24265d88');
  for(let i=0;i<5;i++){
    const f=.5+.5*sin(t*2+i*3.4);
    star(-54+28*i,26+7*sin(i*3),2.6*f,'#98cfff',t*.34+i)
  }
  end();end()
}
function seaGlass(x,y,r,vis,dip){
  if(vis<=.002||r<.01)return;
  save(x,y,.12*sin(t*3),r/150*(1+.14*dip),r/150*(1-.23*dip));
  c.globalAlpha*=vis;
  glow(0,-5,213,'#55eaff',.23);
  const g=c.createLinearGradient(-94,-142,108,132);
  for(const [i,col] of ['#ffeff1','#7dfeff','#94ffff','#78bbc8','#f183ff','#ffffff'].entries())g.addColorStop(i*.2,col);
  dot(0,0,150,'#7ae8ff25',g,9);
  line('M-141 21Q-148 -60 -93 -108M-46 137Q34 166 94 107',ice,6.6);
  e(-64,-115,34,11,ice,null,0,-.52);dot(-11,-131,9,ice);
  e(117,44,12,33,'#b1fdff',null,0,.43);
  star(-128,-84,26,ice,t*.35);
  for(let j=0;j<20;j++){
    const a=TAU*(j/20+.07*t),r=148+6*sin(6*t+j);
    star(r*cos(a),r*sin(a),7+3*sin(t*3+j),j%4?cream:teal,a)
  }
  end()
}
function moonTide(x,y,r,a){
  if(a<.003)return;
  save(x,y,0,r/150);
  c.globalAlpha*=a;
  for(let i=0;i<4;i++){
    const f=fract(t*.57+i*.25),b=sin(PI*f);
    e(0,8+32*f,111+171*f,23+55*f,null,i%2?teal:ice,b*6)
  }
  for(let i=0;i<19;i++){
    const age=fract(.87*t+seed(i*13)),x=94+age*229;
    e(x*cos(i*2),3+age*155,9+37*seed(i)*sin(9*age),5.4*sin(PI*age),i%3?'#ffee8d88':'#fffad3c4',null,1,.05*i)
  }
  end()
}
extra(85,'When the Moon Fell In',28,()=>{
  const z=nearCamera(),s=kc(),h=sc(),r=1-.33*z;
  const m=skyMoon(),surf=islandY(env.panorama?951:928);
  const down=phase(2.42,5.51),returning=phase(19.72,23.64);
  const fall=down*down,up=1-pow(1-returning,1.46);
  const night=env.night??1,cloud=gate(1.81,24.3,.57);
  const orbit=gate(.17,25.24,.71);
  const twirl=gate(1.77,3.52,.62);
  const touch=gate(4.63,12.76,1.06);
  const dipped=kiss(5.5,6.25);
  const radius=max(117,31/actorSize)*r;
  const target=islandX(1228+93*z);
  const level=gate(5.12,12.97,.94);
  const effort=arch(7.73,8.69)+arch(9.06,10.21);
  const lift=ease(10.47,12.23),flop=kiss(12.21,13.49);
  const air=ease(13.13,15.77);
  const inhale=gate(13.24,15.17,.82);
  const drop=arch(16.79,18.19);
  const toss=ease(18.14,19.82);
  const send=gate(18.19,24.21,.82);
  const flash=gate(17.37,20.72,.84);
  const aloft=gate(10.62,21.04,1.16);
  const sunken=1-ease(10.26,11.38);
  const band=gate(10.32,20.39,.86);
  const higher=gate(15.09,19.91,1.15);
  const drift=4*cos(2*t)+13*sin(3*t);
  const waterX=target-46*effort+58*arch(8.7,9.17)-max(176-97*z,(206-107*z)/actorSize)*lift+39*flop;
  const landY=islandY(822);
  const y0=surf-radius*.72+61*dipped+43*kiss(6.39,7.02)+12*effort+13*cos(5*t);
  const floated=landY-radius-11-91*flop-148*air+85*drop-78*toss;
  const x0=lerp(m.x,waterX,smooth(down))+144*sin(PI*down)+15*twirl*sin(t*15);
  const y1=lerp(m.y,lerp(y0,floated,lift),fall)-33*sin(PI*down)-13*twirl*cos(t*15);
  const x=lerp(x0,m.x,smooth(returning))+121*sin(2*PI*returning);
  const y=lerp(y1,m.y,up);
  const floatR=lerp(m.r,radius,smooth(down)*(1-smooth(returning)));
  const glass=gate(13.29,23.93,.62);
  const brim=floatR*(1+.45*air);
  const runIn=sandStep(t,3.27,6.97,.22);
  const stumble=kiss(8.61,9.11)+.53*kiss(10.16,10.71);

  const handUp=gate(7.16,19.99,.53);
  const follow=gate(6.47,12.36,.74);
  const liftOff=kiss(19.12,20.49);
  const retreat=sandStep(t,22.69,25.88);
  const root=lerp(target,waterX,follow);
  const grabX=lerp(root-floatR-51*s,waterX-brim-83*s,lift);
  const grabY=lerp(surf-42*r,landY,lift);
  const kx=lerp(lerp(islandX(897+164*z),grabX-81*stumble-26*effort,runIn),islandX(922+117*z),retreat);
  const ky=lerp(islandY(791),grabY,runIn)-74*stumble-77*liftOff-47*kiss(5.43,6.06);
  const sx=lerp(lerp(islandX(1108+168*z),waterX+brim+146*h+drift*1.12,runIn),islandX(1116+130*z),retreat);
  const sy=lerp(islandY(802),grabY,runIn)-59*liftOff-31*kiss(5.36,5.94)+17*inhale;
  const fox=napKohaku(undefined,undefined,{roll:.37*arch(5.53,7.32)+.49*arch(17.27,19.56),
    listen:gate(5.21,8.6)+flash,tilt:.09*arch(17.19,18.42),rustle:.81*flash});
  // The moon takes its reflection with it. Keep the distant ripples just visible.
  if(cloud*night>.001){
    worldSpace();save(env.panorama?1541:1374,env.panorama?600:584,0,env.panorama?1.26:1,.53);
    c.globalAlpha*=night*gate(2.28,23.7,1.96);
    const glint=c.createRadialGradient(0,0,0,0,0,204);
    glint.addColorStop(0,'#032a52e5');glint.addColorStop(.51,'#08245ba3');glint.addColorStop(1,'#06255a00');
    dot(0,0,205,glint);end();end()
  }
  emptySky(m,night*cloud);
  const glowRoom=gate(2.5,24.33,.91);
  if(glowRoom){
    const floor=lerp(surf,landY,lift);
    save(x,floor,0,1,.36);
    glow(0,0,brim*3,'#ffb142',.72*glowRoom);
    glow(0,0,brim*1.94,'#fff789',.73*glowRoom);
    end()
  }
  if(t>2.42&&t<5.53||send>.01){
    // Retreating droplets mark the accelerating fall and the much slower rise.
    for(let i=0;i<27;i++){
      const v=fract(t*.97+seed(i+77)),q=v*(1-v)*4;
      const d=(i%2?-1:1)*(floatR+104*v)*(.62+seed(i)*.56);
      const py=y+(send>0?1:-1)*v*min(369,109/actorSize);
      const strength=send>0?send:sin(down*PI);
      star(x+d,py,(5+16*seed(i+34))*q*strength,i%3?cream:teal,.25*sin(i+v*5))
    }
  }
  moonTide(waterX,surf,radius,level);
  if(orbit>0){
    save();
    c.globalAlpha*=night*cloud+(1-night)*orbit;
    c.beginPath();c.rect(x-5*floatR,y-5*floatR,10*floatR,surf+18-(y-5*floatR));c.clip();
    littleMoon(x,y,floatR,1,.71*sin(down*PI)-.18*effort+.43*flop+.29*drop+.6*sin(PI*up));end()
  }
  if(level>0&&sunken>0){
    save(waterX,surf,0,radius/142);c.globalAlpha*=level*sunken;
    path('M-212 1Q-169 -24 -103 -8Q-32 19 18 2Q95 -31 201 2Q177 43 114 28Q24 16 -45 31Q-96 31 -212 1Z','#55d5eb89');
    line('M-212 1Q-169 -24 -103 -8Q-32 19 18 2Q95 -31 201 2','#f4faff',7);end()
  }
  const belly=gate(13.17,16.79,.61);
  if(glass>.002){
    const f=ease(13.23,15.48);
    const fx=lerp(sx-84*h,x,f),fy=lerp(sy-68*h,y,f);
    seaGlass(fx,fy,brim*(.15+.85*f),glass,.31*drop-.13*arch(18.42,20.56));
    if(belly>0){
      for(let j=0;j<9;j++){
        const d=fract(.72*t+.127*j);
        const X=lerp(sx-42*h,x+brim*.61,d),Y=lerp(sy-71*h,y-16,d)-39*sin(d*PI);
        const v=sin(PI*d)*belly;
        dot(X,Y,14*v,'#a6fff277',ice,2.4*v);star(X-8*v,Y-11*v,6*v)
      }
    }
  }
  splash(target,surf,t-5.48,2.37*r);splash(target-114*r,surf,t-5.62,1.19*r);
  splash(target+95*r,surf,t-5.74,1.58*r);splash(waterX,surf,t-10.95,.94*r);
  const look=gate(1.11,4.81,.71)+ease(16.43,19.91);
  const mood=pick([0,'happy'],[1.87,'surprised'],[6.39,'sad'],[9.46,'shy'],[10.17,'surprised'],[11.77,'happy'],[12.69,'neutral'],[15.51,'happy'],[17.11,'surprised'],[20.49,'happy'],[22.74,'laugh'],[25.19,'shy']);
  const pose={mood,walk:gate(3.63,6.97,.63)+gate(10.41,12.69,.55)+gate(22.84,25.88,.53),
    lookX:-.87+1.74*look,lookY:-.9*look+.77*touch-.61*aloft,
    squash:.67*inhale+.48*drop-.43*liftOff+.54*effort,tilt:-.27*inhale+.21*effort-.23*drop,moonRim:.53+.41*band,
    wave:gate(.42,2.66)+gate(21.83,24.9)};
  const meet=gate(9.66,13.68,.64)+gate(15.13,20.33,.89);
  const neutral=sumi(sx,sy,{...pose,measure:true},h);
  const reachY=lerp(y+brim*.48,y+brim*.71,air);
  pose.reachL=tween(neutral.left,[x+brim*.73,reachY],meet);
  pose.reachR=tween(neutral.right,[sx+117*h,sy-(136+53*cos(6*t))*h],.93*meet);
  shade(sx,sy+59*liftOff,104*h);sumi(sx,sy,pose,h);
  const amount=handUp*(1-.68*stumble);
  const armY=(y+(-.46+1.04*lift)*brim-ky)/s;
  const toOrb={f:amount,x:(x-.74*brim-kx)/s,y:max(-137,min(17,armY))};
  shade(kx,ky+77*liftOff,59*s);
  if(win(6.26,12.31)){
    glintRing(kx,ky,gate(6.26,11.44,.45)*.87,fract((t-6.26)*.65),'#92ebef');
    glintRing(sx,sy,gate(6.51,12.31,.48)*1.13,fract((t-6.51)*.65),'#92ebef')
  }
  crab({direction:t>25.42?-1:1,walk:gate(3.27,7.03,.56)+gate(10.47,12.39,.45)+gate(22.72,25.91,.54),
    mood:pick([0,'happy'],[1.83,'surprised'],[6.12,'sad'],[7.24,'angry'],[8.68,'surprised'],[9.26,'angry'],[11.4,'sly'],[13.56,'surprised'],[16.17,'happy'],[17.78,'surprised'],[19.8,'happy']),
    lift:gate(1.17,3.06)+higher,wave:gate(6.39,7.31)+gate(22.64,24.92),shadow:false,balance:toOrb,rim:.5+.38*handUp},kx,ky,s);
  shock(kx+78,ky-113*s,1.99,1,1.28);
  if(flash>0){
    const a=ease(17.91,19.41);
    const p=tween(fox.lead,[x,y+brim*.76],a);
    p[1]-=162*sin(PI*a);
    magic(...p,.77*flash);
    for(let j=0;j<11;j++){
      const f=clamp(a-.015*j);
      const tooth=tween(fox.lead,[x,y+brim*.76],f);
      star(tooth[0],tooth[1]-162*sin(PI*f),flash*(13-j*.81),j%2?teal:ice,j+t)
    }
  }
  if(t>23.11){
    const d=phase(23.41,24.81);
    save(m.x,m.y,0,m.r);c.globalAlpha*=1-d;
    for(let j=0;j<16;j++){
      const a=j*TAU/16+.21*d,R=1+3.45*d;
      star(R*cos(a),R*sin(a)+d*d,.37*sin(PI*d),j%2?cream:teal,j)
    }
    end()
  }
  if(t>25.21)glow(m.x,m.y,m.r*2.7,'#ffce87',.47*arch(25.62,26.28)+.34*arch(26.55,27.23))
},18.39,3,[[1.83,'bell'],[5.5,'splash'],[8.71,'drop'],[10.97,'splash'],[13.72,'pop'],[18.34,'magic'],[23.59,'bell']]);
}
