// Strandpost · The keepsakes and the actors share the same ground anchors.
// The sea, including the distant mail route, is always in island coordinates.
{
const shellX=582,shellY=862,boatX=1080,boatY=894,starX=1504,starY=850;
const lagoon='#116187',ice='#dfffff',aqua='#49ffe9';
function colourWash(x,y,X,Y,...stops){
  const g=c.createLinearGradient(x,y,X,Y);
  stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));
  return g
}
function vignette(x,y,angle,s,draw){
  if(s<.003)return;
  save(x,y,angle,s);draw();end()
}
// A close relative of the guest from the afternoon nap. The feet alternately
// catch up with the load. The stalks and the heavy whorl settle later.
function hermit(x,y,clock,peek=0,run=0,dir=1,nod=0,reach=0){
  const step=clock*14.1,stride=sin(step),lag=sin(step-1.08);
  const up=3.1*run*abs(stride);
  save(x,y,0,-dir*1.29,1.29);
  shade(0,0,66,.23);
  for(let i=-1;i<=1;i++){
    const a=step+i*2.08;
    save(17*i-8,0);
    const leg='M-1 -23Q-18 -14 '+(-10+10*run*cos(a))+' '+(-2-10*run*max(0,sin(a)));
    line(leg,ink,9.5);line(leg,'#ff987b',5.3);end()
  }
  save(8+run*2.4*lag,-4-6*peek-up,.13*lag*run-.13*nod);
  path('M-49 -7C-76 -49 -41 -97 4 -90Q42 -88 46 -57Q58 -62 60 -49Q79 -46 76 -27Q68 -5 41 0Q-3 10 -49 -7Z',
    colourWash(-4,-95,2,-3,'#fff5e3','#ffc4d8','#df83ce','#9f4ab3'),ink,4.2);
  line('M48 -57Q64 -12 21 -10C-43 -6 -37 -69 2 -68Q36 -65 30 -39Q24 -22 5 -31Q-8 -38 3 -48','#893d82',8);
  line('M46 -57Q57 -18 21 -15C-37 -9 -32 -66 2 -65Q30 -62 28 -40Q24 -29 12 -31','#ffeed5',4.4);
  e(-20,-76,14,5,cream,null,1,-.38);
  line('M55 -44Q62 -39 58 -33M26 -79L32 -72','#fff4d7',4);
  path('M-50 -4Q-71 -43 -37 -52Q-4 -46 -4 -4Z','#632d63','#ffe1b6',4);
  end();
  if(peek>.002){
    save(-21,-10-up,.04*stride*run-.21*nod,peek);
    e(-24,-17,32,19,'#ffab77',ink,3.3);
    for(let i of [-1,1]){
      save(-29+i*13,-20,.085*i+.035*sin(3*clock+i));
      line('M0 0V-29',ink,9);line('M0 0V-29','#ff947a',4);
      e(0,-29,11.8,14.4,cream,ink,3);
      if(nod>.58||fract(clock*.243)>.975)line('M-6 -28Q0 -35 6 -28',ink,3.6);
      else {dot(-3,-29,6.6,ink);dot(-5,-32,2.4,cream)}
      end();e(-27+i*24,-14,5.7,3.5,'#f46b7d')
    }
    line('M-39 -17Q-28 -6 -20 -17',ink,3.3);
    const px=-56-14*reach,py=-13-17*reach;
    const forearm='M-44 -11L'+px+' '+py;
    line(forearm,ink,9);line(forearm,'#ff987b',4.4);
    save(px,py,-.31-reach*.45);
    path('M4 5Q-16 9 -10 -10L-3 -5L-1 -16Q17 -8 4 5Z','#ff8666',ink,2.9);end();
    end()
  }
  end()
}
function seal(x,y,s){
  vignette(x,y,-.09,s,()=>{
    dot(0,0,19,'#c32242','#6f2041',3);
    dot(0,-2,15,'#fc4938','#ff9760',1.8);
    e(0,3,7,5,cream);dot(-8,-4,3.4,cream);dot(0,-7,3.6,cream);dot(8,-4,3.4,cream)
  })
}
// The inside of the paper is warm white. Its reverse carries a jade border.
function mailBoat(x,y,a=0,s=1,open=1,light=0,withHalo=true,sent=false){
  vignette(x,y,a,s,()=>{
    if(light&&withHalo)glow(0,-41,153,'#47fff0',.85*light);
    const edge=light?'#48bbd1':ink;
    const h=35+69*open;
    path('M-109 -56L-46 -63H47L112 -56L59 -8H-65Z',lagoon,edge,4);
    path('M-75 -18L-8 '+(-h)+'L4 '+(-h-5)+'L70 -19Z',colourWash(-56,-39,45,-62,cream,'#fff8dd','#ffe0af'),edge,4);
    path('M4 '+(-h-3)+'L-4 -21L67 -19Z',light?'#ffe39d':'#86e0d1');
    line('M4 '+(-h+5)+'L-4 -21','#3b7d92',2.8);
    path('M-116 -59Q-4 -30 116 -59L67 -2H-67Z',colourWash(0,-52,0,-1,'#fffef2','#ffefcc','#e2c5bd'),edge,4.5);
    path('M-109 -53L-20 -9L-66 -6ZM108 -53L20 -9L65 -6Z',light?'#22e2e8':'#1d96a3');
    line('M-70 -8Q-4 -4 70 -8',light?aqua:lagoon,5);
    line('M-101 -52Q0 -29 101 -52','#fff',3.3);
    seal(0,-24,1);
    if(sent){star(43,-27,22,'#1c3687',.3);star(43,-27,15,'#33c7ff',.3)}
    if(light){
      line('M-108 -53L-66 -4H66L108 -53',ice,3.2);
      if(h>60)line('M-38 -60L4 '+(-h-4)+'L39 -60',ice,3.2)
    }
  })
}
// A blue sea star in the last thread of foam. A shallow cast shadow keeps
// the points grounded even in the middle of a pulse.
function seaStar(x,y,clock,intensity=1,spin=0,foam=0){
  const pulse=.5+.5*cos(clock*2.46);
  save(x,y);
  shade(0,0,54,.24);
  e(4,-4,85,11,'#1ad6ed33');
  glow(0,-27,138,'#00cbff',intensity*(.52+.22*pulse));
  glow(1,-28,89,aqua,intensity*(.54+.26*pulse));
  save(0,-29,spin-.11,1,.68);
  const form='M-17 -22Q-12 -66 1 -70Q13 -67 18 -22Q50 -28 67 -21C78 -13 45 -1 28 8C32 19 54 48 43 54Q31 59 0 29Q-34 60 -43 54Q-54 50 -28 8Q-76 -10 -67 -20Q-60 -27 -17 -22Z';
  path(form,colourWash(0,-60,0,54,'#bcfffa','#50e7ee','#0379e1'),lagoon,6.5);
  if(foam>0){save();c.globalAlpha*=foam;line(form,'#11245c',18);line(form,'#fff',8);end()}
  line(form,ice,intensity>1.1?6.6:3.4);
  for(let j=0;j<5;j++){
    save(0,0,j*TAU/5);
    path('M-9 -4L0 -56L9 -4Z','#cefff6');
    dot(0,-39,4,'#128bd2');dot(1,-26,3.4,'#138ad6');end()
  }
  dot(0,0,14,'#146ec9','#effffb',3);dot(0,0,8,'#ffffcd');end();
  star(28,-43,12*pulse*intensity,ice,.13);
  star(-33,-25,9*(1-pulse)*intensity,ice,.24);
  end()
}
function propContext(ctx,x,y,s,fn){
  const previous=c;c=ctx;
  save(x,y,0,s);c.lineJoin=c.lineCap='round';
  try{fn()}finally{end();c=previous}
}
globalThis.strandpost={
  letter(ctx,x,y,s=1,fold=0,stamp=1,reply=false){propContext(ctx,x,y,s,()=>letter(0,0,1,fold,stamp,reply))},
  shell(ctx,x=shellX,y=shellY,scale=.3,clock=0,peek=0){
    propContext(ctx,x,y,scale,()=>hermit(0,0,clock,peek))
  },
  boat(ctx,x=boatX,y=boatY,scale=.3,clock=0){
    propContext(ctx,x,y,scale,()=>{shade(0,0,78,.17);mailBoat(0,0,.022*sin(2.8*clock))})
  },
  glow(ctx,x=starX,y=starY,scale=.3,clock=0){
    propContext(ctx,x,y,scale,()=>seaStar(0,0,clock))
  }
};

