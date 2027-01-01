// Long, quiet afternoons. No transformations or cuts between poses.
{
function wash(x,y,a,b,...colors){
  const g=c.createLinearGradient(x,y,a,b);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g
}

// Both the living island and the original construction use this drawing.
// The wall, towers, keep, then the little pennant can settle independently.
function sandFort(progress,time){
  const height=(from,to)=>smooth((progress-from)/(to-from));
  const edge='#814039',sun='#fff2ad',warm='#e79548';
  const base=height(0,.15);
  if(!base)return;
  shade(0,0,125*base,.22);
  function stage(x,y,w,h,body){
    if(h<.005)return;
    save(x,y,0,w,h);body();end()
  }
  stage(0,0,base,base,()=>{
    path('M-150 1 Q-137 -24 -102 -24 Q-75 -51 6 -40 Q92 -55 127 -14 L150 2 Q-6 28 -150 1Z',warm,edge,4);
    e(-7,1,132,11,'#ffd880');
    for(let i=0;i<24;i++)dot((seed(i+8)-.5)*276,seed(i+111)*14,2+1.5*seed(i),i%2?sun:'#b66b40')
  });
  const door='M-26 0V-39A26 26 0 0 1 26 -39V0Z';
  stage(0,-6,1,height(.09,.29),()=>{
    path('M-110 0L-94 -96H94L110 0Z',wash(0,-96,0,4,sun,'#ffcb71','#d78c47'),edge,4);
    line('M-93 -90H93',sun,8);
    for(let i=-1;i<=1;i++)line('M'+(i*53-12)+' -78h24','#c77643',4);
    path(door,'#85453c','#fff0ad',8);
    path('M-17 0V-37Q-15 -54 0 -54Q16 -54 18 -38V0Z','#512e41');
    for(let k of [-1,1])for(let i=0;i<3;i++)dot(34*k,-9-16*i,4.7,'#e28d41',edge,1)
  });
  function tower(){
    path('M-40 0L-30 -117L-38 -125V-153H-19V-141H-8V-153H8V-141H19V-153H38V-125L30 -117L40 0Q0 9 -40 0Z',
      wash(-38,0,37,2,'#ffce75',sun,'#ffc362','#cf773d'),edge,4);
    line('M-30 -115Q0 -108 30 -115','#ad573a',6);
    line('M-33 -122Q-5 -116 33 -122',sun,5);
    path('M-10 -59V-87Q0 -105 10 -87V-59Z','#63313a','#e59450',3);
    line('M-24 -44h16M8 -24h16M-28 -18h8','#da893e',4);
    dot(-22,-29,3,sun);dot(17,-48,3,sun);
  }
  stage(0,-101,1.31,.82*height(.66,.88),tower);
  for(let i of [-1,1])stage(i*97,-3,1,height(i<0?.29:.48,i<0?.48:.66),tower);
  const raise=height(.88,1);
  stage(0,-224,raise,raise,()=>{
    const sail=5.5*sin(4*time);
    line('M0 0V-81',ink,7);line('M-1 0V-81','#f6984a',3);
    path('M2 -76Q32 -87 81 '+(-66+sail)+'L60 -51L82 '+(-32+sail)+'Q45 -42 2 -33Z','#f33d44',edge,4);
    e(30,-56,13,9,cream);dot(15,-63,6,cream);dot(45,-63,6,cream);
    dot(0,-83,7,gold,edge,2)
  })
}
globalThis.kaniCastle=(ctx,x,y,scale,progress=1,clock=0)=>{
  const prior=c;
  c=ctx;save(x,y,0,scale);
  c.lineCap=c.lineJoin='round';
  try{sandFort(progress,clock)}finally{end();c=prior}
};

function pictureBook(p,read,turn,lower){
  if(read<.01)return;
  const x=(p.lead[0]+p.near[0])/2,y=(p.lead[1]+p.near[1])/2;
  save(x,y,-.04+.08*lower,read*S);
  for(let k of [-1,1]){
    save(0,0,0,k,1);
    path('M0 -43Q27 -66 83 -61L83 38Q30 34 0 55Z','#fffcdd',ink,3.8);
    line('M0 -36Q26 -53 83 -54','#efb06f',4);
    path('M0 -25Q32 -45 88 -48V43Q33 41 0 58Z',wash(0,-33,55,47,'#286396','#287f9e','#29396c'),ink,4.2);
    line('M7 -21Q35 -36 80 -39V35Q43 34 7 47Z','#ffc957',3);
    if(k===-1){
      // A tiny golden castle on the front cover.
      path('M24 25V-9H34V-2H40V-18L46 -25L52 -18V-2H58V-9H68V25H52V14Q45 0 39 14V25Z',gold);
      star(60,-21,6,cream)
    }else{
      line('M30 7l13 -12L56 2L68 -7','#ffcf69',5);
      star(45,18,8,'#ffe9a7')
    }
    end()
  }
  path('M-12 52L-15 80L-5 73L3 81L6 55Z','#ed4744',ink,2);
  if(turn>0&&turn<1){
    const open=cos(turn*PI),h=sin(turn*PI);
    path('M0 -30L0 -47Q'+(43*open-27*h)+' '+(-63-66*h)+' '+(82*open)+' '+(-59-38*h)+'L'+(82*open)+' -48Q'+(30*open+11*h)+' -46 0 -30Z',cream,'#b4795c',2)
  }
  if(read>.86)for(const a of [p.lead,p.near]){
    const xx=(a[0]-x)/S, yy=(a[1]-y)/S;
    e(xx,yy,11,15,'#ffdbbe',ink,2);line('M'+(xx-7)+' '+yy+'h12','#da827c',1.8)
  }
  end()
}

// 36 · A castle from the cover of a book.
extra(36,'Storybook Sandcastle',24,()=>{
  const sit=gate(.37,23.76,1.36),read=gate(1.11,env.castleCrown?19.81:22.09,.77);
  const compare=gate(16.33,18.95,.58),lower=gate(15.7,21.6,1)-.84*compare,nod=arch(18.87,19.65);
  const turn=phase(4.63,5.63)+phase(10.47,11.38)+phase(14.03,14.87);
  const x=islandX(1348),y=islandY(793);
  const gx=x-max(549,331/actorSize),gy=islandY(802);
  const p=girl({rest:sit,tilt:.29*read-.31*lower+.26*nod,
    lookY:.91-.61*lower,lookX:lerp(.24+.44*sin(3*t),.96,lower)-.65*arch(16.7,17.64)+.77*arch(17.67,18.88),
    mood:pick([0,'happy'],[2,'neutral'],[6.15,'happy'],[10,'neutral'],[15.8,'curious'],[17.45,'happy'],[18.84,'laugh'],[20.68,'happy']),
    lead:mixArm(mixArm('hang','spell',env.castleCrown?gate(19.49,22.5,.57):0),[.23+.46*compare,1.87-.39*lower+.49*compare,1.5,'loose'],read),
    near:mixArm('hip',[-.72+.41*compare,1.24-.38*lower+.23*compare,1.48,'loose'],read),
    lean:.06*read+.13*nod,listen:arch(15.52,16.3),rustle:.64*nod},gx,gy);
  pictureBook(p,read,fract(turn),lower);
  const progress=key([0,0],[1.56,0],[5.3,.29],[8.7,.48],[9.9,.48],[12.9,.66],[14.04,.66],[16.4,.88],[17,.88],[17.78,1]);
  save(x,y);sandFort(progress,u);
  const swash=gate(18.14,20.97,.94);
  if(swash>0){
    save(0,39-43*swash,0,1,.82);c.globalAlpha*=swash;
    path('M-236 13Q-121 -17 -63 -2T63 -7Q156 -19 244 9Q93 51 -171 37Z','#56cdd780');
    line('M-238 13Q-121 -17 -63 -2T63 -7Q156 -19 244 9','#fffbee',7);
    for(let i=0;i<13;i++)e(-199+33*i+9*sin(4*t+i),14+9*sin(6*i),8+4*cos(i),3,'#e0ffff');end()
  }
  end();
  const climb=gate(12.88,18.86,.99),jump=arch(12.88,13.87)+arch(17.87,18.86);
  const kx=x+key([0,-351],[1.55,-98],[4.3,25],[5.5,-35],[8.68,-47],[10.12,45],[12.96,50],[13.88,97],[17.87,97],[18.86,218],[20.75,186],[22,213]);
  const ky=y+16-(16+155)*climb-105*jump;
  const dig=gate(1.48,8.63,.32)+gate(10.02,12.81,.32)+gate(13.9,16.44,.32);
  const beat=sin(9*t),left=win(4.1,8.77)||t>13.27;
  const patting=gate(14.98,16.98,.39),top=y-101-125*smooth((progress-.66)/.22);
  const tap=arch(15.35,15.78)+arch(15.95,16.38);
  if(patting>.2)for(let j=0;j<9;j++){
    const q=phase(15.37+(j%2)*.58,15.93+(j%2)*.58);
    if(q>0&&q<1)dot(x+20+(seed(j)-.55)*q*157,top-46*4*q*(1-q),4*(1-q),cream,ink,1)
  }
  crab({direction:left?-1:1,walk:gate(0,1.6)+gate(2.42,5.51)+gate(8.72,10.22)+gate(19,22.19),
    shadow:jump<.01,lift:gate(16.88,17.92)+.62*gate(14,16.77),wave:gate(19.25,21.32),
    pat:{amount:patting,x:65,y:(top-ky-21-46*tap)/B},
    pinch:{'-1':dig*(.5+.5*beat),1:dig*(.5-.5*beat)},
    glance:env.world?.shell>=0?-1.41*gate(21.86,23.98,.52):0,
    mood:t<17?'normal':env.world?.shell>=0&&win(22.27,23.32)?'surprised':'happy'},kx,ky,B);
  if(env.castleCrown){
    const fly=ease(20.04,21.66);
    const spark=ease(19.59,20.22);
    if(win(19.59,20.22))star(lerp(p.lead[0],islandX(1307),spark),lerp(p.lead[1],islandY(676),spark)-93*sin(PI*spark),36*sin(PI*spark),gold,.12*t);
    if(t>=20.04){
      const px=lerp(islandX(1307),kx,fly),py=lerp(islandY(676),ky-(76+2*sin(3.8*u))*B,fly)-247*sin(PI*fly);
      globalThis.wearKaniCrown(px,py,lerp(.25/actorSize,.78*B,fly),.16*(1-fly)-.31*sin(PI*fly));
      star(px+22,py-33,49*arch(21.54,22.46),cream,.2)
    }
  }
  if(dig)for(let i=0;i<18;i++){
    const q=fract(t*2.7+seed(i)),side=i%2?1:-1;
    dot(kx+side*(64+q*54),ky-7-64*q*(1-q)*(1.2+seed(i)*3),dig*(2+3*seed(i)),'#ffce6d','#ba643a',1)
  }
},17.68,1,[[8.81,'hop'],[12.98,'hop'],[17.37,'bell']]);
}
{
function shoreFriend(x,y,travel,peek,step){
  save(x,y,.045*travel*sin(step),1.28);
  shade(1,0,65);
  for(let k=-1;k<=1;k++){
    const dy=(4*sin(step+k*1.6)*travel);
    save(k*19,dy);
    line('M-6 -23Q-18 -14 -14 -4',ink,9);
    line('M-6 -23Q-18 -14 -14 -4','#da7883',5);end()
  }
  save(8,-5-4*peek,.06*sin(step)*travel);
  const g=c.createLinearGradient(0,-95,0,0);
  g.addColorStop(0,'#ffefe5');g.addColorStop(.4,'#ffb7bd');g.addColorStop(1,'#b1519c');
  path('M-49 -7C-76 -49 -41 -97 4 -90Q42 -88 46 -57Q58 -62 60 -49Q79 -46 76 -27Q68 -5 41 0Q-3 10 -49 -7Z',g,ink,3.8);
  line('M48 -57Q64 -12 21 -10C-43 -6 -37 -69 2 -68Q36 -65 30 -39Q24 -22 5 -31Q-8 -38 3 -48','#994674',7);
  line('M46 -57Q57 -18 21 -15C-37 -9 -32 -66 2 -65Q30 -62 28 -40Q24 -29 12 -31','#ffeed5',4);
  e(-20,-76,14,5,cream,null,1,-.38);
  path('M-50 -4Q-71 -43 -37 -52Q-4 -46 -4 -4Z','#632d63','#ffe1b6',4);
  end();
  if(peek>.01){
    save(-21,-11,0,peek);
    e(-24,-17,32,19,'#ff9b72',ink,2.9);
    for(let i of [-1,1]){
      const x=-29+i*13;
      line('M'+x+' -22v-28',ink,8);
      e(x,-48,11,14,cream,ink,2.7);dot(x-3,-48,6,ink);dot(x-5,-51,2,cream);
      e(-29+i*26,-14,6,4,'#fc5670');
    }
    line('M-41 -17Q-30 -6 -21 -16',ink,3);end()
  }
  end()
}

// 37 · A seashell with company inside.
extra(37,'A Naptime Adventure',24,()=>{
  const sit=gate(.37,23.91,1.56),nap=gate(1.48,22.07,.93);
  // Stay clear of yesterday's castle at all zoom levels.
  const gx=islandX(663-174*nearCamera()),gy=roamY(790),h=roamY(832);
  const p=girl({rest:sit,sip:nap,leadFront:true,tilt:.4*nap+.055*sin(1.8*t),lean:(.135+.058*sin(t*1.78))*nap,lookY:.75,
    mood:pick([0,'neutral'],[.93,'sleep'],[21.56,'curious'],[22.17,'happy']),
    lead:arm([0,'hang'],[1.42,'yawn'],[3.43,'cheek'],[21.16,'cheek'],[22.73,'hang']),
    near:arm([0,'hip'],[2.05,'waist'],[22.17,'waist'],[23.75,'hip']),
    listen:arch(11.04,11.98)+arch(21.3,22.21)},gx,gy);
  for(let i=0;i<3;i++){
    const q=fract(.36*t+i/3),r=nap*sin(PI*q);
    if(r>.04){
      save(p.head[0]+87+69*q,p.head[1]-31-138*q,.18*sin(5*q),r);
      line('M-13 -15H14L-14 16H13',ink,12);
      line('M-13 -15H14L-14 16H13',cream,7);end()
    }
  }
  const start=gx+196,spot=islandX(1302)-260-53*nearCamera(),near=spot-165;
  if(env.source===35&&env.world?.shell>=0&&t<7.2){
    save();c.globalAlpha*=.54*(1-ease(1.43,7.2));
    for(let j=0;j<20;j++){
      const d=(j+.45)/20;
      e(lerp(islandX(611),spot,d),islandY(861-28*d+5*(j%2)),6.1/actorSize,2.1/actorSize,'#885552',null,0,j%2?.24:-.24)
    }
    end()
  }
  // Two false starts, then the shell scuttles under a very startled Kani.
  const returnTrip=ease(13.66,19.37),home=gx+254;
  const heave=arch(13.12,13.84),pass=ease(14.55,15.95),vault=arch(14.36,16.14);
  const shellX=lerp(spot,home,returnTrip)-32*heave+16*arch(13.84,14.34);
  const retreat=gate(10.47,12.41,.63),bounce=arch(10.39,11.09);
  const kx=t<13.12?key([0,start],[2.5,start],[5.41,lerp(start,near,.52)],[6.68,lerp(start,near,.52)],[9.46,near],[10.45,near],[11.12,near-92],[12.72,near]):
    shellX+lerp(-165,201,pass)+20*arch(16.14,16.71)+35*ease(21.52,23.36);
  const hello=gate(10.37,21.88,.5);
  shoreFriend(shellX,h,heave+gate(13.84,19.47,.53),hello,t*12+4*pass);
  const scurry=gate(2.42,5.49)+gate(6.57,9.54)+gate(11.14,12.79)+gate(13.13,14.36)+gate(16.67,19.4)+gate(21.52,23.36);
  const tap=arch(9.42,10.05),hop=arch(12.37,12.81)+arch(16.14,16.71)+arch(19.51,20.11);
  if(bounce+hop+vault>.01)shade(kx,h,52,.15*(1-.63*vault));
  crab({direction:win(1.95,15.21)?1:-1,walk:scurry,glance:-2*retreat,lift:vault,
    shadow:bounce+hop+vault<.01,mood:pick([0,'normal'],[5.5,'sly'],[7,'normal'],[10.46,'surprised'],[11.91,'happy'],[14.23,'surprised'],[16.65,'happy']),
    wave:gate(12,13.19)+gate(19.34,20.71),pinch:{1:.87*tap+.71*heave}},
    kx+30*tap,h-84*bounce-32*hop-190*vault,B);
},15.23,1,[[10.51,'hop'],[12.4,'hop'],[14.42,'hop']]);

function hairbrush(x,y,a,s){
  if(s<.01)return;
  save(x,y,a,s);
  for(let i=-3;i<=3;i++){
    save(-66+i*10,8,-.05*i);
    line('M0 0V28',ink,8);line('M0 0V27','#ffdea0',4);end()
  }
  path('M-116 1Q-103 -31 -58 -26Q-36 -25 -21 -8L24 -7Q39 0 24 8H-18Q-48 21 -103 13Q-120 12 -116 1Z',
    '#127191',ink,4);
  path('M-109 -1Q-97 -24 -62 -22Q-42 -23 -27 -5Q-69 7 -109 -1Z','#44ddfd');
  line('M-110 6Q-79 13 -26 2',gold,4);
  star(-69,-8,12,cream);
  e(3,-1,14,11,'#ffd7bc',ink,2.1);
  line('M0 -9V-2M6 -8V-1','#cb8173',1.9);end()
}
const reverseFace=q=>(q<.5?1:-1)*(.69+.31*abs(2*q-1));
// 38 · A little stowaway in the white fur.
extra(38,'Hiding in Her Tails',23,()=>{
  const gx=roamX(1150),gy=roamY(805);
  const sit=gate(.35,22.88,1.46),turn=gate(.81,21.35,.61);
  const brushing=gate(2.77,12.04,.63),stroke=brushing*(.5+.5*sin(t*2.9));
  const listen=arch(6.27,7.26)+arch(10.4,11.34)+arch(12.2,13.1);
  // Two tentative nudges from underneath, then his nose and finally both claws.
  const poke=arch(4.09,4.87)+arch(6.15,7.68)+arch(9.54,10.96)+arch(11.56,12.87);
  const rustle=-1.38*poke+.57*sin(13*t)*poke+.53*arch(14.27,15.46);
  const reach=gate(13.86,17.41,.68),tickle=reach*sin(7*t);
  const motion=gate(1.35,20.75,.95);
  const opt={rest:sit,tailTurn:1+.27*reach,headTurn:reverseFace(turn),tilt:-.27*turn+.14*listen,lookY:.75,
    lookX:.57,lean:-.14*turn-.12*reach-.08*stroke,rustle,listen,handFront:true,
    near:mixArm('hip',[-.27-.57*stroke-(1.94+.10*tickle)*reach,-1.47-.43*brushing-.89*reach,-1.47-1.13*reach,'fist'],motion),
    lead:arm([0,'hang'],[1.82,'hang'],[11.69,'hang'],[12.8,'surprise'],[14.06,'hang']),
    mood:pick([0,'neutral'],[2,'happy'],[6.51,'curious'],[8.3,'neutral'],[10.64,'curious'],[12.59,'surprised'],[13.97,'laugh'],[16.58,'happy'],[19.15,'wink'],[19.56,'happy'])};
  const nestX=gx-224,nestY=gy-95;
  const inside=gate(2.42,18.86,.97);
  const peek=gate(6.18,7.84,.49)+gate(9.92,11.45,.42);
  const reveal=gate(11.91,18.31,.91);
  const j1=arch(2.42,3.39),j2=arch(17.89,18.86);
  const kx=lerp(gx-471+71*ease(.08,2.39)-37*ease(18.9,20.54),nestX,inside)-41*reveal-107*reach-(122+26*stroke)*peek;
  const ky=lerp(gy+9,nestY,inside)-199*j1-133*j2-166*peek-108*reveal-19*reach+6*tickle;
  const foreground=t<3.03||t>18.14;
  function guest(){
    crab({direction:1,walk:gate(.1,2.43)+gate(18.85,20.64),shadow:inside<.01,
      mood:pick([0,'sly'],[3.87,'sleep'],[10.47,'sly'],[12.03,'happy'],[14.74,'sleep'],[17.11,'happy']),
      lift:peek*(.72+.28*stroke),wave:gate(12.58,14.07)+gate(19.16,20.48),rim:.8*max(peek,reveal)},kx,ky,B);
  }
  const fluff=max(peek,gate(11.57,18.19,.64));
  // A tuft of pale fur gives the two red silhouettes separate edges.
  if(poke>.03&&t<12)for(let i=0;i<3;i++){
    const f=clamp((poke-.15*i)*1.12);
    if(f>0)e(nestX-96-31*i-24*f,gy-263-66*f-29*i,13*f,4.3*f,cream,'#bf85a2',1,-.63+.8*i)
  }
  if(!foreground&&fluff<1)guest();
  const p=girl({...opt,afterTails:()=>{
    // A lifted lock cups his feet as he pushes up through the fur.
    if(fluff<.01)return;
    save(kx,ky,0,1.48*fluff,1.13*fluff);c.translate(-13,36);
    const fur=c.createLinearGradient(0,-54,0,-8);
    fur.addColorStop(0,'#fff8df');fur.addColorStop(.52,'#fff1e0');fur.addColorStop(1,'#cfa9c6');
    path('M-54 -64Q-28 -44 -19 -54L-24 -64Q-1 -39 31 -55L26 -46Q53 -56 64 -69Q60 -30 80 -19L64 -21Q56 10 5 9L17 -6Q-44 1 -54 -64Z',fur,'#783756',2.5);
    line('M-40 -35Q-28 -21 3 -22L-7 -17Q24 -15 39 -33','#e9c7d0',3);end();
    save();c.beginPath();c.rect(kx-95,ky-164,190,168*fluff);c.clip();
    guest();end()
  }},gx,gy);
  if(foreground)guest();
  hairbrush(...p.near,-.29+.48*stroke+.61*reach+.18*tickle,motion*1.08);
  if(reach>0)for(let i=0;i<5;i++){
    const q=fract(i*.38+t*.83);
    e(nestX-55-93*q,gy-279-116*q,11*reach*sin(q*PI),4*reach*sin(q*PI),cream,'#b994b3',1,-q)
  }
},13.21,1,[[2.45,'hop'],[17.92,'hop']]);
}
{
// 39 · A view to share. Let passing birds draw the gaze out into the bay.
extra(39,'We Can See It All!',24,()=>{
  const sit=ease(.42,2.19)*(1-ease(20.21,21.64)),watch=gate(1.05,22.26,.78);
  const close=gate(8.92,21.04,1.8);
  const gx=islandX(920-91*nearCamera()),gy=roamY(735),h=gy+6;
  const sun=env.night>.56?'#f9d3b6':'#863a52';
  worldSpace();
  for(let i=0;i<3;i++){
    const q=phase(4.32+i*.77,15.46+i*.77);
    if(q>0&&q<1){
      const size=(1-.48*q)*(i===2?.62:1)*min(1,9*q,7*(1-q));
      const flap=sin(5.35*t+i*3.13)*6;
      save(1418-802*q+21*i,456-96*q-28*sin(q*PI)+28*i+8*sin(1.8*t+i),.1*sin(3*t),size);
      line('M-25 '+flap+'Q-9 -9 0 4Q9 -9 25 '+flap,sun,4.7);end()
    }
  }
  end();
  const turn=arch(1.05,1.83)+arch(21.48,22.26);
  const listen=arch(7.7,8.52)+arch(10.3,11.38)+arch(16.74,17.74);
  const together=gate(14.03,20.64,1.37);
  girl({back:watch>.5,headTurn:1-.15*turn,pivot:.42*turn,lean:-.13*turn,rest:sit,walk:gate(21.33,23.39,.51),step:6.28*ease(21.33,23.39),sway:-24*turn,tailTurn:1-.47*arch(21.33,22.77),tilt:.058*sin(1.4*t)-.18*gate(8.24,15.26,3)+.19*together,
    lean:.065*together-.068*gate(6.54,12,2.38),listen,
    mood:t>21.83?'happy':'neutral',lookY:.8,lookX:.8,wind:.25+.42*gate(5.5,12.95,2.6),
    rustle:.54*arch(10.7,12.1)+.93*arch(21.54,22.84),near:mixArm('hip',[-.7,-.62,-.3,'palm'],sit),
    lead:mixArm('hang',[.36,.44,.47,'loose'],sit)},gx,gy);
  const kx=lerp(min(islandX(1320)-238,gx+max(358,175/actorSize)),gx+175,ease(1.97,4.92))-47*close;
  crab({back:win(4.93,19.37),direction:-1,walk:gate(1.93,5.02,.58)+gate(8.9,10.7)+gate(19.2,21.06),
    wave:gate(19.49,20.77),mood:win(4.33,21.45)?'happy':'normal'},kx,h,B)
},13.85,2);
}



