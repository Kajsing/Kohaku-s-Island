let invitationCarry;
// The visitor's cushion is made on the beach, then carried to the picnic.
// Its origin stays on the sand as the batting rises or Kani sinks into it.
function picnicPillow(x,y,scale=1,angle=0,press=0,fill=1){
  if(scale<=.001)return;
  const h=(.24+.76*fill)*(1-.41*press);
  save(x,y,angle,scale*(1+.061*press),scale*h);
  const silk=c.createLinearGradient(0,-95,0,0);
  ['#f5fff0','#7df9d0','#31cdc0','#1492ae','#25467c'].forEach((col,i)=>silk.addColorStop(i/4,col));
  const edge='#272648',golden='#ffcf58';
  for(let d of [-1,1]){
    save(0,0,0,d,1);
    const cord='M111 -39Q127 -53 132 -27';
    line(cord,edge,10);line(cord,golden,5);
    save(132,-28,.11*d*sin(5*t)-.18);
    path('M-3 1L-14 24L-1 20L3 27L14 17L4 0Z','#f94149',edge,4);
    dot(0,0,8,golden,edge,3);
    end();end()
  }
  path('M-121 -73Q-134 -114 -85 -87L-69 -76Q5 -92 72 -76Q132 -110 122 -75L112 -42Q140 -7 112 -6Q102 -5 76 -16Q12 6 -74 -14Q-127 9 -122 -21L-111 -44Z',silk,edge,6);
  line('M-115 -37Q-8 -14 114 -37','#1e476a',11);
  line('M-115 -39Q-8 -16 114 -39',golden,6);
  for(let d of [-1,1]){
    save(0,0,0,d,1);
    path('M85 -72L114 -86L106 -58Z','#fc7957',edge,3);
    line('M31 -47Q58 -62 80 -46Q84 -35 91 -48M60 -53L72 -67',cream,4);
    e(50,-64,10,5,golden,null,1,.6);
    dot(81,-47,6,golden);end()
  }
  save(0,-51,-.08);
  for(let j=0;j<5;j++){
    c.rotate(TAU/5);
    path('M0 0Q-22 -13 -6 -27L0 -22L7 -27Q23 -11 0 0',cream,'#b0603e',2.8)
  }
  dot(0,0,8,'#ff9944',edge,3);end();end()
}
{
const berry='#fb3e59',palm='#32d8ba',deep='#311d42',smoke='#48345e';
const arc=(a,b)=>{const f=phase(a,b);return f*4*(1-f)};
const mix=(p,q,v)=>[lerp(p[0],q[0],v),lerp(p[1],q[1],v)];
const edge=(x,y,X,Y)=>'M'+x+' '+y+'L'+X+' '+Y;
function enamel(x,y,X,Y,...stops){
  const g=c.createLinearGradient(x,y,X,Y);
  stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
  return g
}
function kickSand(x,y,start,dir){
  if(!win(start,start+.69))return;
  for(let i=0;i<8;i++){
    const q=phase(start+i*.024,start+.51+i*.024);
    const dust=sin(PI*q);
    e(x+dir*q*(79+72*seed(127+i)),y-dust*(24+42*seed(i+11)),(11+7*seed(i))*dust,
      7*dust,i%2?'#e79252':'#fff4c0',null,0,.62*dir*(2*q-1))
  }
}
function blossom(x,y,r,angle,col='#ff6681'){
  if(r<.01)return;
  save(x,y,angle,r/36);
  for(let i=0;i<5;i++){
    c.rotate(TAU/5);
    path('M0 0Q-25 -15 -10 -37L-1 -31L7 -38Q24 -22 0 0',col,'#963655',3)
  }
  dot(0,0,9,gold);dot(-2,-3,4,cream);end()
}
function tipWing(x,y,s,a){
  if(s<.01)return;
  save(x,y,a,s);
  for(let d of [-1,1]){
    save(0,0,-.23*d,d*(.67+.31*sin(t*31)),1);
    const g=enamel(-5,0,64,-51,'#15538b','#15dad6','#b6fffb');
    path('M2 -9Q8 -36 32 -55Q64 -76 66 -39Q63 -16 38 -6Q57 3 48 19Q34 43 2 7Z',g,deep,5);
    line('M3 0L42 -44M10 -5L46 -22M16 5L37 15','#dafefe',3.3);
    dot(43,-37,11,deep);dot(44,-39,6.6,gold);
    line('M1 -10Q0 -32 10 -32',deep,4);end()
  }
  e(0,0,5,21,deep);dot(0,-15,6,deep);end()
}

// 91. A butterfly passes us on its way out of the picture. Kohaku's
// eyes keep following it, then come back to us for a second, longer look.
extra(91,'Someone’s Watching',25,()=>{
  const friends=env.world?.guestLevel>=1;
  const greet=gate(.42,3.55,.65);
  const base=roamY(799),start=roamX(626),walk=sandStep(t,.15,4.54);
  const gx=lerp(start,roamX(975),walk),gy=base-17*arch(.15,4.54);
  const stop=roamX(975)+max(285,roamX(1116)-roamX(975));
  const kStart=max(start+314,roamX(896)),near=sandStep(t,.12,3.98);
  const jump=arc(8.47,9.25),scurry=sandStep(t,9.12,11.43);
  const poke=gate(12.5,14.24,.49),peek=ease(16.37,18.43);
  const valentine=env.world?.festival==='hearts'?gate(16.22,22.07,.59):0;
  const hide=gx-197-204*poke-(209-77*valentine)*peek;
  const leave=sandStep(t,21.64,24.49);
  const kx=lerp(lerp(lerp(kStart,stop,near),hide,scurry),gx-519,leave);
  const ky=base+16-125*jump-43*scurry+31*leave-13*poke-58*arc(21.83,22.58);
  const watch=gate(4.32,9.26,.91),huddle=gate(10.24,17.92,.96);
  const hello=gate(7.23,9.54,.48)+gate(17.37,22.75,.78)+(friends?greet:0);
  const flap=sin(8.4*t)*hello;
  const hi=[1.82+.13*flap,2.77+.37*flap,2.94+.56*flap,'open'];
  const signal=gate(15.27,16.98,.49),wave=gate(18,21.76,.42);
  const gait=gate(.15,4.54,.52);
  const opt={dir:1,walk:gait,lockFeet:gait,lockLead:1,step:(gx-start)*PI/145,
    rest:gate(9.64,23.96,1.28),
    lead:arm([0,'hang'],[.93,friends?hi:'shy'],[2.62,friends?hi:'shy'],[3.64,'hang'],[4.41,'point'],[5.13,'shade'],[6.78,'shade'],[7.43,hi],[9.09,hi],
      [10.04,'hip'],[12.64,'cheek'],[15.51,'cheek'],[16.59,'hip'],[17.61,hi],[22.29,hi],[23.36,'hang']),
    near:arm([0,'hip'],[4.73,'hip'],[6.39,'shy'],[9.41,'shy'],[10.34,'hip'],[14.45,'hip'],
      [15.55,'out'],[16.46,'out'],[17.52,'shy'],[21.56,'shy'],[23.88,'hip']),
    lookX:.76*(1-watch-huddle-hello*(1-watch))-.93*huddle-.08*watch-.12*hello-(friends?0:.91*greet),
    lookY:.62*gate(-1,4.11,.8)-.59*greet-.72*arch(4,5.63)+.83*huddle+.73*leave,
    mood:pick([0,'happy'],[3.55,'curious'],[5.55,'neutral'],[6.2,'surprised'],[7.14,'happy'],
      [8.98,'surprised'],[10.49,'curious'],[13.56,'laugh'],[14.89,'happy'],[18.84,'wink'],[19.28,'happy'],[22.38,'laugh']),
    listen:gate(5.97,7.44),lean:.15*watch-.21*huddle+.14*signal,
    tilt:.24*gate(5.62,7.29,.49)-.21*huddle-.14*hello,tailAngle:-.064*huddle-.04*signal,
    energy:.36*hello,rustle:.68*signal+.25*poke,handFront:t>=15};
  const offer=gate(18,21.88,.86)*valentine;
  if(offer){
    opt.near=mixArm(opt.near,'out',offer);opt.lookX=-.96*offer;
    opt.tilt-=.19*offer;opt.listen=offer
  }
  const hideFace=gate(10.78,17.92,.54);
  const kani=()=>crab({walk:gate(.12,3.98,.44)+gate(9.11,11.54,.32)+gate(21.69,24.48,.46),
    direction:t<3.97||win(8.87,17.01)||t>21.59?1:-1,
    wave:wave+gate(4.44,6.12,.54)+(friends?greet:0),glance:2.44*wave-1.6*watch,
    mood:pick([0,'sly'],[3.46,'happy'],[6.21,'normal'],[8.32,'surprised'],[11.45,'sad'],[17.53,'normal'],[18.72,'happy']),
    lift:jump,shadow:false,grip:{amount:hideFace,x:20,y:-46}},kx,ky,1.52);
  // He ducks behind the plumes on the way in, but his courage only
  // extends as far as a single claw peeking out beside their left tips.
  shade(kx,base+16-43*scurry+31*leave,73,.18);
  if(t>9.15)kani();
  const p=girl(opt,gx,gy);
  if(t<=9.15)kani();
  if(t<6.07){
    const flight=phase(2.84,6.07),z=sin(flight*PI),front=phase(4.53,6.07);
    const bx=lerp(kx+81,gx+125,flight)+133*sin(4*PI*flight)*z+301*front;
    const by=lerp(base-131,base-235,flight)-409*z+656*front**2+19*sin(6.7*t);
    tipWing(bx,by,(.77+1.02*front)*(1-ease(5.71,6.07)),.23*sin(5*t)-.56*z)
  }
  shock(p.head[0]+102,p.head[1]-34,6.12,1,1.42);
  shock(kx+78,ky-106,8.35,1,1.52);
  kickSand(stop,base+14,9.02,1);kickSand(gx-519,base,24.08,-1);
  doubt(gx-362,base-241,11.24,true);
  if(env.world?.festival==='hearts'){
    const f=ease(18.74,20.18),give=gate(18.09,21.82,.48);
    const hx=lerp(kx-71,p.near[0],f),hy=lerp(ky-132,p.near[1]-34,f)-174*sin(PI*f);
    glow(hx,hy,103,'#ff838a',.67*give);littleHeart(hx,hy,1.53*give,.11*sin(t*5));
    if(give>.01)star(hx+22,hy-19,18*give,cream,t)
  }else{
    heart(kx-42,ky-134,19.04,1.52);
    heart(p.head[0]+99,p.head[1]-39,19.45,1.67)
  }
},19.64,1,[[3.41,'hop'],[6.2,'bell'],[8.53,'hop'],[10.88,'drop'],[12.71,'pop'],[18.83,'bell']]);

// 92. A circular mask repaints the footprints and the two friends through
// Kani's real, moving lens. No frame buffer or previous clock tick is needed.
const lensX=()=>roamX(1122)+151*nearCamera();
const lensSpan=()=>max(472-139*nearCamera(),lensX()-roamX(841));
function magnifier(x,y,a,s,front){
  save(x,y,a,s);
  const brass=enamel(-86,-63,78,79,'#a54423','#ffa745','#fff49c','#ff9041','#b05735');
  if(!front){
    path('M-16 82L16 82L21 175Q19 204 0 202Q-21 199 -20 175Z',
      enamel(-18,83,17,83,'#60183d',berry,'#ffc177','#bd283e'),deep,6);
    path('M-26 82H26L20 119H-21Z',brass,deep,5);
    line('M-17 127H17M-17 176H17','#ffba4d',7);
    line('M-11 138V163','#ffdbb0',3);dot(0,188,6,cream);
    dot(0,0,96,'#86effc3a')
  }else{
    dot(0,0,96,null,deep,26);
    dot(0,0,96,null,brass,16);
    dot(0,0,83,'#41fbff12','#49d8e3',5);
    line('M-66 -20Q-55 -54 -26 -62','#ffffffca',11);
    line('M51 46Q66 27 66 8','#ffffff83',7);
    dot(-52,-7,7,'#ffffffaa');dot(-7,-69,5,'#ffffe9');
    for(let d of [-1,1])dot(96*d,0,6,cream,deep,3)
  }
  end()
}
function handprint(x,y,d,big){
  save(x,y,.21*d);
  const colour=big?'#a95379':'#9e4746c2';
  e(0,0,26,12,colour);
  for(let i=-1;i<=1;i++)e(18*i,-17+5*abs(i),6.5,8,colour);
  line('M-20 9Q0 21 20 9','#ffecaa',4);end()
}
function tinyTrail(bx,by,v=1,glassed=false){
  if(v<.001)return;
  save();c.globalAlpha*=v;
  const span=lensSpan(),steps=Math.ceil(span/146);
  for(let i=0;i<=steps+2;i++){
    const d=i%2?-1:1;
    handprint(bx+256-i*span/steps,by+d*14,d,glassed)
  }
  end()
}
extra(92,'The Invisible Guest',26,()=>{
  const base=roamY(811),center=lensX(),start=center-lensSpan();
  const gx=lerp(start-287,center-max(419,center-roamX(924)),sandStep(t,.81,6.21));
  const read=gate(.17,6.75,.56),hop=arc(7.23,7.99);
  const kx=lerp(start,center,sandStep(t,.14,6.1,.22))-46*hop;
  const ky=base-116*hop-37*arc(15.6,16.08);
  const sx=lerp(max(center+562,roamX(1542)),center+286,sandStep(t,6.04,9.86))+253*sandStep(t,20.36,23.88);
  const spring=arc(12.54,13.43),lean=gate(9.07,13.56,.64),push=gate(13.71,14.83,.41);
  const sy=base-74*spring-31*arc(17.39,18.16);
  const watch=gate(15.23,21.64,.77),wave=gate(18,21.17,.54);
  const p=girl({walk:gate(.8,6.21,.43),step:gx*PI/145,dir:1,lockFeet:gate(.8,6.21,.43),
    mood:pick([0,'curious'],[5.12,'happy'],[7.36,'surprised'],[9.41,'curious'],[10.63,'laugh'],[14.91,'surprised'],[16.86,'happy'],[20.38,'wink'],[20.91,'happy']),
    lookX:.87-.98*wave,lookY:.88-.6*wave,
    rest:gate(5.96,15.78,1.31),lean:.15*read+.31*lean-.13*hop,
    tilt:-.15*gate(8.42,11.44)+.12*sin(7*t)*gate(10.98,12.58),
    lead:arm([0,'hang'],[5.49,'hang'],[6.39,'point'],[7.81,'point'],[8.64,'cheek'],[11.28,'shy'],[14.58,'shy'],[16.22,'point'],[17.09,'point'],[17.85,'wave'],[19.8,'wave'],[21.44,'cheek'],[24.94,'hip']),
    near:arm([0,'hip'],[6.12,'hip'],[7.55,'shy'],[14.12,'shy'],[15.61,'surprise'],[16.52,'hip'])},gx,base-56);
  const turn=ease(14.37,15.73),down=ease(21.3,23.12);
  const a=key([0,.27],[.78,1.66],[1.23,1.66],[2.26,1.86],[2.78,1.76],[4.32,1.71],
    [5.81,1.89],[6.58,1.8],[7.35,.17],[8.47,.31],[9.81,1.39],[12.47,1.39],
    [13.13,.97],[13.64,1.39],[14.37,1.29],[15.73,-1.45],[16.27,-1.38],[21.21,-1.38],[23.11,1.61],[26,1.61]);
  const lift=gate(6.56,8.48,.91)+gate(14.4,15.74,.61);
  const hx=kx+111+33*watch+42*down;
  const prints=gate(.17,6.81,.49);
  const hy=ky-lerp(103,56,watch)-37*lift-22*spring+81*down+17*lean
    +prints*(51+151*cos(max(1.65,a)));
  const rx=hx+151*sin(a),ry=hy-151*cos(a);
  const press=gate(13.64,14.92,.34);
  const so={walk:gate(6,9.9,.54)+gate(20.37,23.86,.52),tilt:-.24*lean-.17*push,
    mood:pick([0,'shy'],[5.93,'curious'],[8.11,'neutral'],[10.72,'surprised'],[12.54,'happy'],[15.48,'laugh'],[20.84,'happy']),
    lookX:-.95+.94*watch,lookY:.42-.51*lean-.71*turn,
    squash:.18*lean+.24*arch(12.21,12.54)+.29*arch(13.43,13.85),
    wave:gate(16.93,19.73,.65)};
  const hand=sumi(sx,sy,{...so,measure:true},1.26);
  so.reachL=mix(hand.left,[rx+72,ry+9],press);
  const ko={direction:t>=15.62&&t<=21.27?-1:1,walk:gate(.12,6.11,.38),shadow:false,
    glance:-1.52*read+watch*(1.55+1.31*sin(3*t)),wave,
    mood:pick([0,'sly'],[6.02,'normal'],[7.17,'surprised'],[9.13,'sly'],[12.57,'happy'],[14.71,'surprised'],[16.48,'normal'],[17.77,'happy'],[22.42,'sly']),
    balance:{x:(hx-kx)/1.53,y:(hy-ky)/1.53,f:1-ease(22.52,23.43)}};
  const bodies=glassed=>{
    if(glassed){
      drawSumi(c,sx,sy,1.26,u,{...so,age:t});drawCrab(c,kx,ky,1.53,u,ko)
    }else{
      sumi(sx,sy,so,1.26);crab(ko,kx,ky,1.53)
    }
  };
  tinyTrail(center,base-52);
  shade(kx,base,78,.2);shade(sx,base,109,.17);
  const flat=1-.78*ease(22.27,23.12);
  save(0,ry,0,1,flat);c.translate(0,-ry);
  magnifier(rx,ry,a,1,false);end();
  bodies(false);
  save(0,ry,0,1,flat);c.translate(0,-ry);
  save();
  const aperture=new Path2D();aperture.arc(rx,ry,85,0,TAU);c.clip(aperture);
  dot(rx,ry,96,enamel(rx,ry-86,rx,ry+86,'#75e8ef','#bee9d4','#ffdd8f'));
  c.translate(rx,ry);
  const power=1.53+.66*watch;
  c.scale(power,power);c.translate(-rx,-ry);
  tinyTrail(center,base-52,1,true);bodies(true);end();
  magnifier(rx,ry,a,1,true);end();
  star(rx-77,ry-61,43*arch(6.95,7.88)+32*arch(10.52,11.41)+35*arch(16.64,17.41),cream,t*.5);
  doubt(rx+112,ry-103,2.4,true);
  shock(kx-91,ky-129,7.25,-1,1.4);
  shock(sx+72,sy-161,10.72,1,1.58);
  shock(p.head[0]+91,p.head[1]-22,14.91,1,1.44);
  heart(rx+127,ry-116,19.2,1.86);
  kickSand(kx,base,7.99,-1)
},11.66,1,[[1.27,'drop'],[3.58,'drop'],[7.25,'hop'],[10.77,'bell'],[12.56,'hop'],[14.53,'pop'],[15.73,'drop'],[19.41,'bell']]);
farewells.set(92,(a,q)=>{
  const x=lensX(),y=roamY(811),v=1-smooth(q),angle=1.61;
  tinyTrail(x,y-52,v);
  save(0,y-22-151*cos(angle),0,1,.22);c.globalAlpha*=v;
  for(const front of [false,true])magnifier(x+153+151*sin(angle),0,angle,1,front);
  end()
});

// 93. The ink has a second life as a flowering cherry branch. As the four
// folds close, the paper turns into the very letter Kani carries away.
function seal(x,y,s){
  if(s<.01)return;
  save(x,y,-.15,s);
  const wax=enamel(-7,-27,10,31,'#ffb289','#ff4936','#9a112d');
  for(let i=0;i<8;i++){
    save(0,0,i*TAU/8);
    e(0,-19,13,16,'#951b36',ink,3);end()
  }
  dot(0,0,29,wax,gold,4);
  path('M-16 -2L-15 -18L-6 -12L7 -12L16 -19L16 -2Q23 3 0 19Q-20 4 -16 -2',cream,deep,2);
  dot(-7,0,3,deep);dot(7,0,3,deep);dot(0,9,3,deep);end()
}
function letter(x,y,s,a=0,stamp=1){
  if(s<.01)return;
  save(x,y,a,s);
  path('M-135 -71H135V71H-135Z','#ffe0a2',ink,6);
  path('M-135 71L-8 -21L135 71Z',cream,'#ce7040',5);
  path('M-135 -71H135L10 15Q0 22 -10 15Z','#fffcd9',ink,5);
  line('M-111 -57H111','#ffb43d',5);
  seal(0,7,stamp);end()
}
function plume(x,y,a,f){
  save(x,y,a,f);
  const quill='M-6 -31Q-3 -148 92 -220Q120 -175 88 -113L72 -105L85 -103L66 -79L45 -75L53 -69Q16 -54 0 -29Z';
  path(quill,enamel(10,-47,76,-207,'#16aeab','#81ffd8','#fffcde','#fff'),deep,5);
  line('M0 0Q15 -111 79 -187',deep,9);
  line('M3 -12Q18 -111 78 -183','#ffbd42',5);
  line('M34 -107L28 -121M37 -107L64 -123M19 -77L50 -93M49 -138L69 -151','#238989',4);
  path('M-7 -26L8 -24L0 5Z',deep);end()
}
function inkSpot(x,y,s,a=0){
  if(s<.001)return;
  save(x,y,a,s);
  path('M-33 -5Q-71 -83 -18 -33C-42 -113 5 -87 12 -46Q24 -22 54 -44Q78 -56 50 -26C21 2 65 7 82 -8Q58 21 41 16Q11 14 42 46Q64 82 21 49Q0 33 8 69C-8 119 -11 36 -21 29Q-69 45 -68 13Q-104 -8 -33 -5Z',smoke);
  dot(-68,-34,11,smoke);dot(69,55,8,smoke);dot(35,-70,8,smoke);
  e(-20,-26,13,5,'#8a6cba',null,0,-.8);end()
}
function blossomCard(x,y,w,bloom,splat,fold,dabs){
  if(w<.001)return;
  save(x,y);
  const g=enamel(-220,-160,198,168,'#f8b86a','#fff3bf','#fffdda','#ffdf94');
  const left=-249,right=left+498*w;
  const clip=new Path2D();clip.rect(left,-163,498*w,326);
  save();c.clip(clip);
  c.fillStyle=g;c.fillRect(-252,-168,504,336);
  line('M-230 -147H230V145H-230Z','#d45741',5.5);
  line('M-221 -139H221V137H-221Z',gold,3.8);
  for(let j=0;j<4;j++){
    save(j%2?-193:193,j<2?-113:113,.16*j);
    blossom(0,0,16,.22,berry);end()
  }
  for(const [a,b,size] of dabs){
    inkSpot(a,b,size*(1-bloom),.71);
    blossom(a,b,114*size*bloom,.26,cream)
  }
  for(const [i,[a,b,r]] of [[-98,-60,1.04],[69,18,.84],[137,-67,.47]].entries()){
    const stain=smooth(splat*1.6-.28*i);
    inkSpot(a,b,r*stain*(1-.74*bloom),.4+i*.5)
  }
  if(bloom>.001){
    save(-198,121,0,bloom);
    const branch='M0 0Q89 -64 87 -118Q139 -118 183 -170T290 -196Q199 -184 184 -146Q155 -113 136 -109Q239 -78 340 -150Q300 -95 196 -85Q106 -103 98 -84L59 0Z';
    path(branch,smoke);
    line('M88 -105Q60 -148 111 -201M87 -120Q85 -168 41 -172M210 -91L283 -65L349 -81M264 -66L302 -43M297 -124L329 -186L371 -205',smoke,12);
    for(const [i,[a,b]] of [[61,-177],[124,-198],[82,-146],[150,-149],[193,-185],[248,-201],[250,-95],[289,-51],[341,-86],[308,-132],[337,-188],[201,-126],[130,-108]].entries()){
      const burst=smooth((bloom*1.45-.022*i)*1.12);
      blossom(a,b,(24+10*seed(i))*burst,.23*i,i%2?'#ff3e68':'#ffb1b8')
    }
    const show=smooth((bloom-.32)*1.69);
    littleHeart(177,-34,1.38*show,-.14);littleHeart(230,-36,1.38*show,.17);
    end()
  }
  if(fold>0){
    // The backs of the thin flaps turn up at different times.
    for(let d of [-1,1]){
      const f=smooth((fold-(d<0?0:.14))/.64);
      path('M'+(d*249)+' -162L'+(d*(249-274*f))+' 0L'+(d*249)+' 162Z','#f3c385','#bc603e',5)
    }
    const a=163-189*smooth((fold-.18)/.69);
    path('M-249 163L0 '+a+'L249 163Z','#fff9d6','#bc603e',6);
    path('M-249 -163L0 '+(-162+204*smooth((fold-.37)/.63))+'L249 -163Z',cream,ink,6);
  }
  end();
  for(let side of [left,right]){
    save(side,0,0,1-fold,1);
    const wood=enamel(-15,0,15,0,'#742b39','#ff9656','#ffdb71','#ad3936');
    path('M-14 -175H14V175H-14Z',wood,ink,5);
    for(let d of [-1,1]){dot(0,d*177,15,gold,deep,4);dot(-4,d*177-4,5,cream)}
    end()
  }
  end()
}
extra(93,'A Very Special Invitation',29,()=>{
  const base=roamY(816),cx=roamX(805)+88*nearCamera(),cy=base-211;
  const gx=cx-469,sx=cx+473-77*gate(4.44,11.38,.71);
  const open=ease(1.33,4.42),skip=gate(1.35,4.56,.54),kneel=gate(.17,23.18,1.28);
  const w=.08+.92*open,dip=gate(5.3,9.21,.4),sneeze=arch(8.44,9.38);
  const flood=ease(9.26,10.22),wash=ease(18.47,20.06),oops=gate(9.16,12.41,.4);
  const hint=gate(12.34,14.05,.51),cast=gate(14.03,17.87,.67),bloom=ease(15.09,17.69);
  const fold=ease(19.21,21.04),send=ease(21.09,22.72);
  const display=gate(22.84,27.46,.57);
  const jump=arc(9.57,10.41),land=arc(22.23,23.11);
  const walk=sandStep(t,23.36,26.61);
  const kx=cx-252+498*w+39-187*ease(4.32,5.78)-28*ease(20.1,22.61)+102*walk;
  const ky=base+17-128*jump-68*land+42*walk;
  const tilt=.17*oops+.21*hint-.14*cast;
  const p=girl({dir:1,rest:kneel,tilt,lean:.06+.21*gate(1,7.24,.82)-.26*oops+.17*cast,
    mood:pick([0,'happy'],[4.17,'curious'],[8.47,'neutral'],[9.33,'surprised'],[11.01,'annoyed'],[12.64,'smug'],[14.48,'happy'],[15.12,'wink'],[15.72,'happy'],[18.16,'laugh'],[20.3,'neutral'],[21.6,'happy'],[24.35,'wink'],[25.04,'happy']),
    lookX:.87-.3*hint-.93*display,lookY:.05+.55*open-.43*cast,
    lead:arm([0,'hang'],[1.32,'reach'],[6.15,'reach'],[7.06,'point'],[8.63,'point'],[9.62,'up'],[10.71,'shy'],[12.32,'cheek'],[13.13,'point'],[14.12,'spell'],[14.8,'lift'],[15.72,'throw'],[17.61,'throw'],[19.32,'tea'],[20.51,'spell'],[22.42,'hang'],[24.34,'wave'],[26.83,'wave'],[28.76,'hip']),
    near:arm([0,'hip'],[4.33,'shy'],[8.58,'shy'],[9.65,'surprise'],[10.99,'hip'],[15.58,'out'],[18.72,'shy'],[26.9,'hip'])},gx,base);
  const sy=base-84*arc(9.05,9.83)+24*walk;
  const so={walk:gate(4.46,5.2)+gate(10.64,11.38),mood:pick([0,'happy'],[5.46,'neutral'],[8.23,'surprised'],[10.1,'shy'],[14.88,'surprised'],[17.21,'happy'],[21.61,'laugh'],[26.26,'happy']),
    tilt:-dip*.24+.21*oops,lookX:-.91+.92*display,lookY:-.42*cast+.6*hint,
    wave:gate(17.31,19.71)+gate(23.17,26.46),squash:.51*sneeze+.31*arch(9.83,10.52)};
  const q=phase(5.31,8.48),jitter=sin(42*t)*sneeze;
  const quill=gate(3.43,11.31,.84);
  const brushX=cx+lerp(239,54+106*q,quill)+17*jitter;
  const brushY=cy+lerp(174,-8+64*sin(q*TAU*1.25),quill)+42*sneeze;
  const direction=-.41+.84*dip+.16*sin(8*t)*dip+.41*sneeze;
  const tip=[brushX+30*cos(direction)+122*sin(direction),brushY+30*sin(direction)-122*cos(direction)];
  const hand=sumi(sx,sy,{...so,measure:true},1.26);
  so.reachL=mix(hand.left,tip,quill);
  shade(sx,base,122,.18);
  const dabs=[];
  for(let i=0;i<9;i++){
    const fq=i/8;
    if(fq<=q)dabs.push([54+106*fq,-8+64*sin(fq*TAU*1.25),.11+.08*seed(i+2)])
  }
  const fade=1-ease(20.66,21.09);
  if(fade>.001){
    shade(cx,base,229*w*fade,.16);
    save(cx,cy,0,.54+.46*fade,.44+.56*fade);
    blossomCard(0,0,w,bloom,flood,fold,dabs);end()
  }
  sumi(sx,sy,so,1.26);
  if(quill>0)plume(so.reachL[0]+(brushX-tip[0])*quill,so.reachL[1]+(brushY-tip[1])*quill,direction,quill);
  if(jump+land>.01)shade(kx,base+17,68);
  const hold=gate(21.79,31,1.12);
  crab({direction:t<4.51||win(23.37,26.63)?1:-1,walk:skip+gate(4.31,5.78)+gate(20.12,22.59)+gate(23.36,26.61),
    mood:pick([0,'sly'],[4.4,'happy'],[8.19,'normal'],[9.51,'surprised'],[11.63,'sad'],[15.69,'surprised'],[17.25,'happy']),
    lift:hold,shadow:jump+land<.03,grip:{amount:hold,x:51,y:-77},wave:gate(5.93,7.8)+gate(17.38,20.05)},kx,ky,1.54);
  if(t>9.15&&t<10.81){
    const paths=[[gx+111,base-289],[cx-98,cy-60],[cx+69,cy+18],[cx+137,cy-67],[kx,ky-49],[sx,sy-141]];
    for(let i=0;i<36;i++){
      const d=phase(9.16+.014*i,9.77+.017*i),air=sin(d*PI),dest=paths[i%paths.length];
      const x=lerp(cx+167,dest[0],d)+(seed(i+1)-.5)*151*air;
      const y=lerp(cy+38,dest[1],d)-(144+185*seed(i+93))*air;
      e(x,y,(9+13*seed(37+i))*air,18*air,smoke,null,0,i+2*d)
    }
  }
  const drip=flood*(1-wash);
  if(drip>0){
    inkSpot(p.head[0]+53,p.head[1]+42,.36*drip,.21);
    inkSpot(kx-17,ky-42,.27*drip,-.17);
    inkSpot(sx+14,sy-180,.79*drip,-.42)
  }
  magic(...p.lead,.69*cast*(1-ease(15.2,15.77)));
  const f=phase(15,15.81);
  if(f>0&&f<1)magic(lerp(p.lead[0],cx-117,f),lerp(p.lead[1],cy-58,f)-53*sin(PI*f),.46);
  burst(cx-113,cy-58,t-15.69,112,true);
  for(let j=0;j<18;j++){
    const f=phase(16.17+.083*j,19.52+.11*j),air=sin(PI*f);
    const d=j%3===0?gx:j%3===1?sx:kx;
    blossom(lerp(cx-94,d,f)+179*sin(3*f+j)*air,lerp(cy-67,base+18,f)-air*(191+156*seed(17+j)),(14+9*seed(j))*air,9*f+j)
  }
  if(t>20.66){
    const open=1-fade;
    const at=mix([cx,cy],[kx,ky-176],send);
    letter(at[0],at[1]-231*arc(21.09,22.72),open*(1-.27*send),TAU*send+.054*sin(t*4)*display,smooth(open*1.26))
  }
  shock(sx+92,sy-155,8.36,1,1.31);shock(kx+81,ky-116,9.49,1,1.23);
  doubt(p.head[0]+128,p.head[1]-24,10.95,true);
  star(p.head[0]+136,p.head[1]-72,51*arch(12.76,13.74),gold,.12);
  heart(kx+124,ky-212,23.81,1.73);heart(sx+68,sy-181,24.16,1.35);
  kickSand(cx+17,base,23.55,-1)
},17.51,1,[[1.31,'hop'],[4.45,'drop'],[6.37,'drop'],[9.22,'splash'],[12.88,'bell'],[14.53,'magic'],[17.29,'bell'],[21.04,'pop'],[22.6,'hop']]);

// 94. Each rib follows the same hinge. The three travellers try blossom
// shade and the waterline before a gust takes them home to the dry sand.
function picnicParasol(x,y,angle,f,wind){
  save(x,y,angle);
  const wood='M0 39V-354';
  line(wood,deep,21);line(wood,'#bd6635',13);line('M-3 -343V34','#ffe197',4);
  line('M-12 9H12M-12 21H12',gold,9);
  dot(0,39,14,gold,deep,4);
  const base=-328+219*(1-f),half=54+254*f,sag=41*f+8;
  const top=-431-22*f;
  const rib=(i,n)=>{
    const a=PI*.5*i/n;
    return [half*sin(a),base+sag*cos(a)]
  };
  for(let i of [-5,-4,-3,-2,2,3,4,5]){
    const [dx,dy]=rib(i,5);
    const d=edge(0,base+108*f-9,dx,dy);
    line(d,deep,7);line(d,'#ffa842',3)
  }
  for(const d of [-1,1]){
    save(d*half,base,-.19*sin(u*3.23)-.65*wind);
    line('M0 0V61',deep,8);line('M0 0V61',gold,4);
    path('M-6 55L-16 94L-4 86L3 97L15 91L5 55Z',berry,ink,4);
    dot(0,53,12,gold,ink,4);end()
  }
  const fade=enamel(0,top,0,base+sag,'#ffb96a','#ff564a','#f12546','#901239');
  const shell=new Path2D();shell.moveTo(0,top);
  shell.quadraticCurveTo(-.77*half,top+(base-top)*.34,-half,base);
  for(let i=-9;i<=10;i++)shell.lineTo(...rib(i,10));
  shell.quadraticCurveTo(.77*half,top+(base-top)*.34,0,top);
  path(shell,fade,deep,7);
  save();c.clip(shell);
  for(let i=-9;i<10;i++){
    const [dx,dy]=rib(i,10);
    line('M0 '+top+'Q'+(.57*dx)+' '+(.5*(dy+top))+' '+dx+' '+dy,i%2?'#ffd55f57':'#7f155278',5*f+2)
  }
  for(let offset of [-32,-18]){
    const band=new Path2D();band.moveTo(-half,base+offset);
    for(let i=-9;i<=10;i++){const [dx,dy]=rib(i,10);band.lineTo(dx,dy+offset)}
    line(band,offset===-32?'#ffba51':cream,offset===-32?8:4)
  }
  if(f>.1){
    const motif='M-163 '+(base-25)+'q58 -4 98 -43l29 -13m-81 41l7 -30m24 13l47 5';
    for(let d of [-1,1]){
      save(0,0,0,d*f,1);
      line(motif,gold,5);
      blossom(-108,base-73,23,-.52,cream);blossom(-61,base-62,19,.6,'#ffd472');
      blossom(-164,base-37,16,.22,cream);end()
    }
  }
  end();
  dot(0,top,17,gold,ink,5);dot(-4,top-6,5,cream);
  line(edge(0,top-19,0,top-32),deep,8);
  dot(0,top-32,8,palm,ink,3);end()
}
function placeMark(x,y,size){
  if(size<.01)return;
  save(x,y,0,size,size*.41);
  const loop='M0 67C-244 -37 -105 -142 0 -57C107 -142 238 -31 0 67Z';
  line(loop,'#b96343',14);line(loop,'#ffec9c',6);end()
}
extra(94,'The Perfect Spot',28,()=>{
  const home=islandX(940),base=islandY(810),close=nearCamera();
  const first=roamX(711)+208*close,last=roamX(1398)+141*close;
  const move=sandStep(t,6.51,11.98,.2),air=sandStep(t,15.46,19.86,.28);
  const run=gate(6.5,12,.54),land=arc(19.89,20.49),float=arc(15.46,19.89);
  const h=roamY(782)+75*move/actorSize;
  const x=lerp(lerp(first,last,move),home,air)+142*sin(3*PI*air)*float;
  const sand=lerp(h,base-53,air);
  const wind=gate(13.71,20.17,1.22),spill=arc(13.11,14.14);
  const high=(338-156*close)*float+68*land+56*spill;
  const y=sand-high;
  const friendsRelease=ease(20.64,21.81);
  const px=x,py=y-93+69*friendsRelease;
  const shake=arch(4.47,5.63),toss=arc(5.61,6.31);
  const tilt=.06*sin(3.66*t)*run-.18*spill+.12*shake-.31*wind-.16*float*sin(t*4.43)+.13*land;
  const kx=x-119-118*friendsRelease-34*float*sin(t*2.35)-31*wind*(1-float);
  const ky=y+12-81*toss-77*spill+57*float*cos(3.73*t)+41*friendsRelease;
  const sx=x+196+108*friendsRelease-69*wind;
  const sy=y+16+52*float-.17*high+21*friendsRelease;
  const endG=home-483;
  const brake=gate(16.33,17.92,.48);
  const grun=gate(6.81,12.51,.64)+gate(14.55,20.19,.66)*(1-.98*brake);
  const follow=sandStep(t,6.82,12.52),back=sandStep(t,14.53,20.16,.19);
  const distance=lerp(420,549,close);
  // Two quick backsteps and a long brace while the parasol sails by.
  const brace=sandStep(t,14.53,16.79,.21)*.66+sandStep(t,17.49,20.16,.22)*.34;
  const gx=lerp(lerp(first-distance,last-distance,follow),endG,brace)-min(547*(1-.83*close),.31*(last-home)+56)*gate(14.55,20.19,2.13);
  const gy=lerp(lerp(roamY(789),roamY(839),follow),base,back);
  const opening=.22+.78*ease(.64,2.01)-.24*arch(13.65,14.55);
  const glint=gate(22.23,26.49,.72);
  const kWalk=run+gate(20.65,21.81,.38)+gate(14.3,15.48);
  kickSand(gx-61,gy,16.52,1);
  const p=girl({dir:1,walk:grun,lockFeet:grun,step:gx*PI/145,stance:36*brake,bend:27*brake,
    mood:pick([0,'neutral'],[1.69,'happy'],[3.93,'curious'],[5.68,'laugh'],[7.94,'happy'],[12.64,'smug'],[13.12,'surprised'],[14.45,'annoyed'],[17.11,'surprised'],[19.87,'happy'],[21.74,'wink'],[22.36,'happy'],[24.44,'laugh']),
    lookX:.87-.96*gate(24.93,27.56,.54),lookY:.77-1.42*wind-.78*gate(1.11,3.98),
    tilt:.25*shake-.28*spill+.15*gate(22.19,24.28,.6),jump:77*spill,
    lean:.2*gate(2.94,5.32)+.28*gate(13.53,14.61)+.14*grun+.14*glint-.24*wind-.09*brake,energy:wind,
    rustle:.83*wind*sin(4*t),wind:(env.wind??0)+.7*wind,rest:ease(20.72,22.26)-ease(26.36,27.87),
    lead:arm([0,'point'],[1.81,'shade'],[3.96,'shade'],[4.64,'cheek'],[6.1,'wave'],[6.71,'hang'],[11.71,'hang'],[12.28,'hip'],[13.41,'up'],[14.68,'reach'],[15.33,'hang'],[19.57,'hang'],[20.19,'point'],[21.72,'point'],[22.61,'spell'],[23.51,'throw'],[25.19,'shy'],[26.76,'wave']),
    near:arm([0,'hip'],[4.41,'shy'],[6.34,'hip'],[12.61,'hip'],[13.48,'surprise'],[14.67,'hip'],[21.49,'hip'],[23.7,'shy'],[26.76,'hip'])},gx,gy);
  const spot=lerp(.42,1,opening);
  e(x,sand,251*spot,36*spot,'rgba(91,44,92,'+(.18-.079*float)+')');
  picnicParasol(px,py,tilt,opening,wind);
  // A drifting blossom settles on the detective's nose, then a sneeze
  // scatters the whole layer of petals in one expanding circle.
  for(let i=0;i<34;i++){
    const d=phase(1.64+1.86*seed(i),4.15+1.34*seed(i+43));
    if(!d||t>7.16)continue;
    const flight=phase(5.54+i*.012,6.42+.019*i);
    const end=first+(seed(61+i)-.6)*577;
    const X=lerp(first-134,end,d)+53*sin(i+d*8)+(end-first+128)*flight*.91;
    const Y=lerp(base-708,h,d)+29*sin(i*3)-sin(PI*flight)*(99+274*seed(i+4));
    blossom(X,Y,(12+13*seed(i*13))*(1-flight),i+5*d+7*flight,i%3?'#ffc9ce':cream)
  }
  const hold=1-friendsRelease;
  const rim=[px+42*sin(tilt),py-42*cos(tilt)];
  const so={walk:run+gate(20.65,21.81,.48),lookX:-.87+.96*glint,lookY:.49-1.11*gate(12.8,20.02)+.52*glint,
    mood:pick([0,'happy'],[4.15,'surprised'],[5.73,'laugh'],[7.41,'happy'],[13.14,'surprised'],[16.12,'laugh'],[20.16,'shy'],[22.59,'happy']),
    wave:gate(23.22,26.73,.63),squash:.28*shake+.39*arch(19.84,20.08),tilt:.23*spill-.21*wind+.11*float*sin(t*4.34)};
  const hand=sumi(sx,sy,{...so,measure:true},1.26);
  so.reachL=mix(hand.left,rim,hold);
  if(high>2){shade(sx,sand+16,107,.14);shade(kx,sand,76,.18)}
  else shade(sx,sy,107,.17);
  sumi(sx,sy,so,1.26);
  const ko={direction:t>=12.76&&t<20.1?-1:1,walk:kWalk,shadow:high<2&&toss<.01,
    mood:pick([0,'happy'],[3.42,'normal'],[4.51,'sad'],[5.52,'surprised'],[7.4,'sly'],[12.88,'surprised'],[16.56,'happy'],[19.92,'sad'],[21.77,'happy']),
    balance:{x:(px-kx)/1.53,y:(py-ky)/1.53,f:hold},wave:gate(23.74,26.8,.57),
    glance:1.75*wind,lift:float};
  crab(ko,kx,ky,1.53);
  if(t<6.64){
    const fall=ease(2.71,4.22),sneeze=ease(5.53,6.61);
    const x0=lerp(first-374,kx,fall)+46*sin(8*fall)*(1-fall)-298*sneeze;
    const y0=lerp(h-439,ky-71,fall)-198*arc(5.53,6.61);
    blossom(x0,y0,(49+7*shake)*gate(2.63,6.61,.39),5*fall+.06*sin(29*t)*shake-9*sneeze,'#ffb2bd')
  }
  // A shallow wake just touches their feet before the bigger breaker rolls in.
  const ankle=gate(9.71,13.21,1.04)+gate(14.03,15.77,.57);
  if(ankle>0){
    for(const [fx,fy,r] of [[kx,ky,94],[sx,sy,121]]){
      const ny=fy-5+5*sin(7*u+fx*.003);
      save(fx,ny);c.globalAlpha*=ankle;
      e(-12,0,r,13,'#5bcfd794');
      for(let j=0;j<2;j++){
        const d=fract(1.37*t+.46*j),w=r*(.71+d*.44);
        const crest=new Path2D();crest.moveTo(-w-32*run,3+d*11);
        crest.quadraticCurveTo(-.4*w,-13+13*d,.04*w,1+d*14);
        crest.quadraticCurveTo(.59*w,10+12*d,w,-5+d*15);
        c.save();c.globalAlpha*=.92-.55*d;
        line(crest,'#367694',10);line(crest,'#f9ffff',6);c.restore()
      }
      end()
    }
  }
  if(win(12.55,14.41)){
    const wash=gate(12.55,14.4,.74);
    for(let i=0;i<19;i++){
      const n=(t-12.61)*8+i;
      e(x+(i-9)*38,h+33-54*wash+17*sin(n*.77),43*wash,(24+7*cos(n*.55))*wash,i%3?'#82e4ec':'#d7ffff','#ffffff',3.3)
    }
    splash(x+21,h+12,t-13.11,1.95)
  }
  if(wind>0){
    for(let i=0;i<10;i++){
      const fraction=fract(.73*t+seed(i)),dx=x+665-1276*fraction;
      const height=y-91-seed(i+18)*330+51*sin(7*fraction+i);
      save(dx,height,.06-.32*cos(7*fraction+i),wind*sin(PI*fraction));
      line('M-67 1Q-6 -4 62 4',i%2?'#fffbd9':'#fff9e2aa',6);end()
    }
  }
  const gift=phase(22.26,23.72);
  const at=mix(p.lead,[home,base+27],gift);
  magic(at[0],at[1]-72*sin(PI*gift),.59*gate(21.97,23.88,.29));
  placeMark(home,base+27,ease(23.45,24.37));
  burst(home,base+17,t-23.64,146);heart(home,base-19,24.41,1.62);
  shock(kx-93,ky-105,5.52,-1,1.32);shock(sx+78,sy-175,13.07,1,1.5);
  kickSand(x-62,sand,19.89,-1);kickSand(x+124,sand,19.89,1)
},17.46,1,[[1.65,'pop'],[3.46,'drop'],[5.61,'hop'],[11.92,'drop'],[13.02,'splash'],[15.47,'hop'],[19.89,'drop'],[22.01,'magic'],[23.71,'bell']]);
farewells.set(94,(a,q)=>{
  const x=islandX(940),y=islandY(810);
  save();c.globalAlpha*=1-smooth(q);
  e(x,y-53,251,36,'#72476825');
  picnicParasol(x,y-77,0,1-smooth(q),0);
  placeMark(x,y+27,1);end()
});

// 95. A full-size wooden reel doubles as a very small silk top hat.
// All lengths are in actor space so the thread still meets both hands.
function threadReel(x,y,size=1,angle=0){
  if(size<.01)return;
  save(x,y,angle,size);
  const wood=enamel(-66,0,66,0,'#812f31','#ba5032','#ffbc66','#a13c2d');
  const silk=enamel(-49,0,49,0,'#a83648','#ea3160','#ffa17c','#dd2d51','#8e1843');
  path('M-65 41H65V57Q59 72 0 70Q-61 71 -65 56Z',wood,deep,5);
  e(0,39,65,13,'#ffb14d',ink,5);
  path('M-48 -53H48V44Q0 61 -48 44Z',silk,deep,5);
  for(let i=0;i<8;i++){
    const d=-40+i*10;
    line('M-44 '+d+'q45 14 88 4',i%2?'#ff8b67':'#ffb865',4)
  }
  path('M-64 -62H64V-44Q63 -30 0 -29Q-63 -29 -64 -44Z',wood,deep,5);
  e(0,-62,64,16,'#ffcc7c',ink,5);e(0,-63,20,7,'#682437');
  line('M-39 -45L29 -40',cream,4);end()
}
function thread(x,y,bx,by,X,Y){
  const curve='M'+x+' '+y+'Q'+bx+' '+by+' '+X+' '+Y;
  line(curve,'#622140',13);line(curve,'#ffda83',5)
}
function snooze(x,y,start,span,s){
  if(!win(start,start+span))return;
  const f=phase(start,start+span),size=sin(PI*f)*s;
  save(x+18*f,y-97*f,0,size);
  dot(0,0,27,'#86effa81',deep,4);
  line('M-18 1Q-19 -15 -3 -20',cream,6);dot(12,9,5,cream);end()
}
const cushionX=()=>islandX(940)-38;
extra(95,'One More Cushion',29,()=>{
  const base=islandY(810),center=cushionX(),gx=center-297;
  const sx=center+426+max(0,roamX(1283)-center-426)*(1-sandStep(t,.21,4.14));
  const come=sandStep(t,3.83,5.61),leave=sandStep(t,25.39,27.28);
  const lift=arc(3.83,5.61),one=arc(8.27,9.44),two=arc(12.81,14.58);
  const three=arc(18.86,21.13),out=arc(25.39,27.28);
  const land=.64*arch(5.61,6.17)+.76*arch(9.44,10.06)+.91*arch(14.58,15.17)
    +arch(21.13,21.74)+.33*arch(25.08,25.39);
  const bounce=33*arc(9.77,10.21)+42*arc(14.91,15.43)+54*arc(21.48,22.17);
  const fluffed=.14+.26*ease(8.09,8.48)+.22*ease(12.64,13.07)+.38*ease(18.63,19.12);
  const spring=.55*arch(7.92,8.27)+.76*arch(12.36,12.81)+.96*arch(18.37,18.86);
  const press=clamp(land+spring);
  const pillowY=base+26,bunk=(.24+.76*fluffed)*(1-.41*press)*77;
  const kx=lerp(center+191,center+7,come)+21*one-68*two+59*three+176*leave;
  const ky=lerp(base+2,pillowY-bunk,come-leave)-147*lift-167*one-272*two-396*three-187*out-bounce;
  const sewing=gate(.71,7.53,.61)+gate(10.21,12.41,.63)+gate(15.09,18.23,.57);
  const stitch=sewing*(.5+.5*cos(t*5.7));
  const bend=gate(.69,19.26,1.31);
  const needle=mixArm([.76,.46,.39,'fist'],[.47,2.13,2.01,'fist'],stitch);
  const recoil=arch(8.27,9.56)+arch(12.81,14.69)+arch(18.86,21.09);
  const pickUp=arch(26.56,27.74);
  const go={dir:1,rest:gate(.07,27.87,1.31),lean:.08+.13*bend+.11*spring-.2*recoil,
    tilt:.19*gate(5.65,7.54)+.13*sewing-.13*recoil+.18*gate(22.01,24.76),
    lookX:.76-.61*gate(22.71,24.74),lookY:.86-.87*one-1.11*two-1.59*three-.41*lift,
    mood:pick([0,'happy'],[1.18,'neutral'],[4.78,'surprised'],[6.1,'curious'],[7.37,'smug'],[8.62,'happy'],[9.6,'surprised'],[11.37,'neutral'],[12.64,'annoyed'],[13.14,'surprised'],[14.97,'curious'],[17.11,'smug'],[19.1,'surprised'],[21.44,'laugh'],[23.18,'happy'],[23.9,'wink'],[24.35,'happy'],[26.62,'laugh']),
    lead:arm([0,'hang'],[1.23,needle],[7.28,needle],[8.46,'spell'],[9.4,'cheek'],[10.46,needle],
      [12.4,needle],[13.31,'lift'],[14.44,'point'],[15.33,needle],[18.27,needle],[19.51,'up'],[20.16,'reach'],
      [21.37,'cheek'],[23.41,'shy'],[24.64,'point'],[26.63,'wave'],[28.78,'hang']),
    near:arm([0,'hip'],[1.37,'shy'],[8.18,'shy'],[9.36,'hip'],[12.87,'hip'],[13.37,'surprise'],[14.69,'shy'],
      [18.77,'shy'],[19.67,'surprise'],[21.34,'shy'],[26.56,'hip']),leadFront:true,
    rustle:.51*recoil,energy:.26*spring};
  const p=girl(go,gx,base);
  const sy=base+13-44*arc(8.48,9.12)-82*arc(12.95,13.73)-106*arc(19.2,20.04);
  const release=ease(18.88,20.67),wind=arc(18.88,20.67);
  const holdHigh=1-ease(4.54,5.69);
  const wheelX=sx-173-48*sewing+56*holdHigh,wheelY=sy-202+38*sewing-9*stitch-68*holdHigh;
  const top=lerp(.93,.68,release);
  const spool=mix([wheelX,wheelY],[kx,ky-156],release);
  spool[1]-=253*wind;
  const a=.43*sin(t*2.92)*sewing-.18*recoil+TAU*release-.1*release+.3*out;
  const so={walk:gate(.21,4.14,.57),lookX:-.93+.97*gate(22.31,24.32),
    lookY:.44-.96*one-1.33*two-1.51*three,tilt:-.14*sewing-.24*land+.22*recoil,
    squash:.38*land+.25*spring,wave:gate(21.27,23.39)+gate(25.63,27.72),
    mood:pick([0,'happy'],[4.66,'surprised'],[6.19,'shy'],[8.43,'surprised'],[9.49,'laugh'],[11.27,'happy'],[13.22,'surprised'],[14.88,'laugh'],[17.32,'shy'],[19.09,'surprised'],[21.35,'laugh'],[23.28,'happy'])};
  const hand=sumi(sx,sy,{...so,measure:true},1.26);
  so.reachL=mix(hand.left,[wheelX+38*cos(a),wheelY+38*sin(a)],1-ease(18.69,19.29));
  shade(sx,base+13,111,.18);sumi(sx,sy,so,1.26);
  const start=[p.lead[0]-5,p.lead[1]-14],last=ease(17.83,18.56);
  if(last<1){
    const from=mix(start,[wheelX,wheelY],last);
    thread(...from,lerp(from[0],wheelX,.5),lerp(from[1]+116-81*stitch,wheelY,last),wheelX,wheelY)
  }
  if(sewing>.01){
    const target=[center-114+14*stitch,pillowY-bunk*.56];
    const end=mix(start,target,sewing*(1-.53*stitch));
    const needleLine=edge(...start,...end);
    line(needleLine,deep,15);line(needleLine,'#e1fdff',8);
    thread(...end,end[0]+53*stitch,end[1]+14+36*stitch,...target);
    star(end[0],end[1],(15+16*stitch)*sewing,cream,t)
  }
  shade(center,pillowY,143,.21);picnicPillow(center,pillowY,1.11,0,press,fluffed);
  // A soft rebound comes later on each stuffing. He sleeps through every one.
  const sleep=gate(5.62,24.81,.68);
  const mouth=gate(5.93,8.23,.33)+gate(10.26,12.65,.43)+gate(15.72,18.74,.65)+gate(22.12,24.49,.41);
  if(t<5.34||t>25.42)shade(kx,base+16,69,.15);
  crab({direction:t<25.38?-1:1,walk:gate(2.94,4.17)+gate(26.91,27.51),shadow:false,
    lift:.72*lift+.55*out,glance:-.81*pickUp,
    mood:sleep>.5?'sleep':pick([0,'normal'],[1.66,'sly'],[4.65,'happy'],[24.36,'surprised'],[26.36,'happy']),
    grip:{x:36,y:-26+6*sin(4*t),amount:sleep},wave:gate(27.27,28.91)},kx,ky,1.56);
  threadReel(spool[0],spool[1],top,a);
  if(mouth>0){
    snooze(kx-69,ky-42,6.15,1.99,1.16);
    snooze(kx+62,ky-45,10.39,2.23,1.06);
    snooze(kx-68,ky-38,15.72,2.91,1.47);
    snooze(kx+61,ky-46,22.19,2.25,1.21)
  }
  for(const [j,l] of [8.27,12.81,18.86].entries()){
    const n=phase(l,l+.68+j*.33);
    if(n===0||n===1)continue;
    for(let i=0;i<11;i++){
      const side=i%2?-1:1,r=.5+.35*seed(11*i);
      const x=center+side*(42+158*n*r),y=pillowY-11-(102+j*26)*sin(n*PI)*r;
      save(x,y,-1.7*side*n+i,sin(PI*n));
      path('M-19 8Q-4 -21 22 -6Q16 10 -19 8',cream,'#b17f79',2.5);
      line('M-24 13L12 -3','#d79370',3);end()
    }
  }
  shock(sx+73,sy-175,4.9,1,1.21);
  doubt(p.head[0]+104,p.head[1]-46,9.48,true);
  shock(p.head[0]+107,p.head[1]-50,13.19,1,1.42);
  burst(center,pillowY-110,t-18.87,158);
  star(spool[0]-41,spool[1]-31,49*arch(20.64,21.58),cream,.2);
  heart(p.head[0]+108,p.head[1]-62,22.67,1.36);
  shock(kx-86,ky-109,24.44,-1,1.34);kickSand(kx,base+13,27.29,-1)
},22.62,2,[[.93,'drop'],[3.83,'hop'],[5.65,'drop'],[8.28,'hop'],[9.49,'pop'],[12.83,'hop'],[14.57,'drop'],[18.84,'magic'],[20.83,'bell'],[21.21,'drop'],[24.55,'pop'],[25.45,'hop']]);
farewells.set(95,(a,q)=>{
  const x=cushionX(),y=islandY(810)+26;
  save();c.globalAlpha*=1-smooth(q);
  shade(x,y,143,.21);picnicPillow(x,y,1.11);end()
});

invitationCarry=(story,q,k,h,age)=>{
  if(story===95){
    const spin=smooth((q-.38)/.49),lift=sin(PI*spin);
    threadReel(k.x+112*spin,k.y-(100+73*lift)*k.s,.68*(1-spin)*k.s/1.56,-.1+.14*sin(6.11*age)+spin*TAU)
  }
  if(story===93){
    const sail=smooth((q-.23)/.63),size=(1-smooth((q-.54)/.35))*k.s/1.54;
    const x=k.x+287*sail,y=k.y-115*k.s-241*sail-78*sin(PI*sail);
    letter(x,y,.73*size,-.31*sail+.07*sin(age*4));
    if(sail>0&&sail<1)for(let i=0;i<4;i++){
      const n=clamp(sail-.064*i);
      star(x-66-19*i,y+46+17*i,(16+3*i)*sin(PI*n),cream,.07*i)
    }
  }
};
}