function sandFlecks(x,y,amount,side){
  if(amount<.01)return;
  for(let i=0;i<15;i++){
    const f=fract(seed(i)+t*(1.9+.75*seed(i+8)));
    e(x+side*(42+95*f),y-6-4*f*(1-f)*(12+39*seed(i+12)),
      (2+6*seed(i))*amount,3.8*amount,i%3?'#ffe9a7':'#ce7654',null,1,side*(f-.5))
  }
}
function flag(x,y,angle,strength){
  vignette(x,y,angle,strength,()=>{
    line('M0 16V-149',ink,9);line('M0 16V-149','#febb52',4.4);
    dot(0,-150,8,gold,ink,3.5);
    // Both rows of squares follow the same fold through the silken flag.
    const corner=(a,b)=>[a*23+1,-137+b*23+a*(3+4*sin(4*t-a*.92))];
    for(let i=0;i<4;i++)for(let j=0;j<3;j++){
      const cloth=new Path2D();cloth.moveTo(...corner(i,j));
      for(const [a,b] of [[i+1,j],[i+1,j+1],[i,j+1]])cloth.lineTo(...corner(a,b));
      cloth.closePath();path(cloth,(i+j)%2?cream:'#e9354a',ink,2.1)
    }
    e(-1,0,12,10,'#ffdbbe',ink,2);line('M-6 -1H5','#d58783',1.7)
  })
}

// 40 · The front runner celebrates early. Two lanes let the loaded runner
// overtake him without either of the silhouettes changing size or depth.
extra(40,'The House That Raced',23,()=>{
  const close=nearCamera(),gx=islandX(774-123*close),gy=islandY(737-65*close);
  const start=islandX(1239-302*close),finish=islandX(656);
  const kY=islandY(822-33*close),sY=islandY(shellY+7*close)+24;
  const lane=gate(.42,20.86,1.03);
  save(finish,(kY+sY)/2-11,.16,1,(sY-kY+36)/180);
  c.globalAlpha*=lane;
  // Continue the checks on the waving flag down to the sand.
  path('M-28 -90H28V90H-28Z','#fff2ca','#744047',5);
  for(let i=0;i<7;i++){
    const a=-90+180*i/7,b=-90+180*(i+1)/7;
    const edge=i%2?28:-28;
    path('M0 '+a+'H'+edge+'V'+b+'H0Z','#492e4a')
  }
  end();
  const go=arch(3.64,4.65),listen=arch(8.43,9.52)+arch(12.32,13.07);
  const turn=gate(13.54,17.92,.56);
  const cheer=gate(14.55,18.79,.88),laugh=gate(16.29,18.46,.53);
  const startle=arch(12.59,13.74);
  const p=girl({
    tilt:.19*lane-.38*turn+.13*listen,lookY:.75,lookX:1,
    lean:.08*lane+.19*go-.18*startle+.048*laugh*sin(12*t),
    headTurn:(turn<.5?1:-1)*(1-.26*sin(PI*turn)),
    mood:pick([0,'happy'],[1.9,'smug'],[3.86,'happy'],[6.62,'curious'],[8.51,'sad'],[10.31,'curious'],
      [12.69,'surprised'],[14.72,'happy'],[16.33,'laugh'],[18.5,'happy'],[20.36,'wink'],[20.83,'happy']),
    lead:arm([0,'hang'],[1.34,'grip'],[2.8,'raise'],[3.67,'raise'],[4.32,'point'],[5.43,'grip'],
      [13.52,'grip'],[14.85,'raise'],[17.45,'raise'],[19.35,'grip'],[21.76,'hang']),
    near:arm([0,'hip'],[6.8,'hip'],[8.51,'cheek'],[11.53,'cheek'],[12.98,'surprise'],[14.86,'shy'],[19.75,'hip']),
    listen,rustle:startle+.6*go,energy:.43*cheer},gx,gy);
  flag(...p.lead,.24+.17*sin(3*t)+1.16*go+cheer*.55*sin(6.48*t),gate(.48,21.21,.56));
  const fast=gate(4.09,7.37,.54),proud=gate(7.42,12.88,.59),chase=gate(13.53,16.18,.43);
  const stop=finish+max(97,48/actorSize);
  const kx=key([0,start],[1.68,start-25],[3.55,start-25],[4.09,start+15],[7.28,stop],
    [8.14,stop+32],[12.68,stop+32],[13.17,stop+59],[14.93,stop-47],[16.18,stop+42],[18.13,stop+42],[19.1,stop+9]);
  const flyBy=gate(12.46,14.62,.35),bow=arch(18.14,19.12);
  crab({direction:win(7.6,12.87)?1:-1,walk:fast+chase+gate(18,19.12),
    mood:pick([0,'normal'],[2.2,'sly'],[4.2,'happy'],[7.43,'sly'],[9.34,'happy'],[12.74,'surprised'],[15.3,'sad'],[18.49,'happy']),
    lift:gate(7.43,8.94,.39),wave:gate(9.21,12.63)+gate(19.13,21.26),
    dance:.77*proud,glance:-2*flyBy,rim:.26+.37*flyBy,pinch:{'-1':bow}},kx,kY+21*ease(15.6,16.9),B);
  sandFlecks(kx,kY,fast+.7*chase,1);
  shock(kx,kY-112,12.73,-1,1.05);
  const first=start+160,home=islandX(shellX);
  const step=arch(4.33,5.24)+arch(5.82,6.69)+arch(8.77,9.41);
  const rush=gate(9.51,15.08,.65);
  const crossing=key([0,first],[4.37,first],[5.28,first-36],[5.83,first-31],[6.68,first-77],
    [8.8,first-77],[9.54,first-56],[14.91,home-19],[15.51,home],[23,home]);
  const sy=lerp(sY,islandY(shellY),ease(15.6,17.28))+17*close*gate(10.27,14.31,.84);
  const hello=gate(.76,21.88,.62)*(1-.82*gate(4.3,5.26,.42)-.67*gate(7.17,8.71,.56));
  const face=ease(15.65,16.39);
  hermit(crossing,sy,t,hello,rush+step*.73,
    (face<.5?-1:1)*(1-.72*sin(PI*face)),step+.9*arch(16.41,17.36)+arch(19.2,20.15),bow);
  sandFlecks(crossing+51,sy,rush,1);
  if(rush>.1)for(let i=0;i<3;i++){
    const dx=104+27*i+26*fract(t*3+i*.3);
    line('M'+(crossing+dx)+' '+(sy-86+i*24)+'h'+(63*rush),'#fff9ce',4*rush)
  }
},13.85,1,[[4.11,'hop'],[9.54,'pop'],[14.24,'bell']]);

