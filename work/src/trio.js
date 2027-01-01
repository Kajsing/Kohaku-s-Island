// The third shadow. Close interaction is staged in actor space. Flight
// paths cross the actual painting even at the smallest figure setting.
{
const softBlue='#87ffff',dusk='#513366',ivory='#fff9db';
function wash(y,Y,...colors){
  const g=c.createLinearGradient(0,y,0,Y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g
}
function bounce(a,b){
  const q=phase(a,b);return 4*q*(1-q)
}
function glint(x,y,r,col=softBlue){
  if(r<.1)return;
  glow(x,y,r*3.4,col,.71);star(x,y,r,col,.12);star(x,y,r*.61,'#fff',-.06)
}
const bond=()=>env.world?.bond||0;
const hull=(x,y,target,q)=>[lerp(x,target[0],q),lerp(y,target[1],q)];
const palm=(x,y,side,hands,q,s=1)=>q>.0001?hull(x+side*101*s,y-30*s,hands,q):undefined;

// 56 · Four folded vanes and a long bamboo spindle. The last few petals
// carry on towards the reef after the wind has let go of Kani.
function pinwheel(x,y,tilt,spin,s,fast){
  if(s<.004)return;
  save(x,y,tilt,s);
  const pole='M0 7V-203';
  line(pole,ink,16);line(pole,'#d98936',9);line('M-2 26V-186','#ffe792',3);
  for(let n of [-184,-144,-95,-52,18])line('M-5 '+n+'h10',dusk,4);
  save(0,-195,spin);
  if(fast>.001){
    save();c.globalAlpha*=.26*fast;
    dot(0,0,112,cream);
    for(let i=0;i<4;i++){c.rotate(PI/2);line('M-95 0Q-96 -64 -29 -92',ivory,9)}
    end()
  }
  for(const [a,b,z] of [['#ffa485','#fa3a31','#ae2353'],['#7ffbfe','#04c8dd','#3462ae'],
                         ['#ffec70','#ffac18','#d65731'],['#ffbee4','#ff5691','#9d3e87']]){
    path('M-5 0L-95 -91L0 -91Q33 -86 8 4Z',wash(-89,8,a,b),ink,3.8);
    path('M-11 -7Q-44 -61 -95 -91L-39 -91Q-9 -75 -11 -7',z);
    path('M-82 -86Q-40 -80 -25 -36L-33 -39Q-55 -77 -82 -86',cream);
    line('M-28 -86H-3Q16 -79 10 -54',cream,3.3);
    dot(-10,-68,5,ivory);dot(-7,-53,3.1,ivory);
    c.rotate(PI/2)
  }
  dot(0,0,23,ink);dot(0,0,19,wash(-19,18,'#fffede',gold,'#f68035'));
  dot(0,0,8,'#d42045',ink,2.4);dot(-6,-9,4,cream);end();
  if(fast>.001){
    save(0,-195,spin*.37);
    c.globalAlpha*=fast;
    for(let i=0;i<3;i++){c.rotate(TAU/3);line('M-142 18Q-152 -72 -72 -131M-158 -3Q-155 -42 -139 -68',ivory,6)}
    end()
  }
  end()
}
function squall(start,span,power){
  const strength=gate(start,start+span,.65);
  if(!strength)return;
  worldSpace();
  for(let i=0;i<22;i++){
    const q=fract((t-start)*(.43+.3*seed(i))+seed(i+43));
    const x=lerp(env.panorama?-1080:-310,env.panorama?2930:2240,q);
    const y=275+505*seed(i+17)+38*cos(t*4+i)-88*q;
    const d=.55+.76*seed(i+108);
    save(x,y,-.09+.13*sin(9*q+i),d);
    c.globalAlpha*=strength*sin(PI*q)*power;
    if(i%4===0){
      const curl='M-331 14Q-169 -2 -92 -20C68 -64 53 24 6 25Q-31 23 -16 -12';
      line(curl,'#4983ad5c',8);line(curl,'#edffffbc',4);
      line('M-190 10Q-105 -13 -57 -15','#fffceb',3)
    }else{
      line('M-137 10Q-49 -1 -26 -1','#f9ffff98',3);
      c.rotate(11*q+i);c.scale(.65,.23+.39*abs(sin(t*8+i)));sakuraPetal()
    }
    end()
  }
  end()
}
extra(56,'Too Many Pinwheels',24,()=>{
  const front=roamX(619)-147*nearCamera(),ground=roamY(767);
  const wheel=gate(.14,22.64,.77),wind=gate(5.96,15.46,1.08);
  const puff1=bounce(2.51,3.48),puff2=bounce(4.06,5.17);
  const move=sandStep(t,7.23,13.78),walk=gate(7.23,13.78,1.01);
  const gx=lerp(front,roamX(1092+92*nearCamera())-242,move),gy=ground-16*move;
  const rush=gate(7.6,14.1,.59);
  const sx=lerp(front+602,roamX(1092+92*nearCamera())+264,sandStep(t,7.6,14.1));
  const sy=ground+4;
  const lift=ease(6.76,8.59)-ease(12.85,15.4);
  const spin=1.6*ease(2.34,3.89)+4.6*ease(4.02,5.93)+TAU*(9*sandStep(t,5.87,15.99,.23)+.58*ease(16,18.55)+.84*ease(19.51,22.63));
  const hop=41*bounce(4.46,5.17)+34*bounce(15.42,16.04)+57*bounce(20.27,20.95);
  const endX=roamX(1092+92*nearCamera())+31;
  const run=ease(6.75,10.36),home=ease(10.49,15.4);
  const far=roamX(1650)+105*nearCamera();
  const kx=lerp(lerp(front+337,far,run),endX,home)+92*sin(2.17*t)*lift;
  const sky=islandY(310+240*actorSize);
  const ky=lerp(ground+10,sky,lift)-hop+19*sin(t*4)*lift;
  const angle=.07*sin(t*3)+.19*arch(4.02,5.28)+.29*wind*cos(2*t)+.18*arch(12.32,15.56);
  squall(5.55,9.74,1);
  const chase=gate(6.48,15.81,.94),catching=gate(14.86,16.39,.4);
  const stretch=gate(8.16,11.57,.82);
  const g=girl({walk,step:(gx-front)*PI/134,dir:1,jump:18*stretch,
    lookY:.87-1.82*lift,lookX:.79,lean:.33*walk-.24*arch(6.31,7.79)+.31*catching,
    energy:.39*rush,wind:.25+.75*wind,stance:16*arch(6.21,7.78),gust:wind,
    rustle:.98*wind,listen:arch(2.54,4.27)+arch(19.83,21.38),
    tilt:.08*sin(2*u)+.18*catching-.19*lift-.31*stretch,bend:28*arch(6.16,7.61)+34*arch(15.1,16.53),
    rest:.68*gate(14.26,18.43,.88),
    lead:arm([0,'hang'],[1.69,'point'],[4.18,'point'],[5.68,'hang'],[6.74,'shade'],[7.93,'raise'],[12.67,'up'],[15.37,'reach'],[16.91,'spell'],[18.84,'hang'],[20.57,'wave'],[22.92,'hang']),
    near:arm([0,'hip'],[4.19,'shy'],[6.28,'surprise'],[7.58,'back'],[13.42,'back'],[15.04,'out'],[16.32,'shy'],[18.33,'hip']),
    lockLead:.83*chase,mood:pick([0,'curious'],[2.58,'happy'],[4.57,'smug'],[6.16,'surprised'],[7.19,'annoyed'],[9.63,'curious'],[11.65,'surprised'],[15.61,'happy'],[17.45,'wink'],[17.92,'neutral'],[20.42,'laugh'],[22.87,'happy'])},gx,gy);
  const anchor=gate(14.97,16.88,.48)+gate(19.92,21.86,.39);
  shade(sx,sy,97);
  const blow=puff1+puff2;
  sumi(sx,sy,{lookX:2*gate(7.3,12.88,.71)-1,lookY:-.36-.61*lift,
    mood:pick([0,'shy'],[2.29,'surprised'],[3.58,'happy'],[4,'surprised'],[5.24,'laugh'],[6.77,'surprised'],[10.23,'sad'],[13.76,'surprised'],[15.49,'happy'],[17.81,'shy'],[20.31,'laugh'],[22.34,'happy']),
    walk:rush,tilt:-.29*blow+.19*rush-.18*anchor,squash:.53*blow+.74*arch(15.29,15.96)-.61*lift,
    reachL:palm(sx,sy,-1,[kx+60,ky-39],anchor),
    wave:gate(8.82,12.43,.73)+gate(21.33,23.44,.52)},1.03);
  for(const [a,b] of [[2.34,3.47],[3.91,5.32]]){
    for(let j=0;j<5;j++){
      const q=phase(a+j*.097,b+j*.097);
      if(q>0&&q<1){
        const z=lerp(sx-75,kx+32,q),w=lerp(sy-113,ky-358,q)+16*sin(7*q+j);
        e(z,w,6*sin(q*PI),17*sin(q*PI),cream,'#6fc2dc',2.4,-.64)
      }
    }
  }
  const flying=gate(6.76,15.4,.4);
  const scale=1.52,shrink=ease(16.45,17.92),hold=wheel*(1-shrink);
  shade(kx,ground+10,62-21*lift,.27-.18*lift);
  save(kx,ky-68,angle*.67*flying);c.translate(-kx,68-ky);
  const pivot=ky-122+5*shrink;
  if(hold>.001){
    save(kx,pivot,0,hold);
    line('M-65 0H65',ink,18);line('M-65 0H65',gold,10);line('M-41 -2H41',cream,3.8);
    end()
  }
  crab({direction:win(6.83,11.06)?1:-1,shadow:false,walk:gate(6.12,8.48)+gate(13,15.38),
    mood:pick([0,'sly'],[3.58,'happy'],[4.46,'surprised'],[5.22,'sly'],[6.64,'surprised'],[9.41,'happy'],[12.21,'surprised'],[15.49,'sad'],[17.25,'surprised'],[18.61,'sly'],[20.32,'surprised'],[21.45,'happy']),
    lift:hold,dance:gate(21.39,23.67),wave:gate(18,19.71)},kx,ky,scale);
  pinwheel(kx,pivot,angle,spin,wheel*(1.12-.79*shrink),flying+.36*puff2);
  end();
  shock(g.head[0]+78,g.head[1]-33,6.14);shock(sx+74,sy-172,6.89);
  burst(kx,pivot-188,t-16.94,125,true);shock(kx-77,ky-144,20.27,-1,.76);
  heart(sx+31,sy-174,16.22,.96);heart(kx+46,ky-199,21.56,.86)
},10.29,1,[[.42,'pop'],[4.53,'hop'],[6.74,'hop'],[10.25,'bell'],[15.42,'drop'],[16.94,'magic'],[20.31,'hop']]);


// 57 · Sumi plants a seed under the first drops. A bead runs the length
// of one vein. Kani is very proud to have caught it all by himself.
function lotus(x,y,scale,opening,tilt){
  if(scale<.002)return;
  save(x,y,tilt,scale);
  const pink=bond()>1?'#ff8b67':'#ff75b2';
  for(let i=-3;i<=3;i++){
    save(0,0,i*(.12+.31*opening),.82,1-.085*abs(i));
    const petal='M0 0Q-50 -26 0 -95Q43 -43 0 0';
    path(petal,wash(-94,0,ivory,pink,'#c94179'),'#911a52',7.4);
    line('M-8 -20Q-21 -48 -1 -84','#fff2ef',3.3);end()
  }
  e(0,-11,28,14,gold,'#a84354',3);
  for(let side of [-1,1]){
    save(0,0,side*(.29+1.57*opening));
    path('M0 0Q-34 -19 0 -74Q33 -44 0 0',wash(-67,0,ivory,pink),'#8f1948',6.9);
    line('M0 -49V-18','#ffb3c9',3.2);end()
  }
  end()
}
function dew(x,y,k){
  if(k<.005)return;
  save(x,y,0,k);
  path('M0 -38C-6 -19 -34 4 -14 20Q0 32 14 20C33 2 6 -19 0 -38',wash(-26,22,'#edffff','#32d3fa','#2689d4'),'#204d84',3.8);
  line('M-4 -14Q-16 1 -11 9',cream,5.6);dot(5,14,4,softBlue);end()
}
function lotusShelter(grow,angle,spill){
  if(grow<.001)return;
  const h=511*grow,open=smooth((grow-.24)/.76),s=(.21+.79*open);
  const stem='M-137 0C-118 '+(-h*.33)+' -213 '+(-h*.78)+' -25 '+(-h+13);
  line(stem,'#17464b',23*grow);line(stem,'#4eaf3f',14*grow);line(stem,'#d7f670',5*grow);
  e(-136,1,71*grow,9, '#6035565e');
  save(-25,-h,angle,s,grow);
  // A scalloped front rim and backlit folds, rooted at one common stalk.
  const contour='M-480 37Q-419 -65 -297 -57Q-247 -107 -162 -89Q-98 -127 -19 -96Q62 -133 179 -92Q311 -104 354 -55Q474 -54 510 36Q469 9 402 46Q305 20 237 54Q187 35 128 41L37 1L67 44Q-7 64 -103 39Q-208 64 -275 40Q-346 54 -379 30Q-431 51 -480 37Z';
  path(contour,wash(-101,52,'#d4f353','#50c94d','#168861','#146363'),'#15464e',7);
  save();c.clip(new Path2D(contour));
  for(let j=-4;j<=4;j++){
    const dx=j*107;
    path('M-2 0Q'+(.67*dx)+' -43 '+dx+' -117L'+(dx+72)+' -127Q'+(.8*dx)+' -42 -2 0','#fcff902e');
    line('M-11 0Q'+(.61*dx)+' -19 '+dx+' -88','#ceee87',4)
  }
  path('M-481 21Q-88 -10 -6 -37Q198 -34 517 28V62H-475Z','#143d50a6');
  for(let i=-3;i<=3;i++){
    const dx=i*127;
    line('M-3 -18Q'+(.71*dx)+' -5 '+dx+' 58','#7ae08a',6)
  }
  end();
  line('M-464 14Q-383 -66 -299 -49Q-248 -99 -165 -80Q-103 -117 -19 -87Q46 -118 164 -85','#efff96',6);
  for(let i=0;i<14;i++){
    const q=fract(u*.74+seed(i)),dx=(seed(i+53)-.51)*835;
    const dy=-95+66*(dx/477)**2;
    e(dx,dy,23*q,7*q,null,'#ecffffa2',3*(1-q));
    dot(dx+12*q,dy-29*sin(PI*q),6*sin(q*PI),'#f1ffff')
  }
  const bead=ease(9.23,11.67),drip=gate(8.42,11.92,.49);
  if(drip>0){
    const dx=lerp(-38,492,bead),dy=-91+92*bead*bead;
    e(dx,dy,drip*(18+22*bead),drip*(16+14*bead),'#7eeffd','#196796',4);
    e(dx-7,dy-9,14*drip,6*drip,'#fff')
  }
  if(spill>0){
    for(let i of [-450,391]){
      const q=fract(t*1.41+(i<0?.29:0));
      dew(i,34+419*q*q,.48*spill*sin(q*PI))
    }
  }
  end()
}
extra(57,'Three Under One Leaf',23,()=>{
  const x=roamX(1036),y=roamY(764);
  const grow=ease(4.34,6.11)-ease(17.39,19.41);
  const rain=gate(3,17,1.34),duck=gate(4.81,19.73,.98);
  const angle=.024*sin(2*t)+.112*gate(8.87,12.76,.94)-.073*arch(12.54,13.69);
  const gx=x-297-(1-ease(3.22,5.77))*min(497,203/actorSize);
  const approach=sandStep(t,3.54,6.29),curious=sandStep(t,9.12,11.6)-sandStep(t,13.53,15.11);
  const kx=x+210+(1-approach)*min(562,176/actorSize)+258*curious;
  const ky=y+8;
  const plant=gate(3.04,5.06,.53);
  const jump=57*bounce(3.27,3.96)+37*bounce(12.53,13.07)+41*bounce(15.97,16.76);
  const wet=gate(3.52,20.44,2.1);
  for(let j=0;j<4;j++){
    const dx=x+(j-1.6)*267+41*sin(j),dy=y+23+18*cos(j*2.7);
    e(dx,dy,125*wet,17*wet,'#329fc746');
    e(dx,dy,112*wet,13*wet,null,'#d4ffff70',3);
    const q=fract(t*1.36+j*.29);
    e(dx+23,dy,49*q*rain,11*q*rain,null,'#fff9e8bb',2.4*(1-q))
  }
  save(x,y);lotusShelter(grow,angle,gate(6,16.97));end();
  burst(x-133,y-23,t-4.18,102,true);
  glint(x-133,y-30,31*plant);
  const walk=gate(3.22,5.77,.76);
  const p=girl({walk,step:(gx-x)*PI/144,rest:.98*duck,bend:37*arch(3.08,4.51),
    stance:16*rain,lockLead:rain,tilt:.10*cos(2*t)-.25*gate(2.44,8.37,.81)+.21*gate(12.11,15.19,.67),
    lean:.2*walk-.13*arch(2.91,3.98)+.19*arch(12.82,14.54),lookX:.8,lookY:.65-1.55*gate(2.29,11.93,.84),
    listen:arch(2.17,3.54)+arch(11.74,13.29),energy:.45*walk,
    lead:arm([0,'hang'],[2.36,'spell'],[3.75,'shade'],[5.94,'shade'],[7.06,'hang'],[9.41,'hang'],[10.19,'point'],[12.86,'reach'],[14.52,'spell'],[16.68,'wave'],[19.42,'hang']),
    near:arm([0,'hip'],[2.94,'shy'],[3.48,'surprise'],[4.97,'shy'],[9.41,'hip'],[13.12,'shy'],[18.84,'hip']),
    mood:pick([0,'happy'],[2.27,'curious'],[3.08,'surprised'],[4.07,'sleep'],[5.84,'curious'],[7.03,'happy'],[10.3,'curious'],[12.21,'surprised'],[14.73,'laugh'],[16.64,'happy'],[18.64,'wink'],[19.11,'happy'])},gx,y);
  const cheer=gate(14.52,17.29,.49);
  shade(x,y,91);
  sumi(x,y,{mood:pick([0,'happy'],[2.96,'surprised'],[3.57,'shy'],[5.89,'happy'],[10.11,'neutral'],[12.31,'surprised'],[13.24,'sad'],[14.87,'laugh'],[17.1,'shy'],[19.96,'happy']),
    tilt:.16*sin(2.46*t)-.31*plant+.21*curious,
    lookX:-1+2*ease(7.21,8.46)-1.81*ease(18.14,19.28),
    lookY:.39-1.36*gate(2.7,3.6)-1.3*gate(5.25,12.68),
    squash:.77*plant-.69*arch(5.04,6.54)+.33*cheer*sin(t*9),wave:cheer,
    reachL:palm(x,y,-1,[x-123,y-20],plant),
    reachR:palm(x,y,1,[kx-62,ky-36],gate(15.04,16.03,.35)+gate(17.04,19.6,.47))},1.06);
  const active=gate(3.6,6.24,.57)+gate(9.12,11.67,.57)+gate(13.54,15.11,.41);
  shade(kx,ky,58,.23);
  crab({walk:active,shadow:false,direction:win(8.71,12.18)?1:-1,lift:gate(10.27,12.48,.61),
    mood:pick([0,'happy'],[3.19,'surprised'],[4.12,'sad'],[6.15,'happy'],[8.75,'sly'],[12.29,'surprised'],[12.74,'sad'],[14.62,'surprised'],[15.51,'happy']),
    dance:gate(15.35,18.55),wave:gate(6.39,8.37)+gate(19.51,21.54)},kx,ky-jump,1.51);
  const drop=phase(11.65,12.49);
  if(drop>0&&drop<1)dew(x+466,y-452+344*drop*drop,1.58*min(1,drop*5));
  splash(kx,ky-71,t-12.47,1.25);
  splash(kx,ky,t-13.07,.72);splash(kx,ky,t-16.76,.51);
  const flower=gate(13.74,21.72,1.09);
  lotus(kx+4,ky-jump-116-5*sin(u*5),flower*(1+.13*arch(14.54,15.47)),ease(14.29,15.41),.18*sin(u*3.1));
  burst(kx,ky-165,t-14.64,108);
  shock(p.head[0]+71,p.head[1]-62,3.06);
  shock(kx+64,ky-158,12.15);heart(x-47,y-167,15.83);heart(kx+32,ky-206,17.41,.84);
  if(bond()>1)heart(p.head[0]+101,p.head[1]-19,18.41,.91)
},8.12,1,[[2.96,'drop'],[4.19,'magic'],[6.2,'bell'],[11.7,'drop'],[12.46,'splash'],[14.57,'pop'],[16.21,'hop'],[18.19,'bell']]);


// 58 · A ray of moonlight gets caught in Sumi's bubble. The little
// stowaway makes three jumps. The last one is just long enough.
function lunarHare(x,y,s,tilt,stretch,wake,wave){
  if(s<.004)return;
  save(x,y,tilt,s*(1-.18*stretch),s*(1+.21*stretch));
  glow(0,-95,168,'#fff37c',.68);
  const white=wash(-143,1,'#fff','#fffdd6','#ffd58e'),edge='#9d4655';
  dot(-48,-35,26,white,edge,4);
  e(-20,-48,42,45,white,edge,4);
  e(-2,-41,24,31,'#fffae7');
  for(let side of [-1,1]){
    save(side*19,-141,side*(.21+.53*(1-wake)+.32*sin(4*t+side)*wave)+.23*stretch);
    path('M-16 0C-22 -35 -21 -86 0 -89Q26 -93 17 -6Z',wash(-89,-6,'#ffed93','#fffcdf',ivory),edge,4.2);
    e(0,-43,10.6,32.8,'#ffad94');line('M-2 -15Q-12 -49 -2 -67','#ffe7aa',3.3);
    end()
  }
  save(1,-104,.11*sin(2*t)-.19*(1-wake));
  const mask='M-63 2C-65 -65 41 -88 59 -19Q87 45 4 46Q-70 46 -63 2';
  path(mask,white,edge,4);
  line('M-52 -21Q-37 -56 6 -51',cream,5.3);
  for(let side of [-1,1]){
    save(10+28*side,-4,0,side,1);
    e(5,16,12,6.6,'#ffaaa2');
    if(wake>.6&&wave<.5){
      e(0,0,7.8,11*wake,ink);
      dot(-2,-4,3.8,cream)
    }else line(wave>.5?'M-9 2Q-1 -8 9 2':'M-9 2Q0 11 9 2',ink,4.7);
    end()
  }
  path('M4 5Q10 2 16 5Q10 17 4 5',ink);
  line('M-2 14Q6 21 10 11Q16 21 23 14',ink,3.2);
  // A crescent, so she can find her way back even in daylight.
  path('M12 -49Q-1 -33 25 -31Q16 -18 3 -25Q-12 -39 12 -49Z',gold,'#ba6954',2.4);
  end();
  for(let side of [-1,1]){
    e(side*25,-11,24,12,white,edge,3.4,side*.13);
    save(side*28,-58,side*(.71+.1*sin(t*4)+(side>0?wave*(1.71+.36*sin(t*8)):0)));
    e(0,14,13,22,white,edge,3.1);end()
  }
  if(bond()>=2){
    path('M-36 -61Q-32 -47 16 -49L15 -58Q-13 -50 -36 -68Z','#ff565e','#ac3953',2.6);
    dot(-11,-49,7.6,gold,ink,1.9)
  }
  end()
}
function soapMoon(x,y,r,light,squash){
  if(r<.1)return;
  save(x,y,0,r*(1+.13*squash)/100,r*(1-.14*squash)/100);
  glow(0,0,168,'#53e4ff',.37);glow(0,0,167,'#ffdf78',.77*light);
  const g=c.createRadialGradient(-12,-19,8,2,2,100);
  for(const [k,col] of [[0,'#defcff25'],[.76,'#7db7ff5f'],[.9,'#94f4fd7c'],[1,'#ff95e3dd']])g.addColorStop(k,col);
  dot(0,0,100,g,'#f8fffc',5.3);
  if(light>0){
    save();c.globalAlpha*=light;
    dot(0,0,81,wash(-83,79,'#fffef1','#fff7a4','#ffcb63'),'#ffffae',4);
    for(let i=0;i<8;i++){
      const a=i*TAU/8;dot(63*cos(a),63*sin(a),5+5*seed(i),'#efae5e57')
    }
    end()
  }
  save(0,0,.14*cos(3*u));
  line('M-86 -19Q-71 -74 -26 -82M40 77Q75 59 82 25',cream,9);
  dot(-6,-86,5,ivory);dot(-85,1,6.6,'#fff');
  line('M-64 52Q-33 86 13 83','#ffacd3',6.4);star(72,-65,26,ivory,.26);
  end();end()
}
extra(58,'The Moon Rabbit',24,()=>{
  const moonX=islandX(env.panorama?1536:1374),moonY=islandY(env.panorama?152:208);
  // Clear the roof and the flag on an established island, also at 30%.
  const gx=roamX(804)-208*nearCamera(),y=roamY(833);
  const kx=gx+449,ky=y+12,sx=gx+738,sy=y-3;
  const hand=gate(6.48,14.18,1.12),surprise=arch(11.57,12.67);
  const contact=11.77;
  const g=girl({rest:.68*gate(1,19.46,1.42),tilt:.11*sin(1.6*t)+.18*hand-.42*gate(15.34,22.64,.95),
    lean:.13*hand-.13*surprise,lookX:.79,lookY:.75-1.6*gate(1.46,3.96,.72)-.87*hand-1.72*gate(15.79,22.87,.93),
    listen:arch(2.42,3.41)+surprise,near:arm([0,'hip'],[4.47,'shy'],[12.4,'cheek'],[15.1,'shy'],[21.56,'hip']),
    lead:arm([0,'hang'],[2.04,'point'],[4.94,'hang'],[7.45,'spell'],[8.26,'reach'],[11.51,'reach'],[12.09,'spell'],[13.39,'lift'],[14.01,'throw'],[15.11,'point'],[16.88,'wave'],[17.64,'up'],[18.39,'wave'],[19.12,'up'],[20.16,'hang'],[21.52,'wave'],[23.64,'hang']),
    mood:pick([0,'happy'],[1.69,'curious'],[5.6,'surprised'],[7.67,'happy'],[9.63,'curious'],[11.72,'surprised'],[12.48,'laugh'],[13.26,'happy'],[15.81,'curious'],[17.46,'laugh'],[19.78,'happy'],[23.45,'neutral'])},gx,y);
  const catch1=bounce(5.71,6.61),catch2=bounce(14.03,14.72);
  const knees=36*catch1+22*catch2;
  shade(kx,ky,58);
  crab({lift:gate(5.01,6.99,.53)+gate(13.71,15.16,.41),direction:win(6.2,15.11)?-1:1,shadow:false,
    mood:pick([0,'happy'],[2.74,'surprised'],[4.62,'sly'],[6.15,'happy'],[9.43,'surprised'],[12.71,'happy'],[14.32,'surprised'],[16.01,'happy']),
    dance:gate(16.46,18.42),wave:gate(20.21,22.56)},kx,ky-knees,1.43);
  const receive=arch(15.37,16.08),spring=bounce(15.86,16.58);
  const blow=gate(1.32,3.37,.64),raise=gate(3.63,6.91,.56)+gate(16.62,21.34,.83);
  shade(sx,sy,97);
  const friend=sumi(sx,sy-41*spring,{mood:pick([0,'shy'],[1.21,'surprised'],[3.51,'happy'],[7.91,'neutral'],[10.31,'surprised'],[12.38,'happy'],[15.43,'sleep'],[16.29,'laugh'],[18.12,'happy'],[22.62,'shy']),
    lookX:-1+1.23*ease(15.1,16.5),lookY:-.65-.33*raise,
    wave:raise,tilt:-.18*blow-.21*arch(10.47,12.63),squash:.38*blow+.88*receive-.71*spring},1.09);
  // The bubble first touches the two lifted claws and then the open palm.
  const air=ease(2.09,4.22),bat=ease(6.09,8.35),flash=ease(8.81,10.68);
  const radius=(108+14*air)*ease(1.28,3.37);
  const bx=lerp(lerp(sx-39,kx,air),g.lead[0]+24,bat);
  const by=lerp(lerp(sy-68,ky-knees-124,air)-radius,g.lead[1]-radius+8,bat)
    -137*arch(2.09,4.22)-69*arch(4.22,6.09)-184*arch(6.09,8.35);
  const beam=gate(7.21,11.86,1.34);
  if(beam){
    save();c.globalAlpha*=beam;
    glow(moonX,moonY,161,'#ffe19a',.42);
    const ray=wash(moonY,by,'#ffdea800','#ffde882b','#ffdd826c');
    path('M'+moonX+' '+moonY+'L'+(bx-88)+' '+by+'H'+(bx+88)+'Z',ray);
    for(let i=0;i<23;i++){
      const q=fract(t*.56+i/23);
      const a=lerp(moonX,bx,q)+69*q*sin(i*8+2*t),b=lerp(moonY,by,q);
      glint(a,b,sin(q*PI)*(7+9*seed(i)),'#fff78c')
    }
    end()
  }
  const impact=arch(5.98,6.44)+arch(8.24,8.69);
  soapMoon(bx,by,radius*(1+.13*arch(11.18,contact))*(1-ease(contact,11.93)),flash,impact);
  burst(kx,ky-knees-132,t-6.06,78,true);
  burst(bx,by,t-contact,194);
  const wake=ease(10.19,11.36),toClaws=ease(13.56,14.33),toSumi=ease(14.36,15.64),toMoon=ease(16.07,21.94);
  const launch=arch(16.07,21.94),jump1=bounce(13.56,14.33),jump2=bounce(14.36,15.64);
  const solid=ease(11.48,12.07);
  const goldLight=gate(11.46,14.18,.59);
  glow(g.head[0]+43,g.head[1]+35,145,'#ffb732',goldLight*.42);
  glow(g.lead[0]+13,g.lead[1]-39,191,'#ffdf67',goldLight*.46);
  const h0=hull(bx,by+92,[g.lead[0]+24,g.lead[1]-4],solid);
  const h1=hull(...h0,[kx,ky-knees-130],toClaws);
  const [a,b]=hull(...h1,friend.top,toSumi);
  const s=lerp(.63,1.02,solid)*wake*(1-ease(20.19,22.07));
  const width=720-308*nearCamera();
  const hx=lerp(a,moonX,toMoon)-width*launch;
  const altitude=f=>(env.panorama?293:218)*f*(1-smooth((f-.78)/.22))*actorSize;
  const hy=lerp(b,moonY,toMoon)-150*jump1-194*jump2-112*launch-16*arch(12.32,13.43)+altitude(toMoon);
  const k=s*(1+(.11+.21/actorSize)*launch);
  if(launch>0){
    save();c.globalAlpha*=min(1,launch*5);
    for(let j=1;j<=23;j++){
      const q=clamp((t-.05*j-16.07)/5.87),f=smooth(q),arc=sin(PI*q);
      if(!q)continue;
      const ex=lerp(sx,moonX,f)-width*arc,ey=lerp(sy-183,moonY,f)-112*arc+altitude(f);
      glint(ex+17*sin(u*4+j),ey+21*cos(t+j),k*(11+7*seed(j))*(1-j/24),j%3?'#fff5b4':'#ffb1b8')
    }
    end()
  }
  const stretch=-.78*arch(13.24,13.79)+.58*jump1-.64*arch(14.13,14.52)+.62*jump2-receive+.6*spring;
  lunarHare(hx,hy,k,.13*sin(3*t)+.29*jump1-.19*jump2+.19*launch,stretch,ease(11.96,12.44),gate(12.59,13.5)+gate(17.39,20.78,.74));
  for(let [x,z,start] of [[kx,ky-133,14.35],[sx,sy-158,15.62]])burst(x,z,t-start,74);
  glint(moonX,moonY,(52+16/actorSize)*arch(21.3,22.85),'#fffbc8');
  shock(g.head[0]+66,g.head[1]-56,contact);heart(sx-56,sy-171,16.54,1.01);heart(kx+22,ky-141,20.4,.74)
},18.91,3,[[1.91,'drop'],[6.11,'hop'],[8.62,'magic'],[11.76,'pop'],[14.32,'hop'],[15.63,'hop'],[16.21,'magic'],[21.48,'bell']]);


// 59 · Seen head on, the fins beat in opposite perspective as the ray
// banks. Roll all three passengers about the same point on its back.
function manta(x,y,size,tilt,bank,beat,blink,smile){
  if(size<.005)return;
  save(x,y,tilt,size);
  const aqua='#8cffff',deep='#1c296d',jade='#09aacf';
  // The tail trails the rear edge by half a stroke.
  // Tuck the tip in behind the wing as she lands in the close-up.
  const tip=248+62*sin(beat)-96*nearCamera()*gate(4.02,6.73,.86);
  const tail='M14 101Q73 229 267 '+(162+35*cos(beat))+'T492 '+tip;
  line(tail,deep,17);line(tail,aqua,7);
  glint(492,tip,22);
  for(let side of [-1,1]){
    save(0,0,0,side*(1-.09*bank*side),1);
    const f=sin(beat-.61)+.32*side*bank,lag=sin(beat-1.44)+.26*side*bank;
    const dy=24+182*lag,mid=70+114*f;
    const wing='M107 -42C310 -41 411 '+(mid-42)+' 678 '+dy+'Q532 '+(mid+69)+' 374 '+(mid+65)+'Q228 200 112 158Z';
    path(wing,wash(-49,193,'#a8fff5','#09bfd0','#3373df','#383895'),deep,9);
    save();c.clip(new Path2D(wing));
    path('M159 45Q293 '+(mid-22)+' 676 '+dy+'Q412 '+(mid+21)+' 313 '+(mid+28)+'L140 125Z','#1563b7');
    path('M167 111Q359 '+(mid+51)+' 680 '+dy+'V310H155Z','#82f6e5');
    const lights=new Path2D();
    for(let i=0;i<8;i++){
      const q=i/8,a=220+401*q,b=lerp(11,dy,q*q)+46*f*sin(q*PI)+.17*mid;
      if(!i)lights.moveTo(a,b);else lights.lineTo(a,b);
      dot(a,b,13-9*q,'#e1fff6');dot(a,b,7-5*q,'#2baad7');
      if(i%3===0)star(a,b,27-13*q,ivory,.23);
      dot(a-12,b+32*(1-q),4+2*q,aqua)
    }
    line(lights,'#adfff98c',3.3);
    end();
    line('M168 -32C311 -34 426 '+(mid-36)+' 670 '+dy,aqua,7);
    glint(672,dy,27,'#58fbff');end()
  }
  const face='M-288 46C-296 -112 264 -88 288 37Q280 165 0 202Q-253 167 -288 46Z';
  path(face,wash(-54,169,'#6be8f5',jade,'#3166d0','#443582'),deep,8);
  path('M-283 57Q-235 81 -156 83Q1 66 137 81Q243 92 284 51Q258 168 0 199Q-241 166 -283 57',wash(59,185,'#efffff','#a4fff7','#6c9bf2'),deep,5);
  line('M-253 23Q-196 -45 -42 -53Q178 -59 251 14',aqua,6);
  for(let side of [-1,1]){
    save(0,0,0,side,1);
    const horn='M131 120Q218 159 259 108Q273 149 224 173Q161 201 131 120Z';
    path(horn,wash(105,180,'#ccfff7','#5cccef','#5278d2'),deep,6);
    line('M149 143Q205 175 245 140',aqua,5);
    e(209,47,38,44,'#2576b3');e(215,64,26,13,'#e590cf');
    if(blink>.68)line('M171 50Q194 21 222 47',deep,11);
    else{
      e(196,38,23,29*(1-.71*blink),deep,'#8de1e0',3);dot(188,31,9*(1-blink),cream);dot(199,55,4*(1-blink),aqua)
    }
    for(let j=0;j<4;j++)dot(57+24*j,17-j*8+j*j*2,8-1.1*j,'#adfffb');
    end()
  }
  glint(0,11,45,'#ffec8a');
  path('M-69 98Q0 109 69 98Q0 '+(126+62*smile)+' -69 98',deep,deep,6);
  if(smile>.03)e(0,110+10*smile,24*smile,10*smile,'#f888a1');
  end()
}
extra(59,'The Manta Ray Express',27,()=>{
  const ground=roamY(761),left=roamX(767)-48*nearCamera();
  const far=roamX(1528)-103*nearCamera(),finish=roamX(959);
  const summon=gate(.42,3.98,.92);
  const on=ease(4.85,7.14)-ease(20.96,23.14);
  const flight=ease(8.27,11.44)-ease(17.06,20.87);
  const third=gate(7.84,20.63,.93);
  const x=lerp(lerp(left,far,sandStep(t,8.33,13.43)),finish,sandStep(t,14.61,20.41));
  const dip=bounce(13.27,14.82),swing=gate(8.61,13.48,1.42)-gate(14.4,19.37,1.33);
  // Come in over the reef, skim the sand, then perform one deep swoop.
  const intro=ease(1.71,5.31),bye=ease(22.18,26.49),exit=1-intro+bye;
  const px=lerp(x,islandX(1538-82*nearCamera()),exit);
  const high=islandY(301+343*actorSize)+64*nearCamera();
  const py=lerp(lerp(ground+64,high,flight)+dip*103+23*flight*sin(2.4*t),islandY(551),exit)
    -108*arch(1.7,5.32)-171*arch(22.18,26.52)-141*on
    +gate(2.81,6.54,1.48)*(83+29/actorSize);
  const size=gate(1.76,26.48,1.43)*(.87+.16*flight-.47*exit);
  const slope=.087*sin(2.19*t)*flight+.15*swing+.13*dip-.27*exit+.076*arch(4.4,6.12);
  const beat=2.69*t+.36*sin(t*3);
  const lift=gate(12.81,15.38,.73);
  const catchKani=bounce(13.12,15.04);
  const spring=arch(13.21,15.11);
  const boardK=gate(5.83,22.37,.94),boardG=gate(6.44,22.22,.93),boardS=gate(5.23,23.04,.91);
  // Deck points are measured in the rotated plane, while each hop starts
  // and lands at the original, level sand mark.
  const seat=(dx,dy,q,jump,restX,restY)=>{
    const a=px+size*(dx*cos(slope)-dy*sin(slope)),b=py+size*(dx*sin(slope)+dy*cos(slope));
    return [lerp(restX,a,q),lerp(restY,b,q)-jump]
  };
  const [gx,gy]=seat(-104,-57,boardG,(179-54*nearCamera())*(bounce(6.44,7.37)+bounce(21.29,22.22)),x-247,ground);
  const [sx,sy]=seat(74,-59,boardS,112*(bounce(5.23,6.14)+bounce(22.13,23.04)),x+13,ground+3);
  const up=135*(bounce(5.83,6.77)+bounce(21.43,22.37))+catchKani*(227-63*nearCamera());
  const [kx,ky]=seat(245,-11,boardK,up,x+298,ground+6);
  if(size>.003){
    save(px,py,0,size);
    glow(0,53,382,'#18e7ff',.68);
    for(let i=0;i<39;i++){
      const q=fract(u*.71+seed(16+i)),wing=seed(127+i)-.5;
      const a=1053*wing-488*swing*q,b=29+306*q+100*wing*sin(beat-1.13);
      const clearance=islandY(1061)-py-size*b;
      const k=sin(q*PI)*(1+.68*flight)*smooth(clearance/42);
      if(i%3===0)star(a,b,17*k,i%2?ivory:softBlue,.11);
      else dot(a,b,(4+7*seed(i))*k,null,softBlue,3.2*k)
    }
    end();
    if(bond()>=2&&flight>.015){
      const f=flight,dx=lerp(-490,449,ease(13.17,16.56));
      manta(px+dx,py+308-101*nearCamera()+17*cos(u*3),.19*f,-.11*sin(t*2),0,3.91*t,0,1)
    }
  }
  const ride=gate(5.2,22.8,.93);
  manta(px,py,size,slope,swing,beat,arch(7.14,8.46)+arch(14.2,15.44)+arch(22.53,23.42),ride);
  for(let i=0;i<3;i++){
    const q=phase(.34+.33*i,2.1+.33*i);
    if(q>0&&q<1){
      const ex=lerp(sx+65,islandX(1515),q),ey=lerp(sy-97,islandY(557),q)-88*sin(q*PI);
      glint(ex,ey,(24+7*i)*sin(q*PI))
    }
  }
  const d=gate(12.92,15.31,.51);
  const g=girl({rest:gate(6.34,22.29,1.17),shadow:!boardG,dir:1,wind:.34+.51*ride,lookX:.91,
    lookY:.67-.94*gate(1.61,5.31)-1.48*lift+.23*third,tilt:.09*sin(t*2.7)+slope-.16*d,
    lean:.14*boardG-.16*swing+.21*d,energy:.26*third,rustle:.69*swing,listen:arch(2.01,3.63)+spring,
    lead:arm([0,'hang'],[1.16,'point'],[3.57,'wave'],[5.36,'hang'],[6.62,'up'],[7.94,'hang'],[10.64,'throw'],[13.13,'point'],[14.23,'wave'],[15.51,'reach'],[16.71,'hang'],[19.28,'wave'],[21.44,'raise'],[22.62,'wave'],[25.08,'wave'],[26.74,'hang']),
    near:arm([0,'hip'],[3.07,'shy'],[6.64,'out'],[8.47,'hip'],[11.53,'back'],[13.89,'surprise'],[15.25,'shy'],[17.58,'back'],[19.44,'hip'],[21.33,'out'],[23.18,'hip']),
    mood:pick([0,'curious'],[2.01,'surprised'],[3.71,'happy'],[6.56,'laugh'],[7.66,'smug'],[8.95,'surprised'],[10.27,'laugh'],[13.32,'surprised'],[15.39,'happy'],[16.54,'wink'],[17.12,'laugh'],[20.62,'happy'],[24.35,'curious'],[25.89,'happy'])},gx,gy);
  if(boardS<1)shade(x+13,ground+3,97,.27*(1-boardS));
  const saveFriend=gate(14.03,16.29,.62);
  sumi(sx,sy,{lookX:1-1.92*gate(8.17,12.86,.97),lookY:-.65*lift+.65*third*(1-lift)-.71*summon,
    wave:gate(2.56,4.71)+gate(8.27,11.93)+gate(16.29,18.68)+gate(23.23,25.9),
    tilt:.25*swing+.14*sin(3*t),squash:.36*summon-.62*spring+.72*arch(14.91,15.72),
    reachR:palm(sx,sy,1,[kx-51,ky-16],saveFriend),
    mood:pick([0,'shy'],[.46,'surprised'],[2.27,'happy'],[6.15,'laugh'],[10.1,'happy'],[13.03,'surprised'],[15.28,'shy'],[16.37,'laugh'],[19.28,'happy'],[25.38,'shy'])},1);
  crab({direction:win(8.65,13.13)||win(22.86,26.23)?1:-1,shadow:!boardK,lift:spring,rim:.68*ride,wave:gate(2.41,4.54)+gate(16.51,18.41)+gate(22.73,25.78),
    mood:pick([0,'normal'],[2.05,'surprised'],[4.47,'sly'],[6.03,'happy'],[8.67,'surprised'],[10.46,'happy'],[13.14,'surprised'],[15.39,'sly'],[16.29,'happy'])},kx,ky,1.39);
  shock(g.head[0]+83,g.head[1]-59,2.24);
  shock(kx+48,ky-156,13.08);heart(sx-21,sy-197,15.61,1.06);
  burst(px,py,t-1.93,112,true);burst(px,py,t-25.83,127,true);
  heart(kx+38,ky-146,24.78,.93)
},11.71,3,[[.43,'magic'],[2.04,'splash'],[5.33,'hop'],[6.04,'hop'],[6.69,'hop'],[8.37,'magic'],[13.14,'hop'],[15.03,'drop'],[17.24,'bell'],[21.51,'hop'],[23.05,'magic'],[25.86,'splash']]);


// 60 · One picture, three signatures. Everything on the postcard is
// clipped to the opening sheet. Its crimped edges are the keel of the boat.
// Paint portrait poses directly, leaving endpoint tracking to the live cast.
function islandPortrait(k,x,y,q){
  if(q<=.002)return;
  const bob=sin(PI*q);
  save(x,y+57*(1-q),.06*bob*(k-1),q+.24*bob);
  const aura=['#ffe692','#ff8a75','#ebc6ff'][k];
  glow(0,-82,131,aura,.72);
  dot(0,-83,91,wash(-170,5,ivory,aura),'#ad5353',3);
  dot(0,-83,85,null,cream,6);
  if(!k){
    // Let her ears stick up out of the roundel.
    save();const crop=new Path2D('M-82 -257H82V-82A82 82 0 1 1 -82 -82Z');
    c.clip(crop);
    drawKohaku(c,-3,449,1.18,u,{mood:win(17.16,18.05)?'wink':'laugh',lead:'shy',near:'shy',
      dir:1,tilt:.09+.05*sin(2*t),lookX:.45,lookY:.11,wind:.24,shadow:false});end()
  }else if(k===1){
    drawCrab(c,0,-17,1.68,u,{direction:1,mood:'happy',lift:.43*gate(12.49,14.31),dance:gate(17.17,21.67),shadow:false})
  }else{
    globalThis.drawSumi(c,0,-11,.92,u,{mood:win(17.88,20.23)?'laugh':'happy',wave:.54+.27*sin(t*4),
      tilt:-.093+.084*cos(2*t),lookX:-.68,age:t})
  }
  end()
}
function memoryCard(q,marks,heartBeat){
  if(q<.002)return;
  const creamPaper='#fff3c9',rim='#a4534d';
  const w=368,h=177,corner=315*(1-q);
  const a=-h+100*(1-q),b=h-114*(1-q),l=w-142*(1-q);
  const sheet=new Path2D('M'+(-l)+' '+b+'L-368 '+(a+corner*.43)+'L'+(-w+corner)+' '+a+
    'H'+(w-corner)+'L368 '+(a+corner*.43)+'L'+l+' '+b+'Z');
  path(sheet,wash(a,b,'#fffdec',creamPaper,'#ffd7a1'),'#7d3c4f',6);
  save();c.clip(sheet);
  for(let i=0;i<36;i++){
    save(-370+21*i,-171,0,1.4);
    path('M-8 0H2L-2 7H-12Z',i%2?'#218393':'#e0454e');end()
  }
  for(let i=0;i<36;i++){
    save(-359+21*i,161,0,1.4);
    path('M-8 0H2L-2 7H-12Z',i%2?'#218393':'#e0454e');end()
  }
  const frame=new Path2D('M-347 -149H347V149H-347Z');
  path(frame,wash(-155,141,'#344584','#c67798','#ffb073','#ffed88'),'#ba6648',4.4);
  save();c.clip(frame);
  // A tiny sunset drawing of the bay and the shrine gate.
  dot(0,-17,105,wash(-128,44,'#fffade','#ffe69c','#ffbe55'));
  for(let side of [-1,1]){
    save(0,0,0,side,1);
    path('M31 53Q77 24 126 36L159 29L190 31L241 7L264 17L330 -7L357 3V70H31Z','#9a5684');
    path('M58 62Q78 29 194 51L243 35L282 42L312 21L360 26V95H58Z','#523e75');
    for(let i=0;i<3;i++){
      const dx=109+72*i,dy=-112+13*i;
      path('M'+dx+' '+dy+'q16 -12 32 -9 12 -23 49 -6 33 -4 54 15Z','#ffdeac68')
    }
    end()
  }
  path('M-349 64H349V150H-349Z',wash(64,150,'#35678b','#25a7ac','#13a8bb'));
  for(let i=0;i<30;i++){
    const dx=619*(seed(i+11)-.5);
    e(dx,73+68*seed(i+52),19+21*seed(i+15),2.1,i%3?'#a2ffe580':'#fff0c1a8')
  }
  path('M-303 134Q-262 93 -177 87C-56 81 185 63 282 106Q346 136 230 148H-213Z','#f3ac72','#f5e89e',5);
  for(let i=0;i<31;i++){
    const a=seed(i+7)*691-346,y=seed(i+351)*147-150;
    star(a,y,3.8+5*seed(i+4),cream,.2)
  }
  for(let [x,y,j] of [[-316,49,.81],[304,55,.7]]){
    save(x,y,0,j);
    line('M-29 5L-24 -69M29 5L24 -69M-42 -46H42','#992842',11);
    line('M-31 6L-25 -65M29 5L24 -65M-41 -48H41','#ff6d43',4);
    line('M-47 -78Q0 -62 47 -78',ink,12);
    line('M-41 -69Q0 -59 41 -69',gold,3);end()
  }
  for(let i=0;i<3;i++){
    const x=(i-1)*201;
    if(marks[i]<1){
      save(x,-4);c.globalAlpha*=(1-marks[i])*.67;
      dot(0,0,66,'#ffecbe48');
      for(let j=0;j<21;j++){
        const a=j*TAU/21;dot(65*cos(a),65*sin(a),3.7,creamPaper)
      }
      star(0,0,31+7*sin(4*t+i),cream,.13);end()
    }
    islandPortrait(i,x,83,marks[i])
  }
  const festoon=gate(16.49,22.17,.82);
  if(festoon>0){
    // The impressions of three different friends share one strip of sand.
    save(0,119,0,festoon);
    for(let side of [-1,1])line('M'+side*48+' 0h'+side*133,'#a84442',3.3);
    for(let i of [-1,1]){
      dot(i*193,0,5,ivory,'#a84442',2.2);dot(i*209,0,3.2,ivory)
    }
    littleHeart(0,-2,1.31+.22*heartBeat);end()
  }
  end();
  line(frame,'#fff6dc',2.5);
  // Close the folded corners from outside, keeping a clear fold shadow.
  if(corner>.05){
    for(let i of [-1,1]){
      save(0,0,0,i,1);
      path('M'+(w-corner)+' '+a+'V'+(a+corner*.62)+'L368 '+(a+corner*.43)+'Z',wash(a,b,'#b8fff0','#38aaaf'),'#2d6c77',4);end()
    }
    const fold=89*(1-q);
    path('M-368 '+(b-fold)+'Q0 '+(b-fold*.23)+' 368 '+(b-fold)+'L'+l+' '+b+'H'+(-l)+'Z',creamPaper,'#2a7081',5)
  }
  end()
}
function guideStar(x,y,angle,s){
  if(s<.002)return;
  save(x,y,angle,s);
  glow(0,0,141,'#28edff',.85);
  const outline='M-17 -22Q-12 -66 1 -70Q13 -67 18 -22Q50 -28 67 -21C78 -13 45 -1 28 8C32 19 54 48 43 54Q31 59 0 29Q-34 60 -43 54Q-54 50 -28 8Q-76 -10 -67 -20Q-60 -27 -17 -22Z';
  path(outline,wash(-66,56,'#bcfffa','#50e7ee','#0379e1'),'#116187',6.5);
  line(outline,'#e3ffff',3.5);
  for(let i=0;i<5;i++){
    save(0,0,i*TAU/5);
    path('M-9 -4L0 -56L9 -4Z','#cefff6');
    dot(0,-39,4,'#128bd2');dot(1,-26,3.4,'#138ad6');end()
  }
  dot(0,0,14,'#146ec9','#effffb',3);dot(0,0,8,'#ffffcd');end()
}
function writeSky(start,from,to,col){
  const done=ease(start,start+1.23);
  if(!done||done===1)return;
  const q=phase(start,start+1.23);
  for(let i=0;i<19;i++){
    const k=clamp(q-i*.014),d=smooth(k);
    const x=lerp(from[0],to[0],d)+83*sin(PI*k)*cos(start);
    const y=lerp(from[1],to[1],d)-103*sin(PI*k);
    const a=sin(PI*q)**.62*(1-i/19)*(.64+.36/actorSize);
    if(i===0)glint(x,y,51*a,col);else dot(x,y,14*a,i%2?col:cream);
    glint(x+24*sin(9*i),y+18*cos(9*i),11*a,col)
  }
}
// One soft ribbon unfolds at the sides. The points are fixed
// in the sky. A slow slide changes only the light, never the number of stars.
function paperFestival(X,Y){
  const fade=.53*gate(18.07,23.12,1.33);
  if(!fade)return;
  worldSpace();
  for(let side of [-1,1]){
    const reach=env.panorama?1280:811;
    {
      const band=1,col='#80ffff';
      const k=ease(18.07+band*.29,20.06+band*.31);
      save(X,Y+11,0,side,1);c.globalAlpha*=fade;
      const shape=new Path2D();shape.moveTo(0,0);
      for(let i=0;i<27;i++){
        const q=i/26,d=q*k;
        const x=d*reach,y=sin(PI*d)*(129-141*band+61*sin(t*1.8-4*q+band))+78*d*cos(8*d+band)+75*d;
        shape.lineTo(x,y);
        const b=sin(PI*q)**.6*k;
        if(i%3===0)glint(x,y,(7+6*seed(i))*b,col);
        if(i%4===0)star(x+14*cos(i*4),y-84*q+17*sin(i*3+u),10*b,i%3?ivory:col,.32)
      }
      for(let [w,f] of [[31,.13],[14,.18],[3.3,.57]]){
        save();c.globalAlpha*=f;line(shape,col,w);end()
      }
      end()
    }
  }
  end()
}
extra(60,'Our Island Home',29,()=>{
  const close=nearCamera(),gx=islandX(774-123*close),gy=islandY(792);
  const together=gate(12.23,28.59,2.14),cheer=gate(17.07,21.61,.91);
  const kx=gx+296-58*together,ky=gy+12;
  const sx=gx+601-154*together,sy=gy+6;
  const starX=islandX(1504),starY=islandY(850);
  const boatX=islandX(1080),boatY=islandY(894);
  const wake=gate(1.81,27.59,1.35);
  const lift=ease(4.12,7.21)-ease(23.39,26.83);
  const open=ease(8.81,10.43)-ease(21.3,23.82);
  // Clear a place for the moon. A small swell on the third signature,
  // then the card recedes as their hearts rise from the sand.
  const frame=.85+.055*gate(15.04,19.36,1.37)-.115*gate(18.98,23.72,2.2);
  const cardX=986+6*sin(1.7*t),cardY=290+7*sin(2.16*t)+22*(1-frame);
  const att=.035*sin(t*1.22)-.026;
  const bx=lerp(boatX,islandX(cardX),lift)+72*arch(4.12,7.21)-175*arch(23.39,26.83);
  const settle=arch(26.77,27.46)-.42*arch(27.46,28.28);
  const by=lerp(boatY,islandY(cardY),lift)-26*settle;
  const convoke=ease(.63,2.23)-ease(25.71,27.77);
  const carried=gate(1.2,3.63,.69);
  const hand=[sx+155,sy-148+18*sin(3*t)];
  const rise=ease(2.42,3.93)-ease(23.46,25.89);
  const perch=[bx+21,by-(159+32*open)*lerp(1,frame,open)*lerp(1,1/actorSize,lift)];
  const [zx,zy]=hull(...hull(starX,starY-26,hand,convoke),perch,rise);
  const zHeight=zy-173*arch(.63,2.23)-207*arch(2.42,3.93)-191*arch(23.46,25.89)-94*arch(25.71,27.77);
  const starts=[9.27,11.02,15.26],marks=starts.map(v=>ease(v+1.08,v+1.69));
  const shine=arch(16.73,17.92)+arch(18.21,19.37);
  paperFestival(cardX,cardY);
  if(open>.001){
    save(bx,by-(1-open)*65/actorSize,att,(.46+.54*open)*lerp(1,frame,open)/actorSize);
    glow(0,0,471,'#ffd578',.64*open);
    memoryCard(open,marks,shine);end()
  }
  // The wax paw stays on the hull until the painted side faces us.
  const boat=1-smooth(open/.42);
  if(boat>.001){
    const s=lerp(1,1.77/actorSize,lift);
    if(t>26.48){
      const foam=gate(26.52,28.85,.56);
      e(bx,boatY+6,172*foam,18*foam,'#a9ffed48','#bbfff1',3*foam)
    }
    save(bx,by,att+.16*sin(4*t)*(1-lift)+.36*settle,s);c.globalAlpha*=boat;
    if(!lift)shade(0,0,84,.18);
    glow(0,-36,146,'#5affef',.53*wake);
    globalThis.strandpost.boat(c,0,0,1,t);end()
  }
  if(convoke<1)shade(starX,starY,64,.18*(1-convoke));
  guideStar(zx,zHeight,-.11+.13*sin(3*t)+TAU*(convoke+rise),lerp(1,.69/actorSize,lift));
  const huddle=gate(12.24,17.84,.92),liftHand=gate(8.13,10.48,.57);
  const watch=gate(4.01,24.14,1.52);
  const lead=arm([0,'hang'],[1.93,'point'],[4.24,'spell'],[6.23,'wave'],[7.94,'spell'],[8.86,'lift'],[9.59,'throw'],[11.21,'hang'],[13.39,'point'],[14.45,'reach'],[15.33,'wave'],[16.91,'wave'],[17.61,'up'],[19.35,'wave'],[21.56,'hang'],[23.78,'spell'],[26.62,'reach'],[28.69,'hang']);
  const g=girl({rest:gate(3.47,27.76,1.42),tilt:.15*huddle-.21*watch+.066*sin(t*2.34),lean:.19*huddle-.1*cheer,
    lookX:.76,lookY:.66-1.6*watch+1.74*huddle,listen:arch(2.07,3.26)+arch(15.96,17.31),
    lead:mixArm(lead,[1.76,2.71,2.66+.39*sin(t*8),'open'],cheer),
    near:arm([0,'hip'],[4.13,'shy'],[8.04,'hip'],[9.31,'out'],[11.27,'shy'],[14.28,'hip'],[16.8,'shy'],[18.34,'out'],[21.07,'shy'],[26.71,'hip']),
    mood:pick([0,'curious'],[2.62,'surprised'],[4.38,'happy'],[7.58,'curious'],[8.86,'wink'],[9.32,'happy'],[12.64,'curious'],[15.37,'happy'],[17.47,'laugh'],[19.62,'happy'],[23.71,'curious'],[25.19,'happy'],[27.11,'wink'],[27.69,'happy'])},gx,gy);
  const nudge=gate(13.71,15.09,.39);
  const step=gate(12.21,14.43,.57)+gate(26.47,28.61,.49);
  const hop=56*bounce(10.49,11.31)+66*bounce(17.21,18.08)+29*bounce(18.08,18.63);
  if(hop>.1)shade(kx,ky,51);
  crab({direction:win(7.46,12.58)||win(18.92,21.46)?-1:1,walk:step*.49,lift:gate(10.03,11.63,.44),
    wave:gate(4.49,6.42)+nudge+cheer,dance:gate(11.89,12.92)+gate(23.97,25.32),
    shadow:hop<=.1,mood:pick([0,'normal'],[1.31,'surprised'],[3.48,'happy'],[5.72,'surprised'],[8.82,'sly'],[10.89,'happy'],[13.26,'normal'],[14.05,'happy'],[16.47,'surprised'],[17.36,'happy'])},kx,ky-hop,1.48);
  const push=gate(15.1,16.39,.42),jump=68*bounce(15.16,16.09)+39*bounce(17.54,18.39);
  const shy=gate(12.35,15.32,.42);
  shade(sx,sy,97,.26);
  const f=sumi(sx,sy-jump,{mood:pick([0,'neutral'],[.82,'surprised'],[2.16,'happy'],[4.12,'shy'],[6.13,'surprised'],[8.43,'happy'],[12.51,'shy'],[15.21,'surprised'],[16.61,'happy'],[17.77,'laugh'],[20.71,'happy'],[24.81,'shy'],[26.39,'happy']),
    walk:.68*step,wave:gate(7.43,9.12)+push+cheer+gate(26.44,28.18),tilt:.31*carried-.16*shy+.13*sin(t*2.61),
    squash:.42*shy-.61*push+.42*arch(16.05,16.54),lookX:1-1.88*gate(2.51,25.49,.94),lookY:-.81*watch+.99*shy,
    reachR:palm(sx,sy,1,[hand[0],hand[1]+13],carried),reachL:palm(sx,sy,-1,[kx+56,ky-79],nudge)},1.06);
  const colors=['#ffc16f','#ff837c','#afedff'];
  const signatures=[g.lead,[kx,ky-hop-134],f.right];
  magic(g.lead[0]+22,g.lead[1]-31,.59*liftHand);
  for(let i=0;i<3;i++){
    const x=islandX(cardX+(i-1)*201*frame),y=islandY(cardY);
    writeSky(starts[i],signatures[i],[x,y],colors[i]);
    burst(x,y,t-starts[i]-1.12,75/actorSize,i===2)
  }
  if(cheer>0){
    const y=islandY(cardY-116*frame-9*sin(2*t));
    littleHeart(islandX(cardX),y,cheer*.81/actorSize,.13*sin(2*t))
  }
  burst(bx,by,t-4.18,101,true);burst(bx,by,t-26.87,104,true);

  if(bond()>=2)heart(kx+31,ky-155,26.39,1.23)
},18.61,3,[[.68,'drop'],[2.57,'bell'],[4.13,'magic'],[6.84,'bell'],[9.44,'pop'],[11.72,'hop'],[14.12,'drop'],[15.27,'magic'],[16.46,'bell'],[19.25,'bell'],[21.89,'magic'],[24.38,'bell'],[26.87,'splash']]);
}

