// Between stories in island mode the cast goes about their day. Each
// vignette returns to the same neutral position at the end of the pause.
const rests=[];
function moment(name,seconds,draw){rests.push({name,seconds,draw})}
moment('En lille pause',13,()=>{
  const sky=env.world?.event?gate(5.56,11.76,1.22)*sin(PI*(env.world.phase??0)):0;
  const gaze=gate(2.07,6.11,.82),wink=gate(8.35,10.76,.46);
  const nod=arch(3.56,4.76);
  const a=sin(10*t);
  girl({mood:pick([0,'neutral'],[3.46,'curious'],[6.28,'happy'],[8.91,'wink'],[9.37,'happy'],[11.57,'neutral']),
        lead:mixArm('hang',[1.32,2.77+.13*a,2.86+.46*a,'open'],wink),
        lean:.084*gaze+.13*nod,bend:17*nod,
        tilt:.13*gaze-.14*wink-.18*sky,lookX:.46+.41*gaze-.95*wink,lookY:.86*gaze-.95*sky,listen:sky+.45*nod});
  crab({wave:gate(2.48,4.35)+gate(9.26,11.75),glance:-.83*gaze,
    lift:.58*gate(2.69,3.98,.38),mood:win(2.31,11.87)?'happy':'normal'})
});
moment('Morgengymnastik',15,()=>{
  // She leads the first stretch. He calls for one more and this time she copies him.
  const first=gate(1.24,7.85,1.38),again=gate(9.61,13.41,.84),lift=first+again;
  const bend=key([0,0],[2.5,0],[3.77,-1],[4.32,-1],[5.86,1],[6.36,1],[7.42,0],
    [10.33,0],[11.03,1],[11.41,1],[12.33,0]);
  // Lift in a wide V. Lower the top tail as the arms open.
  const reach=1.98+.105*first-.31*again;
  girl({lead:mixArm('hang',[reach,reach+.39,2.45+.19*bend,'open'],lift),
    near:mixArm('hip',[-reach,-reach-.42,-2.45+.12*bend,'open'],lift),
    lean:.235*bend,tilt:-.065*bend+.17*gate(7.6,10),sway:-12*bend,energy:.17*lift,
    bend:24*arch(.81,1.95)+17*arch(7.16,8.03)+29*arch(9.32,10.22)+18*arch(12.81,13.78),
    listen:arch(8.67,9.68),rustle:-.98*first-.76*again,
    mood:pick([0,'neutral'],[1.14,'sleep'],[2.62,'laugh'],[6.91,'sleep'],[7.95,'curious'],
      [9.58,'happy'],[10.56,'laugh'],[12.61,'happy'],[14.36,'neutral']),
    lookY:gate(7.31,10.23)+.71*gate(12.32,14.57)});
  const copy=gate(3.35,8.15,.85),lead=gate(8.66,12.64,.52);
  crab({lift:copy+lead,wave:gate(12.62,14.37),glance:-1.6*gate(8.26,10.32),
    mood:pick([0,'normal'],[2.03,'surprised'],[3.82,'sleep'],[7.9,'normal'],[8.72,'happy'],[13.88,'normal'])})
});
moment('Sommerfuglen',17,()=>{
  const a=ease(0,6.8),b=ease(9.91,13.46),d=ease(13.45,17);
  const p=girl({lead:arm([0,'hang'],[3.11,'hang'],[5.98,'spell'],[10.07,'spell'],[11.94,'hang']),
    near:arm([0,'hip'],[4.2,'shy'],[9.49,'shy'],[12.17,'hip']),
    mood:pick([0,'neutral'],[2.26,'curious'],[5.52,'happy'],[8.4,'wink'],[8.81,'happy'],[11.1,'curious'],[12.83,'laugh'],[14.12,'happy'],[16.2,'neutral']),
    lookX:.43-.96*gate(.1,3.54,.8),lookY:-.81*gate(.61,4.56,1.49)+.71*gate(5.3,14.23,1.64),tilt:.141*sin(t*1.41)});
  crab({mood:win(11.98,14.55)?'surprised':'normal',wave:gate(14.2,15.77)});
  const x=lerp(lerp(lerp(islandX(358),p.lead[0]+21,a)+81*sin(4*t)*(1-a),C+5,b),islandX(1923),d);
  const y=lerp(lerp(lerp(islandY(183),p.lead[1]-13,a)-83*arch(.2,6.8)+74*cos(3.66*t)*(1-a),H-(env.crowned?184:122),b)-79*arch(9.94,13.47),islandY(264),d)+32*sin(t*5)*arch(13.51,17);
  save(x,y,.23*sin(t*4.55),gate(.17,16.91,.73));
  for(let i of [-1,1]){
    save(0,0,0,i*(.63+.32*sin(22*t)),1);
    path('M0 0C14 -39 44 -18 15 -2C34 9 10 24 0 1','#f5a733',ink,2.5);
    e(13,-11,6.6,4.3,'#fffa8a',null,0,-.8);dot(11,5,4,'#f37148');end()
  }
  line('M-3 -14L0 -5L4 -14M0 -7L0 6',ink,2.5);end()
});
moment('Sejl i det fjerne',16,()=>{
  worldSpace();
  const pos=phase(0,16),x=440+1313*pos,y=563+3*sin(t*3);
  save(x,y,.045*sin(t*3),gate(0,16,1.2)*.94);
  c.globalAlpha=.78;
  path('M-45 0H43L31 10H-26Z','#413253');
  path('M-6 -68L-6 -5H-36Q-12 -43 -6 -68','#fffbe1','#e6bb86',1);
  path('M-1 -63Q35 -28 32 -9H0Z','#ffe3bd','#eaac7a',1);
  path('M-5 -69l-17 3 17 6Z',redColor);line('M-4 -70V0','#613357',2.2);
  e(-20,11,67,2.55,'#ebffffac');end();end();
  const watch=gate(4.27,14.66,1.21);
  girl({lead:mixArm('hang',[1.56,3.01,3.26,'loose'],watch),
    lean:.108*watch,tilt:-.14*watch,lookX:2*pos-1,lookY:-.13,
    mood:win(4.64,9.39)?'curious':win(9.39,14.5)?'happy':'neutral'});
  crab({direction:pos<.65?-1:1,wave:gate(11,14.59),mood:win(8.18,13.71)?'happy':'normal'})
});
moment('Langs vandkanten',18,()=>{
  const right=key([0,X],[1.11,X],[5.58,roamX(1537)],[7.28,roamX(1537)],[12.35,roamX(374)],[13.46,roamX(374)],[16.19,X]);
  const dir=win(6.39,12.94)?-1:1;
  const walk=gate(.96,5.75,.95)+gate(7.04,12.63,.97)+gate(13.36,16.32,.68);
  const feetY=Y-64*gate(1.4,15.89,4.14);
  const turn=arch(6.06,6.72)+arch(12.61,13.27);
  const foot=(right-X)*dir*PI/136;
  const trail=sin(t*3);
  for(let i=0;i<7;i++){
    const a=gate(1.21+i*.53,10+i*.46,.9);
    if(a>0){
      const x=lerp(X,roamX(1537),(i+1)/8),y=Y-10-49*smooth(i/5)+(-1)**i*8;
      e(x,y,15,4,'rgba(151,93,76,'+a*.22+')',null,0,-.12)
    }
  }
  girl({dir,walk,step:foot,lookY:.6,energy:walk*.15,tilt:trail*.039,
    mood:win(3.4,6.26)||win(13.21,16.14)?'happy':'neutral',jump:27*turn},right,feetY,S-.106*gate(1.7,15.71,3.65));
  crab({direction:right<C?-1:1,walk:gate(3.7,6.3)+gate(8,10.8)+gate(13.16,16.18),mood:win(4.6,8.41)?'surprised':win(12.5,16)?'happy':'normal'},
    key([0,C],[3.77,C],[6.06,roamX(1448)],[8.04,roamX(1448)],[10.61,roamX(723)],[13.48,roamX(723)],[16.23,C]),H);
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
moment('Et åndehul',12,()=>{
  // A single cherry petal chooses a perch. Kani presents it like a crown.
  const doze=gate(.42,6.49,1.74),watch=gate(5.87,8.27,.64);
  const bow=key([0,0],[8.19,0],[8.96,1],[9.54,1],[10.78,0]);
  const nod=gate(9.31,10.55,.47);
  girl({mood:pick([0,'neutral'],[1.91,'sleep'],[6.13,'curious'],[7.72,'happy'],[8.61,'sleep'],
      [10.19,'happy'],[11.71,'neutral']),
    near:arm([0,'hip'],[1.94,'shy'],[6.86,'shy'],[8.24,[.27,2.33,2.36,'loose']],[9.79,[.27,2.33,2.36,'loose']],[11.52,'hip']),
    lead:mixArm('hang',[-.7,-.41,-.49,'loose'],bow),
    tilt:.22*doze+.12*watch+.17*bow,lean:-.061*doze+.62*bow,sway:-20*bow,
    bend:35*bow,lookY:.21+.67*gate(5.76,11.67),listen:arch(5.66,6.78),rustle:.33*bow});
  const present=gate(6.43,7.21,.33)+gate(7.37,8.39,.4);
  crab({mood:win(3.47,5.69)||win(9.53,10.31)?'sleep':win(6.01,11.14)?'happy':'normal',
    wave:gate(5.69,6.51),lift:present,dance:gate(6.1,8.23),glance:-1.3*present});
  const wind=env.world?.breeze??.4;
  const fall=phase(.82,6.06),rise=ease(9.66,12);
  const x=C-(1-fall)*(344+85*cos(9*fall))+rise*(172+86*wind);
  const y=H-(env.crowned?172:98)-471*(1-fall)-36*sin(4*PI*fall)-52*rise-3*nod;
  const appear=gate(.82,11.96,1.04);
  if(appear>0){
    save(x,y,.23+1.6*(1-fall)*sin(11*fall)+4*rise,appear);
    sakuraPetal();end()
  }
});