function coconut(x,y,angle,scale){
  vignette(x,y,angle,scale,()=>{
    path('M-94 -1C-96 -67 -57 -110 2 -109Q94 -105 94 -1Q10 10 -94 -1Z',
      colourWash(-73,-97,40,-2,'#ffd484','#c97536','#93412f','#592741'),ink,5);
    path('M-94 -1Q-32 19 94 -1Q63 -12 -94 -1Z','#fff0c6',ink,3.6);
    line('M-87 -31Q-75 -83 -23 -99M-62 -23Q-50 -86 -13 -93M-49 -21L-45 -37','#ef9f51',5);
    line('M60 -71Q79 -39 77 -23M-13 -50Q-17 -33 -14 -21M-74 -19L-65 -43','#632a35',4);
    for(let [x,y] of [[5,-77],[37,-70],[21,-51]]){
      e(x,y+3,11,10,'#ffb661');dot(x,y,11,'#3b1a34')
    }
    e(-58,-75,13,4,'#ffe7a4',null,1,-.8)
  })
}

// 41 · Kani borrows a front door so his friend can knock back.
extra(41,'Knock, Knock',24,()=>{
  const home=islandX(shellX),h=islandY(shellY),close=nearCamera();
  const hut=islandX(891+31*close),gx=islandX(1068-28*close),gy=islandY(775-63*close);
  const listen=arch(2.26,3.32)+arch(3.41,4.22)+arch(12.08,13.19)+arch(13.36,14.32);
  const study=gate(1.38,15.72,1.93),giggle=gate(16.4,19.17,.71);
  girl({dir:-1,rest:gate(.84,23.91,1.72),lean:.15*study+.13*listen+.06*giggle*sin(11*t),
    tilt:.28*study+.08*sin(2*t)-.27*arch(18,19.6),lookX:.91,lookY:.86,
    listen,rustle:.53*giggle+.7*arch(18.03,19.24),
    lead:arm([0,'hang'],[2,'hang'],[3.66,'cheek'],[14.28,'cheek'],[15.64,'wave'],[17.11,'hang'],
      [18.91,'point'],[21.09,'hang']),
    near:arm([0,'hip'],[3.21,'shy'],[15.05,'shy'],[16.03,'hip']),
    mood:pick([0,'happy'],[2.47,'curious'],[4.7,'laugh'],[6.1,'curious'],[9.81,'happy'],
      [12.2,'curious'],[15,'surprised'],[16.31,'laugh'],[18.57,'surprised'],[19.4,'happy'])},gx,gy);
  const tap=arch(2.31,2.96)+arch(3.31,3.96),answer=arch(12.25,12.92)+arch(13.27,13.97);
  const look=gate(3.94,5.96,.55)+gate(9.74,21.86,.57);
  const pace=gate(9.84,12.08,.47)+gate(16.52,20.23,.56);
  const hx=lerp(home,hut-216,ease(9.83,12.05)-ease(16.51,20.22));
  hermit(hx,h,t,look,pace,1,.95*tap+.58*arch(14.07,15.06)+arch(20.37,21.42),answer);
  const steps=gate(10.03,12.25,.84),shuffle=arch(10.03,10.87)+arch(11.41,12.25);
  const scoot=(92-41*close)*steps;
  const scurry=gate(.48,2.22)+gate(5.72,8.94)+gate(17.58,18.82)+gate(20.06,22.07)+shuffle;
  const kx=key([0,lerp(home,hut,.49)],[2.24,home+160],[4.06,home+160],[4.61,home+207-18*close],
    [5.69,home+207-18*close],[7.21,hut-158],[7.81,hut-95],[8.95,hut],[14.5,hut],[15.48,hut-21],[17.6,hut-21],
    [18.84,hut-158+55*close],[20.26,hut-158+55*close],[22.08,home+max(194,97/actorSize)])-21*tap+scoot;
  const kY=h+3;
  const up=.66*gate(7.19,9.74,.61)+1.08*gate(14.38,18.75,.71);
  const listenBack=arch(12.67,13.07)+arch(13.71,14.16);
  const skip=arch(19.15,19.72);
  const escape=.91*ease(17.79,19.15)+.09*ease(19.15,19.72);
  // The rim rocks over a single contact before the whole shell gets away.
  const sway=gate(14.86,17.92,.58)*(.16*sin(6.65*t)+.18*ease(16.74,17.88));
  const nudge=arch(17.29,17.95),balance=1.04*up+sway+.23*nudge;
  const dx=91*cos(balance),dy=91*sin(balance);
  const peek=arch(10.35,11.38)*.17;
  const bob=sin(18*t)*listenBack;
  const angle=(balance+peek+.08*listenBack)*(1-escape)+TAU*escape-.34*skip;
  const hutX=hut+scoot+91-dx+7*bob+37*escape+51*ease(19.15,19.72);
  const water=islandY(env.panorama?989:981);
  const hutY=lerp(h-dy-9*listenBack-91*peek-12*shuffle*abs(sin(t*12)),water,escape)-61*arch(17.79,19.15)-108*skip;
  if(t<19.94)shade(hut+scoot,h,78,.17*(1-escape));
  crab({direction:win(5.64,9.01)||win(16.9,19.95)?1:-1,walk:scurry,shadow:true,
    mood:pick([0,'normal'],[2.11,'sly'],[4.05,'surprised'],[5.36,'sly'],[9.21,'happy'],[10.01,'normal'],
      [14.44,'happy'],[17.86,'surprised'],[19.76,'happy']),
    lift:gate(7.21,9.51,.64)+gate(14.52,18.52,.62)-.72*abs(sway),wave:gate(20.66,22.69),rim:.28,
    balance:{x:(hutX-.37*dx-kx-6)/B,y:(hutY-.37*dy-kY+9)/B,f:gate(14.51,18.18,.44)},pinch:{'-1':tap}},kx,kY,B);
  coconut(hutX,hutY,angle,1-ease(19.56,20.09));
  shock(hut-12,h-124,14.55,1,.9);
  splash(hut+32,water-58,t-19.14,.86);splash(hut+88,water,t-19.7,.58);
},15.74,1,[[2.54,'hop'],[3.52,'hop'],[9.49,'pop'],[12.51,'hop'],[13.54,'hop'],[19.55,'splash']]);

