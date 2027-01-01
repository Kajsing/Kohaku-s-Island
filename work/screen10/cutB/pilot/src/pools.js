// Five games in the shallows. All hands, feet and props share actor units.
// The pool itself, the two ends of the bank and the shelf are island marks.
{
const mint='#89ffff',deep='#24557e',peach='#ff7354';
function wash(y,Y,...colors){
  const g=c.createLinearGradient(0,y,0,Y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g
}
function hop(a,b){
  const q=phase(a,b);return 4*q*(1-q)
}
const blendPoint=(p,r,k)=>[lerp(p[0],r[0],k),lerp(p[1],r[1],k)];
function take(x,y,side,goal,weight){
  return weight>.001?blendPoint([x+side*94,y-70],goal,weight):undefined
}
function winkLight(x,y,r,color=mint){
  glow(x,y,3.8*r,color,.58);star(x,y,r,color,.14);star(x,y,r*.76,'#ffffec',.14)
}
function ripple(x,y,start,r){
  const f=phase(start,start+1.4);
  if(!f||f===1)return;
  save(x,y);c.globalAlpha*=(1-f)**2;
  for(let n of [.61,1]){
    e(0,0,r*n*sqrt(f),r*.28*n*sqrt(f),null,'#bfffff',5);
    e(0,-2,r*n*sqrt(f),r*.28*n*sqrt(f),null,'#fff',1.8)
  }
  end()
}

// 66. She tries a bow and a wave. The water keeps going when she stops.
// Magnify around the head, not the feet, as the puddle fills with light.
// A direct draw into the clipped pool must not add another actor to a walk.
function lookingGlass(gx,gy,p,pose,wet){
  if(wet<.001)return;
  const tease=gate(9.3,10.88,.28)+gate(12.88,15.46,.24);
  const wicked=gate(6.31,17.92,.59),roll=gate(12.71,15.52,.38);
  const turn=.31*arch(6.25,8.05)-.51*gate(8.06,10.16,.41)+.41*sin(5*t)*roll;
  const face={...pose,shadow:false,wind:env.wind,blink:wicked>.5?0:pose.blink,
    mood:pick([0,pose.mood],[6.38,'smug'],[9.16,'wink'],[10.86,'neutral'],[11.38,'surprised'],
      [12.73,'laugh'],[14.17,'wink'],[15.51,'smug'],[16.91,'laugh'],[18,pose.mood],[20.82,'wink']),
    lookY:lerp(pose.lookY,-.58,wicked),lookX:lerp(pose.lookX,-.92,wicked),
    tilt:pose.tilt+turn,lead:mixArm(pose.lead,'up',roll),near:mixArm(pose.near,'surprise',roll)};
  const x=islandX(1110),y=islandY(915),r=(146+58*wet)/actorSize,h=(33+47*wet)/actorSize;
  const surface=new Path2D(),disturb=gate(17.16,19.68,.42);
  {
    for(let i=0;i<148;i++){
      const a=i/148*TAU,d=(3.6*sin(8*a+.25*t)+5*sin(5*a+.78)+2.1*cos(18*a)+disturb*(5+4*cos(a))*sin(13*a+10*t))/actorSize;
      const X=x+(r+d)*cos(a),Y=y+(h+d)*sin(a);
      if(!i)surface.moveTo(X,Y);else surface.lineTo(X,Y)
    }
    surface.closePath()
  }
  save();c.globalAlpha*=wet;
  save(0,4/actorSize);line(surface,'#99545783',10/actorSize);end();
  line(surface,'#e5ac7c',7/actorSize);
  for(let j=0;j<52;j++){
    const a=TAU*seed(j),s=seed(j+14);
    e(x+(r+6/actorSize)*cos(a),y+(h+7/actorSize)*sin(a),(2+6*s)/actorSize,(1+s*2)/actorSize,j%3?'#ffc483':'#c79177')
  }
  path(surface,wash(y-h,y+h,'#39729a','#327caa','#14c8d3','#98ffed'),'#fff8cb',1.9/actorSize);
  save();c.clip(surface);
  for(let i=0;i<18;i++){
    const a=seed(i)*TAU,f=.52+.46*seed(i+2);
    dot(x+cos(a)*r*f,y+sin(a)*h*f,(2+1.4*sin(u*2+i))/actorSize,'#b4ffff8a')
  }
  // Reflection and real face follow the identical neck pivot. The tongue
  // is attached in local head coordinates, even through the second shake.
  const scale=lerp(actorSize,.716,wet)/actorSize;
  const rippleX=(2.8*sin(u*3.1)+16*arch(17.15,18.06)*sin(26*t))/actorSize;
  save(x+rippleX+(p.head[0]-gx-62)*.42,y-13/actorSize,0,scale,-.91*scale);
  c.translate(-p.head[0],-p.head[1]);c.globalAlpha*=.94;
  drawKohaku(c,gx,gy,S,u,face);
  if(tease>0){
    save(...p.head,pose.lean+.017*sin(1.53*u),S);
    save(0,44,face.tilt+.023*sin(2.4*u-.4));c.translate(13,-13);
    save(0,0,.18*sin(8*t),tease);
    path('M-10 -2Q1 2 10 -2Q10 19 1 19Q-8 20 -10 -2Z','#ff6382','#80263d',2.4);
    line('M0 1L0 9','#b13154',1.8);e(-4,12,2,3,'#ffb1b5');end();end();end()
  }
  end();
  e(x,y,r,h,'#4de0ff25');
  for(let i=0;i<10;i++){
    const w=seed(i+6)*.24+.09,f=fract(seed(i+100)+u*.08);
    e(x+r*(2*f-1),y+h*(2*seed(i+64)-1),r*w,1.9/actorSize,'#f3ffff70')
  }
  end();
  if(!disturb)e(x,y,r-6,h-4,null,mint,3/actorSize);
  else{
    save();c.clip(surface);
    for(let j=0;j<3;j++){
      const z=phase(17.14+j*.235,18.97+j*.235);
      if(!z||z===1)continue;
      c.globalAlpha=pow(sin(PI*z),.66);
      const w=387*z/actorSize;
      e(x+189/actorSize,y+17/actorSize,w,w*.205,null,'#ecffff',(4-j*.57)/actorSize);
      e(x+189/actorSize,y+20/actorSize,w,w*.205,null,'#2baac9',2/actorSize)
    }
    end()
  }
  if(env.squall>.01){
    save();c.clip(surface);c.globalAlpha*=env.squall;
    for(let i=0;i<9;i++){
      const f=fract(u*.97+seed(i)),a=i*2.39;
      e(x+.73*r*cos(a),y+.72*h*sin(a),42*f/actorSize,12*f/actorSize,null,'#d7ffff',sin(PI*f)*2/actorSize)
    }
    end()
  }
  for(let i=0;i<7;i++){
    const a=TAU*(i/7+.024*sin(u*.8+i));
    winkLight(x+r*cos(a),y+h*sin(a),(4+7*pow(sin(u*2+i),6))/actorSize)
  }
  end()
}
extra(66,'The Reflection',24,()=>{
  const close=nearCamera(),gx=islandX(964-230*close)-83,gy=islandY(862-19*close);
  const sit=gate(.42,23.86,1.64),wet=gate(.76,22.94,1.64);
  const jump=arch(7.98,8.58),lean=key([0,.1],[2.5,.36],[3.23,.12],[4.01,.36],
    [6.8,.34],[7.89,.44],[8.22,-.13],[8.87,.11],[10.61,.39],[12.72,.44],[13.74,.06],[15.4,.15],[16.4,.42],[20.64,.27],[23.58,.04]);
  const pose={rest:sit,lean,tilt:.11-.33*arch(2.41,3.87)+.28*arch(10.43,12.58)-.23*arch(15.88,16.79),
    lookX:.81+.19*gate(18,19.92,.58),lookY:.98-.88*gate(18,19.91,.54),listen:arch(6.49,8.46)+arch(11.62,13.68)+gate(17.81,19.43,.44)*sin(t*14),
    rustle:.83*jump,bend:-31*jump+14*arch(8.58,9.12),energy:.5*jump,
    near:arm([0,'hip'],[3.71,'hip'],[5.21,'shy'],[7.88,'shy'],[8.26,'surprise'],[10.25,'shy'],[13.01,'hip'],[15.2,'shy'],[22.95,'hip']),
    lead:arm([0,'hang'],[2.12,'point'],[3.47,'hang'],[4.52,'wave'],[5.13,'up'],[5.62,'wave'],[6.28,'hang'],
      [7.95,'hang'],[8.26,'up'],[9.2,'cheek'],[11.53,'point'],[13.84,'hang'],[15.55,'cheek'],[17.45,'wave'],[18.4,'spell'],[20.14,'wave'],[22.93,'hang']),
    mood:pick([0,'curious'],[2.64,'happy'],[5.99,'neutral'],[7.96,'surprised'],[9.87,'annoyed'],[11.49,'curious'],
      [13.16,'surprised'],[14.68,'laugh'],[16.05,'wink'],[16.93,'laugh'],[18.34,'wink'],[19.28,'happy'],[21.07,'wink'],[21.78,'happy'])};
  const p=girl({...pose,measure:true},gx,gy);
  lookingGlass(gx,gy,p,pose,wet);
  girl(pose,gx,gy);
  const sx=islandX(1335)+105-57*ease(15.49,17.69),sy=islandY(902);
  const leanIn=gate(16.29,19.29,.83),touch=[islandX(1299),islandY(932)];
  shade(sx,sy,97);
  sumi(sx,sy,{lookX:-1,lookY:.45+.48*leanIn,walk:gate(15.49,17.69,.55),
    mood:pick([0,'shy'],[4.36,'happy'],[7.83,'surprised'],[9.55,'laugh'],[11.59,'neutral'],[13.32,'laugh'],[16.57,'shy'],[18,'surprised'],[18.74,'happy']),
    tilt:-.3*leanIn-.22*arch(7.26,8.47),squash:.42*leanIn-.66*arch(8.01,8.63),
    wave:gate(4.4,6.43,.44)+gate(20.24,22.42,.51),reachL:take(sx,sy,-1,touch,leanIn)});
  const kx=islandX(1282)-87*close-34*ease(1.8,3.42),ky=islandY(847);
  const peak=96*hop(8.27,8.98)+51*hop(13.13,13.78)+42*hop(18.14,18.74);
  shade(kx,ky,47-.18*peak);
  crab({shadow:false,dance:gate(14.55,16.93,.36),walk:gate(1.8,3.42,.36),wave:gate(5.42,6.74,.39)+gate(20.75,22.62,.49),
    mood:pick([0,'normal'],[4.16,'happy'],[7.67,'surprised'],[10.24,'sly'],[13.04,'surprised'],[13.71,'happy'])},kx,ky-peak);
  shock(p.head[0]+91,p.head[1]-61,7.99);doubt(kx-69,ky-170,9.47);
  splash(...touch,t-17.15,.73);ripple(...touch,17.15,114/actorSize);
  heart(p.head[0]+102,p.head[1]-37,19.6,1.23)
},8.68,3,[[.92,'drop'],[3.28,'bell'],[6.34,'magic'],[7.72,'pop'],[8.27,'hop'],[12.86,'pop'],[13.13,'hop'],[17.91,'splash'],[20.81,'bell']]);


// 67. A slanted wicket. Paint the far stem first and the near stem over
// the ball. A miss thumps the upright, the return goes right between.
function wicket(x,y,height,rock,front){
  if(height<.002)return;
  save(x,y,.42*rock,height*(1+1.12*gate(8.7,21.15,1.33)), height*(1-.15*max(0,rock)));
  if(!front){
    e(0,0,86,22,'#ac694460');
    e(-37,-21,45,13,'#98634463');
  }else e(35,21,49,14,'#90503978');
  const trunk=front?'M36 22Q20 -8 35 -66Q45 -120 9 -139M31 -29Q70 -42 63 -66M36 -82Q68 -93 61 -116':
    'M-41 -20Q-21 -48 -31 -84Q-50 -136 9 -139M-29 -59Q-68 -68 -64 -97M-34 -99Q-74 -106 -70 -131';
  line(trunk,ink,30);line(trunk,front?peach:'#bb3759',22);
  save(-4,-3);line(trunk,front?'#ffb565':'#f7736b',7);end();
  if(front){
    for(const [a,b,r] of [[56,18,14],[14,16,11],[61,-67,6],[59,-118,6],[29,-91,4],[32,-67,6],[24,-11,5]]){
      dot(a,b,r,'#ffd978','#c64646',2.8);dot(a-2,b-2,r*.46,'#fffae7')
    }
    line('M-3 -145L-7 -215',ink,8);line('M-3 -145L-7 -215',gold,4);
    save(-7,-210,.04*sin(u*5)-.18*rock);
    path('M0 0Q27 8 68 -1L47 20L65 35Q25 47 0 38Z','#0aaaba',ink,4.3);
    line('M6 7Q28 14 54 7',mint,4);star(28,24,14,cream);end();
    dot(-7,-217,8,gold,ink,3.8);
    star(4,-138,23,ink,.5);star(4,-138,17,cream,.5)
  }
  end()
}
function pearl(x,y,s,turn,flat){
  if(s<.004)return;
  save(x,y,0,s*(1+.14*flat),s*(1-.15*flat));
  glow(0,0,73,'#ffd06e',.69);
  const gleam=c.createRadialGradient(-13,-14,2,-6,-5,37);
  for(const [p,col] of [[0,'#fff'],[.36,'#fffbd1'],[.67,'#ffa6d7'],[.84,'#bd73c3'],[1,'#6cebe9']])gleam.addColorStop(p,col);
  dot(0,0,38,'#79efff','#111d57',13);
  dot(0,0,29,gleam,'#196cd8',3);
  line('M-23 13Q-9 31 16 21','#fff4ec',3.3);
  e(-13,-16,11,6,'#fff',null,0,-.51);dot(-23,-4,4,'#fff');
  save(0,0,turn);star(15,-9,10,'#fffaf6');dot(24,2,2.4,'#eefaff');end();end()
}
extra(67,'The Runaway Pearl',23,()=>{
  const close=nearCamera(),y=islandY(850),x=islandX(1055);
  const gx=islandX(489-59*close),gy=y-17,base=islandX(715),target=islandX(1498);
  const hit=4.18,second=10.08,catchAt=12.4,release=15.37,returnAt=17.88;
  const drawBack=arch(3.21,hit)+arch(8.42,second),strike=arch(hit,4.89)+arch(second,10.71);
  const slide=gate(returnAt,19.71,.56),recover=ease(19.09,21.13);
  const kx=base-48*drawBack+27*strike-101*(ease(returnAt,18.86)-recover);
  const ky=y+8-55*hop(7.21,7.88)-71*hop(18.01,18.67);
  const bob=gate(12.4,13.87,.46),pull=arch(14.03,release),push=arch(release,16.22);
  const sx=target+42*bob+37*pull-62*push,sy=y-8;
  const kick=gate(3.94,4.61,.12)+gate(9.48,10.1,.19);
  const catcher=gate(11.16,16.14,.66),snag=gate(17.16,21.31,.61);
  const ready=[base+103,y-28],post=[x-6,y-28],lift=[target-55,y-205];
  const endShot=[base,y+8-136],grip=[kx,ky-136-32*arch(18.04,18.72)];
  const held=[sx-55+57*bob+52*pull,sy-197+45*bob+31*pull-23*push];
  let p=ready;
  if(win(hit,5.63))p=blendPoint(ready,post,1-(1-phase(hit,5.63))**1.8);
  if(win(5.63,7.33))p=blendPoint(post,ready,1-(1-phase(5.63,7.33))**2.15);
  if(win(second,catchAt)){
    p=blendPoint(ready,lift,phase(second,catchAt));
    p[1]-=(203/actorSize+95)*hop(second,catchAt)
  }
  if(win(catchAt,release))p=held;
  if(win(release,returnAt)){
    const q=phase(release,returnAt),z=phase(release,16.46),r=phase(17.17,returnAt);
    p=blendPoint(lift,endShot,q);
    p[1]=ready[1]-(ready[1]-lift[1])*(1-z*z)-(ready[1]-endShot[1])*r*(2-r)
      -32*hop(16.46,17.17)
  }
  if(t>=returnAt){
    const lower=ease(20.37,21.4);
    p=blendPoint(grip,ready,lower);p[1]-=54*hop(20.37,21.4)
  }
  const moving=gate(4.14,7.54,.21)+gate(second,catchAt,.16)+gate(release,returnAt,.13);
  const high=clamp((y-p[1]-31)/(186/actorSize)),stand=gate(8.44,14.31,1.05);
  const g=girl({rest:gate(.36,22.94,1.33)*(1-stand),lean:.15+.21*drawBack-.23*strike-.24*slide,
    lookY:.91-1.6*high,lookX:.94,listen:arch(5.67,7.38)+arch(12.22,13.35),tilt:-.18*high+.18*arch(7.13,8.35),
    near:arm([0,'hip'],[4.13,'shy'],[6.28,'hip'],[10.23,'back'],[12.27,'shy'],[15.51,'hip'],[17.61,'surprise'],[19.1,'shy'],[22.62,'hip']),
    lead:arm([0,'hang'],[1.53,'point'],[3.29,'fist'],[4.45,'throw'],[5.72,'hang'],[7.06,'cheek'],[8.9,'fist'],[10.44,'raise'],
      [11.77,'shade'],[13.56,'wave'],[14.91,'spell'],[16.63,'point'],[17.92,'raise'],[19.3,'wave'],[22.61,'hang']),
    mood:pick([0,'curious'],[2.26,'happy'],[5.64,'surprised'],[7.08,'curious'],[8.36,'smug'],[10.37,'surprised'],[12.78,'happy'],
      [15.36,'curious'],[17.91,'surprised'],[18.84,'laugh'],[21.32,'happy'])},gx,gy);
  const caught=win(catchAt,release)?p:held;
  shade(sx,sy,97);
  sumi(sx,sy,{lookX:-1+.55*bob,lookY:.59-1.43*high-1.07*catcher,
    squash:.82*bob+.6*pull-.81*push-.4*arch(11.23,12.41),
    tilt:.25*bob+.32*pull-.41*push-.26*arch(5.7,6.65),
    reachL:take(sx,sy,-1,[caught[0]-29,caught[1]+4],catcher),
    reachR:take(sx,sy,1,[caught[0]+30,caught[1]+6],catcher),
    wave:gate(2,3.53,.45)+gate(18.69,21.39,.51),
    mood:pick([0,'happy'],[5.67,'surprised'],[6.46,'shy'],[10.37,'surprised'],[13.19,'happy'],[14.04,'shy'],[15.39,'surprised'],[17.58,'happy'],[18.48,'laugh'],[21.3,'happy'])});
  shade(kx,y+8,58-(y+8-ky)*.24);
  crab({shadow:false,direction:1,walk:drawBack+slide+gate(19.09,21.13,.46),pinch:{1:kick},scoop:gate(8.43,11.38,.49),swingClaw:[key([8.43,43],[9.46,21],[9.78,34],[10.07,73],[10.33,91],[10.63,76],[11.3,44]),key([8.43,-34],[9.46,-63],[9.79,-20],[10.04,-12],[10.29,-86],[10.58,-93],[11.36,-34])],
    dance:gate(21.28,22.83,.47),wave:gate(1.48,2.78,.41),lift:gate(11.53,13.97,.63),
    grip:{x:26,y:(grip[1]+24-ky)/B,amount:snag},
    mood:pick([0,'normal'],[2.39,'sly'],[5.67,'surprised'],[6.73,'sad'],[8.31,'angry'],[10.11,'happy'],[12.32,'surprised'],
      [14.1,'sly'],[16.21,'surprised'],[18.94,'happy'])},kx,ky);
  const h=gate(.01,22.97,.66),rock=arch(5.48,5.94)-.63*arch(5.94,6.32)+.28*arch(6.32,6.69);
  wicket(x,y,h,rock,false);
  const size=gate(.41,22.72,.45);
  shade(p[0],y+3,(37+10*high)*size,.22-.17*high);
  if(moving>.05){
    const speed=win(5.63,7.33)||win(release,returnAt)?1:-1;
    save(...p,0,speed,1);c.globalAlpha*=moving*.7;
    line('M46 1H146M58 -15H97M48 13H114','#fffcec',5);end()
  }
  pearl(...p,size,(p[0]-base)/32,arch(5.61,5.93)+bob+hop(16.41,16.61)+hop(17.11,17.34));
  wicket(x,y,h,rock,true);
  shock(x-49,y-111,5.62,-1);shock(g.head[0]+79,g.head[1]-42,10.24);
  doubt(kx+81,ky-140,6.4);shock(sx+77,sy-156,12.31);
  for(const [a,b] of [[hit,ready],[5.63,post],[second,ready],[catchAt,lift],[release,lift],[returnAt,endShot]])burst(...b,t-a,83);
  for(const a of [16.46,17.17])ripple(lerp(lift[0],endShot[0],(a-release)/(returnAt-release)),y+5,a,64);
  winkLight(x-7,y-215,47*arch(16.67,17.85),gold);heart(kx+107,ky-132,19.48,1.23)
},12.58,1,[[.59,'pop'],[4.18,'hop'],[5.63,'pop'],[7.21,'hop'],[10.08,'hop'],[12.4,'drop'],[15.37,'pop'],[16.46,'drop'],[16.72,'bell'],[17.88,'hop'],[21.4,'drop']]);


// 68. Each feather crown folds into its own little chimney. There are two
// travelling contractions, then Kani lets them take the lead in the game.
const crowns=[
  ['#543980','#9362df','#ffabef','#fff7a4'],
  ['#135975','#05b8b2','#8ef482','#fff7ac'],
  ['#952755','#fd5c51','#ffa04e','#fff3b2']
];
function featherFan(x,y,s,i,opening,sway,nod){
  if(s<.003)return;
  const [outline,mid,tip,edge]=crowns[i%3];
  save(x,y,0,s);
  const height=[154,103,127,99,148,114][i],wobble=.068*sin(u*3.1+i)+.12*sin(2.4*u+i*3);
  const bend=(wobble+.49*sway)*opening;
  shade(0,0,49,.16);
  path('M-34 -4Q-14 -14 5 -11Q37 -13 44 2Q17 12 -23 7Z','#e7a458','#a45940',3.3);
  path('M-18 1L-22 -26H20L16 -2Q1 8 -18 1Z',wash(-26,4,'#c4676c','#ffbe76','#ffeab7'),ink,3.8);
  line('M-14 -7Q-4 -1 12 -8M-16 -14Q1 -7 17 -16','#c46a5a',3);
  e(-2,-27,25,10,outline,ink,3);e(-2,-27,18,6,ink);
  if(opening>.012){
    save(0,-29,bend);
    const length=opening*(height-32-14*nod);
    const stalk='M0 0Q'+(-17*sin(bend)*opening)+' '+(-length*.56)+' 0 '+(-length);
    line(stalk,outline,14);line(stalk,'#68eaa6',8);
    save(0,-length,.14*nod+.5*bend,opening*(1+.11*nod),opening*(1-.18*nod));
    // Iridescent fibres spring out in pairs before the centre unrolls.
    for(let n=-5;n<=5;n++){
      const scale=1-.054*abs(n)+.055*sin(4*u+i+n);
      save(0,0,(.224*opening+.055)*n+.026*sin(4*u+i+n),scale);
      path('M0 4Q-2 -10 -10 -36Q-19 -67 -1 -77Q18 -76 9 -39L4 -16Z',
        wash(-73,-13,edge,tip,mid),outline,2.9);
      line('M1 -10Q-9 -44 -1 -66M-4 -38L4 -50M-3 -52L-8 -59',edge,2.35);
      e(0,-70,3.9,5.1,'#fffae7');end()
    }
    for(let n=-3;n<=3;n++){
      save(0,0,n*.47);
      path('M0 4Q-14 -17 -7 -35Q6 -50 7 -32Q11 -20 0 4',mid,outline,3);
      dot(-1,-33,4,edge);end()
    }
    e(0,-6,16,12,tip,outline,3.5);star(-1,-7,11,edge,.24);end();end()
  }
  path('M-27 -30Q-3 -19 25 -31Q28 -19 10 -16Q-24 -12 -27 -30Z','#ffd29a',ink,3);
  line('M-18 -25Q-8 -21 8 -23',cream,3.5);
  for(const [a,b,r] of [[-29,-3,8],[23,1,6],[3,4,7]])dot(a,b,r,tip,outline,2.5);
  end()
}
function burrow(x,y,q,behind){
  if(q<.001)return;
  save(x,y,0,q);
  if(behind){
    e(0,0,104,23,'#d58851');e(0,-3,84,17,'#a65040');e(-3,-2,67,13,'#6f373e')
  }else{
    path('M-104 4Q-97 -10 -84 -9Q-67 -15 -63 -1Q-43 12 3 10Q54 14 71 -5Q89 -16 104 3Q84 25 0 24Q-83 22 -104 4',
      wash(-12,23,'#fff6b8','#ffca75','#ec9655'),'#bf5540',3);
    for(let i=0;i<16;i++){
      const dx=214*seed(i+12)-107;
      e(dx,18*(1-(dx/123)**2)+seed(i+8)*12,3+6*seed(i),3,i%2?'#ffedab':'#be6c46')
    }
  }
  end()
}
extra(68,'The Shy Flowers',22,()=>{
  const close=nearCamera(),x=islandX(900+210*close),y=islandY(884);
  const spread=132+12/actorSize-7*close;
  const first=islandX(480),last=x-3*spread-191;
  const gx=lerp(first,last,sandStep(t,3.98,5.91)),gy=y-39;
  const start=islandX(1430+344*close),right=x+3*spread;
  const approach=gate(.59,6.11,1.58),sx=lerp(start,right+145,approach),sy=y-31;
  const touch=gate(2.43,4.27,.62),flinch=hop(3.83,4.54);
  const bow=arch(6.41,8.64),crouch=gate(5.76,21.88,1.26);
  const hide=gate(9.42,14.68,1.06),pit=gate(9.15,15.77,.68);
  const sway=gate(14.03,20.36,1.04);
  const stone=gate(.51,22,1.18);
  if(stone>0){
    save(last-18,gy+4,0,stone);
    e(0,0,149,25,'#4e9ba780','#cdffff',4);
    path('M-118 -4Q-81 -45 -25 -29Q57 -48 104 -14L129 7Q63 30 -86 20L-114 10Z','#9b6b62','#673953',5);
    path('M-110 -4Q-78 -33 -30 -25Q50 -44 100 -13Q81 5 -51 7Z','#f3c491');
    for(let i=0;i<2;i++){const f=fract(.7*t+i*.5);e(0,7,125+52*f,20+15*f,null,'#f3ffff99',3*(1-f))}
    end()
  }
  const g=girl({rest:crouch,walk:gate(3.98,5.91,.37)*clamp((last-first)/242),step:(gx-first)*PI/134,
    lean:.1+.36*bow+.15*arch(10.43,12.88)-.14*arch(8.13,8.89)+.068*sway*sin(4*t),
    lookY:.8,lookX:.94,listen:arch(4.17,5.62)+arch(9.95,12.05),tilt:-.24*arch(4.64,6.19)+.13*bow+.16*sway*sin(4*t-.33),
    rustle:.91*hop(7.46,8.36),energy:.46*hop(7.39,8.32),
    near:arm([0,'hip'],[4.54,'shy'],[6.1,'hip'],[8.51,'surprise'],[10.31,'shy'],[16.33,'hip'],[18.12,'shy'],[21.56,'hip']),
    lead:arm([0,'hang'],[2.26,'point'],[4.15,'cheek'],[5.93,'hang'],[7.06,'point'],[7.81,'spell'],[8.38,'up'],
      [9.18,'shy'],[11,'cheek'],[13.39,'spell'],[15.6,'wave'],[16.38,'up'],[17.45,'wave'],[18.25,'up'],[19.3,'spell'],[21.95,'hang']),
    mood:pick([0,'curious'],[1.93,'happy'],[3.86,'surprised'],[4.92,'curious'],[6.82,'happy'],[8.18,'surprised'],[8.94,'sad'],
      [10.26,'curious'],[12.92,'happy'],[14.23,'surprised'],[14.98,'laugh'],[16.44,'wink'],[17.17,'happy'])},gx,gy);
  shade(sx,sy,97-flinch*29);
  const syAir=sy-61*flinch;
  sumi(sx,syAir,{lookX:-1,lookY:.27-.95*approach,tilt:-.29*approach+.43*flinch+.16*sway*sin(4*t-1.6),
    squash:.42*arch(2.43,3.8)-.46*flinch+.57*arch(4.54,4.95)-.48*arch(13.45,14.67),
    walk:gate(.59,2.17,.37)+gate(4.53,6.11,.41),wave:gate(14.81,19.86,.65),
    reachL:take(sx,syAir,-1,[right+39,y-163],touch),
    mood:pick([0,'shy'],[1.76,'happy'],[3.77,'surprised'],[4.65,'sad'],[6.47,'shy'],[7.47,'happy'],[8.51,'surprised'],
      [10.19,'shy'],[13.49,'happy'],[14.34,'laugh'],[18,'happy'],[20.25,'shy'])});
  for(let i=0;i<6;i++){
    const dx=i<3?i-3:i-2;
    const keep=(i===1||i===4),stay=keep?ease(19.39,21.64):0;
    const fx=lerp(x+dx*spread+[0,19,-9,4,-21,0][i],islandX(i===1?754:1012),stay);
    const fy=lerp(y+[-50,15,51,21,-73,-32][i],islandY(i===1?869:862),stay);
    const vanish=3.73+.129*(5-i),again=8.09+.127*i;
    const unfurl=10.63+abs(dx)*.46+(dx>0?.23:0);
    const f=ease(.31+i*.179,1.34+i*.179)-ease(vanish,vanish+.24)
      +ease(5.36+.14*i,6.66+.14*i)-ease(again,again+.25)
      +ease(unfurl,unfurl+1.26)-(keep?.21:1)*ease(19.22+abs(dx)*.33,20.52+abs(dx)*.33);
    const wink=arch(13.93+.092*i,14.63+.092*i);
    const nod=arch(15+.14*i,15.88+.14*i)+arch(17.79-.14*i,18.48-.14*i);
    const dance=sway*sin(4*t-1.14*i);
    const opening=keep?lerp(ease(.02,.43),.157/actorSize,stay):gate(.02,21.97,.41);
    if(opening>.01){
      save(fx,fy,-.17*sin(i*3),opening*(1-stay));
      path('M-65 -1L-48 -11L-8 -8L21 -25L66 -8L39 4L-24 8Z','#926156','#6c4444',3);
      line('M-59 -1L-12 0L17 -10L38 -7','#3b3b54',6);end()
    }
    featherFan(fx,fy,opening,i,f-.31*wink,dance,nod);
    const flash=arch(unfurl+.71,unfurl+1.71)+arch(17.15+.18*i,18.41+.18*i);
    winkLight(fx-55,fy-174,26*flash,crowns[i%3][2]);
    for(const a of [vanish,again])splash(fx,fy-21,t-a,.43)
  }
  const jump=60*hop(4.22,4.89)+42*hop(8.38,8.98)+144*hop(14.35,15.52);
  const peek=arch(11.04,11.86)+arch(12.49,13.49);
  const ky=y+hide*(96-43*peek)-jump;
  burrow(x,y,pit,true);
  shade(x,y,52*(1-pit)*(1-.003*jump));
  save(x,y);
  c.beginPath();c.rect(-160,-345,320,354);c.clip();c.translate(-x,-y);
  crab({shadow:false,direction:t<8.51?1:-1,wave:gate(1.43,3.13,.52)+gate(6.63,7.99,.41),
    walk:gate(9.37,10.73,.41),lift:gate(13.79,15.63,.43),dance:gate(15.63,19.51,.64)+.93*hop(14.52,15.48),
    mood:pick([0,'normal'],[2.1,'happy'],[4.21,'surprised'],[6.12,'happy'],[8.41,'surprised'],[9.03,'sly'],[10.44,'normal'],[13.71,'happy'])},x,ky);
  end();
  burrow(x,y,pit,false);
  for(const start of [11.32,12.77]){
    const f=phase(start,start+.86);
    if(!f||f===1)continue;
    save(x,y);c.globalAlpha*=sin(f*PI);
    e(0,0,66+85*f,12+18*f,null,'#24769d',9*(1-f));
    e(0,-4,66+85*f,12+18*f,null,'#ffffcd',7*(1-f));end()
  }
  for(const age of [9.64,10.01,14.31,14.67]){
    const q=phase(age,age+.6);
    if(!q||q===1)continue;
    for(let i=0;i<12;i++){
      const dx=(i%2?-1:1)*(49+q*(33+68*seed(i)));
      dot(x+dx,y-q*(1-q)*(140+189*seed(i+9)),(1-q)*(4+8*seed(i+5)),'#ffdf92','#b57444',1.8)
    }
  }
  shock(sx+73,syAir-140,3.78);shock(g.head[0]+78,g.head[1]-31,8.19);
  doubt(x+63,y-148,8.86);heart(x,y-151,15.05,1.58);heart(sx-55,sy-194,17.66)
},15.74,2,[[.68,'drop'],[3.73,'pop'],[4.22,'hop'],[5.87,'bell'],[8.09,'pop'],[9.61,'hop'],[11.51,'drop'],[12.55,'magic'],[14.68,'hop'],[17.43,'bell']]);


// 69. Three paper vanes like the old pinwheel, and one pearly scallop.
// The centre of the scallop is the same point during the leap and the spin.
const millRest=PI*.25;
function scallop(x,y,a,s){
  if(s<.003)return;
  save(x,y,a,s);
  const shape='M31 0Q15 -11 8 -27Q4 -38 -8 -33Q-26 -34 -27 -22Q-42 -19 -36 -5Q-44 7 -33 15Q-34 25 -21 27Q-13 39 1 32Q8 31 12 23Q15 12 31 0Z';
  path(shape,wash(-32,32,'#fffebd','#fdaadc','#cc96f4','#74f3f5'),ink,4.7);
  line(shape,'#fffaac',6.2);
  for(const [a,b] of [[-8,-31],[-25,-22],[-35,-5],[-31,14],[-20,26],[0,30]]){
    const d='M21 0Q0 '+(b*.36)+' '+a+' '+b;
    line(d,'#be5593',4.4);line(d,cream,2.1)
  }
  path('M17 -10L31 -9L32 10L18 11L13 5L12 -4Z',gold,ink,3.8);
  dot(22,0,4.1,cream);star(-16,-11,11,cream,.19);end()
}
function seaMill(x,y,tilt,turn,s,fixed,spin){
  if(s<.002)return;
  save(x,y,tilt,s);
  line('M0 0L0 -211',ink,15);line('M0 0L0 -211','#c86534',10);
  line('M-2 -4L-2 -200','#ffdb71',4);
  for(const n of [-47,-97,-134,-169])line('M-5 '+n+'h10',ink,3.8);
  save(0,-204,turn);
  if(spin>.001){
    save();c.globalAlpha*=.25*spin;
    dot(0,0,92,cream);
    for(let i=0;i<3;i++){c.rotate(TAU/3);line('M-86 4Q-88 -41 -46 -71',cream,8)}
    end()
  }
  for(const [a,b,f] of [['#ffa485','#fc4043','#a7285d'],['#7ffbfe','#04c8dd','#3462ae'],['#ffed70','#ffac18','#d65731']]){
    path('M0 0L-67 -64L-2 -64Q24 -63 6 2Z',wash(-63,4,a,b),ink,4);
    path('M-6 -5Q-22 -41 -67 -64L-27 -64Q-5 -54 -6 -5',f);
    line('M-56 -60Q-31 -53 -21 -34M-16 -58H-4Q10 -53 6 -39',cream,3.1);
    dot(-10,-49,4.5,cream);dot(-8,-36,2.8,cream);
    c.rotate(PI/2)
  }
  path('M0 0L-21 -23L-12 -20L-9 -29L0 -24L7 -28Q14 -16 3 2Z','#fa7498',ink,3.2);
  if(fixed)scallop(-39,-39,PI/4,1);
  else if(win(5.1,11.74)){
    save();c.globalAlpha*=gate(5.1,11.74,.47)*(.85+.15*sin(4*t));
    c.setLineDash([12,9]);line('M-16 -21L-71 -68L-4 -68L4 -28',ink,12);line('M-16 -21L-71 -68L-4 -68L4 -28',cream,7.8);end()
  }
  dot(0,0,18,ink);dot(0,0,14,wash(-14,14,'#fffede',gold,'#f68035'));
  dot(0,0,7,'#c4164a',ink,2.5);dot(-4,-6,3.4,cream);end();
  if(spin>.001){
    save(0,-204,turn*.34);
    c.globalAlpha*=spin;
    for(let i=0;i<3;i++){c.rotate(TAU/3);line('M-104 6Q-116 -52 -55 -91M-117 1Q-121 -33 -107 -53',cream,5)}
    end()
  }
  path('M-39 6Q-38 -11 -17 -12Q-12 -24 7 -20Q22 -28 32 -9Q44 -9 45 4Q2 12 -39 6Z',
    wash(-20,6,'#ffeabd','#ffb77a','#bc6257'),ink,3.8);
  line('M-28 -5Q-15 -13 -3 -9M6 -14Q20 -23 27 -8',cream,3.4);end()
}
// The new object can be drawn by the reef background after the episode.
globalThis.drawShyFans=(ctx,time)=>{
  const old=c,clock=u;c=ctx;u=time;
  try{
    featherFan(754,869,.157,1,.79,0,0);
    featherFan(1012,862,.157,4,.79,0,0)
  }finally{c=old;u=clock}
};
globalThis.drawReefMill=(ctx,x,y)=>{
  const old=c;c=ctx;
  try{seaMill(x,y,0,millRest,.292,true,0)}finally{c=old}
};
extra(69,'The Broken Pinwheel',25,()=>{
  const close=nearCamera(),base=islandX(818+220*close),ground=islandY(858);
  const pickup=ease(2.94,4.36),carry=gate(16.92,21.73,.57),trip=sandStep(t,17.16,21.37);
  const step=(islandX(1496)-base)*trip/61;
  const x=lerp(base,islandX(1496),trip),y=lerp(ground,islandY(785),trip)-carry*(42+6*sin(3*step));
  const size=lerp(1,.292/actorSize,ease(20.36,21.43));
  const tilt=-1.05*(1-pickup)+.097*arch(4.36,4.94)-.05*arch(4.94,5.34)+.046*carry*sin(step);
  const blow=hop(5.41,6.37),breeze=gate(13.45,15.77,.54)+gate(15.68,17.33,.55);
  const turn=millRest+.74*arch(5.42,6.37)-.32*arch(6.37,6.93)+.16*arch(6.93,7.44)
    +TAU*(2*sandStep(t,13.43,15.82,.36)+sandStep(t,15.66,17.31,.27)+1.4*trip+.6*ease(21.37,22.94));
  const gx0=islandX(497-49*close),gx=lerp(gx0,islandX(1256)-300,sandStep(t,17.09,21.88));
  const gy=lerp(ground-8,islandY(834),sandStep(t,17.09,21.88));
  const stroll=gate(17.09,21.88,.59),offer=arch(13.09,14.61);
  const pose=girl({walk:stroll,step:(gx-gx0)*PI/134,lean:.074+.18*stroll+.25*offer-.11*arch(11.37,12.12),
    rest:gate(.83,16.7,1.53),listen:arch(4.44,6.11)+arch(7.54,8.78),
    lookX:.87,lookY:.75-.64*gate(4.17,16.53,.81),tilt:.23*arch(6.53,7.81)-.14*arch(10.73,11.86)+.08*sin(u*2),
    wind:.26+.72*breeze,energy:.4*stroll,rustle:.75*breeze,
    lead:arm([0,'hang'],[1.47,'point'],[3.29,'shy'],[5.22,'cheek'],[7.81,'hang'],[9.38,'point'],[10.86,'lift'],[11.53,'up'],
      [12.56,'fist'],[13.13,'back'],[13.8,'throw'],[15.33,'wave'],[16.65,'hang'],[22.38,'wave'],[23.18,'lift'],[24.69,'hang']),
    near:arm([0,'hip'],[4.28,'shy'],[6.22,'hip'],[8.32,'shy'],[11.73,'surprise'],[12.71,'hip'],[13.61,'back'],[15.8,'hip'],[22.41,'shy'],[24.57,'hip']),
    mood:pick([0,'curious'],[2.26,'sad'],[4.5,'happy'],[6.96,'curious'],[8.86,'smug'],[11.27,'surprised'],
      [12.51,'happy'],[13.54,'wink'],[14.01,'laugh'],[16.08,'happy'],[19.1,'curious'],[21.56,'happy'])},gx,gy);
  const approach=sandStep(t,.38,2.67),set=ease(20.46,21.58);
  const sx=lerp(islandX(1197+200*close),x+156,approach)-24*set;
  const sy=lerp(ground-13,islandY(811),trip);
  const grab=gate(2.27,22.36,.71);
  const touch=[x+size*sin(tilt)*64,y-size*cos(tilt)*64];
  shade(sx,sy,97);
  const air=arch(5.36,6.37);
  sumi(sx,sy,{lookX:-1,lookY:.57-.93*pickup+.5*set,
    walk:gate(.38,2.67,.43)+gate(17.16,21.37,.56),wave:gate(14.03,16.42,.51)+gate(22.73,24.66,.53),
    tilt:-.29*arch(2.13,3.71)-.22*air-.17*arch(20.66,21.93)+.18*carry,
    squash:.58*arch(2.38,3.34)-.49*arch(3.43,4.69)-.66*air+.53*arch(6.39,7.43)+.28*arch(20.72,21.98),
    reachL:take(sx,sy,-1,touch,grab),
    mood:pick([0,'shy'],[2.33,'sad'],[4.31,'happy'],[5.24,'neutral'],[6.59,'sad'],[8.7,'shy'],[11.2,'surprised'],
      [12.06,'happy'],[14.01,'laugh'],[16.2,'happy'],[21.5,'shy'],[22.81,'happy'])});
  if(blow>0){
    save(sx-65,sy-106,.71,blow);
    line('M-12 0H-105Q-142 -5 -131 -24Q-119 -36 -112 -23M-32 -14H-96M-48 12H-91',cream,5);end()
  }
  const jump=hop(10.91,12.09),join=11.5,distance=39*sqrt(2);
  const walked=sandStep(t,7.26,8.61),trail=sandStep(t,16.96,21.81);
  const kx0=lerp(base-354,base-201,walked);
  const kx=lerp(kx0+(201-distance)*(ease(10.91,join)-ease(join,12.09)),islandX(1496)-145,trail);
  const ky=lerp(ground+5,islandY(821),trail)-73*jump-46*hop(13.42,14.12)-42*hop(21.72,22.23);
  const hoist=ease(8.67,9.54),hold=gate(8.31,11.95,.43);
  const shell=[base-201+(201-distance)*ease(10.91,join),ground-26-105*hoist-73*jump];
  const grabY=lerp(-17,-114,hoist);
  shade(kx,lerp(ground+5,islandY(821),trail),50-19*jump);
  crab({direction:1,shadow:false,walk:gate(7.26,8.61,.39)+gate(16.96,21.81,.42),
    lift:hold,grip:{x:24,y:grabY/B,amount:hold},dance:gate(14.18,16.37,.44)+gate(22.01,24.02,.52),
    wave:gate(1.47,2.87,.49)+gate(6.29,7.41,.4),
    mood:pick([0,'normal'],[3.07,'sad'],[4.33,'happy'],[5.41,'surprised'],[7.19,'sly'],[10.11,'angry'],
      [11.53,'happy'],[13.35,'surprised'],[14.06,'happy'])},kx,ky);
  const inView=ease(.01,.58);
  save();c.globalAlpha*=inView;
  shade(x,lerp(ground,islandY(785),trip),size*58,.17-.09*carry);
  seaMill(x,y,tilt,turn,size,t>=join,breeze+.4*carry);
  end();
  if(t<join){
    const reveal=ease(7.13,7.84);
    shade(base-201,ground,42*reveal*(1-hoist));
    glow(...shell,94,'#ffb9cf',.52*reveal);
    scallop(...shell,-.68*(1-hoist)+.07*sin(8*t)*gate(9.42,11.39,.31),reveal)
  }
  if(breeze>.001){
    const [a,b]=pose.lead;
    for(let n=0;n<12;n++){
      const q=fract(.86*(t-13.45)+seed(22+n)),dx=lerp(a,x+94,q),dy=lerp(b,y-194,q)+42*sin(6*q+n);
      save(dx,dy,-.32+sin(7*q+n)*.26);
      c.globalAlpha*=breeze*sin(PI*q);
      line('M-68 1Q-35 -7 0 0','#fffde8',5);
      if(n%3===0)star(8,0,14,cream,3*t);
      end()
    }
  }
  doubt(sx+50,sy-217,6.63);
  winkLight(base-210,ground-56,31*arch(7.53,8.61),gold);
  burst(base-distance,ground-204,t-join,121);
  shock(pose.head[0]+87,pose.head[1]-56,11.44);shock(sx+77,sy-163,13.65);
  heart(sx-71,sy-177,22.15,1.3);
  winkLight(x,y-size*204,47*arch(21.57,22.77),gold)
},14.49,2,[[2.91,'hop'],[4.35,'drop'],[5.41,'hop'],[6.46,'pop'],[7.45,'bell'],[9.46,'drop'],[10.91,'hop'],[11.5,'magic'],[13.65,'bell'],[16.47,'hop'],[21.43,'drop'],[22.17,'bell']]);


// 70. One tiny fish, one tremendous fright. Kani and Sumi improvise a
// stretcher from a ribbon of kelp. Load, sag and both grips are linked.
function puffer(x,y,inflate,tilt,face,crush,turn=1){
  const r=37+74*inflate,w=55+56*inflate;
  const shy=face==='shy',joy=face==='happy',blink=face==='wink';
  save(x,y,tilt,1+.14*crush,1-.16*crush);
  const stroke='#683047';
  save((-w+4)*turn,0,.26*sin(11*u),turn*(.87+.34*inflate),.7+.4*inflate);
  path('M7 0Q-12 -19 -28 -27Q-47 -30 -38 -3Q-50 26 -31 26Q-11 20 7 0Z',
    wash(-24,23,'#ffe962','#ff9e38','#ed6441'),stroke,4.7);
  line('M-7 -2L-30 -15M-7 1L-32 6M-7 4L-26 14','#ffc552',3.3);end();
  if(inflate>.03){
    for(let i=0;i<17;i++){
      const a=i/17*TAU;
      save((w-6)*sin(a),-(r-6)*cos(a),a,inflate);
      path('M-14 3Q-3 -19 0 -21Q5 -23 14 4Z',i%3?'#ffc348':'#fff496',stroke,3.8);end()
    }
  }
  save(0,0,0,w/100,r/100);
  dot(0,0,100,wash(-100,100,'#ffee83','#ffbf36','#ff9247','#dc543b'),stroke,7-2*inflate);
  path('M-88 38Q-66 53 -28 30Q25 6 91 33Q68 98 2 97Q-58 96 -88 38Z',wash(23,97,'#fff8c6','#ffe9b8','#ffb77a'));
  line('M-85 42Q-62 56 -26 33Q34 10 87 36',cream,5.5);
  for(const [a,b,size] of [[-69,-40,12],[-45,-67,9],[-14,-78,8],[21,-72,9],[51,-59,7],[-78,-12,7],[-76,15,5]]){
    dot(a,b,size,'#db6745');dot(a-2,b-2,size*.65,'#fe9852')
  }
  e(-31,-83,18,6,'#fffbc5',null,0,-.31);dot(-54,-69,5,'#fffbc5');
  for(const side of [-1,1]){
    save(16*turn+side*35,-12,.05*side,1-.17*max(0,side*turn),1);
    if(joy||blink&&side<0){
      line('M-15 3Q0 -18 15 3',stroke,8)
    }else{
      e(0,0,20,25,cream,ink,5);
      const px=turn*(shy?-2:4),py=shy?-4:1;
      e(px,py,shy?10:13,shy?14:18,'#3f2642');e(px,py+8,8,6,'#a4527d');
      dot(px-4,py-6,5.3,'#fff');dot(px+4,py,2.4,'#fff6b8')
    }
    if(shy)line(side===1?'M-10 -38Q-4 -28 12 -30':'M-12 -30Q4 -28 10 -38',stroke,4.7);
    e(side*14,27,15,8.4,'#ff746d');e(side*12-3,24,6,2.5,'#ffe1a0');
    end()
  }
  save(19*turn,21,.05*sin(6*u));
  if(joy||blink){
    path('M-16 -5Q0 3 16 -5Q15 13 0 15Q-14 13 -16 -5Z','#6d2142',stroke,3);
    path('M-9 10Q0 0 10 9Q2 16 -9 10Z','#ff898a')
  }else{
    e(0,0,shy?15:11,shy?14:10,'#ff9b67',stroke,4);
    e(0,0,shy?8:5,shy?9:5,ink);e(-6,-8,5,2,'#fff7b2')
  }
  end();
  save(-64*turn,22,turn*(-.32+.41*sin(11*u)),turn,1);
  path('M6 -3Q-13 -21 -33 -7Q-45 5 -34 22Q-27 39 -5 19Q3 10 6 -3Z',
    wash(-11,21,'#ffe58d','#ffae3d','#ec6854'),stroke,4);
  line('M-3 3L-30 4M-5 10L-27 17',cream,2.8);end();
  end();end()
}
function seaSilk(x,y,half,sag,reveal){
  if(reveal<.001)return;
  save(x,y);
  c.beginPath();c.rect(-half-34,-155,(2*half+68)*reveal,343);c.clip();
  const left=-half;
  const band='M'+left+' 0Q0 '+(sag*2)+' '+half+' 0';
  line(band,ink,28);line(band,'#128d82',21);
  save(0,-5);line(band,'#8bec88',8);end();
  save(0,3);line(band,'#43bb83',5);end();
  for(let i=0;i<13;i++){
    const q=(i+1)/14;
    save(lerp(left,half,q),4*q*(1-q)*sag,atan2(sag*(1-2*q),half));
    line('M-4 -6L4 5','#ffe987',3);end()
  }
  for(const side of [-1,1]){
    save(side*half,0,.21*sin(t*4+side),side,1);
    path('M-5 1Q-19 -31 -7 -50Q9 -44 5 -8Q11 -34 28 -28Q31 -8 2 5Z',
      wash(-50,8,'#e0ff7a','#4bdd84','#08887a'),ink,3.5);
    line('M-5 -39Q1 -29 -2 -1M18 -20L2 1','#fffcb9',2.6);
    dot(0,0,12,'#ffbc53',ink,3.8);dot(-4,-5,4,cream);end()
  }
  end()
}
function thankYou(x,y,start,big){
  const q=phase(start,start+2.67);
  if(!q||q===1)return;
  const r=(big?56:33)*gate(start,start+2.67,.37);
  save(x-93*q+17*sin(8*q),y-226*q);
  dot(0,0,r,'#bfffff75','#e8ffff',3.9);
  e(-.45*r,-.63*r,.28*r,.11*r,'#fff',null,0,-.48);
  littleHeart(0,.1*r,.032*r,.17*sin(4*q));end()
}
extra(70,'The Pufferfish',26,()=>{
  const close=nearCamera(),base=islandX(934+164*close),shore=islandX(1428-108*close);
  const pool=islandX(1155-71*close),shallow=islandY(952),land=islandY(877);
  const parade=sandStep(t,13.43,17.49,.21),march=gate(13.43,17.49,.47);
  const x=lerp(base,shore,parade),y=lerp(land,islandY(923),parade);
  const bob=march*sin((x-base)/38)*7;
  const brace=arch(16.99,17.86),throwUp=arch(17.86,18.48);
  const pathEnd=islandX(1631+132*close),seaY=islandY(1008);
  const jumpFrom=islandX(1772+29*close),jumpTo=islandX(1553+166*close);
  const raise=gate(10.49,18.94,.97),lift=100*raise+bob-48*brace+22*throwUp;
  const sag=15+24*raise-26*throwUp,half=157;
  const ribbonY=y-14-lift;
  const tension=gate(8.42,20.44,.69),reveal=ease(8.14,10.22)*(1-ease(19.34,20.64));
  const gx0=islandX(493-23*close),gx1=base-545-35/actorSize;
  const approach=sandStep(t,4.61,7.03),follow=sandStep(t,13.34,17.77);
  const gx=lerp(lerp(gx0,gx1,approach),shore-545-58/actorSize,follow);
  const gy=lerp(land-41,islandY(852),follow);
  const walk=gate(4.61,7.03,.47)*clamp((gx1-gx0)/213)+gate(13.34,17.77,.53);
  const sx=lerp(islandX(711+46*close),x-half-109,sandStep(t,4.58,7.52))
    -39*hop(5.24,5.93)+39*throwUp;
  const sy=y-10-47*hop(5.24,5.93)-34*hop(18.14,18.89);
  const pace=gate(4.58,7.52,.47)+march;
  const spring=hop(17.89,18.61);
  const kx0=lerp(islandX(1318)+65,islandX(1251)+31*close,sandStep(t,.38,2.11));
  const kx=lerp(kx0,x+half+74,sandStep(t,2.67,5.11))+43*hop(2.67,3.37)+22*throwUp;
  const ky0=lerp(islandY(890),islandY(942),ease(1.58,2.25));
  const kyBase=lerp(ky0,y,sandStep(t,2.72,5.11));
  const ky=kyBase-64*hop(1.58,2.25)-129*hop(2.72,3.51)-44*hop(5.51,6.17)-68*spring-52*hop(21.57,22.17);
  const first=hop(2.84,5.21),again=hop(5.21,6.03)+.36*hop(6.03,6.51);
  const jump=hop(17.98,19.71),goodbye=hop(21.37,23.68);
  const high=first+again*.54+jump+goodbye;
  const g=girl({walk,step:(gx-gx0)*PI/134,lean:.1+.18*walk-.27*arch(2.84,3.58)+.21*arch(7.72,9.52)
      +.22*arch(16.92,17.94)-.21*arch(18.12,19.21)+.27*ease(23.59,25.89),
    rest:gate(7,13.39,1.27)+ease(23.82,25.99),tilt:.1-.27*high+.16*arch(6.24,7.01),
    lookX:.9,lookY:.93-1.42*high,energy:.36*walk,rustle:.75*jump,listen:arch(2.29,3.32)+arch(20.37,21.64)+arch(24.47,26.24),
    lead:arm([0,'hang'],[1.87,'point'],[2.62,'hang'],[3.18,'up'],[4.62,'reach'],[6.51,'hang'],[8.02,'point'],[9.63,'spell'],[11.41,'lift'],
      [13,'wave'],[14.11,'hang'],[16.85,'hang'],[17.74,'fist'],[18.39,'up'],[19.96,'point'],[21.44,'wave'],[22.32,'up'],[23.51,'wave'],[24.69,'point'],[25.87,'hang']),
    near:arm([0,'hip'],[3.04,'surprise'],[4.38,'shy'],[6.91,'hip'],[9.53,'shy'],[13.12,'hip'],[17.35,'hip'],[18.17,'surprise'],[19.81,'shy'],[23.59,'hip']),
    mood:pick([0,'curious'],[2.85,'surprised'],[4.56,'sad'],[7.73,'curious'],[9.58,'happy'],[12.27,'surprised'],[13.42,'happy'],
      [17.36,'curious'],[18,'surprised'],[19.76,'happy'],[20.68,'curious'],[21.55,'laugh'],[22.99,'happy'],[24.43,'curious'])},gx,gy);
  const calm=gate(6.3,8.47,.56);
  shade(sx,y-10,92-.32*(y-10-sy));
  sumi(sx,sy,{lookX:1,lookY:.53-1.38*high-.97*raise,walk:pace,wave:gate(21.49,24.61,.76),
    tilt:.25*calm-.34*arch(5.13,5.87)+.24*brace+.29*throwUp,
    squash:-.6*arch(2.81,3.84)+.52*arch(5.79,6.47)+.52*arch(10.02,10.87)-.56*arch(10.87,11.76)
      +.62*arch(12.05,12.84)+.75*brace-.59*throwUp,
    reachR:take(sx,sy,1,calm>0?[x-94,y-131]:[x-half,ribbonY],max(tension,calm)),
    mood:pick([0,'happy'],[2.94,'surprised'],[5.89,'sad'],[7.59,'shy'],[9.94,'happy'],[12.26,'surprised'],
      [13.27,'shy'],[16.87,'neutral'],[18.05,'surprised'],[19.97,'happy'],[21.55,'laugh'],[23.94,'happy'])});
  shade(kx,kyBase,52-.22*(kyBase-ky));
  crab({shadow:false,direction:t<18.19?-1:1,walk:gate(.42,1.75,.41)+gate(2.78,5.11,.41)+march,
    lift:gate(2.79,3.65,.34),wave:gate(1.02,2.12,.34)+gate(21.47,24.75,.51),
    pat:{x:(kx-x-half-12)/B,y:(ribbonY-ky-3)/B,amount:gate(9.54,19.65,.52)},
    mood:pick([0,'normal'],[1.55,'happy'],[2.66,'surprised'],[5.68,'sad'],[7.53,'normal'],[9.32,'sly'],[11.74,'happy'],
      [12.13,'surprised'],[13.27,'sly'],[17.29,'angry'],[18.03,'surprised'],[19.74,'happy'])},kx,ky);
  // Keep the belly just on the curve. Pressure changes after each landing,
  // then the little passenger lets out one more tremendous puff.
  const puff=key([0,.04],[2.37,.04],[2.87,.97],[4.43,1],[6.21,.95],[7.94,.54],
    [10.96,.5],[11.94,.35],[12.32,1],[13.31,.91],[17.74,.94],[19.63,.18],[20,.07],[22.51,.19],[23.53,.08]);
  const crush=arch(5.16,5.49)+.71*arch(5.96,6.23)+.41*arch(6.47,6.73)+.71*brace;
  const radius=(37+74*puff)*(1-.16*crush);
  let fishX=x,fishY=lerp(y-radius,ribbonY+sag-13-radius,ease(8.56,9.67));
  let scale=1,dir=2*ease(17.68,18.26)-1,tilt=.03*sin(u*3)+.09*march*sin((x-base)/46);
  if(t<5.21){
    const from=shallow-16+6*sin(4*u);
    fishX=lerp(pool,base,phase(2.84,5.21));
    fishY=lerp(from-radius*.52,land-radius,phase(2.84,5.21))-(132/actorSize+87)*first;
    tilt=.12*sin(5*u)*(1-first)+TAU*ease(2.84,5.21);scale=ease(.31,1.18)
  }else if(t<6.51){
    fishX+=32*sin(4.5*t)*again;fishY-=81*again;tilt=.21*again
  }else if(win(17.98,19.71)){
    const q=phase(17.98,19.71);
    fishX=lerp(shore,pathEnd,q);
    const launch=15-14-13-76-48*sin(PI*(17.98-17.86)/.62);
    fishY=lerp(islandY(923)+launch-radius,seaY+radius,q)-(114/actorSize+104)*jump;
    tilt+=.32*sin(TAU*q)
  }else if(t>=19.71){
    const q=phase(21.37,23.68);
    fishX=lerp(jumpFrom,jumpTo,q);fishY=seaY+radius-(174/actorSize+88)*goodbye;
    tilt=-.45+.89*q;dir=-1
  }
  const face=pick([0,'normal'],[2.48,'shy'],[7.63,'wink'],[8.34,'normal'],[12.13,'shy'],[14.26,'happy'],
    [16.2,'normal'],[17.77,'shy'],[18.42,'happy'],[21.39,'normal'],[21.92,'wink'],[22.92,'happy']);
  if(t>=2.84&&t<17.98)shade(fishX,y+3,113+22*puff,.16-.09*high);
  if(t<19.71||win(21.37,23.68)){
    save();
    if(t<3.41||t>18.91){
      const water=t<3.41?shallow:seaY;
      c.beginPath();c.rect(islandX(0),islandY(0),1920/actorSize,water-islandY(0));c.clip()
    }
    if(scale>.002){
      save(fishX,fishY,0,scale);
      puffer(0,0,puff,tilt,face,crush,dir);
      end()
    }
    end()
  }
  seaSilk(x,ribbonY,half,sag,reveal);
  ripple(pool,shallow,.57,114);splash(islandX(1251)+31*close,islandY(942),t-2.25,.78);
  splash(pool,shallow,t-2.84,1.13);
  shock(g.head[0]+83,g.head[1]-44,2.91);shock(sx-84,sy-161,5.16,-1);
  shock(kx+66,ky-124,12.25);
  for(const n of [5.21,6.03,6.51])ripple(base,land,n,n===5.21?164:96);
  for(const [a,b,s] of [[19.71,pathEnd,1.28],[21.37,jumpFrom,.78],[23.68,jumpTo,.95]]){
    splash(b,seaY,t-a,s);ripple(b,seaY,a,174*s)
  }
  thankYou(islandX(1690+26*close),seaY-143,22.13,true);
  thankYou(islandX(1614+53*close),seaY-78,22.76,false);
  thankYou(islandX(1561+112*close),seaY-41,23.27,false);
  heart(sx+73,sy-176,22.79,1.26)
},12.99,1,[[.68,'drop'],[2.25,'splash'],[2.84,'pop'],[5.21,'hop'],[6.03,'hop'],[7.69,'bell'],[10.31,'drop'],[12.19,'pop'],[17.98,'hop'],[19.71,'splash'],[21.37,'splash'],[22.13,'bell'],[23.68,'splash']]);

}
