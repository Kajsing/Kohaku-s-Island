// Between stories in island mode the cast goes about their day. Each
// vignette returns to the same neutral position at the end of the pause.
const rests=[];
function moment(name,seconds,draw){rests.push({name,seconds,draw})}
moment('A Little Break',13,()=>{
  const sky=env.world?.event?gate(5.56,11.76,1.22)*sin(PI*(env.world.phase??0)):0;
  const gaze=gate(2.07,6.11,.82),wink=gate(8.35,10.76,.46);
  const nod=arch(3.56,4.76);
  const a=sin(10*t),hello=gate(7.36,11.63,.93),touch=gate(9.23,10.45,.46);
  const point=env.world?.event?gate(6.7,9.37,.51):0,follow=env.world?.event?gate(7.46,10.52,.62):0;
  const p=girl({mood:pick([0,'neutral'],[3.46,'curious'],[6.28,'happy'],[8.91,'wink'],[9.37,'happy'],[11.57,'neutral']),
        lead:mixArm(mixArm('hang',[1.32,2.77+.13*a,2.86+.46*a,'open'],wink),[.71,.86,1.12,'open'],hello),
        lean:.084*gaze+.13*nod+.38*hello-.37*follow,bend:17*nod+68*hello-54*follow,
        tilt:.13*gaze-.14*wink-.18*sky-.26*follow,lookX:.46+.41*gaze+.49*hello,lookY:.86*gaze-.95*sky+.96*hello-1.6*follow,listen:sky+.45*nod});
  const washing=env.world?.wash;
  const loss=Number.isFinite(washing)?smooth((washing-.51)/1.31)*(1-smooth((washing-9.14)/2.41))*gate(2,9.36,.73):0;
  const trot=gate(7.27,9.39,.38)+gate(10.47,12.76,.31);
  const kx=lerp(C,max(C-229,p.lead[0]+53),gate(7.28,12.76,1.87));
  if(point)glow(kx-47,H-108,84,'#6dffcb',.72*point);
  crab({walk:trot,direction:loss>.44?1:t<9.46?-1:1,balance:{x:87,y:-103,f:(env.sumiVisit||0)*gate(8.86,11.21,.56)},grip:{x:39,y:-91,amount:point},rim:point,
    wave:gate(2.48,4.35)+.55*gate(6.43,8.52,.62)+gate(9.26,11.75),glance:-.83*gaze-.94*hello,
    lift:.58*gate(2.69,3.98,.38)+touch,mood:loss>.44?'sad':win(2.31,11.87)?'happy':'normal'},kx,H-58*arch(9.34,10.18));
  if(env.crowned){
    const gleam=gate(8.82,10.38,.54);
    star(kx+4,H-141*B-58*arch(9.34,10.18),36*gleam,cream,t*.4)
  }
  if(point)star(kx-50,H-126,28*point,'#93ffe7',t*.9);
  if(t>9.51&&t<10.32)star(p.lead[0]+6,p.lead[1],20*arch(9.51,10.32),gold,t*2)
});
function tossToPeg(at){
  if(!at||t<at||t>=at+1.28)return;
  const throwUp=at<11?1:ease(at,at+.41),f=ease(at+.39,at+1.28);
  const x=lerp(C,islandX(1307),f),y=lerp(H-(76+2*sin(3.8*u)+45*throwUp)*B,islandY(676),f)-83/actorSize*sin(PI*f);
  const scale=lerp(.78*B,.25/actorSize,f),angle=.16*f+.43*sin(TAU*f);
  const gleam=arch(at+.09,at+1.24);
  glow(x,y-38*scale,146*scale,'#ffd059',.77*gleam);
  globalThis.wearKaniCrown(x,y,scale,angle);
  star(x+41*scale*sin(angle),y-52*scale,39*gleam*scale,'#fff8c6',t)
}
moment('Morning Stretches',15,()=>{
  // She leads the first stretch. He calls for one more and this time she copies him.
  const first=gate(1.24,7.85,1.38),again=gate(9.61,13.41,.84),lift=first+again;
  const bend=key([0,0],[2.5,0],[3.77,-1],[4.32,-1],[5.86,1],[6.36,1],[7.42,0],
    [10.33,0],[11.03,1],[11.41,1],[12.33,0]);
  // Lift in a wide V. Lower the top tail as the arms open.
  const reach=1.98+.105*first-.31*again;
  const tidy=env.crowned?gate(7.43,9.79,.65):0,approach=env.crowned?gate(6.39,10.81,1.71):0;
  const tap=env.crowned?arch(8.13,8.94):0;
  const smallStep=gate(.37,7.99,.92);
  girl({watchStep:.47*(arch(.37,1.29)+arch(7.07,7.99)),lead:mixArm(mixArm('hang',[reach,reach+.39,2.45+.19*bend,'open'],lift),[.48,1.28-.25*tap,.46,'point'],tidy),
    near:mixArm('hip',[-reach,-reach-.42,-2.45+.12*bend,'open'],lift),
    lean:.235*bend+.33*tidy,tilt:-.065*bend+.17*gate(7.6,10),sway:-12*bend,energy:.17*lift,
    bend:34*tidy+42*tap+24*arch(.81,1.95)+17*arch(7.16,8.03)+29*arch(9.32,10.22)+18*arch(12.81,13.78),
    listen:arch(8.67,9.68),rustle:-.98*first-.76*again,
    mood:pick([0,'neutral'],[1.14,'sleep'],[2.62,'laugh'],[6.91,'sleep'],[7.95,'curious'],
      [9.58,'happy'],[10.56,'laugh'],[12.61,'happy'],[14.36,'neutral']),
    lookY:gate(7.31,10.23)+.71*gate(12.32,14.57)},X-118*smallStep);
  const copy=gate(3.35,8.15,.85),lead=gate(8.66,12.64,.52);
  const raise=env.crowned?gate(3.43,6.42,.84):0;
  const adjust=gate(6.11,8.78,.41),toss=env.hangCrown?gate(13.46,14.46,.39):0;
  crab({walk:approach>0?gate(6.43,8.11)+gate(9.11,10.81):0,direction:t<9.21?-1:1,back:!!env.sumiVisit&&win(6.23,9.3),
    crownTilt:-.23*adjust,crownLift:47*raise-11*adjust+14*arch(8.51,9.38),
    park:env.hangCrown&&t>=env.hangCrown,lift:copy+lead+toss,grip:{amount:copy+lead+toss,x:73+5*sin(6*t)-32*(raise+toss)+24*arch(6.41,7.83),y:-65-11*cos(t*4)*(1-raise-toss)-47*(raise+toss)},wave:gate(12.62,14.37),glance:-1.6*gate(8.26,10.32),
    mood:pick([0,'normal'],[2.03,'surprised'],[3.82,'sleep'],[7.9,'normal'],[8.72,'happy'],[13.88,'normal'])},C-163*approach,H);
  tossToPeg(env.hangCrown)
});
moment('The Butterfly',17,()=>{
  const a=ease(0,6.8),b=ease(8.82,11.86),d=ease(13.45,17);
  const p=girl({lead:arm([0,'hang'],[3.11,'hang'],[5.98,'spell'],[10.07,'spell'],[11.94,'hang']),
    near:arm([0,'hip'],[4.2,'shy'],[9.49,'shy'],[12.17,'hip']),
    mood:pick([0,'neutral'],[2.26,'curious'],[5.52,'happy'],[8.4,'wink'],[8.81,'happy'],[11.1,'curious'],[12.83,'laugh'],[14.12,'happy'],[16.2,'neutral']),
    lookX:.43-.96*gate(.1,3.54,.8),lookY:-.81*gate(.61,4.56,1.49)+.71*gate(5.3,14.23,1.64),tilt:.141*sin(t*1.41)});
  crab({mood:win(11.98,14.55)?'surprised':'normal',glance:-1.45*gate(11.76,14.46,.33),wave:gate(14.49,15.95)});
  const x=lerp(lerp(lerp(islandX(358),p.lead[0]+21,a)+81*sin(4*t)*(1-a),C+5,b),islandX(1923),d);
  const y=lerp(lerp(lerp(islandY(183),p.lead[1]-13,a)-83*arch(.2,6.8)+74*cos(3.66*t)*(1-a),H-(env.crowned?197:125),b)-79*arch(8.82,11.86),islandY(264),d)+32*sin(t*5)*arch(13.51,17);
  const landing=gate(10.47,14.82,1.08)+.81*gate(5.54,9.79,.94);
  if(landing)glow(x,y-3,76,'#fff868',.74*landing);
  const glint=gate(13.71,16.86,.64);
  if(glint)glow(x,y,106,'#51eaff',.74*glint);
  save(x,y,.23*sin(t*4.55),gate(.17,16.91,.73)*(1+.23*a+1.41*landing+.66*glint));
  for(let i of [-1,1]){
    save(0,0,0,i*(.63+.19*landing+.32*sin(22*t)),1);
    path('M0 0C14 -39 44 -18 15 -2C34 9 10 24 0 1','#fff7cf','#5b3874',3.3);
    e(13,-11,6.6+3*glint,4.3+2*glint,glint>.21?'#48dfff':'#fffa8a',null,0,-.8);dot(11,5,4,'#f37148');end()
  }
  line('M-3 -14L0 -5L4 -14M0 -7L0 6',ink,2.5);end()
});
moment('A Distant Sail',16,()=>{
  worldSpace();
  const pos=phase(0,16),x=440+1313*pos,y=563+3*sin(t*3);
  save(x,y,.045*sin(t*3),gate(0,16,1.2)*.94);
  c.globalAlpha=.78;
  const reply=gate(10.49,14.89,.79),signal=gate(11.19,14.39,.51);
  if(reply>.001){
    save(-29-6*reply,1,-.13*reply,reply);
    path('M-7 1V-11H8L12 3Z','#357eb0',ink,2);
    line('M2 -1Q-9 -4 -12 -13',cream,5);dot(-11,-13,3,'#ffbd85',ink,1);
    const flag=.52+.65*sin(7.5*t)*signal;
    save(-12,-12,-flag,signal);line('M0 0V-24','#5b3045',3);
    path('M0 -33Q-18 -47 -43 -36L-54 -17L-40 -20Q-21 -31 0 -9Z','#ed2739','#fff1b1',2.4);
    dot(-13,-26,4,'#fff4c9');end();
    dot(0,-11,11,'#ffb56f','#5b3045',2);
    dot(-6,-11,1.9,ink);dot(1,-11,1.9,ink);
    path('M-14 -16Q-13 -21 -7 -22Q0 -32 9 -20L11 -16Z',cream,ink,1.6);end()
  }
  path('M-45 0H43L31 10H-26Z','#413253');
  path('M-6 -68L-6 -5H-36Q-12 -43 -6 -68','#fffbe1','#e6bb86',1);
  path('M-1 -63Q35 -28 32 -9H0Z','#ffe3bd','#eaac7a',1);
  path('M-5 -69l-17 3 17 6Z',redColor);line('M-4 -70V0','#613357',2.2);
  e(-20,11,67,2.55,'#ebffffac');end();end();
  const watch=gate(4.27,14.66,1.21);
  const turn=gate(3.87,14.71,.92),follow=gate(6.76,13.16,1.3);
  girl({back:turn>.5,seaTurn:turn,tailTurn:1-.33*sin(gate(4.09,14.95,.92)*PI),headTurn:1-.3*sin(turn*PI),lead:mixArm('hang',[1.56,3.01,3.26+.4*sin(8*t),'open'],watch),
    lean:.108*watch+.17*follow,tilt:-.14*watch+.25*follow,lookX:2*pos-1,lookY:-.13,
    mood:win(4.64,9.39)?'curious':win(9.39,14.5)?'happy':'neutral'});
  crab({back:win(5.8,13.82),crownLift:39*gate(9.9,12.62,.61),lift:gate(9.8,12.72,.56),direction:pos<.65?-1:1,wave:gate(11,14.59),mood:win(8.18,13.71)?'happy':'normal'})
});
moment('Along the Water’s Edge',18,()=>{
  const right=key([0,X],[1.11,X],[4.93,roamX(1386)],[7.28,roamX(1386)],[12.35,roamX(374)],[13.46,roamX(374)],[16.19,X]);
  const dir=win(6.39,12.94)?-1:1;
  const walk=gate(.96,5.13,.95)+gate(7.04,12.63,.97)+gate(13.36,16.32,.68);
  const feetY=Y-64*gate(1.4,15.89,4.14);
  const turn=arch(6.06,6.72)+arch(12.61,13.27);
  const foot=(right-X)*dir*PI/136;
  const returnWave=(env.world?.reef&16)&&env.world?.bond>1?gate(14.55,17.98,.61):0;
  if(returnWave){
    worldSpace();
    // A passing patch of clear water reveals the stones before the wave.
    save();c.globalAlpha*=.46*gate(14.55,17.36,.98);
    globalThis.ebbArch?.(c,1242,937+1.5*sin(5*t),.28);
    end();
    save(1454,870+3*sin(6*t));
    const a=returnWave,tip=(19*sin(t*7)-4)*a;
    const arm=new Path2D();arm.moveTo(0,0);arm.bezierCurveTo(25*a,-20*a,-24*a,-33*a,tip,-51*a);
    c.lineCap='round';line(arm,'#511f66',16*a);line(arm,'#bb5bc8',12*a);
    line(arm,'#ef96df',5*a);dot(tip,-51*a,4.2*a,'#ffd3dd');
    e(0,0,38*a,5*a,'#36cacec2','#e1ffff',2*a);
    end();end()
  }
  const trail=sin(t*3);
  for(let i=0;i<7;i++){
    const a=gate(1.21+i*.53,10+i*.46,.9);
    if(a>0){
      const x=lerp(X,roamX(1537),(i+1)/8),y=Y-10-49*smooth(i/5)+(-1)**i*8;
      e(x,y,15,4,'rgba(151,93,76,'+a*.22+')',null,0,-.12)
    }
  }
  // A leapfrog on the way out. On the way back they choose separate lanes.
  const leap=arch(1.89,3.34),dip=arch(1.62,2.04)+arch(3.22,3.68);
  const aside=gate(7.59,12.41,1.08);
  const nudge=arch(4.67,5.56),call=gate(11.57,13.61,.42),watch=gate(4.75,7.79,.62);
  girl({dir,walk,step:foot,seaTurn:watch,back:watch>.65,lookX:.52-1.42*call,lookY:.6+.35*leap-1.53*watch,energy:walk*.15,tilt:trail*.039-.12*leap-.26*watch-.15*call,
    lead:mixArm('hang','out',leap),near:mixArm('hip','out',leap),bend:33*dip,
    mood:leap>.32?'laugh':win(3.4,6.26)||win(13.21,16.14)?'happy':'neutral',jump:27*turn+154*leap},right,feetY-46*aside,S-.106*gate(1.7,15.71,3.65));
  crab({direction:right<C?-1:1,grip:{amount:nudge,x:71,y:-108},back:gate(4.68,7.53,.39)>.62,walk:gate(3.44,5.53)+gate(8,10.8)+gate(13.16,16.18),balance:{x:54,y:-79,f:gate(4.98,5.91,.26)},wave:gate(2.84,3.81,.26)+call+returnWave*ease(15.91,16.56),mood:win(2.11,2.87)||win(4.6,8.41)?'surprised':win(12.5,16)?'happy':'normal'},
    key([0,C],[3.48,C],[5.29,roamX(1448)],[8.04,roamX(1448)],[10.61,roamX(723)],[13.48,roamX(723)],[16.23,C]),H-94*nudge+76*aside+58*gate(1.43,5.63,1.3));
  for(let a of [6.39,12.94]){
    let z=gate(a-.28,a+.41,.22);
    if(z>0){
      for(let i=0;i<23;i++){
        const q=i*.273+19*(t-a);
        e(right+cos(q)*174,feetY-258+sin(.62*q)*172,22*z,6*z,'#ffdde9','#fff1d2',1.8,q+.12)
      }
    }
  }
});
moment('A Moment to Breathe',12,()=>{
  // A single cherry petal chooses a perch. Kani presents it like a crown.
  const doze=gate(.42,6.49,1.74),watch=gate(5.87,8.27,.64);
  const wonder=env.world?.event==='aurora'?gate(4.44,7.36,.71):0;
  const bow=key([0,0],[8.19,0],[8.96,1],[9.54,1],[10.78,0]);
  const nod=gate(9.31,10.55,.47),salute=env.crowned?gate(9.02,10.96,.42):env.sumiVisit?gate(8.06,9.52,.46):0;
  girl({mood:pick([0,'neutral'],[1.91,'sleep'],[wonder>.01?4.65:6.13,'curious'],[7.72,'happy'],[8.61,'sleep'],
      [10.19,'happy'],[11.71,'neutral']),
    near:arm([0,'hip'],[1.94,'shy'],[6.86,'shy'],[8.24,[.27,2.33,2.36,'loose']],[9.79,[.27,2.33,2.36,'loose']],[11.52,'hip']),
    lead:mixArm(mixArm('hang',[1.56,2.38,2.49,'point'],wonder),[-.7,-.41,-.49,'loose'],bow),
    tilt:.22*doze+.12*watch+.17*bow-.45*wonder,lean:-.061*doze+.62*bow-.14*wonder,sway:-20*bow,
    bend:35*bow,lookY:.21+.67*gate(5.76,11.67)-1.81*wonder,listen:arch(5.66,6.78),rustle:.33*bow});
  const present=gate(6.43,7.21,.33)+gate(7.37,8.39,.4);
  const tossing=env.hangCrown&&t>=env.hangCrown;
  crab({mood:win(3.47,5.69)||win(9.53,10.31)?'sleep':win(6.01,11.14)?'happy':'normal',
    wave:gate(5.69,6.51),park:tossing,lift:max(present,salute),grip:{amount:salute,x:39,y:-102},dance:gate(6.1,8.23),glance:-1.3*present,
    crownTilt:-.34*nod,crownLift:-8*nod+49*salute});
  tossToPeg(env.hangCrown);
  if(env.crowned){
    const gleam=arch(9.49,10.32);
    if(gleam>0){glow(C,H-169,69,'#7affef',.62*gleam);star(C,H-170,19*gleam,'#a5fff2',1.3*t)}
  }
  const wind=env.world?.breeze??.4;
  const fall=phase(.82,6.06),rise=ease(9.66,12);
  const x=C-(1-fall)*(344+85*cos(9*fall))+rise*(172+86*wind);
  const y=H-(env.crowned||tossing?172-10*nod+61*salute:98+41*salute)-471*(1-fall)-36*sin(4*PI*fall)-52*rise-3*nod;
  const appear=gate(.82,11.96,1.04);
  if(appear>0){
    save(x,y,.23+1.6*(1-fall)*sin(11*fall)+4*rise,appear);
    sakuraPetal();end()
  }
});