// The same little round spout belongs to the painter, the drawing and
// the captain. On paper only his silhouette, eyes and three curls are inked.
function portrait(reply,stamp){
  if(reply){
    save(-45,-65,.08);
    for(let i of [-1,0,1]){
      save(i*22,11,.38*i);
      line('M-3 -1Q-9 37 10 23','#62317f',16);
      line('M-3 -1Q-9 37 10 23','#bc69cc',8);end()
    }
    e(0,-9,41,38,'#b563cc','#62317f',5);
    for(let i of [-1,1])line('M'+(18*i-6)+' -9q6 -13 12 0',ink,4.7);
    e(0,4,10,8,'#ffb680',ink,3.8);dot(0,3,4,ink);end();
    save(51,-64,.1,.76);
    for(let i=0;i<5;i++){
      save(0,0,i*TAU/5);
      path('M-21 -10Q0 -111 21 -10L0 28Z','#029bd9');end()
    }
    dot(0,0,17,aqua,lagoon,4);dot(0,0,8,'#ffffce');end()
  }else{
    save(-50,-63,-.12);
    path('M-37 4Q-46 -20 -39 -53L-13 -32Q3 -36 14 -32L41 -53Q45 -29 36 4L46 17Q21 39 0 42Q-32 36 -46 16Z',
      '#f76438',ink,4.3);
    path('M-32 -41L-17 -23L-33 -17ZM33 -41L33 -18L18 -24Z',ink);
    path('M-39 14Q-22 8 0 19Q20 8 39 14Q11 38 0 37Q-27 30 -39 14Z',cream);
    for(let d of [-1,1])line('M'+(17*d-7)+' 0q7 -13 14 0',ink,4.6);
    dot(0,17,5.6,ink);end();
    vignette(51,-61,.09,stamp,()=>{
      for(let d of [-1,1]){
        save(0,0,0,d,1);
        line('M15 5Q42 2 38 -20M19 11L33 19M14 18L25 29',ink,6);
        path('M36 -12Q11 -20 24 -41L33 -26L44 -40Q59 -20 36 -12Z','#f24139',ink,3.8);
        end()
      }
      e(0,2,29,23,'#f84836',ink,4.4);
      for(let i of [-1,1]){dot(10*i,-15,9,cream,ink,3.2);dot(10*i,-15,5,ink)}
      line('M-9 5Q0 18 9 5',ink,4.5)
    })
  }
}
// Corners come in, the two lower flaps turn up and the keel opens. The
// picture remains on the sheet until it is covered by the folded corners.
function letter(x,y,scale,fold,stamp,reply=false){
  if(scale<.002)return;
  const left=smooth(fold/.5),right=smooth((fold-.18)/.5),bottom=smooth((fold-.48)/.45);
  const boat=smooth((fold-.78)/.22);
  if(boat<1){
    save(x,y,0,scale);
    const a=110*left,b=110*right,Y=-141+29*bottom+3*boat;
    const v=Y+92*left-36*boat,w=Y+92*right-36*boat;
    const foot=113-46*boat,wing=113-66*boat;
    const paper=new Path2D('M'+(-foot)+' -2L'+(-wing)+' '+v+'L'+(-113+a)+' '+Y+'H'+(113-b)+'L'+wing+' '+w+'L'+foot+' -2Z');
    path(paper,colourWash(0,-130,0,0,cream,'#fffde8','#fedfa9'),ink,5);
    save();c.clip(paper);
    line('M-104 -11V-132H104V-11Z','#1e959b',5.3);
    portrait(reply,stamp);end();
    if(left>0)path('M'+(-wing)+' '+v+'L'+(-113+a)+' '+Y+'L'+(-113+a)+' '+v+'Z','#82e2d4',lagoon,3);
    if(right>0)path('M'+wing+' '+w+'L'+(113-b)+' '+Y+'L'+(113-b)+' '+w+'Z','#2ca0a6',lagoon,3);
    if(bottom>0){
      save(0,0,0,1,bottom);
      path('M-114 -58Q-2 -34 114 -58L'+foot+' -1H'+(-foot)+'Z',cream,ink,4);
      path('M-113 -56L-21 -6H'+(-foot)+'ZM113 -56L21 -6H'+foot+'Z','#2f99a1');
      seal(0,-23,1);end()
    }
    end()
  }
  if(boat>0){save();c.globalAlpha*=boat;mailBoat(x,y,0,scale,.6+.4*boat);end()}
}
function thumb(x,y,amount){
  vignette(x,y,.23,amount,()=>{
    e(0,0,12,11,'#ffdbbe',ink,2.1);
    line('M-5 -3H9M-4 3H8','#db8979',1.8)
  })
}
function envelope(x,y,a,size,unfold){
  if(size<.003)return;
  const width=lerp(.75,1,unfold),height=lerp(.65,1,unfold);
  save(x,y,a,size*width,size*height);
  if(unfold>.001)letter(0,0,1,0,1,true);
  const front=1-smooth((unfold-.11)/.83);
  if(front>.001){
    save(0,0,0,1,front);
    path('M-113 -141L0 -29L113 -141V0H-113Z','#ffebbb',ink,6);
    line('M-110 -3L-32 -62M110 -3L32 -62','#d08e73',3.3);
    end()
  }
  const turn=smooth(unfold/.64);
  if(turn<1){
    const tip=-141+111*cos(PI*turn)*smooth((1-turn)*3.1);
    path('M-113 -141L0 '+tip+'L113 -141Z','#fffbe4',lagoon,5);
    seal(0,tip-9,1.58*(1-smooth(turn*2)))
  }
  end()
}
function ripples(x,y,size,amount){
  if(amount<.001)return;
  save(x,y,0,size);c.globalAlpha*=amount;
  for(let i=0;i<2;i++){
    const f=fract(u*.58+i/2);
    save();c.globalAlpha*=sin(f*PI);
    e(0,0,77+77*f,11+14*f,null,lagoon,6);
    e(1,-2,77+77*f,11+14*f,null,ice,3.4);end()
  }
  end()
}

// 42 · A portrait needs two signatures. Kani presses one claw onto the
// paper, then takes the finished boat in both pincers and tests its keel.
extra(42,'Two on One Stamp',25,()=>{
  const close=nearCamera(),gx=islandX(683),gy=islandY(818-72*close);
  const dock=islandX(boatX),sand=islandY(boatY);
  const sit=gate(.37,24.93,1.56),low=gate(4.09,9.23,1.34);
  const crease=arch(10.43,11.58)+arch(11.62,12.77)+arch(12.95,14.18);
  const transfer=ease(15.15,16.04),release=ease(19.25,20.56);
  const forward=gate(14.03,16.74,.94);
  const p=girl({rest:sit,tilt:.16*sit+.12*low+.13*crease,lookX:.91,lookY:.7,
    lean:.09*sit+.24*low+.17*forward+.076*crease-.14*arch(19.6,20.74),
    mood:pick([0,'happy'],[2.26,'smug'],[4.18,'curious'],[6.39,'happy'],[7.12,'surprised'],
      [7.77,'laugh'],[9.03,'happy'],[10.34,'neutral'],[13.59,'wink'],[14.18,'happy'],
      [18.83,'curious'],[20.23,'surprised'],[21.06,'laugh'],[22.66,'happy']),
    lead:arm([0,'hang'],[1.68,'grip'],[4.09,'grip'],[5.43,[.56,.67,1.31,'palm']],
      [7.89,[.56,.67,1.31,'palm']],[9.23,'grip'],[13.56,'grip'],[14.96,[.94,1.19,1.43,'palm']],
      [15.76,[.94,1.19,1.43,'palm']],[16.66,'tea'],[18.4,'hang'],[20.55,'wave'],[22.89,'hang']),
    near:arm([0,'hip'],[2.1,'waist'],[5.5,'hip'],[8.3,'shy'],[10.02,'waist'],[10.98,[1.34,1.81,1.34,'palm']],[11.52,'waist'],[12.25,[1.54,1.78,1.31,'palm']],[12.88,'waist'],[13.51,[1.27,1.65,1.45,'palm']],[14.09,'waist'],
      [15.26,'shy'],[18.36,'hip'],[20.39,'surprise'],[21.53,'hip']),
    listen:arch(6.39,7.44)+arch(19.34,20.66),rustle:.34*crease+.56*arch(20.24,21.32)},gx,gy);
  const appear=ease(1.43,2.65),fold=key([0,0],[10.27,0],[11.52,.38],[11.81,.38],[12.68,.67],[13.17,.67],[14.08,1]);
  const press=gate(5.41,8.34,.66);
  const handX=p.lead[0]+appear*(102-31*fold),handY=p.lead[1]+appear*(21-25*fold);
  const walk=gate(2.92,5.93,.7)+gate(7.46,8.93)+gate(13.13,15.23)+gate(16.05,19.35,.59);
  const carry=ease(13.09,15.12),run=ease(16.07,19.27);
  const kY=lerp(gy+10,sand-24,run);
  const from=dock-max(177,106/actorSize);
  const next=lerp(gx+max(421,187/actorSize),handX+51+36,ease(3.21,5.98)-ease(7.43,9.33));
  const stride=gate(16.06,19.23,.48);
  const kX=lerp(lerp(next,handX,carry),from,run)-
    28*arch(19.07,19.77)-17*ease(20.82,21.93);
  const ready=gate(14.35,20.06,.53);
  const stand=kY-87*B;
  const bx=lerp(lerp(handX,kX,transfer),dock,release);
  const water=islandY(env.panorama?976:952),land=ease(20.56,22.64);
  const bob=gate(20.53,24.49,.54);
  const by=lerp(lerp(handY,stand,transfer),lerp(water,sand,land),release)-
    93*arch(19.24,20.56)+6*bob*sin(u*5.24);
  if(t>18)ripples(bx,by,1,bob);
  const stamp=ease(6.92,7.19)+.2*arch(6.94,7.33);
  const unfold=1+1.24*gate(7.29,14.06,.86)*smooth((.82-actorSize)/.57);
  const brace=gate(9.49,13.44,.81),guide=gate(9.97,13.26,.59);
  const cornerX=bx+102*(unfold-1)+99*unfold;
  const cornerY=by+21*(unfold-1)+unfold*(-108+91*smooth((fold-.18)/.5));
  const helpX=lerp(kX,cornerX+82,brace),helpY=lerp(kY,cornerY+98,brace);
  function paper(){
    // Hold the lower corner fixed in her hand as she shows the drawing.
    const show=unfold;
    if(t<14.16)letter(bx+102*(show-1),by+21*(show-1),appear*show,fold,stamp);
    else mailBoat(bx,by,.04*stride*sin(15*u)-.24*arch(19.23,20.51)+(.022+.12*bob)*sin(2.8*u),1,1,0,true,true);
    const curl=ease(7.63,8.18)*(1-ease(24.13,24.83));
    if(curl>0){
      // The spiral follows the paper corner over the crease and onto the hull.
      const k=smooth((fold-.18)/.5);
      const px=lerp(bx+102*(show-1),bx,ease(13.2,14.16));
      save(px+show*lerp(79,-46,k),by+21*(show-1)-show*lerp(111,29,k),-.14+k*TAU,show*curl*(1.15-.37*k));
      e(0,0,18,16,'#e7b6f2',ink,2.8);
      line('M-16 7Q-21 -10 -4 -13Q12 -14 12 1C11 9 -5 12 -6 1Q-6 -5 2 -3','#73357c',3.7);end()
    }
    thumb(...p.lead,gate(1.5,15.92,.52));
    if(crease>0)thumb(p.near[0]+7,p.near[1]-4,crease)
  }
  if(t<13.2)paper();
  if(brace>0)shade(helpX,kY,69,.19*brace);
  crab({direction:win(15.08,22.64)?1:-1,shadow:brace<.02,pat:{x:(helpX-cornerX)/B,y:(cornerY-helpY)/B,amount:guide},walk,lift:ready+gate(6.18,7.77,.68),rim:.29+.37*press,
    wave:gate(2.13,3.36)+gate(8.33,10.05)+gate(21.33,22.6),
    mood:pick([0,'normal'],[2.26,'surprised'],[4.64,'happy'],[5.87,'sly'],[7.1,'surprised'],[7.74,'happy'],
      [11.24,'normal'],[13.72,'surprised'],[15.33,'happy'],[19.63,'surprised'],[21.37,'happy'])},helpX,helpY,B);
  if(t>=13.2)paper();
  if(t<10)burst(bx+51,by-61,t-6.95,61);
  if(t>12&&t<15.2)halo(bx,by-43,129,gate(13.23,15.2,.62));
  splash(dock,water,t-20.47,1.19);
},9.16,1,[[2.15,'bell'],[6.92,'pop'],[13.9,'bell'],[20.5,'splash']]);

