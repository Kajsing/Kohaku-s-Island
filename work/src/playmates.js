// Five games on the sand. Contacts are in actor units. Throws and rolling
// objects interpolate into island space only when they leave the group.
{
const hop=(a,b)=>{const q=phase(a,b);return 4*q*(1-q)};
const wash=(x,y,x2,y2,...cols)=>{
  const g=c.createLinearGradient(x,y,x2,y2);
  cols.forEach((v,i)=>g.addColorStop(i/(cols.length-1),v));return g
};
const point=(a,b,f)=>[lerp(a[0],b[0],f),lerp(a[1],b[1],f)];
const closeFriends=()=>env.world?.bond>=2;
const together=(n)=>closeFriends()&&((env.world?.friends||0)&(1<<(n-46)))!==0;
function scuff(x,y,start,scale=1){
  const q=phase(start,start+.49);if(!q||q===1)return;
  for(let i=0;i<14;i++){
    const dx=(i%2?-1:1)*scale*q*(35+108*seed(i+55)),dy=scale*q*(1-q)*(58+253*seed(3+i));
    const r=scale*(1-q)*(4+9*seed(8+i));
    e(x+dx,y-dy,r*.6,r,i%2?'#ffde88':'#fff4ce','#ab633e',1.45,i+q*7)
  }
}
// A stitched teal binding, with a matching tiny palm on the dust jacket.
function palmBook(p,size,page,lower,kick){
  if(size<.005)return;
  const [x,y]=point(p.lead,p.near,.5);
  save(x,y,-.066+.12*lower-.46*kick,size*S);
  for(const d of [-1,1]){
    save(0,0,0,d,1);
    path('M0 -43Q24 -60 81 -62L86 39Q23 40 0 52Z','#fff2c7',ink,4);
    line('M3 -37Q27 -54 80 -54','#e2a04b',3);
    path('M1 -30Q32 -46 88 -49L89 46Q30 42 1 61Z',wash(0,-38,30,45,'#0e8f91','#176677','#1a305b'),ink,4.2);
    line('M8 -24Q30 -35 80 -40V37Q30 37 8 49Z','#ffd469',3.3);
    if(d===-1){
      dot(39,-7,14,'#ff9348');
      path('M17 28Q33 16 43 19Q50 -5 43 -13C19 1 30 -28 44 -18Q35 -36 53 -23Q66 -27 71 -16Q64 -20 56 -15Q72 -16 67 5Q64 -5 53 -8Q55 3 51 18L72 25Z','#ffdc78');
    }else{
      line('M26 9Q32 0 42 8Q55 -3 66 8',gold,4);
      star(56,-15,11,cream);star(29,25,7,gold)
    }
    end()
  }
  path('M-18 54L-23 89L-10 78L-1 88L1 58Z','#fc5357',ink,3);
  if(page>0&&page<1){
    const dx=85*cos(PI*page),h=sin(PI*page);
    path('M0 -30Q-6 '+(-47-59*h)+' '+dx+' '+(-62-52*h)+'L'+dx+' -50Q9 -41 0 -29Z',cream,'#975537',2.4)
  }
  if(size>.89)for(const [a,b] of [p.lead,p.near]){
    const theta=.066-.12*lower+.46*kick;
    const xx=((a-x)*cos(theta)-(b-y)*sin(theta))/S,yy=((a-x)*sin(theta)+(b-y)*cos(theta))/S;
    e(xx,yy,12,16,'#ffdcba',ink,2.4);line('M'+(xx-8)+' '+yy+'h14','#e09079',2.2)
  }
  end()
}
function wholeNut(x,y,angle,dent){
  save(x,y,angle,1+.11*dent,1-.11*dent);
  path('M-51 -6C-48 -40 -18 -54 10 -48C41 -43 56 -19 50 11Q43 48 7 48C-28 52 -57 28 -51 -6Z',
    wash(-41,-37,32,41,'#ffe8a3','#d88641','#a3532c','#5c2838'),ink,4.5);
  path('M-47 -4Q-32 31 16 34Q37 33 47 10Q41 44 8 46Q-38 49 -47 -4','#6825398c');
  line('M-34 -21Q-17 -34 -3 -28M-42 -9Q-19 -25 -3 -19M-41 -1Q-28 -12 -17 -11','#ffbd5c',3.7);
  line('M3 32Q28 24 31 10M-19 25Q-1 25 7 16M-28 15L-11 13','#782f29',3.7);
  for(const [a,b] of [[11,-23],[29,-12],[10,-4]]){
    dot(a,b+2,7,'#ffc460');dot(a,b,6.8,'#391833')
  }
  e(-20,-34,11,3.8,'#ffeb9c',null,0,-.44);
  end()
}

// 51. The quiet reader, two builders and one last, incriminating coconut.
extra(51,'Just One More',24,()=>{
  const close=nearCamera(),x=islandX(1110+115*close),y=islandY(779-17*close);
  const gx=islandX(559-61*close),gy=islandY(809),sit=gate(.22,23.91,1.43);
  const read=gate(.96,22.72,.88),lower=gate(15.13,20.56,.54),nod=arch(19.34,20.36);
  // Invert the rolling curve at the outer corner of the cover. The same
  // impact must drive the nut, the wrist and the paper at every zoom.
  const touch=21.18-6.53*pow(clamp((202*S+50)/(x-291-gx+50)),1/2.54);
  const kick=1.65*arch(touch,touch+.65)-.43*arch(touch+.65,touch+1.14);
  const page=phase(4.43,5.51)+phase(9.26,10.05)+phase(13.07,13.89)+phase(20.64,21.46);
  const p=girl({rest:sit,tilt:.28*read-.31*lower+.18*nod-.12*kick,lean:.064*read-.16*arch(15.04,15.78)+.13*nod-.074*kick,
    lookY:.91-.61*lower,lookX:lerp(.26+.43*sin(3*t),.98,lower),listen:arch(14.98,16.18)+1.2*arch(touch-.48,touch-.03)-1.51*arch(touch-.03,touch+.51),
    earLead:2*arch(touch,touch+.63),bend:-23*arch(touch,touch+.74),
    mood:pick([0,'happy'],[2,'neutral'],[6.15,'happy'],[10,'neutral'],[15.15,'surprised'],
      [16.03,'curious'],[18.84,together(51)?'wink':'smug'],[19.42,'laugh'],[20.55,'happy']),
    lead:mixArm('hang',[.23+.32*kick,1.87-.39*lower+.39*kick,1.5,'loose'],read),
    near:mixArm('hip',[-.72+.29*kick,1.24-.38*lower+.29*kick,1.48,'loose'],read),rustle:.64*nod},gx,gy);
  palmBook(p,read,fract(page),lower,kick);
  if(win(touch,touch+.5)){
    const flash=arch(touch,touch+.48);
    glow(gx+203*S,y-4,78,'#ffc038',.61*flash);
    star(gx+203*S,y-4,53*flash,cream,.36);
  }
  shock(p.head[0]+82,p.head[1]-59,15.09,1,1.13);
  // One short lob, a reach over Sumi's head and a much more ambitious throw.
  const kx=x+key([0,-109],[.57,-109],[1.61,-211],[2.43,-211],[3.38,-124],[4.32,-124],
    [5.74,-225],[6.58,-225],[7.34,-348],[8.46,-348],[9.81,-174],[10.61,-174],[11.27,-138],[13.2,-138],[14.23,-234],
    [14.86,-234],[15.18,-183],[19.85,-183],[21.5,-147]);
  const toss=hop(3.39,4.28),throwUp=hop(9.94,11.58);
  const jump=66*hop(3.17,3.91)+124*hop(9.53,10.42)+63*hop(13.43,14.04);
  const grip=gate(1.56,3.79,.41)+gate(7.21,10.39,.43);
  const ky=y+4-jump;
  const sx=x+165+73*ease(13.4,14.23)-64*ease(14.73,15.14);
  const sy=y-10-47*hop(5.96,6.87)-93*hop(10.49,11.77)-68*hop(13.51,14.15);
  const sway=gate(11.57,14.13,.53)*sin((t-11.57)*6.8)*(7+19*ease(12.38,13.74));
  const held=gate(4.56,7.65,.42),guide=gate(10.44,12.33,.4);
  const armLift=ease(4.65,6.93);
  const source=[x+292,y-47];
  const third=[lerp(source[0],x,armLift),lerp(source[1],y-234,armLift)-137*hop(4.65,6.93)];
  const last=[lerp(kx,x,phase(9.94,11.58)),lerp(y-267,y-327,phase(9.94,11.58))-143*throwUp];
  const two=[lerp(kx,x,phase(3.39,4.28)),lerp(y-208,y-141,phase(3.39,4.28))-97*toss];
  const carry=(start,hand,raise)=>point([start,y-48],hand,raise);
  const spots=[[x,y-48],carry(x-211,two,ease(1.62,2.42)),third,carry(x-348,last,ease(7.31,8.17))];
  if(t<3.39)spots[1][1]=lerp(y-48,ky-154,ease(1.62,2.42));
  if(t<9.94)spots[3][1]=lerp(y-48,ky-147,ease(7.31,8.17));
  const firstIn=gate(4.37,6.32,.27),secondIn=gate(5.36,7.54,.48),panic=gate(12.38,14.58,.22);
  const anchor=(side,p,f)=>f?point([sx+side*95,sy-68],p,f):undefined;
  const support=guide?[last[0]+33,last[1]+31]:[third[0]+38,third[1]+24];
  const innocent=gate(14.72,19.36,.41);
  shade(sx,y,87,.19);shade(kx,y,47,.18);
  const post=gate(13.37,14.31,.2)+gate(14.68,15.2,.18);
  sumi(sx,sy,{lookX:1.75*firstIn-.88+1.79*innocent,lookY:-.86*gate(5,14.58,.56)-.73*innocent,
    walk:post,tilt:-.14*held+.18*panic+.075*innocent,squash:.64*arch(5.48,6.02)-.42*guide+.83*arch(14.1,14.62),
    reachR:anchor(1,[third[0]+34,third[1]+19],firstIn),
    reachL:anchor(-1,support,secondIn+guide),
    wave:panic+.79*gate(19.91,21.62),mood:pick([0,'happy'],[4.45,'neutral'],[7,'happy'],[9.7,'surprised'],
      [11.65,'happy'],[12.81,'surprised'],[14.91,'neutral'],[17.11,'shy'],[19.75,'laugh'],[21.79,'happy'])});
  crab({direction:win(4.68,5.72)||win(6.56,7.37)||t>19.87?-1:1,walk:gate(.52,1.61)+gate(2.4,3.4)+gate(4.31,5.74)+gate(6.54,7.33)+gate(8.42,9.82)+post,
    shadow:false,lift:grip+panic,grip:{amount:grip,x:35,y:-80},glance:1.16*innocent,
    dance:gate(5.77,6.56,.27)+gate(19.82,21.59),wave:gate(21.86,23.07),mood:pick([0,'sly'],[3.39,'happy'],
      [6.05,'normal'],[8.3,'sly'],[10.16,'surprised'],[11.36,'happy'],[12.97,'surprised'],
      [14.87,'normal'],[19.47,'sly'],[20.33,'happy'])},kx,ky,1.4);
  // A staggered collapse. Three disappear into the shallows. The top one
  // rolls almost all the way to her sandals, well after both have frozen.
  const splashY=islandY(env.panorama?989:945);
  for(let i=0;i<4;i++){
    const start=[14.22,14.04,13.84,13.59][i],land=[15.14,15.01,14.84,14.65][i];
    const hit=[17.4,18.05,16.72,21.18][i],f=phase(start,land),roll=phase(land,hit),bob=hop(land,land+.54)+.35*hop(land+.54,land+.83);
    const dx=[-24,112,274,-291][i],bounce=4*f*(1-f);
    const xx=lerp(spots[i][0]+sway*i,x+dx,f);
    const destination=i===3?gx+307*S:x+[6,260,421][i];
    const slide=1-(1-roll)**(i===3?2.54:1.47);
    const nx=i===3&&t>=touch?lerp(gx+202*S,destination,1-(1-phase(touch,hit))**1.67):lerp(xx,i===3?gx-50:destination,slide);
    const final=lerp(y+50,splashY,i===3?ease(touch,hit):roll);
    const h=lerp(y,y+50,f);
    const mid=lerp(spots[i][1],h-47,f*f)-25*bounce;
    const ny=lerp(mid,final-47+47*ease(hit-.34,hit),roll)-53*bob-(i===3?38*hop(touch,touch+.61):0);
    const size=1-ease(hit-.18,hit+.25);
    if(size>.001){
      if(f||(!i||i===1&&t<1.96||i===2&&t<5.13||i===3&&t<7.79))shade(nx,lerp(h,final,roll),43,.13*size);
      save(nx,ny,0,size);
      wholeNut(0,0,.62*i+(i===1?toss*.51:i===3?throwUp:0)+sway*.007*i+((nx-xx)+dx*f)/50,
        arch(land,land+.25)+.49*arch(land+.54,land+.74));
      end()
    }
    splash(destination,splashY,t-hit+.12,.83);
    scuff(x+dx,y+50,land,.88)
  }
  star(x+21,y-393,33*arch(11.57,12.37),cream,.2);
  shock(kx,y-151,13.21,-1,1.2);shock(sx,y-194,13.43,1,1.1);
  doubt(gx+155,gy-327,16.3);
  if(closeFriends())heart(sx-84,y-151,20.34,1.25)
},11.96,1,[[3.41,'hop'],[4.29,'drop'],[6.94,'drop'],[9.99,'hop'],[11.62,'bell'],[14.67,'pop'],[15.16,'drop'],[16.73,'splash'],[21.16,'splash']]);

// 52. The red slider measures right up to the ears. Surely a crown counts?
function ruler(x,y,size,height,marks){
  if(size<.005)return;
  save(x,y,0,size);
  shade(0,0,66,.19);
  path('M-34 -21H34L49 0Q0 13 -49 0Z','#146d72',ink,4.6);
  path('M-20 -641H20L22 -14Q1 -4 -22 -14Z',wash(-22,0,23,0,'#be6c34','#ffe695','#ffce60','#b56b30'),ink,5);
  for(let i=1;i<32;i++){
    const a=20-i%5*3;
    line('M-20 '+(-20*i)+'h'+(i%5?a*.69:28),'#5f2e3c',i%5?2.8:5.4)
  }
  for(const [h,k,col] of marks){
    if(k<.01)continue;
    save(0,-h,0,k);
    path('M17 0L45 -16L65 3L44 19Z',col,ink,3.8);
    dot(43,1,6,cream);
    end()
  }
  path('M-28 -621V-649Q0 -666 28 -649V-621Z','#168786',ink,4);
  line('M-17 -644H15','#9ef5dc',5);dot(0,-656,12,gold,ink,4.5);
  save(0,-height);
  path('M-83 -3L-55 -27V-14H27V13H-55V24Z','#ef3835',ink,4.3);
  line('M-47 -6H15','#ffb961',4.7);dot(0,0,9,gold,ink,3.1);
  end();end()
}
extra(52,'Who’s the Tallest?',24,()=>{
  const x=islandX(737+151*nearCamera()),y=islandY(791);
  const post=gate(.42,22.58,.72),sit=gate(.44,15.46,1.52)+gate(17.06,22.97,1.16);
  const lower=gate(17.14,21.98,.97),giggle=gate(18,20.72,.46);
  const watch=gate(2.94,12.15,1.09),prize=gate(10.27,13.19,.9);
  const height=key([0,24],[1.14,24],[2.25,441],[3.32,441],[4.43,125],[5.5,125],[6.58,168],
    [7.56,168],[8.49,225],[9.36,294],[10.78,398],[11.54,398],[12.52,505],[14,505],[15.48,607],
    [16.98,607],[18.39,368],[20.41,368],[21.5,23]);
  const marks=[[441,gate(2.25,21.23),'#f95147'],[125,gate(4.44,21.39),'#fd963c'],[168,gate(6.6,21.63),'#a442ce']];
  ruler(x,y,post,height,marks);
  const p=girl({dir:-1,rest:sit,tilt:.17*watch-.086*prize+.22*lower,lean:.092*watch+.26*lower+.04*giggle*sin(11*t),
    lookY:.12+.76*watch-.74*prize-.57*lower,lookX:.9,listen:arch(7.21,8.48)+arch(12.1,13.43)+arch(16.42,17.35),
    lead:arm([0,'hang'],[1.63,'point'],[2.54,'point'],[4.64,'hang'],[6.15,'point'],[7.93,'hang'],
      [9.44,'hang'],[10.86,'spell'],[11.53,'spell'],[12.25,'lift'],[13.3,'hang'],[16.14,'hang'],
      [18.24,'tea'],[20.6,'tea'],[22.5,'hang']),
    near:arm([0,'hip'],[6.24,'hip'],[7.73,'shy'],[12.51,'shy'],[13.91,'hip'],[17.45,'hip'],
      [19.42,'shy'],[22.34,'hip']),
    mood:pick([0,'happy'],[2.26,'smug'],[3.83,'curious'],[5.46,'happy'],[8.16,'surprised'],
      [10.26,'curious'],[11.16,'wink'],[11.69,'happy'],[14.12,'smug'],[17.17,'happy'],[18.34,'laugh'],[21.45,'happy']),
    rustle:.6*arch(14,15.62)-.52*arch(17,18.43)},x+203,y,S);
  // Sumi takes her turn against the post. Kani goes around her in front,
  // then jumps onto the very same arm that measured his height.
  const forward=gate(4.94,8.23,.99),above=gate(8.27,20.97,.74);
  const sx=x-364+211*forward+53*above,sy=y-4;
  const kx=x+key([0,-179],[1.91,-179],[3.47,-120],[4.74,-120],[6.4,-339],[7.38,-339],
    [8.14,-161],[9.24,-143],[20.08,-143],[21.19,-186],[21.8,-186],[22.92,-139]);
  const lift=key([0,160],[8.63,160],[9.24,172],[9.6,157],[10.82,277],
    [16.08,277],[16.65,238],[17.31,279],[19.85,279],[20.33,218]);
  const ky=y+51*gate(4.81,8.07,.59)-lift*(ease(8.14,9.24)-ease(20.33,21.19))
    -130*hop(8.14,9.24)-155*hop(20.33,21.19);
  const effort=arch(9.2,9.88)+arch(16.08,17.29),reach=gate(7.73,20.99,.62);
  const platform=point([sx+95,sy-62],[x-143,y-lift-1],reach);
  const measure=gate(3.21,4.94,.44);
  const sWalk=gate(4.9,6.1)+gate(7.19,8.64)+gate(20.2,21.18);
  shade(sx,sy,91,.18);
  sumi(sx,sy,{lookX:.96,lookY:-.86*above+.45*measure,walk:sWalk,wave:gate(6.31,7.22)+gate(12.77,14.18)+gate(21.42,23.1),
    reachR:reach?platform:measure?point([sx+95,sy-63],[kx+5,y-128],measure):undefined,
    squash:effort-.37*above+.31*arch(21.15,21.84),tilt:.09*forward-.138*above,
    mood:pick([0,'happy'],[3.91,'shy'],[6.09,'happy'],[7.85,'neutral'],[9.29,'surprised'],[10.78,'happy'],
      [12.49,'laugh'],[14.72,'surprised'],[16.18,'sad'],[17.94,'happy'],[19.22,'laugh'],[21.1,'happy'])});
  const inAir=gate(8.14,21.19,.26);
  if(inAir)shade(kx,y,46,.18*inAir);
  crab({balance:{x:(x-53-kx)/1.49,y:(y-height-6-ky)/1.49,f:gate(18.9,20.47,.31)},pinch:{1:gate(19.14,20.33,.24)},direction:win(5.27,7.61)?-1:1,walk:gate(1.86,3.59)+gate(4.77,6.44)+gate(7.29,8.18)+gate(21.72,22.93),
    shadow:!inAir,wave:gate(3.61,4.55)+gate(17.98,19.5),lift:gate(8.14,9.37)+gate(12.61,14.53)+gate(20.19,21.31),
    dance:gate(21.41,23.36),mood:pick([0,'happy'],[4.28,'sad'],[6.27,'surprised'],[7.11,'sly'],[8.32,'happy'],
      [11.33,'surprised'],[12.45,'sly'],[14.91,'surprised'],[16.28,'sad'],[17.92,'happy'])},kx,ky,1.49);
  const king=ease(10.81,11.31),pass=ease(11.57,12.48);
  const [rx,ry]=point([p.lead[0]-11,p.lead[1]-33],[kx,ky-113],pass);
  if(!env.crowned){
    const slip=ease(15.76,17.04);
    globalThis.wearKaniCrown(lerp(rx,x-41,slip),lerp(ry-182*hop(11.57,12.48),y-13,slip)-76*arch(15.76,17.04)-43*arch(17.04,17.46),1.16*king,.46*arch(15.76,17.04));
    burst(p.lead[0]-23,p.lead[1]-46,t-10.87,89,true);burst(x-41,y-42,t-17.02,94,true)
  }
  shock(kx-36,y-161,4.58,-1,.86);shock(kx-114,ky-132,14.95,-1,1.26);
  scuff(kx,y,21.19);doubt(sx-75,sy-219,15.15,true);
  halo(kx,ky-114,114,gate(12.48,14.06)+gate(18.14,19.65));
  if(closeFriends())heart(x+81,y-440,18.04,1.6)
},13.17,1,[[1.83,'pop'],[4.44,'drop'],[8.14,'hop'],[11.03,'magic'],[12.47,'bell'],[15.51,'pop'],[18.21,'bell'],[20.39,'hop']]);


// 53. Three flame-tipped leaves. Two pincers. Sumi quietly lends an arm.
function borrowedTail([x,y],a,s){
  if(s<.004)return;
  save(x,y,a,s);
  const blade='M9 -1Q45 -33 76 -27L71 -37Q107 -48 139 -31Q186 -19 242 -60Q224 -10 198 7L204 7Q162 34 131 30L142 33Q66 55 9 2Z';
  path(blade,wash(0,-29,6,46,'#fffbea','#fff4da','#c7b0d7'),ink,4.6);
  path('M124 -35Q179 -16 239 -58Q220 -6 194 7L200 7Q163 32 130 29L139 33Q120 40 101 38Q123 30 134 14L110 17L132 1L110 -9L143 -9Z',
    wash(191,-37,149,32,'#ffb45c','#ff583a','#bd254a'));
  path('M167 -27Q190 -27 234 -52Q207 -24 172 -11L190 -24Z','#ffd785');
  const vein='M-14 3Q51 -1 102 3Q163 7 211 -28';
  line(vein,'#9b4533',5.7);line(vein,'#ffb649',3);
  line('M63 1L87 -18M81 2L99 22M145 0L175 -18','#c76a3d',3);
  dot(0,0,9,gold,ink,3.8);dot(-2,-3,3,cream);end()
}
walkLeaf=borrowedTail;
extra(53,'Borrowed Tails',25,()=>{
  const gx=islandX(1063+417*nearCamera()),gy=islandY(728+53*nearCamera());
  const y=gy+37;
  const sway=(q)=>sin(5.83*q)*smooth((q-5.34)/.42)*smooth((8.36-q)/.45)
    +sin(5.83*(q-18.5))*smooth((q-18.5)/.47)*smooth((21.62-q)/.54);
  const call=sway(t),echo=sway(t-.29),next=sway(t-.48);
  const game=gate(5.15,8.35,.49)+gate(18.34,21.82,.48),offer=gate(.42,5.62,.66);
  const surprise=hop(14.03,14.77),proud=gate(17.92,21.46,.81);
  const p=girl({dir:-1,rest:gate(.21,23.4,1.31),lean:.15*offer-.15*surprise+.08*call,
    tilt:.17*call+.23*gate(14.36,17.41,.63),lookY:.75-.71*offer+.13*game,
    energy:.31*game,rustle:1.75*call,sway:-22*call,listen:arch(13.81,14.97)+arch(17,17.97),
    lead:arm([0,'hang'],[1.21,'spell'],[4.64,'spell'],[5.57,'lift'],[6.28,'hang'],[8.3,'point'],
      [10.33,'hang'],[13.8,'hang'],[14.45,'wave'],[16.01,'hang'],[20.91,'hang'],[22.34,'spell'],
      [23.07,'spell'],[24.42,'hang']),
    near:arm([0,'hip'],[4.3,'hip'],[5.65,'out'],[8.54,'hip'],[13.14,'hip'],[14.51,'surprise'],
      [15.91,'shy'],[17.45,'shy'],[19.1,'out'],[21.51,'hip']),
    mood:pick([0,'happy'],[1.91,'wink'],[2.33,'happy'],[5.67,'smug'],[8.6,'curious'],[10.52,'happy'],
      [14.08,'surprised'],[15.33,'curious'],[17.83,'happy'],[19.13,'laugh'],[22.12,'happy'])},gx,gy);
  const help=gate(15.09,22.64,1.08),walk=gate(15.02,16.41)+gate(21.54,22.71);
  const sx=gx-513-110*help+21*echo,sy=y-26*hop(5.34,6.12)-31*hop(18.88,19.58);
  const kx=gx-901+key([0,-31],[4.36,-31],[7.38,0],[11.68,0],[13.93,-22],[14.58,-24],
    [15.17,25],[15.73,-27],[16.27,0],[24.82,0])+19*next;
  const ky=y+5-85*hop(7.85,8.67)-63*hop(11.62,12.33)-58*hop(17.93,18.64)-32*hop(20.21,20.78);
  const juggle=gate(8.37,22.23,.47),tangle=gate(14.09,16.68,.22);
  const hand=[p.lead[0]-17,p.lead[1]-26];
  const gust=gate(21.44,23.55,.61);
  const tails=[];
  for(let i=0;i<3;i++){
    const start=1.38+1.12*i,pass=[8.84,10.93,12.98][i];
    const catchLeaf=ease(start,start+1.26),toss=ease(pass,pass+1.26);
    const palm=[sx+66-9*i,sy-41-8*i];
    const claw=[kx+[53,-53,0][i],ky-[101,101,93][i]];
    const [x0,y0]=point(hand,palm,catchLeaf);
    const lift=161*hop(start,start+1.26);
    const [x1,y1]=point([x0,y0-lift],claw,toss);
    const height=hop(pass,pass+1.26)*(221+i*44);
    const tip=i===2?ease(13.47,14.22)-ease(16.43,17.62):0;
    const takeOff=i===0?0:phase(21.47+i*.12,23.09+i*.11);
    const grip=point([x1,y1-height-107*tip],hand,takeOff);
    if(i>0)grip[1]-=hop(21.47+i*.12,23.09+i*.11)*(193+78*i);
    const fan=[-.11,-.66,-1.21][i]+(.15+.04*i)*echo+.033*sin(t*4.2+i);
    const angle=[-.48,-2.66,-PI/2][i]+.18*next+.053*sin(t*3+i)-.1*tangle*cos(17*t);
    const roll=lerp(lerp(-1.27,fan,catchLeaf),angle,toss)+PI*tip;
    const s=gate(start-.25,i===0?26:23.19+i*.11,.39)*lerp(1,.79,toss)*(1-.29*takeOff);
    const item={grip,turn:roll-TAU*hop(pass,pass+1.26)*.23+TAU*takeOff,s,front:i===2&&tip>.39};
    tails.push(item)
  }
  shade(sx,y,87,.18);shade(kx,y+5,51,.14);
  const tailDraw=({grip,turn,s})=>borrowedTail(grip,turn,s);
  for(const item of tails)if(!item.front)tailDraw(item);
  const right=gate(2.07,13.69,.55),left=gate(15.96,22.12,.54);
  const rightGrip=point([sx+95,sy-66],[sx+61,sy-50],right);
  const retrieve=point([sx-91,sy-62],tails[2].grip,left);
  const sPose={lookX:1-.67*game-1.91*gate(8.09,21.98,.49),lookY:-.78*offer-.72*gate(9,14.26,.68)+.23*tangle,
    tilt:-.15*echo-.15*tangle+.11*offer,walk,squash:.49*arch(14.14,14.74)+.33*echo,
    reachR:right?rightGrip:undefined,reachL:left?retrieve:undefined,
    wave:gate(7.3,8.89)+proud,mood:pick([0,'shy'],[1.68,'surprised'],[2.6,'happy'],[5.98,'laugh'],
      [7.28,'happy'],[8.35,'shy'],[9.47,'happy'],[14.2,'surprised'],[15.61,'neutral'],[17.38,'happy'],
      [19.25,'laugh'],[21.76,'happy'],[23.75,closeFriends()?'happy':'shy'])};
  sumi(sx,sy,sPose);
  crab({direction:1,walk:gate(4.31,7.53)+tangle,shadow:false,grip:{amount:juggle,x:36,y:-69},
    wave:gate(6.77,8.05)+gate(22.52,24.27),lift:juggle,mood:pick([0,'normal'],[3.09,'surprised'],[6.63,'happy'],
      [8.14,'sly'],[10.03,'happy'],[13.2,'surprised'],[15.47,'sad'],[17.69,'happy'])},kx,ky,1.46);
  for(const item of tails)if(item.front)tailDraw(item);
  if(t<5.09||gust){
    magic(...hand,.73*(gate(.79,4.45)+gate(22.12,23.88)));
    for(let i=0;i<3;i++)burst(...hand,t-1.32-i*1.12,86);
    burst(...hand,t-23.04,151,true)
  }
  shock(kx-85,ky-132,14.23,-1,1.22);doubt(sx+117,sy-182,14.47);
  burst(kx,ky-107,t-17.57,153);heart(kx+135,ky-164,18.12,1.21);
  if(closeFriends())heart(sx-129,sy-168,18.79,1.18)
},19.53,1,[[1.21,'magic'],[5.02,'bell'],[7.93,'hop'],[9.07,'hop'],[11.1,'hop'],[13.14,'hop'],[14.19,'pop'],[17.63,'bell'],[21.85,'magic']]);


// 54. Give the jet both a leading edge and a tail in flight. Two swipes,
// a much larger arc over Kani, then a forked rebound from the red parasol.
function squirt(start,from,to,seconds,length,h,r){
  const front=phase(start,start+seconds),back=phase(start+length,start+seconds+length);
  if(front<=back)return;
  const tip=q=>[lerp(from[0],to[0],q),lerp(from[1],to[1],q)-4*q*(1-q)*h];
  const wide=min(1,(front-back)*seconds*7);
  const piece=(a,b)=>{
    const x=tip(a),y=tip(b),m=tip((a+b)/2);
    return 'M'+x.join(' ')+'Q'+(2*m[0]-(x[0]+y[0])*.5)+' '+(2*m[1]-(x[1]+y[1])*.5)+' '+y.join(' ')
  };
  if(start>=10){
    // Separate the stream into beads. Each one leaves the nozzle at its own
    // instant. Their arrivals at the canopy also launch the two return arcs.
    const count=Math.ceil(length*34),flick=start>16;
    for(let i=0;i<=count;i++){
      const part=i/count,age=(t-start-part*length)/seconds;
      if(age<=0||age>=1)continue;
      const weight=.52+.48*sin(PI*part),breath=smooth(age*16)*smooth((1-age)*11);
      const [x,y]=tip(age),tangent=atan2(to[1]-from[1]-4*h*(1-2*age),to[0]-from[0]);
      const size=r*weight*breath*(.28+seed(i+4)*.36),fan=sin(age*PI)*(flick?1.12:.73);
      const ax=x+(seed(i+1)-.5)*fan*r*.94,ay=y+(seed(i+8)-.5)*fan*r*2.56;
      save(ax,ay,tangent);
      e(0,0,size*1.65,size,'#39ccfa','#106698',2.2);
      e(-size*.06,-size*.18,size*1.36,size*.64,'#94faff');
      e(size*.52,-size*.39,size*.46,size*.31,cream);
      end();
      if(i%2===0)dot(ax,ay-r*(.6+seed(i))*fan*1.7,size*.44,'#72eeff',cream,1.8)
    }
    return
  }
  const path=piece(back,front);
  line(path,'#094675',r*wide*1.92);line(path,'#ffffff',r*wide*1.46);line(path,'#26c8fd',r*wide*.87);
  line(path,'#8effff',r*wide*.42);
  for(let i=0;i<15;i++){
    const d=(i+1)/16,f=lerp(back,front,d);
    const [x,y]=tip(f),q=sin(d*PI)*wide,side=i%2?1:-1;
    const spread=(r+12)*(.47+seed(i+21))*q;
    dot(x+spread*cos(i+1),y+spread*side, (.8+r*.135)*q,'#8efaff',cream,1.4);
    if(i%3===0)line(piece(f,lerp(f,front,.09)),'#fff',3.3*q)
  }
  const [x,y]=tip(front);
  dot(x,y,r*.89*wide,'#5ce8ff','#094675',6.9*wide);dot(x-r*.18,y-r*.27,r*.23*wide,'#efffff')
}
function wet(x,y,start,size){
  for(let i=0;i<17;i++){
    const delay=start+.54*seed(i),q=phase(delay,delay+.78+seed(i+7)*.49);
    if(q>0&&q<1){
      const dx=size*(seed(i+9)-.5)*(118+119*q),dy=size*(-47+31*sin(i)+187*q*q);
      const r=size*sqrt(sin(PI*q))*(6+4*seed(i+30));
      e(x+dx,y+dy,r*.73,r*1.65,'#71e6ff','#176b91',1.8,-dx*.003);dot(x+dx-1,y+dy-5,r*.41,'#f8ffff')
    }
  }
}
function shallows(x,y,f,size){
  if(!f)return;
  save(x,y,0,size);c.globalAlpha*=f;
  for(let i=0;i<3;i++){
    const q=fract(u*.97+i/3),r=sin(q*PI);
    e(0,0,66+91*q,6+17*q,null,'#edfaff',4.2*r);
    e(0,2,69+98*q,7+19*q,null,'#53e4fa',3.4*r)
  }
  end()
}
extra(54,'One Drop Too Many',25,()=>{
  const close=nearCamera(),gx=islandX(637-78*close),gy=islandY(831);
  const surf=islandY(env.panorama?976:944),dock=islandX(1127-48*close),sx=islandX(1375+101*close);
  const giggle=gate(19.62,22.72,.8),react=hop(11.57,12.41);
  const shield=gate(14.03,20.68,.78),bounce=hop(16.74,17.42);
  const p=girl({rest:gate(.36,24.78,1.56),lean:.08-.33*react+.05*giggle*sin(11*t)-.19*bounce,
    tilt:.17*gate(2,10.36,1.1)-.14*react+.11*shield+.069*giggle*sin(t*9.39),
    lookX:.87,lookY:.86-.93*gate(10.27,12.13,.37)-.87*gate(15.47,17.37,.4),
    energy:.27*react,rustle:1.04*react-.75*bounce,listen:arch(9.47,10.73)+arch(12.23,13.43),
    mood:pick([0,'happy'],[3.49,'curious'],[5.51,'happy'],[7.93,'laugh'],[9.34,'curious'],[10.97,'surprised'],
      [11.63,'sleep'],[12.41,'surprised'],[13.33,'smug'],[14.28,'wink'],[14.84,'happy'],[16.49,'sleep'],
      [17.36,'curious'],[19.28,'laugh'],[22.38,'happy']),
    lead:arm([0,'hang'],[2.26,'wave'],[4.45,'hang'],[10.82,'hang'],[11.8,'wave'],[12.87,'hang'],
      [13.81,'grip'],[14.85,'raise'],[15.59,'grip'],[17.11,'grip'],[18.34,'raise'],[19.95,'raise'],
      [21.37,'wave'],[23.58,'hang']),
    near:arm([0,'hip'],[6.28,'shy'],[9.17,'hip'],[11.27,'hip'],[11.81,'surprise'],[12.91,'shy'],
      [14.37,'hip'],[16.62,'out'],[18.84,'shy'],[22.91,'hip'])},gx,gy);
  const angle=.43+.64*gate(14.89,18.36,.74)-.19*bounce+.05*sin(3.2*t);
  umbrella(p.lead,shield*1.13,angle,true);
  const hit=[p.lead[0]+258*sin(angle),p.lead[1]-258*cos(angle)];
  const wade=gate(.17,24.56,2.1),flick=arch(2.46,3.54)+arch(6.96,7.88);
  const kx=lerp(gx+max(281,121/actorSize),dock,wade)+24*flick-58*hop(5.94,6.65);
  const ky0=lerp(gy+8,surf,wade);
  const kDip=18*gate(2.09,22.56,.61)+30*gate(10.16,12.2,.51);
  const ky=ky0+kDip-48*hop(5.94,6.65)-54*hop(7.21,7.94)-68*hop(17.37,18.12);
  const show=gate(1.02,23.01,.92);
  const windup=arch(8.83,10.32)+arch(14.29,15.77);
  const spit=gate(10.06,11.06,.22)+gate(15.59,16.56,.24);
  const recoil=hop(3.86,4.52)+hop(8.11,8.94)+hop(17.99,18.81);
  const squash=.76*windup+.51*recoil-.55*spit;
  const sy=surf+29+216*(1-show)+5*sin(t*3.21)-47*recoil-74*hop(21.77,22.56);
  const mouth=[sx-16,sy-70+23*squash];
  // Clip at the surface before drawing the moving little collars of foam.
  const wetFeet=gate(1.89,22.94,.37);
  save();c.beginPath();c.rect(gx-411,ky0-1000,sx-gx+923,1000);c.clip();
  crab({direction:win(10.64,14.01)||t>18.53?-1:1,walk:gate(.1,2.4,.51)+gate(22.36,24.71,.56),
    shadow:!wetFeet,glance:-.85*gate(11,14),wave:gate(4.39,5.51)+gate(21.03,22.5),
    lift:gate(3.07,3.87,.21)+gate(7.37,8.04,.23)+gate(17.27,18.25,.25),pinch:{1:flick*.86},
    mood:pick([0,'happy'],[2.25,'sly'],[3.81,'happy'],[5.86,'surprised'],[6.76,'sly'],[7.97,'happy'],
      [9.18,'surprised'],[10.54,'sleep'],[11.81,'surprised'],[13.2,'sad'],[14.54,'sly'],[16.95,'surprised'],
      [17.58,'sleep'],[18.27,'normal'],[19.62,'happy']),dance:giggle},kx,ky,1.48);
  if(show>0)sumi(sx,sy,{noTrack:show<.4,lookX:-.95,lookY:-.76*(spit+windup),squash,
    tilt:-.15*windup+.18*recoil-.13*spit,wave:gate(1.71,2.96)+gate(6.36,7.84)+gate(20.37,22.43),
    mood:pick([0,'happy'],[3.78,'surprised'],[4.66,'neutral'],[5.81,'laugh'],[7.83,'surprised'],
      [9.1,'sleep'],[10.17,'neutral'],[11.51,'surprised'],[12.84,'shy'],[14.37,'sleep'],
      [15.68,'neutral'],[16.93,'surprised'],[18.15,'shy'],[19.72,'laugh'],[21.44,'happy'])});
  end();
  shallows(kx,ky0,wetFeet,.87);shallows(sx,surf,gate(.61,24.25,.82),1.11);
  for(const [x,a,k] of [[dock,1.97,.91],[sx,1.37,1.12],[dock,7.32,.82],[sx,22.53,1.36],[dock,22.69,.75]])splash(x,surf,t-a,k);
  const span=smooth((.65-actorSize)/.42);
  squirt(3.13,[dock+76,surf-56],[sx-24,surf-75],.73,.17,131+145*span,18+9*span);
  squirt(5.38,mouth,[dock+21,surf-61],.59,.18,81+123*span,14+7*span);
  squirt(7.42,[dock+67,surf-62],[sx-39,surf-77],.74,.34,216+164*span,32+6*span);
  squirt(10.27,mouth,[gx+48,gy-321],1.31,.61,177,44);
  squirt(15.74,mouth,hit,1.01,.53,152,42);
  squirt(16.75,hit,[dock,surf-72],.68,.45,66,21);
  squirt(16.75,hit,[sx,surf-81],1.28,.51,202,29);
  for(const [x,y,a,k] of [[sx,surf-73,3.86,.61],[dock,surf-62,5.97,.62],[sx,surf-81,8.16,.9],
    [gx+48,gy-311,11.58,1.47],[...hit,16.75,.91],[dock,surf-72,17.43,.88],[sx,surf-77,18.03,1.12]]){
    splash(x,y,t-a,k);
    wet(x,y,a,a===16.75?1.32:k)
  }
  shock(sx+48,sy-181,3.87);shock(...p.ear,10.88,1,1.44);
  doubt(dock-88,surf-185,11.83);
  burst(...p.lead,t-14.15,128,true);star(...hit,52*hop(16.72,17.37),cream,.2);
  if(closeFriends())heart(sx-127,surf-131,19.73,1.36)
},16.54,1,[[1.42,'splash'],[3.87,'drop'],[5.96,'drop'],[8.17,'splash'],[11.58,'splash'],[14.18,'pop'],[16.8,'bell'],[17.51,'splash'],[22.57,'splash']]);


// 55. Each lacquered handle has a second eye. Sumi discovers what it does.
// The two cords travel in opposite directions and cross the sand in turns.
function silk(path,blue,weight=1){
  if(weight<.003)return;
  save();
  const color=blue?'#00aac9':'#f73c57';
  if(env.world?.afterDark==='lanterns'||env.night>.7){
    line(path,'#86fff64b',38*weight);line(path,'#9bfffc',22*weight)
  }
  line(path,ink,18.3*weight);line(path,color,12.4*weight);
  c.setLineDash([12,23]);c.lineDashOffset=(blue?-1:1)*38*t;
  line(path,blue?'#bbffed':'#ffce60',7.4*weight);
  end()
}
function spool([x,y],size,a,octopus=false){
  if(size<.005)return;
  save(x,y,a,size);
  path('M-8 -32H8V32H-8Z',wash(-8,0,8,2,'#763136','#ffe864','#ab3b27'),ink,3.8);
  for(const d of [-1,1]){
    e(0,d*31,13,10,d<0?'#fb5753':'#05bdb8',ink,3.6);
    dot(-4,31*d-3,3.4,cream)
  }
  e(-2,1,11,12,octopus?'#ce70da':'#ffd3ab',ink,2.1);
  if(octopus)dot(0,0,6,'#efaddf');else line('M-9 0H2','#cb7d72',2.2);
  end()
}
function giftBow(x,y,scale,turn){
  if(scale<.004)return;
  save(x,y,turn,scale);
  for(const side of [-1,1]){
    save(0,0,0,side,1);
    const loop='M0 0Q41 -28 60 -27Q82 -26 81 -5Q92 20 70 27Q53 31 0 8Z';
    path('M5 9Q13 38 62 52L54 37L74 35Q43 30 33 8Z',
      wash(19,3,44,52,'#146383','#00ced1','#6ff6ef'),ink,4.2);
    line(loop,'#411955',24);line(loop,'#fffada',18);
    path(loop,wash(0,-29,0,27,'#ffe472','#ff525a','#b11744'),ink,4.1);
    line('M24 -5L62 -18M31 8Q55 -2 73 13','#ffca62',4);
    e(66,-14,8,3.5,cream,null,1,-.28);
    end()
  }
  dot(0,3,17,gold,ink,4);star(0,2,15,cream,.28);end()
}
extra(55,'A Bow for Kani',25,()=>{
  const close=nearCamera(),gx=islandX(699-208*close),y=islandY(815);
  const sx=islandX(1135-9*close),kx=(gx+sx)/2+22;
  const show=gate(1.13,22.07,.62),twin=gate(8.67,21.98,.61),wrap=gate(14.86,21.34,1.25);
  const fast=gate(9.48,15.14,.42),gather=gate(14.91,16.04,.21)+gate(19.95,21.39,.24);
  const red=TAU*(4*phase(2.45,8.21)+3*phase(10.36,15.01));
  const blue=-TAU*3.5*phase(9.585,15.01);
  const rhythm=sin(red)+.37*sin(blue);
  const hopTimes=[3.17,4.61,6.05,7.49,10.36,11.135,11.91,12.685,13.46,14.235];
  let jump=0,lift=0,push=0;
  for(let i=0;i<hopTimes.length;i++){
    const at=hopTimes[i],d=i<4?.41:.284;
    const h=hop(at-d,at+d);
    jump+=h*[91,128,168,193,96,116,132,161,136,119][i];
    lift+=h;push+=arch(at+d,at+d+.23)
  }
  const spin=ease(14.98,16.22)-ease(20.21,21.36),turn=spin*TAU*2;
  const proud=gate(17.92,19.96,.52);
  const fly=hop(15.07,16.26)+hop(20.23,21.65);
  const foot=key([0,-122],[.82,-122],[2.5,0],[16.27,0],[17.31,-34],[18.08,7],[20.26,7],[21.52,0],
    [22.38,0],[23.69,-68]);
  const cx=kx+foot,cy=y+3-jump-189*fly-67*hop(18.64,19.28);
  const checking=gate(15.96,18.16,.71);
  const p=girl({rest:gate(.21,24.13,1.41),lead:mixArm('hang',[.36+.26*rhythm,1.36+.49*rhythm,1.28,'fist'],show),
    near:arm([0,'hip'],[6.1,'hip'],[7.16,'out'],[8.66,'hip'],[14.23,'hip'],[15.51,'surprise'],
      [16.54,'shy'],[19.3,'shy'],[20.48,'out'],[22.38,'hip']),
    lookX:.96,lookY:.86-.58*lift-.74*fly,lean:.086*show+.139*rhythm-.31*gather+.36*checking,
    tilt:.09*rhythm+.19*gate(16.08,19.33,.81),listen:arch(8.33,9.45)+arch(14.61,15.98),
    rustle:.53*rhythm+.92*fly,energy:fast*.27,bend:8*push+38*checking,
    mood:pick([0,'happy'],[2.62,'curious'],[4.28,'happy'],[6.52,'laugh'],[8.72,'curious'],
      [9.58,'happy'],[12.93,'laugh'],[14.97,'surprised'],[16.58,'curious'],[17.94,'laugh'],
      [19.9,'wink'],[20.42,'happy'],[21.56,'laugh'],[23.18,'happy'])},gx,y);
  const drift=45*(1-gate(.37,24.4,1.27))-97*checking;
  const left=p.lead,right=point([sx+drift-94,y-68],[sx-144+14*rhythm+39*gather,y-158+31*rhythm],show);
  const cyBow=cy-22;
  const strand=(other)=>{
    const a=other?blue:red,size=other?twin:show;
    const d=(other?29:-29)*show;
    const l=[left[0],left[1]+d],r=[right[0],right[1]+d];
    const swing=lerp(y-381+(other?28:0),y+11,(1-cos(a))/2);
    const height=lerp(swing,cyBow,wrap);
    const x=lerp((l[0]+r[0])*.5,cx,wrap);
    const knot=new Path2D();
    knot.moveTo(...l);
    // Split at the moving centre, so a curve turns into two stretched
    // diagonals once Kani has wound it around himself.
    const lag=1-wrap;
    knot.quadraticCurveTo((l[0]+x)*.5,lerp(l[1],height,.5+.5*lag),x,height);
    knot.quadraticCurveTo((r[0]+x)*.5,lerp(r[1],height,.5+.5*lag),...r);
    const front=(sin(a)<0&&wrap<.82);
    return {knot,size,other,front}
  };
  const ropes=[strand(false),strand(true)];
  const strandLayer=front=>{
    for(const z of ropes)if(z.front===front)silk(z.knot,z.other,z.size)
  };
  shade(cx,y,54,.19-.1*fly);
  shade(sx+drift,y,87,.2);
  strandLayer(false);
  const width=.48+.52*abs(cos(turn));
  save(cx,cy-63,0,width,1);
  crab({direction:win(8.1,14.8)||win(16.4,17.92)?1:-1,back:cos(turn)<0,shadow:false,
    lift:lift+.8*fly,walk:gate(.77,2.6)+gate(16.42,18.07)+gate(22.36,23.71),dance:proud,
    wave:gate(8.1,9.51)+gate(22.35,24.26),
    mood:pick([0,'normal'],[2.6,'surprised'],[3.75,'happy'],[7.84,'sly'],[9.43,'surprised'],
      [10.77,'happy'],[13.56,'sly'],[14.9,'surprised'],[17.71,'happy'],[20.28,'surprised'],[21.6,'happy'])},
    0,63,1.48);
  end();
  strandLayer(true);
  giftBow(cx,cyBow+3*wrap,1.22*wrap*width,.12*sin(t*7)*proud+.28*sin(turn));
  const sxWalk=gate(.42,1.45)+gate(22.57,24.35);
  sumi(sx+drift,y,{lookX:-.95,lookY:-.81*lift-.93*fly,walk:sxWalk,
    tilt:-.07*rhythm-.15*gather-.31*checking,squash:.31*push+.48*gather-.24*lift+.4*checking,
    reachL:show?right:undefined,wave:gate(7.43,10.3)+gate(17.87,19.97)+gate(22.09,24.34),
    mood:pick([0,'happy'],[2.93,'neutral'],[3.48,'happy'],[6.25,'laugh'],[8.38,'shy'],
      [9.56,'happy'],[12.42,'laugh'],[14.92,'surprised'],[16.41,'shy'],[17.93,'laugh'],[20.22,'neutral'],
      [21.54,'happy'])});
  spool(left,show,.13*rhythm);spool(right,show,-.11*rhythm,true);
  burst(...left,t-1.42,103);burst(...right,t-8.7,125,true);burst(cx,cyBow,t-16.08,123);
  for(let i=0;i<hopTimes.length;i++)scuff(kx,y,hopTimes[i]+(i<4?.41:.284),.49);
  if(gather)for(let i=0;i<4;i++){
    const z=turn+i*PI*.5;
    star(cx+122*cos(z),cy-78+48*sin(z),gather*21,i%2?gold:cream,z)
  }
  shock(sx+48,y-194,15.01,1,1.14);doubt(cx,cy-167,16.17);
  heart(sx-115,y-183,18.02,1.46);if(together(55))heart(p.head[0]+84,p.head[1]-81,18.61,1.34);
  scuff(cx,y,21.64);burst(kx,y-309,t-21.4,162,true)
},18.54,1,[[1.42,'pop'],[3.02,'hop'],[4.42,'hop'],[5.88,'hop'],[7.31,'hop'],[8.68,'bell'],
  [10.17,'hop'],[11.79,'hop'],[13.36,'hop'],[15.03,'pop'],[16.21,'bell'],[20.21,'hop'],[21.69,'pop']]);

}