// The little correspondent from beyond the reef.
function octopus(x,y,s,clock,wave,smile){
  // The same little passenger writes back in 43 and comes ashore in 46.
  if(s>.003)globalThis.drawSumi(c,x,y,s*.96,u,{age:clock,wave,
    mood:smile>.55?'laugh':wave>.12?'happy':'shy',lookX:-.68,lookY:-.36})
}
function waterClip(y,width,depth,draw){
  save();c.beginPath();c.rect(-width,y-depth,2*width,depth);c.clip();draw();end()
}

// 43 · The reply has been stamped by someone with eight arms.
extra(43,'A Reply from the Deep',26,()=>{
  const close=nearCamera(),dock=islandX(boatX),sand=islandY(boatY);
  const gx=islandX(922-249*close),gy=islandY(751-14*close);
  const water=islandY(env.panorama?987:957);
  const kx0=dock-max(233,104/actorSize),ky=islandY(859+29*close);
  const sit=gate(.49,25.95,1.8),lean=gate(3.43,9.12,1.42),receive=gate(12.08,20.63,.93);
  const startle=arch(5.05,6.01)+arch(8.89,10.06);
  const p=girl({
    rest:sit,lean:.1*sit+.23*lean-.22*startle+.087*receive,tilt:.26*lean+.14*receive+.044*sin(t*2),
    mood:pick([0,'happy'],[2.64,'curious'],[5.06,'surprised'],[6.32,'sad'],[7.78,'curious'],
      [9.18,'surprised'],[10.11,'laugh'],[11.53,'curious'],[14.02,'happy'],[16.38,'surprised'],
      [17.02,'laugh'],[18.69,'happy'],[21.14,'wink'],[21.75,'happy']),
    lookX:.95,lookY:.94-.74*gate(8.98,18.62,1.02),listen:arch(3.03,4.17)+arch(7.36,8.52),
    lead:arm([0,'hang'],[3.56,'point'],[5.03,'point'],[5.71,'wave'],[7.38,'hang'],[9.3,'hang'],
      [10.33,'wave'],[11.43,'hang'],[12.86,'reach'],[14.18,'reach'],[14.39,'grip'],[14.78,'grip'],[19.73,'grip'],
      [21.37,'shy'],[22.49,'shy'],[23.52,'wave'],[25.2,'hang']),
    near:arm([0,'hip'],[4.71,'hip'],[5.64,'surprise'],[6.98,'shy'],[9.08,'shy'],[9.82,'surprise'],
      [11.12,'hip'],[15.82,'waist'],[19.52,'shy'],[23.18,'hip']),
    rustle:.61*startle+.26*arch(16.38,17.41)},gx,gy);
  const kx=kx0+key([0,0],[1.42,0],[4.64,67],[5.16,67],[5.87,-29],[7.45,17],[9.17,17],
    [9.72,-43],[11.32,14],[16.4,14],[19.37,77],[21.52,77],[23.41,-5]);
  const hand=gate(11.03,13.43)+gate(17.39,20.35);
  crab({direction:win(14.2,17.17)||t>22?-1:1,walk:gate(1.37,4.67)+gate(5.12,7.48)+
    gate(9.14,11.36)+gate(16.34,19.4)+gate(21.52,23.42),wave:hand,rim:.42,
    mood:pick([0,'happy'],[3.25,'normal'],[5.16,'surprised'],[6.58,'sad'],[8.94,'surprised'],
      [10.63,'happy'],[15.41,'normal'],[17.11,'happy'])},kx,ky,B);
  const tide=gate(2.21,21.93,1.49);
  const rise=ease(8.71,10.2),sink=ease(18.64,20.54);
  const visitor=rise-sink;
  const turn=.86+.14*cos(t*2.91);
  const ride=1-ease(16.91,18.94);
  const top=lerp(sand,water,ease(2.65,5.09)-ease(18.94,22.12));
  const roll=gate(2.57,5.66,.44);
  const bx=dock+21*roll*sin(5*t)+56*tide-66*ease(16.87,18.91)+66*ease(19.52,21.88);
  const by=top+155*(ease(5.02,6.03)-rise)-194*rise*ride-99*arch(16.94,18.93)+7*tide*sin(4*t);
  const pitch=.022*sin(2.8*u)+.33*roll*sin(5*t)-.15*visitor*sin(2.35*t)-.44*arch(16.97,18.93);
  const ox=dock+56+245*ease(16.89,18.92);
  const oy=water+234*(1-visitor)+6*sin(4*t);
  ripples(dock+56,water,1.79,tide);
  ripples(ox,water,1.12,visitor);
  if(win(3.24,5.62)){
    const tug=ease(3.24,4.14);
    const px=bx+93*cos(pitch)+48*sin(pitch),py=by-48*cos(pitch)+93*sin(pitch);
    const tip=lerp(water+18,py,tug);
    save(dock,0);waterClip(water+2,560,940,()=>{
      const limb='M'+(bx-dock+160)+' '+(water+18)+'Q'+(bx-dock+159)+' '+(tip-94*tug)+' '+(px-dock)+' '+tip;
      line(limb,ink,26);line(limb,'#b15fce',19);line(limb,'#ff98db',7);
      dot(px-dock,tip,8,'#ffd7af')
    });end()
  }
  for(let i=0;i<11;i++){
    const f=phase(6.08+.22*i,7.62+.22*i);
    if(f>0&&f<1)dot(dock+31+97*sin(i*24+1.55*f),water-189*f,(9+13*seed(i))*sin(PI*f),'#76e4eea8',ice,3)
  }
  save(dock,0);
  waterClip(water+6,820,1200,()=>{
    if(t>8.5&&t<20.61)octopus(ox-dock,oy,1.27,t,gate(10.26,12.14)+gate(17.06,19.21),gate(11.01,12.34)+gate(16.76,19.38));
    mailBoat(bx-dock,by,pitch,1,1,0,true,true)
  });end();
  splash(dock+56,water,t-5.31,1.4);
  splash(dock+56,water,t-9.16,1.36);
  splash(dock-9,water,t-18.86,1.12);
  if(t>12.08&&t<21.91){
    const throwTo=ease(12.09,14.09),unfold=ease(14.43,16.37),returnToHeart=ease(19.63,21.88);
    const fly=arch(12.09,14.09);
    const offer=unfold*(1-returnToHeart);
    const size=.88*gate(12.08,21.9,.38)+(.41-.09*nearCamera())*offer;
    const mx=lerp(bx,p.lead[0]+123*offer,throwTo);
    const my=lerp(by-60,p.lead[1]+32*unfold,throwTo)-234*fly;
    // The seal catches the same gold as the light on the paper boat.
    // These droplets are left behind the letter, along its actual throw.
    if(t<14.56){
      for(let j=1;j<=6;j++){
        const f=t-.052*j;
        if(f<=12.09||f>=14.09)continue;
        const w=smooth((f-12.09)/2),lift=sin(PI*(f-12.09)/2);
        const dx=lerp(bx,p.lead[0],w)-16*sin(j*2.7),dy=lerp(by-60,p.lead[1],w)-234*lift;
        star(dx,dy,(18-1.6*j)*lift,j%2?'#fffbd3':'#ffc676',.24*j)
      }
    }
    const a=.28*fly+.056*sin(5*t)*(1-unfold);
    if(fly>.005){
      save(mx,my,a,.75*size,.65*size);
      line('M-114 -141H114V0H-114Z','#dc7043',13);
      line('M-114 -141H114V0H-114Z','#ffe393',8);end()
    }
    envelope(mx,my,a,size,unfold);
    if(fly>.005)star(mx+65*size,my-86*size,22*fly,cream,.28*t);
    thumb(...p.lead,gate(13.95,21.36,.41));
    halo(mx,my-77,157,.87*gate(15.82,17.63,.55)*turn)
  }
},11.28,2,[[5.32,'splash'],[7.21,'drop'],[9.08,'splash'],[12.13,'pop'],[16.06,'bell'],[18.91,'splash']]);

// The front of the wide painting is a little further out. Sample a smooth
// curve through the moving lace, keeping the glints just below the wet sand.
function tideAt(x){
  const d=(x-875)/940,night=env.night||0;
  return (env.panorama?930-58*d*d+19*night:905-116*d*d-16*d**4+10*night)
    -15*(env.world?.tide||0)+4.2*sin(x*.023+u*.88)+1.4*cos(.13*x+u*1.78)
}
// A breaking wave travels outwards from a single disturbed point. Each
// fleck has a fixed position, a short life and its own place on the crest.
function phosphor(origin,when,speed,reach,life,power=1){
  if(t<=when||t>when+reach/speed+life)return;
  worldSpace();
  for(let i=0;i<149;i++){
    const x=i*13+2*seed(i),distance=abs(x-origin);
    if(distance>reach)continue;
    const age=t-when-distance/speed;
    const f=smooth(age/.41)*smooth((life-age)/1.31)*smooth((reach-distance)/97)*power;
    if(f<.012)continue;
    const y=tideAt(x)+6+age*4.8+3.6*sin(i*.36-t*2.7);
    save(x,y,-.00019*(x-880));
    c.globalAlpha*=f;
    const pulse=.44+.56*sin(3.21*t+i)**2;
    e(0,0,31,9,'#0eb6ff38');
    e(1,1,18,3.8,'#26fef772');
    if(i%4===0){
      save(0,4,.03,1,.43);glow(0,0,61,'#04cdff',.55*pulse);end()
    }
    for(let j=0;j<4;j++){
      const k=i*4+j+16,v=fract(t*(.37+.49*seed(k+283))+seed(k+211));
      const br=sin(PI*v),dx=22*seed(k)-11+4*v;
      const dy=-4+seed(k+2)*8+j*j*5.7*v+6*sin(3*v+k);
      e(dx,dy,br*(2.3+6*seed(k+4)),br*(1.16+1.6*seed(k+79)),j===0||k%7===0?ice:aqua);
      if(k%11===0)star(dx,dy,br*6.8,ice,.07)
    }
    if(i%5===1)star(-3,1,11*pulse,'#fffada',.13);
    end()
  }
  end()
}
function skim(x,y,when,size){
  const f=phase(when,when+1.77);
  if(f<=0||f>=1)return;
  save(x,y,0,size);c.globalAlpha*=smooth((1-f)*1.6);
  const r=sqrt(f);
  save(0,0,.03,1,.31);
  glow(0,0,221*r,aqua,.88*(1-f));end();
  for(let j of [1,.71]){
    e(0,0,184*r*j,29*r*j,null,'#00cbf9',8*(1-f));
    e(0,-2,184*r*j,29*r*j,null,ice,3.8*(1-f))
  }
  for(let i=0;i<18;i++){
    const w=2.5+5*seed(i+27),dx=184*(seed(i+18)-.5)*r*1.7;
    const dy=-4*f*(.67-f)*(42+174*seed(i));
    if(dy<5)e(dx,dy,w,w*1.26,i%2?ice:aqua,lagoon,1.3,dx*.005)
  }
  end()
}
function pearl(x,y,s,shine){
  if(s<.004)return;
  save(x,y,.19*sin(4*t),s);
  glow(0,0,142,'#00cbff',.92*shine);glow(0,0,72,aqua,.96*shine);
  dot(0,0,26,colourWash(0,-26,0,26,'#ffffe4','#67f8f6','#0091ef'),ice,4);
  star(0,0,24,cream,.28);dot(-11,-15,6,'#fff');
  for(let i=0;i<5;i++){
    const k=TAU*i/5+u*.9;
    star(48*cos(k),36*sin(k),5+7*sin(t*4.73+i)**2,i%2?ice:aqua,k)
  }
  end()
}

// 44 · The sea light skips three times, getting a little lower each time.
// The fast, glowing prints are sampled from Kani's own path, not a second
// animation. They still point the right way if a viewer seeks backwards.
extra(44,'Trails of Sea Sparkle',25,()=>{
  const close=nearCamera(),base=737-26*close,ground=811-85*close;
  const handsX=base+247*actorSize,handsY=ground+14*actorSize;
  const startX=860+127*close;
  // The cut is probed before the walk, sometimes a whole wave early.
  // Plant his feet first, then follow that frame's tide into the shallows.
  const startY=lerp(env.panorama?922:893,tideAt(startX)+3,ease(.16,1.43));
  const ballX=startX-75*actorSize;
  const turnX=starX+165*actorSize,turnY=849-39*close;
  const dash=(age)=>{
    const q=smooth((age-10.12)/(9.17+.34*close));
    const x=lerp(handsX,turnX,q),sea=tideAt(x);
    const y=lerp(handsY,sea+28+67*close,smooth((age-9.83)/2.21));
    return [islandX(x),islandY(lerp(y,turnY,smooth((age-17.68)/2.36)))]
  };
  const tap=arch(1.37,2.14)+arch(2.42,3.15);
  const gather=ease(2.92,4.14),handOver=ease(6.11,7.36);
  const approach=ease(4.21,6.14),chase=gate(9.78,20.06,1.13);
  const [x0,y0]=t<9.83?[islandX(lerp(startX,handsX,approach)),islandY(lerp(startY,handsY,approach))]:dash(t);
  const second=arch(20.13,21.03),kx=x0-34*second,ky=y0+24*close*second-113*gate(16.2,19.74,.94);
  const tideX=[988+139*close,1268+44*close,1537],skips=[11.74,13.63,15.46];
  const crests=tideX.map(x=>tideAt(x)+19);
  phosphor(ballX,1.71,111,97,1.92,.83);
  phosphor(ballX,2.72,211,278,3.89);
  phosphor(tideX[0],11.74,273,228,2.73);
  phosphor(tideX[1],13.63,313,447,2.74);
  phosphor(1537,15.46,472,1532,4.68);
  for(let j=0;j<3;j++)skim(islandX(tideX[j]),islandY(crests[j]),skips[j],1.16+.26*j);
  skim(islandX(ballX),islandY(startY),1.69,.67);
  skim(islandX(ballX),islandY(startY),2.72,.84);
  const sit=gate(.42,9.58,1.68)+gate(17.39,24.97,1.54);
  const stand=gate(8.47,11.11,1.02),swing=arch(9.22,10.87);
  const stride=gate(10.48,16.94,1.02),trip=ease(10.47,16.9);
  const gx=islandX(lerp(base,1056-92*close,trip)),gy=islandY(lerp(ground,795-73*close,trip));
  const listen=arch(1.54,2.29)+arch(4.08,4.93)+arch(15.63,16.84);
  const touch=gate(5.47,7.66,.72);
  const lean=.08*sit+.22*touch+.13*stride+.23*swing-.15*arch(8.21,9.22);
  const p=girl({rest:sit,walk:stride,step:(gx-islandX(base))*PI/141,
    lean,tilt:.23*sit+.13*listen-.19*stand,
    lookX:.95,lookY:.93-.77*gate(7.43,11.18,1.08),listen,rustle:.51*swing,
    mood:pick([0,'neutral'],[1.69,'curious'],[2.83,'surprised'],[4.48,'happy'],[6.28,'curious'],
      [7.62,'smug'],[9.95,'happy'],[11.87,'surprised'],[13.3,'happy'],[15.59,'surprised'],
      [17.36,'laugh'],[19.42,'happy'],[21.96,'wink'],[22.46,'happy']),
    lead:arm([0,'hang'],[2.14,'point'],[4.41,'point'],[5.87,[1.03,1.09,1.48,'palm']],
      [6.97,[1.03,1.09,1.48,'palm']],[8.11,'spell'],[9.22,'tea'],[10.04,'throw'],
      [10.61,'point'],[11.52,'hang'],[16.33,'hang'],[17.51,'point'],[18.84,'hang']),
    near:arm([0,'hip'],[2.92,'surprise'],[4.52,'hip'],[6.08,'shy'],[8.45,'shy'],[10.08,'out'],
      [11.81,'hip'],[16.26,'hip'],[18.8,'shy'],[22.91,'hip'])},gx,gy);
  if(t>9.84&&t<21.82){
    for(let i=0;i<25;i++){
      const at=9.94+i*.385,life=smooth((t-at)/.19)*smooth((at+3.1-t)/1.08);
      if(!life)continue;
      const [x,y]=dash(at);
      save(x,y,0,1.49-.27*close,.88-.17*close);c.globalAlpha*=life;
      glow(0,1,58,'#00e7ff',.93);
      for(let d of [-1,1]){
        e(0,d*10,12,5.7,aqua,lagoon,2.6,.41*d);
        for(let l=0;l<3;l++)dot(-15+l*10,d*(21+3*sin(l*1.67)),3.8,ice)
      }
      star(-11,-12,16*life,ice,.14);end()
    }
  }
  const lift=gate(2.99,7.59,.77)+.71*gate(16.85,19.53,.61);
  const active=gate(2.69,8.52,.88)+gate(10.02,19.49,.88);
  const greeting=gate(18.53,21.13,.77),leapUp=arch(18.48,19.29)+arch(20.37,21.18);
  const skid=54*greeting+69*leapUp;
  glow(kx,ky-21-skid,116,'#11f9ff',.54*active);
  crab({direction:win(9.13,19.46)?1:-1,lift,walk:chase+gate(4.16,6.28),
    mood:pick([0,'normal'],[1.74,'surprised'],[2.37,'sly'],[3.17,'surprised'],[4.34,'happy'],
      [7.72,'normal'],[10.11,'surprised'],[12.16,'happy'],[16.38,'surprised'],[18.79,'happy']),
    wave:gate(8.06,9.53)+gate(21.3,23.12),pinch:{'-1':tap+second},rim:.35+.4*active},kx,ky-skid,B);
  const ball=gate(1.47,16.33,.63);
  if(ball){
    let x,y;
    if(t<10.04){
      x=lerp(lerp(islandX(ballX),kx,gather),p.lead[0]+16,handOver);
      y=lerp(lerp(islandY(startY)-9,ky-125,gather),p.lead[1]-21,handOver)
    }else{
      // Measure the launch pose once per rendered frame, at the exact
      // release time. The moving hand can then follow through independently.
      const at=drawKohaku(c,islandX(base),islandY(ground),S,u-t+10.04,
        {measure:true,lead:'throw',lean:.23*sin(PI*(10.04-9.22)/1.65)}).lead;
      const a=t<skips[0]?0:t<skips[1]?1:2;
      const v=phase(a?skips[a-1]:10.04,skips[a]);
      x=lerp(a?islandX(tideX[a-1]):at[0]+16,islandX(tideX[a]),v);
      y=lerp(a?islandY(crests[a-1])-19:at[1]-21,islandY(crests[a])-19,v)
        -4*v*(1-v)*[127,99,68][a];
    }
    pearl(x,y,ball*(.99+.12*sin(6.16*u))*(1+.43*gate(9.32,16.33,.81)),.31+.69*handOver);
    if(t>10.23){const f=ball*gate(10.24,16.57,.52);dot(x,y-4,17*f,cream);star(x-3,y-3,24*f,ice,2*t)}
  }
  const home=ease(15.47,18.75),show=ease(15.53,16.22);
  const starLift=arch(15.47,18.75);
  const sx=islandX(lerp(1537,starX,home)-104*starLift),sy=islandY(lerp(crests[2],starY,home)-81*starLift);
  vignette(sx,sy-skid,0,show*(1+.82*starLift+.52*gate(17.61,20.78,.96)),()=>{
    glow(0,-32,102,cream,.31*starLift);
    const shore=gate(17.37,21.64,.8);
    if(shore>0){
      save(0,-27,-.11,1,.69);
      glow(0,0,152,'#081d4b',.94*shore);
      glow(0,0,112,'#0e2454',.71*shore);
      line('M-97 7Q-86 35 -47 38M35 -54Q77 -51 87 -31','#a1defaa6',3*shore);
      end()
    }
    seaStar(0,0,u,1+second+starLift-.53*shore,2.26*(1-home),shore);
    star(0,-26,19*starLift,cream,.07*t)
  });
  if(home>.98)skim(sx,sy,20.44,.94)
},14.47,3,[[1.65,'drop'],[3.06,'magic'],[7.06,'bell'],[11.66,'drop'],[13.55,'drop'],[15.41,'splash'],[20.48,'bell']]);

// The reply comes from the far side of the island. From this point on the
// tide marks and the post fleet use island coordinates, never actor scale.
function skiff(x,y,s,phase,light,crew=0){
  if(s<.015)return;
  const sway=sin(2.15*u+phase);
  save(x,y+3.2*s*sway,0,s);
  save(0,7,0,1,.26);
  glow(0,-14,187,'#10c6ff',.63+.31*light);
  glow(0,6,109,aqua,.62+.35*light);end();
  for(let j=0;j<7;j++){
    const d=j/7;
    e(12*sin(u*4+phase+j),4+5.9*j,(1-d)*(73+24*cos(7*u+phase+j)),2.6-.84*d,
      (j%3===0?'#fff5b4':'#84ffff')+(j<4?'c6':'72'))
  }
  for(let side of [-1,1]){
    save(0,0,0,side,1);
    for(let i=0;i<8;i++){
      const f=fract(u*.57+i/8);
      const px=69+133*f,py=-2-23*f+7*sin(phase+i+2.6*u);
      e(px,py,14*sin(f*PI),2.6,aqua,null,1,-.13);
      if(i%3===0)star(px,py,12*sin(PI*f),ice,.25)
    }
    end()
  }
  if(crew>0){
    // The curl of a tentacle appears first, followed by the familiar face.
    const greeting=gate(14.03,16.16)+gate(17.92,20.61);
    glow(0,-41,153,'#47fff0',.85*(.39+.6*light));
    glow(0,-84*crew,178,'#ac89ff',.65*crew);
    waterClip(-16,230,346,()=>{
      octopus(0,lerp(151,-54,crew),.68,t,greeting,gate(14.61,16.74,.51)+gate(19.15,21.81,.61))
    })
  }
  mailBoat(0,0,.068*sway,1,1-.9*crew,.39+.6*light,crew===0);
  star(-47,-37,6+19*light,ice,.13);
  star(63,-18,4+12*light,'#fff7bd',-.22);
  end()
}
function mailRoute(close){
  if(t<5.42||t>26.41)return;
  const far=env.panorama?557:539,main=1043-42*close;
  const approach=ease(6.31,13.21),farewell=ease(20.57,26.39);
  const wave=gate(8.23,25.39,3.38);
  const vessel=approach-farewell;
  worldSpace();
  // Two glimmering wakes. Their curvature gives the smallest craft a path
  // through the waves even when the viewer is looking at the big boat.
  for(let i=0;i<81;i++){
    const f=i/81,a=wave*sin(PI*f);
    const x=main+880*(f-.5)+12*cos(3*u+i);
    const y=far+29+17*sin(5.3*f+1.6)+4*cos(2.41*u+i);
    if(x<523||x>1792||a<.01)continue;
    e(x,y,a*(10+11*seed(i)),1.44*a,i%3?'#98ffffa9':'#fff6cabd');
    if(i%5===0)star(x,y,(5+6*cos(u*3.1+i)**2)*a,ice,.1)
  }
  // Far boats precede the larger ones, preserving depth around the crew.
  for(let i=0;i<10;i++){
    const side=i%2?1:-1,n=floor(i/2);
    const delay=(4-n)*.56+(side===1?.71:0);
    const q=ease(8.42+delay,14.26+delay)-ease(18.91+delay,23.96+delay);
    if(q<.012)continue;
    const span=side<0?main-586:1750-main;
    const dx=lerp(164+28*close,span,pow((4-n)/4,.79));
    const x=main+side*(dx-23*(1-q))+9*sin(.71*t+.62*n+side);
    const y=far+(12+n*10+4*cos(i))*q+2*sin(2.63*u+i);
    const s=(.12+n*.047)*q;
    skiff(x,y,s,i,gate(14.42+delay,18.05+delay,.96))
  }
  const crew=gate(12.03,21.42,1.23);
  const pulse=gate(13.14,16.62,1.19)+gate(18.72,21.81,1.16);
  const x=main+221*(1-approach)-82*farewell+8.6*sin(.93*t);
  const y=far+76*vessel+2.1*sin(1.84*t);
  star(x,y,19*gate(5.44,9.52,1.53),'#fffddf',.26);
  skiff(x,y,(.72+.21*close)*vessel,.76,pulse,crew);
  end()
}
// 45 · Three taps. A whole bay of little lights answers. Once the fleet
// turns for home, leave enough quiet for the last wake to disappear.
extra(45,'From All of Us at Sea',28,()=>{
  const close=nearCamera(),gx=islandX(811-101*close),gy=islandY(756-54*close);
  const sx=islandX(starX),sy=islandY(starY);
  const tap=arch(.79,1.41)+arch(1.67,2.29)+arch(2.82,3.48);
  const tide=gate(3.21,8.05,1.16),answer=gate(17.36,24.42,2.28);
  mailRoute(close);
  phosphor(starX,3.16,443,1457,3.93);
  phosphor(1092,17.84,358,1194,3.22,.92);
  const sit=gate(2.46,27.88,1.97),watch=gate(7.21,26.05,.87);
  const surprise=arch(3.19,4.35)+arch(12.81,13.9);
  const wave=gate(15.09,18.32,.68)+gate(20.04,21.89,.63);
  girl({rest:sit,back:watch>.5,headTurn:1-.26*sin(PI*watch),
    lean:.065*tide-.11*surprise+.07*gate(19.56,24.68,1.69),tilt:.16*tide-.14*watch+.045*sin(t*1.72),
    mood:pick([0,'curious'],[1.87,'happy'],[3.3,'surprised'],[4.64,'happy'],[6.1,'curious'],
      [13,'surprised'],[14.22,'laugh'],[16.28,'happy']),
    lookY:.63-.75*watch,lookX:.93,listen:arch(2.82,3.84)+arch(6.01,7.31)+arch(12.81,14.22),
    lead:mixArm(arm([0,'hang'],[3.31,'point'],[5.13,'hang'],[24.86,'hang'],[26.44,'shy'],[27.8,'hang']),
      [1.32+.19*sin(6*t),2.78+.22*sin(t*6+.53),2.64+.47*sin(6*t+.78),'open'],wave),
    near:mixArm('hip',[-.7,-.62,-.3,'palm'],sit),rustle:.43*surprise+.25*wave},gx,gy);
  for(let j of [1.03,1.91,3.09])skim(sx,sy,j,.58+(j>3?.81:0));
  seaStar(sx,sy,u,1+tap+.39*answer,.13*tap);
  const q=ease(3.86,8.46),settle=ease(8.43,9.84)-ease(24.77,26.09);
  const endX=gx+199-44*settle;
  const kx=lerp(sx+165-37*tap,endX,q);
  const detour=pow(sin(q*PI),.7)*(1+.35*cos(q*PI));
  const ky=lerp(sy-8,gy+9,q)+detour*max(177*close,107/actorSize);
  const walk=gate(3.83,8.56,.74)+gate(8.5,9.78,.44)+gate(24.76,26.15);
  const salute=gate(13.68,15.61)+gate(18.23,20.65);
  ripples(kx,ky,.76,gate(4.29,6.94,.46));
  glow(kx,ky-26,92,'#38d8ff',.57*tide+.31*answer);
  crab({direction:win(8.61,25.31)?1:-1,back:win(8.78,25.17),walk,
    pinch:{'-1':tap},wave:salute+gate(26.06,27.48),
    mood:pick([0,'sly'],[3.09,'surprised'],[4.22,'happy'],[7.68,'normal'],[13.12,'happy']),
    rim:.42+.36*salute},kx,ky,B);
  star(sx-8,sy-41,34*arch(24.86,26.11),ice,.1)
},15.41,3,[[1,'drop'],[1.92,'drop'],[3.1,'bell'],[6.07,'magic'],[13.08,'bell'],[17.85,'magic'],[25.19,'bell']]);
}
