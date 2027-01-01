// The first low tide. Long journeys are in island coordinates. The last
// step, a fingertip, a claw and each inch of a tentacle are in cast space.
{
const pearl='#fffbe2',lagoon='#306687',foam='#a6fcff',berry='#58234d';
const between=([x,y],[a,b],q)=>[lerp(x,a,q),lerp(y,b,q)];
const leap=(a,b)=>{const q=phase(a,b);return 4*q*(1-q)};
function glaze(y,Y,...colors){
  const g=c.createLinearGradient(0,y,0,Y);
  colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
  return g
}
function grit(x,y,start,force,side){
  if(!win(start,start+.86))return;
  for(let i=0;i<11;i++){
    const q=phase(start+seed(i)*.12,start+.43+.41*seed(i+4)),f=4*q*(1-q);
    if(f<.001)continue;
    const a=side?side*(18+99*seed(i+1)):215*(seed(i+1)-.5);
    e(x+a*q*force,y-(18+47*seed(i+46))*f*force,4.8*f,7*f,i%3?pearl:gold,'#a75238',1.65,7*q+i)
  }
}
function ripples(x,y,q,s=1){
  if(q<.001)return;
  save(x,y,0,s);c.globalAlpha*=q;
  for(let i=0;i<3;i++){
    const v=fract(u*.83+i/3);
    e(0,0,81+99*v,6+19*v,null,i%2?foam:'#fff',4*(1-v))
  }
  end()
}
// 61. The mail boat heels over in the last inch of water. Kani's two
// shoves go nowhere. Sumi lifts ONE end. A new captain takes the other.
extra(61,'Where Did the Sea Go?',25,()=>{
  const close=nearCamera(),quay=islandX(1064),dry=islandY(852);
  const pool=islandX(1110),water=islandY(953);
  const ebb=sandStep(t,0,5.87,.31),strand=ease(4.96,6.12);
  const jog=gate(1.84,7.99,.74),step=gate(6.76,9.28,.45);
  const shove=arch(9.61,10.43)+arch(11.02,12.19);
  const skid=leap(10.43,11.02)+leap(12.19,12.93);
  const steady=gate(12.67,16.51,.94),raise=ease(13.71,14.57)-ease(15.05,16.04);
  const aboard=leap(13.83,15.03),afloat=ease(15.06,16.04);
  const dip=leap(16.04,16.42)-.44*leap(16.42,16.87);
  const ship=gate(14.86,21.63,.93),wind=gate(16.54,20.87,1.12);
  const bail=leap(20.24,21.38),out=ease(21.33,24.77);
  const rocking=.18*sin(6.37*t)*ship+.14*dip+.098*sin(4.72*t)*gate(19.45,22.26,.62);
  const heel=.295*strand*(1-ease(13,14.1))+.065*shove+.075*cos(4.3*t)*(1-strand)+rocking-.16*out;
  const sail=lerp(pool-85*(1/actorSize-1),pool+85*(1/actorSize-1),sandStep(t,16.22,19.89));
  const bx=lerp(lerp(islandX(1593-98*close),quay,ebb)+9*shove,sail,afloat)
    +36*ship*sin(3.21*t)+out*(islandX(1390)-islandX(1040));
  const by=lerp(lerp(islandY(889),dry,ebb)+9*sin(4.37*u)*(1-strand)-18*strand,water,afloat)
    -86*raise+15*dip-5*ship*sin(6.51*t)+out*(islandY(1240)-water);
  const size=1.16+.1*(1-strand);
  const approach=sandStep(t,1.84,7.99);
  const gx=lerp(islandX(581+28*close),quay-458,approach)-104*gate(9.71,13.61,1.21)+84*ease(14.1,16.33);
  const gy=lerp(islandY(776),dry-39,approach);
  const survey=gate(.42,6.59,.77),lean=gate(6.72,14.32,1.26),cheer=gate(20.97,24.12,.64);
  const g=girl({walk:jog+.57*gate(9.71,11.12)+.57*gate(12.17,13.61)+.42*gate(14.1,16.33),
    step:(gx-islandX(581))*PI/139,lookX:.9,lookY:.86-.56*survey-.64*aboard,
    lean:.1*jog+.21*lean+.1*shove-.175*skid+.28*wind-.16*bail,tilt:.146*lean+.1*survey-.14*raise,
    listen:.8*survey+.57*lean,rest:gate(7.21,16.66,1.34),bend:17*shove+14*arch(16.39,17.26),
    mood:pick([0,'neutral'],[1.13,'curious'],[5.94,'surprised'],[7,'curious'],[9.92,'happy'],
      [10.47,'surprised'],[11.53,'curious'],[12.28,'sad'],[13.59,'surprised'],[14.91,'happy'],
      [16.12,'laugh'],[16.91,'smug'],[18.12,'sleep'],[19.3,'happy'],[20.39,'surprised'],[21.44,'laugh'],[23.03,'happy']),
    lead:arm([0,'hang'],[1.29,'shade'],[4.66,'shade'],[5.97,'point'],[7.01,'hang'],[8.74,'point'],
      [10.43,'point'],[10.92,'shy'],[12.78,'shy'],[14.24,'lift'],[15.33,'wave'],[16.69,'hang'],
      [17.36,'cheek'],[18.01,'throw'],[19.91,'reach'],[20.79,'up'],[22.17,'wave'],[24.57,'hang']),
    near:arm([0,'hip'],[6.15,'surprise'],[7.41,'shy'],[12.23,'shy'],[14.17,'surprise'],[16.02,'hip'],
      [17.28,'shy'],[18.56,'out'],[20.44,'surprise'],[21.56,'shy'],[23.39,'hip']),
    lockLead:survey,wind:.25+.72*wind,rustle:.51*skid+.62*wind+.49*bail},gx,gy);
  const board=ease(13.83,15.03)-ease(20.24,21.38);
  const kx0=lerp(islandX(792),quay-197,sandStep(t,1.81,8.29))+17*shove-57*skid;
  const kx=lerp(lerp(kx0,pool-217,ease(16.51,20.01)),bx+11+42*sin(heel),board);
  const ky0=lerp(islandY(823),dry+13,ease(2,8.26))+47*ease(16.51,19.24);
  const ky=lerp(ky0,by-26,board)-36*skid-138*aboard-171*bail;
  const sx=lerp(islandX(1217+137*close),quay+273,sandStep(t,4.81,10.39))+67*ease(16,18.43);
  const sy=lerp(islandY(762),dry-14,ease(5.41,10.72))+34*ease(14.96,16.13);
  const tip=[bx+87*cos(heel)+23*sin(heel),by+87*sin(heel)-23*cos(heel)];
  const oo={walk:gate(4.81,10.39,.79)+.5*gate(14.96,18.43),lookX:1-1.92*ease(2.07,5.19),
    lookY:.63-.89*aboard-.31*raise,hold:gate(7.36,12.54,.8),
    tilt:-.23*steady+.14*raise-.13*shove+.09*sin(u*2.6),
    squash:.27*shove+.41*arch(13.22,13.84)-.61*raise+.48*arch(15.69,16.43)+.55*dip,
    mood:pick([0,'happy'],[3.42,'neutral'],[6.04,'surprised'],[7.34,'shy'],[10.52,'surprised'],
      [11.62,'sad'],[12.78,'happy'],[14.09,'surprised'],[15.21,'happy'],[16.21,'laugh'],[18,'happy'],[20.42,'surprised'],[21.38,'laugh'],[23,'happy']),
    wave:gate(.36,2.77)+gate(17.16,19.77)+cheer};
  if(steady>.001)oo.reachL=between(sumi(sx,sy,{...oo,measure:true},1.31).left,tip,steady);
  shade(sx,sy,107);sumi(sx,sy,oo,1.31);
  if(wind){
    for(let i=0;i<6;i++){
      const q=fract((t-16.5)*.84+i*.174);
      save(lerp(g.mouth[0]+71,bx+4,q),lerp(g.mouth[1],by-75,q)-26*sin(7*q+i)+23*(i-2),.12);
      c.globalAlpha*=.85*wind*sin(PI*q);
      line('M-108 0Q-7 -26 22 -6Q49 21 7 11','#3fa7bd88',9);
      line('M-108 0Q-7 -26 22 -6Q49 21 7 11',pearl,4);end()
    }
  }
  seaLace(lerp(sail,islandX(1380),ease(20.76,23.88)),water-4,161,gate(19.86,24.83,1.5),109);
  ripples(bx,by,1-strand+afloat,1.25);
  shade(bx,lerp(dry,water,afloat),113,.23*strand*(1-afloat)*(1-.66*raise));
  const boat=()=>{save(bx,by,heel,size);globalThis.strandpost.boat(c,0,0,1,u);end()};
  boat();
  const strain=gate(8.43,10.51,.37)+gate(10.91,12.26,.34);
  const clawX=(bx+size*(-116*cos(heel)+59*sin(heel))-kx-4)/1.53;
  const clawY=(by-size*(116*sin(heel)+59*cos(heel))-ky+7)/1.53;
  shade(kx,ky0,63,.22*(1-board)*(1-.69*(aboard+bail)));
  crab({direction:win(20.2,21.44)?-1:1,walk:jog+step*.45+strain,
    grip:{amount:strain,x:clawX,y:clawY},shadow:false,
    lift:arch(13.52,14.34)+arch(20.11,21.12),wave:gate(.56,2.29)+gate(15.41,19.57)+cheer,
    mood:pick([0,'happy'],[3.77,'normal'],[5.92,'surprised'],[8.33,'sly'],[10.5,'surprised'],[11.15,'normal'],
      [12.26,'sad'],[13.36,'surprised'],[14,'sly'],[15.12,'happy'],[16.09,'surprised'],[17.17,'happy'],
      [19.9,'surprised'],[21.49,'happy']),dance:gate(18,19.59)+.53*cheer},kx,ky,1.53);
  // Repeat only the front fold, to keep Kani's feet behind the gunwale.
  if(board>.54){
    save(bx,by,heel,size);
    const lip=new Path2D('M-116 -59Q-4 -30 116 -59L67 -2H-67Z');c.clip(lip);
    globalThis.strandpost.boat(c,0,0,1,u);end()
  }
  grit(quay-227,dry+8,10.41,.84,-1);grit(quay-227,dry+8,12.17,1.11,-1);
  splash(bx,water,t-16.03,1.26);splash(pool-217,ky0,t-21.38,.69);
  shock(bx-108,by-145,5.93,-1);doubt(g.head[0]+127,g.head[1]-69,6.68);
  shock(sx-132,sy-187,14.06,-1);heart(kx-31,ky-146,17.21,.93);
  heart(g.head[0]+68,g.head[1]-94,21.64,1.25)
},15.04,1,[[1.04,'drop'],[3.3,'splash'],[5.95,'hop'],[10.46,'hop'],[12.21,'hop'],[13.89,'hop'],
 [15.01,'bell'],[16.06,'splash'],[18.02,'magic'],[20.26,'hop'],[21.37,'splash'],[22.71,'bell']]);

// 62. The three spots on this stone are suspiciously like the three on
// Sumi's head. Its crown and her crown share a landing point.
function almostGranite(x,y,r,h,opacity){
  if(opacity<.001)return;
  save(x,y,0,r/108,h/57);c.globalAlpha*=opacity;
  const shell='M-105 -17Q-96 -52 -46 -54Q13 -67 68 -49Q97 -42 105 -18Q110 4 25 6Q-75 9 -105 -17Z';
  path(shell,glaze(-56,0,'#deb9db','#ac9cc6','#827ab2','#555489'),berry,4.2);
  path('M-100 -24Q-89 -51 -39 -53Q15 -66 67 -48Q88 -42 94 -34Q6 -8 -100 -24','#f1e4e881');
  line('M-87 -35Q-68 -53 -21 -52M-63 -15Q-22 -8 19 -12','#ffecc9',5);
  for(let [a,b,z] of [[37,-39,8],[54,-33,5],[21,-43,3.8]]){
    dot(a,b,z,'#8a6fa7');dot(a-1,b-2,.87*z,'#ffd9ea')
  }
  line('M67 -20L80 -15L78 -7M-73 -24L-62 -29L-63 -38','#71588b',3.3);
  end()
}
extra(62,'Stepping Stones',25,()=>{
  const close=nearCamera(),base=islandX(1036),sy=islandY(882),size=1.26;
  const hide=gate(.42,12.58,1.08),secret=gate(.65,12.11,.65);
  const press=leap(11.57,12.06)+leap(13.13,13.54);
  const kaniPress=leap(18.5,19.01)+leap(19.88,20.36);
  const spring=leap(13.54,14.18)+leap(20.36,20.89);
  const ripple=gate(7.85,10.06,.83),rattle=ripple*sin(11*t);
  const wobble=18*rattle+9*sin(17*t)*press;
  const sx=base+wobble;
  const scaleY=(1-.71*hide)*(1-.18*press);
  const scaleX=1+.26*hide+.09*press;
  const reaction=gate(12.12,16.79,.61),greet=gate(22.13,24.72,.47);
  const o={lookX:-1+1.94*gate(13.97,16.51,.72)+1.08*gate(17.39,20.55,.56),
    lookY:-.81-.18*kaniPress,tilt:.09*sin(2.41*t)-.19*ripple+.14*reaction,
    squash:.77*hide+.47*press+.85*kaniPress+.34*arch(14.21,14.81)-.86*spring,
    hold:gate(.21,12.46,1.3)+gate(17.41,20.41,.84),wave:gate(13.44,15.88,.54)+gate(20.32,22.07,.42)+greet,
    mood:pick([0,'happy'],[.74,'shy'],[3.18,'sleep'],[9.2,'shy'],[11.53,'surprised'],
      [12.49,'happy'],[13.56,'laugh'],[15.33,'happy'],[17.11,'surprised'],[18.5,'shy'],[20.32,'laugh'],[22.84,'happy'])};
  const top=sumi(sx,sy,{...o,measure:true},size).top;
  const crown=sy+(top[1]-sy)*scaleY;
  shade(sx,sy,121*scaleX);
  save(sx,sy,0,scaleX,scaleY);c.translate(-sx,-sy);sumi(sx,sy,o,size);end();
  almostGranite(sx,sy,166+27*press,sy-crown,secret);
  if(secret>.001){
    // Two sleepy eyelids open for just a moment while Kohaku looks away.
    const peep=gate(5.43,6.63,.37)+gate(9.11,9.98,.28);
    if(peep>0)for(let side of [-1,1]){
      save(sx+side*41,sy-19,0,1,peep);
      e(0,0,23,19,'#fffefa',berry,4.4);dot(-6,-1,11,berry);dot(-10,-5,4.6,'white');end()
    }
  }
  const marks=[[351+79*close,822],[485,869],[624,907],[765,875],[901,911]];
  const jumps=[[1.87,3.04],[3.78,4.91],[5.41,6.49],[7.12,8.27],[10.27,11.57],[13.54,15.09]];
  let gx=islandX(marks[0][0]),gy=islandY(marks[0][1]),height=0,bend=0,flight=0,balance=0;
  const finalX=islandX(1297+28*close);
  for(let [i,[start,stop]] of jumps.entries()){
    const q=sandStep(t,start,stop,.095),air=leap(start,stop),down=leap(stop,stop+.4);
    const load=leap(start-.38,start);
    const next=i<4?[islandX(marks[i+1][0]),islandY(marks[i+1][1])]:
      i===4?[sx,crown+4]:[finalX,islandY(817)];
    gx=lerp(gx,next[0],q);gy=lerp(gy,next[1],q);
    height+=air*([141,172,137,158,181,245][i]+55*(.4/actorSize-1)-close*(i===5?71:18));
    bend+=28*load+36*down;flight+=air;balance+=(i%2?1:-1)*air;
    if(i<4)splash(next[0],next[1],t-stop,.67);
    if(i===5)grit(next[0],next[1],stop,1.02,0)
  }
  const turn=arch(15.23,16.07),face=t<15.65?1:-1;
  const caught=gate(11.69,13.64,.53),inspect=gate(8.42,10.33,.68);
  const follow=gate(17.81,22.61,.91),soar=leap(20.36,22.07);
  const fore=arm([0,'hang'],[1.47,'point'],[2.26,'wave'],[3.17,'reach'],[4.18,'up'],[5.06,'point'],
    [6.15,'wave'],[6.58,'reach'],[7.94,'up'],[8.51,'point'],[9.66,'point'],[10.31,'hang'],
    [11.16,'reach'],[11.79,'wave'],[12.64,'up'],[13.49,'reach'],[14.07,'up'],[14.94,'wave'],
    [15.57,'hang'],[16.34,'cheek'],[17.37,'point'],[18.74,'shy'],[20.53,'up'],[21.56,'wave'],[23.18,'wave'],[24.56,'hang']);
  const onTop=gate(10.27,15.09,1.24);
  shade(gx,lerp(gy,sy,onTop),97,.19*(1-onTop)*(1-.52*flight));
  if(onTop>.01)e(gx,crown+6,53*onTop,5,'#54204b40');
  const g=girl({dir:face,shadow:false,lookX:.79,lookY:.93-.71*flight-1.6*soar,
    lean:.116*flight+.21*inspect-.15*caught-.13*spring+.12*follow,
    tilt:.097*balance+.24*inspect+.12*follow-.23*soar,listen:inspect+.66*caught,
    jump:height,bend:bend+9*turn,stance:22*flight,watchStep:.63*flight+.71*inspect,
    headTurn:1-.23*turn,tailTurn:1-.78*turn,energy:.52*flight,rustle:.92*balance+.81*caught,
    lead:fore,near:arm([0,'hip'],[1.81,'out'],[3.18,'back'],[4.59,'out'],[5.01,'surprise'],
      [6.3,'out'],[7.67,'back'],[8.18,'out'],[9.11,'shy'],[10.45,'back'],[11.81,'surprise'],
      [13.42,'out'],[14.17,'surprise'],[15.44,'hip'],[17.51,'shy'],[20.43,'surprise'],[21.75,'shy'],[23.86,'hip']),
    mood:pick([0,'curious'],[1.45,'smug'],[2.16,'happy'],[5.68,'wink'],[6.19,'happy'],[7.14,'laugh'],
      [8.52,'curious'],[10.22,'happy'],[11.69,'surprised'],[13.59,'laugh'],[15.38,'surprised'],[16.12,'happy'],
      [17.71,'curious'],[18.54,'happy'],[20.37,'surprised'],[21.76,'laugh'],[23.42,'happy'])},
    gx,gy,1.06-.13*close);
  const race=sandStep(t,12.86,16.44,.2),ride=ease(17.36,18.5)-ease(20.36,22.07);
  const kx0=lerp(islandX(1274+54*close),islandX(770),race);
  const ky0=lerp(islandY(854),islandY(875),race)+(78+65*close)*sin(PI*race)/actorSize;
  const kx=lerp(kx0,sx,ride);
  const ky=lerp(ky0,crown+2,ride)-138*leap(17.36,18.5)-(323+91/actorSize)*soar-46*leap(22.07,22.73);
  const call=gate(15.87,17.41,.43);
  ripples(kx,ky0,gate(13.71,15.36,.41),.67);
  shade(kx,ky0,61,.19*(1-ride)*(1-.7*soar));
  save(kx,ky-64,-TAU*ease(20.51,21.92));c.translate(-kx,64-ky);
  crab({direction:win(16.09,20.37)||t>22.59?1:-1,walk:gate(12.86,16.44,.62),shadow:false,
    wave:gate(.43,2.1)+gate(5.19,7.88)+call+greet,dance:gate(3.21,4.94)+gate(22.46,23.91),
    lift:leap(11.56,12.81)+leap(17.27,18.51)+soar,glance:-.82*flight,
    mood:pick([0,'happy'],[8.38,'sly'],[11.72,'surprised'],[13.11,'happy'],[16.63,'sly'],[17.56,'happy'],
      [18.82,'surprised'],[19.96,'sly'],[20.38,'surprised'],[21.58,'happy'])},kx,ky,1.58);
  end();
  doubt(g.head[0]+122,g.head[1]-51,8.33);shock(g.head[0]+104,g.head[1]-47,11.81);
  splash(sx,sy,t-11.56,1.54);splash(islandX(770),islandY(875),t-22.07,1.14);
  shock(sx+119,crown+4,18.54);burst(sx,crown-16,t-20.39,121,true);
  heart(kx-31,ky-131,22.47,1.03);heart(sx+42,crown-26,22.73,1.12)
},12.76,2,[[1.89,'hop'],[3.04,'drop'],[3.8,'hop'],[4.91,'drop'],[5.43,'hop'],[6.51,'drop'],[7.13,'hop'],
 [8.27,'drop'],[9.11,'pop'],[10.29,'hop'],[11.58,'splash'],[12.41,'bell'],[13.53,'hop'],[15.09,'drop'],
 [17.35,'hop'],[18.51,'pop'],[20.37,'hop'],[22.08,'splash'],[22.63,'bell']]);

// 63. Two memories. The wall holds the actual sheet from 42, even down
// to the pencilled smile. The reply repeats the folding in reverse.
function keepsake(x,y,a,s,reply,fold,shine){
  if(s<.003)return;
  save(x,y,a,s);
  glow(0,0,229,reply?'#71fff7':'#ffc35e',.44);
  const film=c.createRadialGradient(8,-16,3,0,0,151);
  for(let [k,v] of [[0,'#ffffe024'],[.76,'#deffff2c'],[.93,'#9deaef70'],[1,'#fafabeeb']])film.addColorStop(k,v);
  dot(0,0,150,film,lagoon,2.4);
  dot(0,0,146,null,pearl,2);
  line('M-122 -49Q-103 -106 -42 -124','#fffceb',5.7);
  line('M6 138Q66 139 108 86',foam,5);
  e(-83,-109,12,5,'#fff',null,0,-.55);dot(-60,-121,4,pearl);
  star(121,-82,8+9*sin(2.81*u)**4,pearl,.38);
  // When the keel is folded its centre of gravity is lower on the page.
  globalThis.strandpost.letter(c,0,71-23*fold,1,fold,1,reply);
  if(shine>.001){
    const side=reply?-1:1;
    glow(side*46,7,72,'#ffb83d',.41*shine);
    star(side*76,-22,14*shine,pearl,.16);
    star(side*20,33,8*shine,'#fff');
    littleHeart(0,-95,shine*.92,.17*sin(4*t))
  }
  end()
}
function pearlTrail(x,y,X,Y,amount,age){
  if(amount<.001)return;
  for(let i=0;i<9;i++){
    const q=fract(age*.52-i/9),a=sin(PI*q);
    const tx=lerp(x,X,q)-94*a,ty=lerp(y,Y,q)-69*a;
    const r=(3+10*seed(i+4))*amount*a;
    if(r>.1){
      dot(tx,ty,r,'#c7fffa42','#effffb',1.8*amount);dot(tx-.4*r,ty-.36*r,r*.24,pearl)
    }
  }
}
extra(63,'Welcome Home',26,()=>{
  const close=nearCamera(),door=islandX(1520),floor=islandY(761),size=1.28;
  const letterX=islandX(1502),letterY=islandY(669);
  const walk=sandStep(t,.38,5.08),arrive=sandStep(t,.13,4.27),follow=sandStep(t,.67,5.42);
  const gather=sandStep(t,17.92,21.36),reach=gate(20.37,24.09,.86);
  const enter=gate(.38,5.08,.7),bow=leap(4.44,5.71),nod=leap(20.44,21.89)+.62*leap(22.84,23.89);
  const present=gate(5.36,8.48,1.04),read=gate(7.36,19.74,1.25);
  const pop=leap(8.43,9.21),reply=gate(11.02,18.52,1.31),bump=leap(15.1,15.78);
  const gx0=islandX(714-85*close),gx1=islandX(1224)-344*actorSize;
  const gx=lerp(gx0,gx1,walk),gy=lerp(islandY(796),islandY(818),walk);
  const kx1=(gx1+door)*.5+17;
  const kx=lerp(lerp(islandX(923),kx1,follow),gx+274,gather);
  const sky=gate(9.14,11.38,.67),skyReply=gate(12.88,16.91,.73);
  const kh=57*pop+69*leap(10.49,11.32)+48*leap(15.15,15.87)+27*nod;
  const ky0=lerp(islandY(832),gy+17,follow),ky=ky0-kh;
  const sx0=islandX(1092+66*close),sx1=door+162;
  const sx=lerp(lerp(sx0,sx1,arrive),gx+526,gather);
  const sy0=lerp(lerp(islandY(816),floor+11,arrive),gy+9,gather);
  const jump=57*leap(3.21,4.22)+38*bump;
  const sy=sy0-jump;
  const knelt=gate(5.46,24.76,1.67);
  const g=girl({dir:1,walk:enter,step:(gx-gx0)*PI/134,rest:knelt,
    lookX:.87-1.6*read+.69*skyReply,lookY:.58-1.43*read-.6*present,
    tilt:.19*present-.19*read+.11*skyReply+.13*reach,lean:.1*enter+.21*present-.15*pop+.17*nod+.14*reach,
    listen:.7*present+.51*skyReply,energy:.32*enter,rustle:.51*pop+.68*bump,
    bend:12*arch(5.24,6.11)+17*nod,
    lead:arm([0,'hang'],[3.8,'hang'],[4.37,'wave'],[5.06,'wave'],[5.62,'hang'],[6.74,'point'],
      [7.6,'point'],[8.59,'wave'],[9.79,'cheek'],[11,'cheek'],[12.28,'lift'],[13.34,'point'],
      [14.41,'shy'],[15.41,'wave'],[16.91,'shy'],[18.81,'shy'],[20.51,'reach'],
      [21.37,[.76,1.13,1.48,'palm']],[23.36,[.76,1.13,1.48,'palm']],[24.38,'wave'],[25.59,'hang']),
    near:arm([0,'hip'],[4.63,'hip'],[6.38,'shy'],[8.73,'surprise'],[9.58,'shy'],[12.87,'hip'],
      [14.06,'shy'],[20.56,'shy'],[23.59,'shy'],[25.33,'hip']),
    mood:pick([0,'happy'],[3.32,'curious'],[4.43,'happy'],[5.84,'curious'],[8.39,'surprised'],
      [9.47,'happy'],[10.68,'wink'],[11.11,'happy'],[12.3,'curious'],[13.36,'surprised'],
      [14.08,'happy'],[15.52,'laugh'],[16.91,'happy'],[20.76,'sleep'],[21.74,'happy'],
      [23.07,'laugh'],[24.42,'happy'])},gx,gy);
  const lift=gate(20.55,24.09,.72),scale=1.55;
  const gripX=max(35,min(74,(kx-g.lead[0]-11)/scale));
  const gripY=max(-84,min(-46,(g.lead[1]+13-ky)/scale));
  const claw=[kx-gripX*scale,ky+gripY*scale-13];
  const right=[kx+gripX*scale,claw[1]];
  const oo={walk:gate(.13,4.27,.62)+gate(17.92,21.36,.74),
    mood:pick([0,'happy'],[4.38,'shy'],[5.54,'happy'],[7.06,'shy'],[9.19,'happy'],[11.09,'neutral'],
      [12.26,'surprised'],[13.5,'happy'],[15.18,'laugh'],[16.41,'shy'],[19.63,'happy'],[20.76,'sleep'],[21.91,'happy'],[23.07,'laugh'],[24.21,'happy']),
    tilt:.14*enter-.31*bow-.18*present-.14*sky+.13*skyReply-.15*reach-.11*nod,
    lookX:1-1.94*ease(3.07,4.18),lookY:-.28-.7*read+.43*reach,
    squash:.58*bow-.42*jump/57-.38*present-.36*reply+.46*nod+.71*arch(4.18,4.61),
    wave:gate(2.47,4.31)+gate(8.46,10.43)+gate(13.71,15.53)+gate(24.23,25.79),
    hold:gate(6.23,8.17,.77)+gate(15.51,18.19,.67)};
  const points=sumi(sx,sy,{...oo,measure:true},size);
  if(present>.002)oo.reachL=between(points.left,[letterX+38,letterY+16],present);
  if(reach>.002)oo.reachL=between(points.left,right,reach);
  shade(sx,sy0,114,.2-jump*.001);sumi(sx,sy,oo,size);
  shade(kx,ky0,61,.19-.0014*kh);
  crab({direction:win(7.36,14.4)||t>=20.49?-1:1,walk:gate(.67,5.42,.84)+gate(17.92,21.36,.58),
    shadow:false,lift:lift+pop+sky,wave:gate(4.58,6.14)+skyReply+gate(24.21,25.73),
    grip:{amount:lift,x:gripX,y:gripY},dance:gate(10.31,11.87)+gate(15.31,17.62),
    glance:-.88*read,mood:pick([0,'normal'],[3.19,'happy'],[5.47,'normal'],[8.41,'surprised'],
      [9.3,'happy'],[10.12,'sly'],[10.49,'happy'],[11.91,'normal'],[13.64,'surprised'],
      [14.14,'happy'],[20.86,'sleep'],[21.78,'happy'])},kx,ky,scale);
  // On the return stroke the two bubbles touch before shrinking back to
  // the original letter and the small puff of air they came from.
  const float=gate(6.87,19.52,1.95),separate=gate(10.88,17.88,1.42);
  if(float>.001){
    worldSpace();
    const zoom=.78-.082*close;
    const x=lerp(1502,968+(-276*separate+47*bump)*zoom,float),y=lerp(669,301-82*close+12*cos(t*2.7),float)-114*sin(PI*float);
    const mx=1040+(points.top[0]-1040)*actorSize,my=805+(points.top[1]-805)*actorSize;
    const X=lerp(mx,960+(268-47*bump)*zoom,reply),Y=lerp(my,284-74*close+16*sin(2.16*t),reply)-86*sin(PI*reply);
    pearlTrail(1502,669,x,y,gate(6.88,10.12,.92)+gate(16.74,19.51,.91),t-6.86);
    pearlTrail(mx,my,X,Y,gate(11.05,13.87,.76)+gate(16.17,18.5,.84),t-11.04);
    save();c.globalAlpha*=1-.29*(env.night||0)*gate(10.43,19.5,1.52);
    keepsake(x,y,-.079*separate+.052*sin(2.6*t),zoom*(.15+1.29*float+.11*pop),false,0,sky+bump);
    keepsake(X,Y,.08+.046*sin(2.13*t),zoom*1.44*reply,true,1-ease(12.43,13.7)+ease(16.49,17.53),skyReply*(1-bump)+bump);end();
    const together=gate(15.11,17.13,.53);
    for(let i=0;i<3;i++){
      const z=phase(15.15+i*.26,16.62+i*.26);
      littleHeart(960+46*sin(4.1*z+i*2.3),282-79*close-163*z,1.16*sin(PI*z)*together,.18*sin(6*z))
    }
    burst(958,283-79*close,t-15.44,109);
    end()
  }
  if(lift>.001){
    for(let [a,b] of [claw,right]){
      glow(a,b,58,'#ffba29',.62*lift);
      star(a,b,17*lift,pearl,.3)
    }
  }
  shock(g.head[0]+109,g.head[1]-43,8.42);
  heart(claw[0],claw[1]-27,21.36,1.18);heart(right[0],right[1]-17,21.73,.92);
  heart(g.head[0]+81,g.head[1]-44,22.17,.94)
},15.41,3,[[3.26,'hop'],[4.23,'drop'],[6.84,'bell'],[8.44,'magic'],[10.51,'hop'],[11.13,'drop'],
 [12.39,'pop'],[13.72,'bell'],[15.46,'bell'],[17.11,'magic'],[19.39,'drop'],[21.32,'bell'],[23.04,'hop']]);

// 64. One end of the obi has come loose. The little loop stretches
// between an actual claw and the knot at the base of the three tails.
function silkLoop(root,claw,tension,amount){
  if(amount<.001)return;
  const [x,y]=root,[tx,ty]=between(root,claw,amount);
  const dx=tx-x,dy=ty-y;
  const hang=(64+16*sin(4.1*t))*(1-tension)*amount;
  const ribbon=new Path2D();ribbon.moveTo(x,y);
  ribbon.bezierCurveTo(x+.31*dx,y+.25*dy+hang,x+.72*dx,y+.79*dy+hang,tx,ty);
  line(ribbon,berry,21);line(ribbon,'#e73248',16);line(ribbon,gold,5.2);
  save(tx,ty,-.33,amount);
  path('M7 0C-12 -22 -23 -9 -27 1Q-20 1 -14 10Q-1 16 7 0Z','#f44843',berry,3.8);
  line('M-16 -5L-9 5',gold,4);end()
}
function flowerHat(x,y,a,s){
  if(s<.001)return;
  save(x,y,a,s);
  path('M0 5Q-71 17 -69 -27Q-33 -42 0 5M0 5Q27 -41 61 -37Q59 -8 0 5',
    glaze(-35,3,'#c7ff9f','#4dba88','#257a88'),'#254b66',4);
  line('M-54 -19L-5 4L43 -25',pearl,3.4);
  for(let i=0;i<5;i++){
    save(0,0,i*TAU/5);
    path('M0 3Q-29 -14 -17 -33Q-9 -44 0 -35Q10 -47 18 -33Q30 -17 0 3',
      glaze(-38,1,'#fffae0','#ffa79d','#ff496f'),berry,3.8);
    line('M-8 -27Q-9 -17 -2 -12',pearl,3.4);end()
  }
  dot(0,0,15,gold,berry,4);dot(-4,-6,5.5,pearl);end()
}
reefFlower=flowerHat;
extra(64,'A Touch Too Big',26,()=>{
  const close=nearCamera(),threshold=islandX(1593),ledge=islandY(761);
  const squeeze=ease(4.69,7.27-.81*close)-ease(17.69,18.86);
  const peek=gate(2.97,7.12,1.56),tuck=gate(5.43,21.98,.97);
  const push=leap(7.46,8.28)+leap(8.68,9.79);
  const shake=gate(7.48,10.44,.68)*sin(14.4*t);
  const tug=leap(12.37,13.43)+leap(14.02,15.28);
  const haul=ease(15.91,17.73)-ease(17.74,18.29);
  const recoil=leap(13.43,13.99)+leap(15.28,15.91);
  const free=sandStep(t,17.72,19.37,.27),pop=leap(17.72,19.37),sit=leap(19.37,20.03);
  const walk=sandStep(t,.42,3.93),crawl=sandStep(t,4.18,6.16);
  const gx0=islandX(795-103*close),gx1=islandX(1374)-86*close;
  const gx2=threshold-52;
  const gain=34*ease(12.37,13.43)+43*ease(14.02,15.28);
  const lock=12*push+5*shake-37*tug-53*haul+8*recoil-gain;
  const landing=islandX(1108+149*close);
  const gx=lerp(lerp(lerp(gx0,gx1,walk),gx2,crawl)+lock,landing,free)-27*sit;
  const gy=lerp(lerp(islandY(793),ledge+12,walk),islandY(831),free);
  const turn=arch(20.24,21.41),face=t<20.82?1:-1;
  const watch=gate(20.08,24.26,.83),shrug=leap(22.63,23.67);
  const hips=1.07-.09*close;
  const wiggle=1.38*squeeze+.16*peek+.078*shake+.11*tug-.17*recoil-.32*pop+.13*watch;
  const uncoil=gate(17.78,19.65,.53),fold=tuck*(1-uncoil);
  const bent=17*push+8*shake+13*recoil+29*sit+15*shrug+59*leap(19.25,19.62);
  const limbs=gate(.42,3.93,.62)+.93*gate(4.21,5.98,.36);
  const energy=gate(13,17.83,.74);
  const mouthY=ledge-67;
  const edge=islandY(666);
  save();
  // The cut follows the inside lip of the stone on the right, so the
  // ears, nose, sleeves and finally shoulders pass behind it in sequence.
  const mask=new Path2D();
  mask.moveTo(threshold-12000,edge-6000);
  mask.lineTo(threshold-54,edge-6000);mask.lineTo(threshold-54,islandY(621));
  mask.quadraticCurveTo(threshold+21,islandY(657),threshold+5,islandY(758));
  mask.lineTo(threshold+24,islandY(777));mask.lineTo(threshold+24,edge+5000);
  mask.lineTo(threshold-12000,edge+5000);mask.closePath();
  if(t>3.32&&t<19.52)c.clip(mask);
  const g=girl({dir:face,walk:limbs,step:(gx-gx0)*PI/139+PI*.74*crawl,rest:fold,stance:19*uncoil,
    lean:wiggle,tilt:.15*peek+.14*watch-.23*pop-.12*shrug,
    jump:131*pop,lookX:.91,lookY:.75-.64*peek-1.42*gate(19.71,22.72,.77),bend:bent,
    watchStep:.49*gate(3.81,5.29,.49)+.71*pop,tailTurn:1-.77*turn,headTurn:1-.28*turn,
    energy:.48*limbs+.62*energy+.65*pop,rustle:.98*shake-1.39*tug+.89*push+1.25*pop,
    listen:.84*peek+watch,near:arm([0,'hip'],[3.57,'shy'],[4.48,'out'],[6.39,'waist'],[9.13,'waist'],
      [10.21,'shy'],[17.41,'shy'],[18.34,'surprise'],[19.13,'out'],[20.38,'shy'],[22.09,'shy'],[23.09,'out'],[24.16,'hip']),
    lead:arm([0,'hang'],[1.79,'point'],[2.97,'wave'],[4.66,'point'],[5.92,'reach'],[7.07,'up'],[15.42,'up'],
      [17.71,'reach'],[18.39,'wave'],[19.39,'out'],[20.48,'cheek'],[21.91,'shy'],[22.69,'lift'],[23.34,'throw'],
      [24.41,'wave'],[25.57,'hang']),lockLead:gate(1.34,4.21),
    mood:pick([0,'happy'],[2.56,'curious'],[4.53,'smug'],[6.81,'surprised'],[7.63,'annoyed'],
      [10.07,'sad'],[17.71,'surprised'],[19.38,'sleep'],[20.21,'curious'],[21.39,'surprised'],
      [22.68,'wink'],[23.18,'laugh'],[24.32,'happy'])},gx,gy,hips);
  end();
  const rim=gate(.42,19.36,1.08);
  if(rim>.001){
    worldSpace();save(1593,760);c.globalAlpha*=rim;
    path('M-28 -123Q-11 -144 4 -124Q30 -91 16 -61Q29 -38 17 2Q7 7 -4 1Q-11 -8 -9 -28Q-17 -47 -32 -51Q-55 -62 -45 -86L-28 -123Z',
      glaze(-124,2,'#dfb399','#8a6e84','#4a4665','#2a3353'),'#50304a',2.5);
    path('M-15 -97Q3 -103 8 -76L-5 -54ZM-3 -32L9 -46L12 -14L-5 -3Z','#434065');
    path('M-35 -91L-22 -107L-26 -80L-36 -69Z','#f1b18d69');
    line('M-38 -61L-23 -72L-19 -82M-38 -61L-24 -60','#493857',1.8);
    line('M-25 -117Q-37 -99 -43 -79M-28 -51Q-9 -38 -6 -16','#ffca78',3);
    for(let i=0;i<5;i++){
      save(10,4,-.54+.34*i);
      path('M0 0Q-13 -21 -3 -48Q9 -37 0 0',glaze(-46,0,'#a5e883','#1a807c'),'#234361',1.8);
      end()
    }
    flowerHat(1,-8,.14,.29);end();end()
  }
  const knot=[gx-47,gy+(-251+161*fold+bent-131*pop)*hips+5];
  const strain=tug+haul,grip=gate(10.43,18.45,.81),team=gate(11.13,18.36,.74);
  const run=sandStep(t,6.52,10.81);
  const coming=sandStep(t,6.11,11.02);
  const kx0=lerp(islandX(1062),islandX(1218)-123*close,sandStep(t,.27,4.46));
  const kx=lerp(lerp(kx0,gx2-312,run)-49*strain+38*recoil,landing-314-83*pop,free);
  const ky0=lerp(islandY(857),islandY(837+36*close),run)+16*free;
  const kh=57*leap(7.72,8.45)+22*recoil+96*leap(17.86,19.51)+26*leap(19.51,20.19);
  const ky=ky0-kh;
  const sx0=lerp(islandX(1358+48*close),islandX(1600),sandStep(t,.21,4.05));
  const sx=lerp(lerp(sx0,gx2-603,coming)-76*strain+43*recoil,landing-586-141*pop,free);
  const sy0=lerp(islandY(817),islandY(867),coming)+17*free;
  const tumble=leap(17.71,19.04)+.31*leap(19.04,19.79);
  const clearance=gate(7.81,10.96,.79)*smooth((285+48/actorSize-abs(sx-kx))/(210+42/actorSize));
  const sy=sy0-122*tumble-(54/actorSize+144)*clearance;
  const clawH=-49-11*strain;
  const target=[kx+103,ky+clawH*1.53-7];
  const hold=[kx-101,ky+clawH*1.53-5];
  silkLoop(knot,target,clamp(strain+.24*grip),grip);
  shade(kx,ky0,61,.19-.001*kh);
  crab({direction:t<8.63?-1:1,walk:gate(.27,4.46,.63)+gate(6.52,10.81,.68)+.82*strain,
    shadow:false,grip:{amount:grip,x:65,y:clawH},lift:strain+pop,
    wave:gate(1.74,3.46)+gate(8.14,9.59)+gate(20.37,22.23),dance:gate(23.01,25.39),
    glance:-.71*push,mood:pick([0,'happy'],[4.61,'normal'],[7.63,'surprised'],[9.44,'sad'],[10.81,'sly'],
      [12.46,'normal'],[13.43,'surprised'],[14.06,'normal'],[15.31,'sad'],[15.96,'sly'],
      [17.74,'surprised'],[19.53,'sleep'],[20.21,'normal'],[21.37,'happy'])},kx,ky,1.53);
  const oo={walk:gate(.21,4.05,.74)+gate(6.11,11.02,.58),wave:gate(1.22,4.06)+gate(7.44,9.48)+gate(21.33,23.34),
    lookX:-1+1.97*ease(8.04,9.65),lookY:-.42-.56*watch+.26*team,
    tilt:-.39*strain+.24*recoil-.28*tumble+.18*team+.14*watch,
    squash:.27*push-.78*strain+.79*recoil-.58*tumble+.73*leap(19.02,19.54),
    mood:pick([0,'happy'],[4.24,'shy'],[6.57,'neutral'],[7.54,'surprised'],[9.62,'sad'],[11.34,'happy'],
      [12.39,'neutral'],[13.43,'surprised'],[14.06,'sleep'],[15.26,'sad'],[15.87,'neutral'],[16.65,'sleep'],
      [17.77,'surprised'],[19.14,'shy'],[20.36,'happy'],[21.83,'laugh'],[23.19,'shy'],[24.27,'happy'])};
  const clue=gate(1.71,4.52,.68),petal=gate(.39,6.53,.81);
  if(petal>0){
    const px=threshold-31,py=ledge-103;
    const touch=lerp(0,1,ease(5.41,6.48));
    flowerHat(px+29*touch,py+57*touch,.18+.21*sin(t*4),.94*petal);
    if(clue){
      const look=sumi(sx,sy,{...oo,measure:true},1.28);
      oo.reachR=between(look.right,[px-51,py+36],clue);oo.lookX=lerp(oo.lookX,.84,clue);
      oo.lookY-=.6*clue;
      star(px+44,py-61,33*arch(2.28,3.54),cream,.19)
    }
  }
  if(team>.001)oo.reachR=between(sumi(sx,sy,{...oo,measure:true},1.28).right,hold,team);
  shade(sx,sy0,112,.2-.11*tumble);
  const head=sumi(sx,sy,oo,1.28).top;
  if(squeeze>.001){
    for(let i=0;i<4;i++){
      const active=gate(7.37,10.13,.53)+gate(12.31,17.73,.71);
      if(active>.001){
        save(gx-194-63*push,gy-178,-.61+.33*i,active);
        line('M-56 -8Q-77 -4 -82 16',pearl,8);line('M-56 -8Q-77 -4 -82 16',berry,3.6);end()
      }
    }
  }
  // One of the little blossoms on the lintel was caught behind her ear.
  // It floats across Kani's claws and comes to rest on Sumi.
  const loose=ease(21.38,23.79),flutter=arch(21.38,23.79);
  const [fx,fy]=between([g.head[0]+43*face,g.head[1]-69],head,loose);
  const show=ease(18.47,19.21);
  flowerHat(fx+34*flutter*sin(7*t),fy-159*flutter+5*loose,-.31+TAU*loose+.2*sin(t*4),show*.89);
  shock(gx-204,gy-286,7.41,-1);doubt(kx-93,ky-164,8.32);
  shock(sx-112,sy-169,13.47,-1);burst(threshold-49,mouthY,t-17.76,178);
  grit(islandX(1232+51*close),gy,19.39,1.54,0);grit(sx,sy0,19.05,1,-1);
  heart(head[0]-75,head[1]-32,23.64,1.21)
},18.67,1,[[3.48,'hop'],[5.17,'drop'],[7.47,'hop'],[8.76,'hop'],[11.42,'drop'],[13.47,'hop'],
 [15.32,'hop'],[17.74,'pop'],[19.06,'drop'],[19.39,'hop'],[21.41,'magic'],[23.73,'bell']]);

// 65. The large stones are numbered round the arch from shore to sea.
// The eighth has a fossil, and one very particular owner.
const blocks=[[-141,-29,.04],[-130,-85,.13],[-88,-136,-.5],[0,-162,0],
  [88,-136,.5],[130,-85,-.13],[141,-29,-.04],[0,-218,.016]];
const pigments=[
  ['#fff0c1','#b29eb0','#706485','#474767'],['#cff8ff','#87c9c4','#418399','#375074'],
  ['#ffebc1','#e6a581','#ad6371','#7e4055'],['#fffbd0','#ffcf69','#e68447','#a14c44']
];
function keystone(x,y,a,i){
  const fossil=i===7,group=fossil?3:3-abs(i-3);
  const palette=pigments[group===3&&!fossil?1:group];
  save(x,y,a,i===3?1.06:1,1);
  const stone='M-50 13Q-54 -12 -36 -22Q-27 -34 3 -32Q33 -34 47 -10Q56 11 46 21Q33 32 -17 29Q-47 28 -50 13Z';
  path(stone,glaze(-32,30,...palette),'#463451',4.7);
  save();c.clip(new Path2D(stone));
  path('M-54 8L-26 -1L-14 17L22 11L43 -5L50 6V40H-50Z','#4a326b3d');
  path('M-46 -10L-27 -36H29L38 -18L14 -19L-5 -3Z','#fffbcc4b');
  line('M-38 -13L-20 -24L-7 -26M7 -25L23 -21',pearl,4.7);
  line('M39 -7L43 2L38 8','#ffeec687',3.3);
  for(let j=0;j<20;j++){
    const z=seed(i*44+j);
    e(97*seed(j+14*i)-49,61*seed(j+i*55)-30,1+3.1*z,1+z,j%2?'#fffbdd68':'#46205147',null,0,-.6)
  }
  if(i===2||i===4)line('M-46 6Q-25 16 -9 8T35 5L49 -3','#ffeabb9e',3.5);
  if(fossil){
    const spiral='M31 13C22 23 -19 28 -25 6C-31 -22 14 -29 18 -4C21 14 -8 19 -9 2Q-8 -7 2 -3';
    line(spiral,'#a34143',9);line(spiral,'#fff5b5',4.7)
  }
  end();end()
}
function footings(x,y,alpha=1){
  shade(x-141,y+1,60,.18*alpha);shade(x+141,y+1,60,.18*alpha)
}
globalThis.ebbArch=(ctx,x=1155,y=791,s=.3)=>{
  const prev=c;c=ctx;save(x,y,0,s);
  try{
    c.lineJoin=c.lineCap='round';footings(0,0);
    for(let [i,[a,b,r]] of blocks.entries())keystone(a,b,r,i)
  }finally{end();c=prev}
};
// Five of the walking arms uncurl behind the mantle. The outer two are
// the same hands that normally wave. One arm stays on the ground.
function carryArm(x,y,X,Y,j,q,fan){
  if(q<.001)return;
  const side=j<3?-1:1,arc=side*(39+29*sin(2.94*t+j));
  const a=x+side*(91+43*fan),b=y-34+29*cos(2*t+j);
  const d=X+side*(26+24*fan)+arc*.57,f=Y+13+56*fan;
  const spine=new Path2D();spine.moveTo(x,y);spine.bezierCurveTo(a,b,d,f,X,Y);
  const w=smooth(q*3.1);
  line(spine,berry,32*w);line(spine,glaze(Y,y,'#de75e3','#ab4abf','#672677'),23*w);
  line(spine,'#ffb0ca',9*w);
  for(let h of [.46,.62,.75,.88,1]){
    const v=1-h;
    dot(v**3*x+3*v*v*h*a+3*v*h*h*d+h**3*X,v**3*y+3*v*v*h*b+3*v*h*h*f+h**3*Y,
      (5.6-h)*w,'#fff1c8','#ae4a79',1.8*w)
  }
}
extra(65,'Moving Day',27,()=>{
  const close=nearCamera(),base=islandX(1155),ground=islandY(791);
  const first=leap(2.08,3.21),again=leap(4.01,5.34),shove=first+again;
  const slip=leap(3.21,3.83)+leap(5.34,6.11);
  const nudge=17*ease(2.78,3.23)+29*ease(4.91,5.49);
  const astonished=leap(10.47,11.38),brave=leap(12.12,12.86);
  const reach=gate(7.23,18.98,1.56),fan=gate(9.23,17.74,1.61);
  const trip=sandStep(t,12.17,16.91),sidestep=sandStep(t,15.24,17.87);
  const strain=gate(11.84,20.36,1.28),send=ease(19.74,21.57);
  const place=leap(19.74,21.57),settle=leap(21.57,21.86)-.33*leap(21.86,22.17);
  const stroll=sandStep(t,12.23,18.03),pride=gate(22.13,26.48,.9);
  const start=islandX(1398+73*close),shift=gate(7.46,17.4,2.1)*(1-nearCamera())*min(493,184/actorSize)*(1-.32*trip);
  const sx=lerp(start,base,trip)+sidestep*317-shift;
  const sy0=lerp(islandY(841),ground,trip)+sidestep*17;
  const bounce=47*leap(10.24,11.06)+59*leap(21.64,22.41)+29*leap(23.37,24.01);
  const sy=sy0-bounce;
  const pebble=islandX(922-41*close);
  const kx0=pebble-147-(131-57*close)*(1-sandStep(t,.13,1.63))+nudge+24*shove-52*slip;
  const arrive=base-295;
  const pass=sandStep(t,22.03,24.63,.32);
  const kx=lerp(kx0,arrive,stroll)-112*gate(12.3,17.92,1.92)*(1-close)+295*pass+28*leap(19.46,20.44);
  const ky0=lerp(islandY(833),ground+22,stroll)+pass*16;
  const toss=leap(19.41,20.54);
  const ky=ky0-44*slip-73*astonished-119*toss-18*brave-21*leap(25.02,25.64);
  const come=sandStep(t,11.41,18.04);
  const gx0=islandX(535-45*close),gx=lerp(gx0,base-575,come)+147*ease(21.58,24.07);
  const gy=islandY(783);
  const bow=gate(1.38,8.17,1.14),cheer=gate(10.19,12.09,.45)+gate(21.47,23.72,.68);
  const gait=gate(11.41,18.04,.93)+.71*gate(21.58,24.07,.59);
  const g=girl({dir:1,walk:gait,step:(gx-gx0)*PI/134,lean:.22*bow+.14*shove-.16*slip+.12*gait+.14*pride,
    tilt:.17*bow-.11*fan+.102*pride-.12*place,rest:gate(1.21,8.47,1.31)+gate(23.51,26.87,.96),
    lookX:.87,lookY:.88-.96*fan-1.11*place-.51*strain,
    listen:.68*shove+.81*pride,bend:17*shove+14*arch(19.14,19.74)+15*settle,
    rustle:.69*slip+.68*astonished+.71*toss,jump:42*astonished+59*leap(21.48,22.23),
    lead:arm([0,'hang'],[1.49,'point'],[2.46,'reach'],[3.29,'lift'],[3.84,'shy'],
      [4.32,'reach'],[5.13,'lift'],[5.76,'wave'],[6.38,'shy'],[8.41,'point'],[9.84,'lift'],
      [10.79,'up'],[11.57,'wave'],[12.64,'hang'],[16.13,'point'],[17.24,'point'],[18.4,'reach'],
      [19.46,'spell'],[20.27,'up'],[21.34,'wave'],[23.02,'wave'],[23.77,'hang'],[24.99,'point'],[26.57,'hang']),
    near:arm([0,'hip'],[2.28,'shy'],[3.41,'surprise'],[4.13,'hip'],[5.51,'surprise'],[6.61,'shy'],
      [9.4,'hip'],[10.64,'surprise'],[12.11,'out'],[15.51,'hip'],[19.31,'shy'],[20.17,'out'],
      [21.54,'surprise'],[23.68,'shy'],[26.28,'hip']),lockLead:gate(15.18,17.81),
    mood:pick([0,'happy'],[1.41,'curious'],[2.42,'happy'],[3.23,'surprised'],[4.26,'smug'],
      [5.36,'surprised'],[6.03,'sad'],[7.68,'curious'],[10.37,'surprised'],[11.34,'laugh'],
      [13,'happy'],[17.45,'curious'],[18.81,'happy'],[19.74,'surprised'],[21.64,'laugh'],
      [23.38,'happy'],[25.19,'wink'],[25.71,'happy'])},gx,gy);
  // The seven pickup times overlap. Each stone has its own weight and
  // settling bounce, but the centre of the fan travels with Sumi.
  const oo={walk:gate(12.17,17.87,.77),wave:gate(6.34,7.77,.4)+cheer*(1-reach)+pride,
    lookX:-.91+.89*fan,lookY:.28-.95*fan-.86*place,
    tilt:-.2*shove+.09*fan*sin(2.91*t)-.19*gate(15.32,18.53,.81)-.14*pride,
    squash:.58*arch(8.82,9.58)-.51*fan+.47*arch(11.06,11.69)+.33*arch(16.76,18.27)-.67*bounce/59,
    mood:pick([0,'sleep'],[3.26,'surprised'],[4.11,'neutral'],[5.51,'sad'],[6.37,'happy'],
      [8.52,'shy'],[9.62,'happy'],[10.57,'laugh'],[12.24,'happy'],[15.62,'neutral'],
      [18.4,'shy'],[19.68,'surprised'],[21.64,'laugh'],[23.97,'happy'])};
  const rest=sumi(sx,sy,{...oo,measure:true},1.26);
  const stones=[];
  footings(base,ground,ease(16.12,17.74));
  for(let j=0;j<7;j++){
    const [dx,dy,roll]=blocks[j],d=j-3,side=d<0?-1:1;
    const load=9.11+.13*abs(d),land=17.78-.21*abs(d);
    const up=ease(load,load+1.63),down=ease(land-1.67,land);
    const sway=.053*sin(3.7*t+.82*j),angle=d*.438+sway*.62;
    const ox=start+d*114,oy=islandY(841)+47-8*d*d;
    const loftX=sx-317*sidestep+336*sin(angle)-shift*.23;
    const loftY=sy-68-368*cos(angle)+9*sin(4*t+j);
    const x=lerp(lerp(ox,loftX,up),base+dx,down);
    const y=lerp(lerp(oy,loftY,up),ground+dy,down)-8*leap(land,land+.36);
    const a=lerp(lerp(.071*cos(j*7),angle*.32+sway,up),roll,down);
    const grip=gate(7.04+.095*abs(d),land+.93,1.11);
    const origin=j===0?rest.left:j===6?rest.right:[sx+29*d,sy-24];
    const [X,Y]=between(origin,[x-7*sin(a),y+22],grip);
    if(j===0&&grip>.001)oo.reachL=[X,Y];
    else if(j===6&&grip>.001)oo.reachR=[X,Y];
    else if(j>0&&j<6)carryArm(...origin,X,Y,j,grip,up-down);
    if(up<1)shade(ox,oy+28,49,.19*(1-up));
    if(j===0||j===6)grit(base+dx,ground,land,.63,side);
    stones.push([x,y,a,j])
  }
  // The stones pass behind her face as she lifts and steps aside.
  const behind=j=>(j>0&&j<6&&win(9.29,10.43))||(j>=3&&win(15.56,18.48));
  for(const item of stones)if(behind(item[3]))keystone(...item);
  shade(sx,sy0,112,.19-.0016*bounce);
  sumi(sx,sy,oo,1.26);
  for(const item of stones)if(!behind(item[3]))keystone(...item);
  // Kani pushes twice with the right claw. A change of grip, and the
  // stone is balanced above his shell rather than dragged along the sand.
  const pinch=gate(1.47,3.29,.31)+gate(3.94,5.4,.31);
  const lift=ease(11.47,12.92),swing=ease(11.91,12.97);
  const heave=gate(11.12,20.58,.48);
  const h=12*first+21*again,foot=islandY(833);
  const carriedX=lerp(pebble+nudge,kx,swing)+18*sin(PI*lift);
  const carriedY=lerp(foot-28-h,ky-171,lift);
  const tx=lerp(carriedX,base,send),ty=lerp(carriedY,ground-218,send)-176*place-14*settle;
  const tilt=.23*shove-.13*slip+.055*strain*sin(10.4*t)+TAU*send+.14*settle;
  const hands=max(pinch,heave);
  const gripX=heave?max(32,min(82,(carriedX-kx-32)/1.53)):66-11*shove;
  const gripY=heave?min(-19,(carriedY+24-ky)/1.53):-22-h/1.53;
  shade(kx,ky0,61,.19-.11*toss);
  if(lift<1)shade(pebble+nudge,foot,54,.22*(1-lift));
  crab({direction:win(10.84,11.23)||win(24.1,25.16)?-1:1,shadow:false,walk:gate(.13,1.63,.33)+shove+
      gate(12.23,18.03,.82)+gate(22.03,24.63,.48),lift:heave+astonished,grip:{amount:hands,x:gripX,y:gripY},
    wave:gate(6.16,7.41,.4)+gate(18.47,19.38,.36)+gate(21.03,22.22,.47)+pride,
    dance:gate(24.67,26.36,.41),glance:-.64*fan,
    mood:pick([0,'happy'],[1.53,'sly'],[2.36,'normal'],[3.21,'surprised'],[4,'sly'],[4.99,'normal'],
      [5.33,'surprised'],[5.94,'sad'],[8.46,'normal'],[10.37,'surprised'],[11.54,'sly'],[12.96,'happy'],
      [18.34,'normal'],[19.36,'sly'],[20.02,'surprised'],[21.6,'happy'],[24.49,'sly'],[25.07,'happy'])},kx,ky,1.53);
  keystone(tx,ty,tilt,7);
  const shine=arch(21.54,22.58);
  if(shine>0){glow(tx-26,ty-22,97,'#fcaf27',.72*shine);star(tx-26,ty-22,46*shine,pearl,t*2)}
  grit(pebble-62,foot,3.21,.69,-1);grit(pebble-42,foot,5.34,.9,-1);
  shock(kx-69,ky-159,10.43,-1);shock(g.head[0]+111,g.head[1]-52,10.65);
  doubt(kx+32,ky-193,6.18);
  burst(base,ground-218,t-21.58,133);
  if(pride>.001){
    glow(base,ground-219,109,'#ffe14b',.42*pride);
    star(base+27,ground-237,pride*(13+10*sin(4.6*u)**2),pearl,.36)
  }
  heart(sx-59,sy-196,22.28,1.15);heart(kx+41,ky-131,24.48,1.07)
},11.49,2,[[2.1,'hop'],[3.21,'drop'],[4.02,'hop'],[5.35,'drop'],[7.33,'pop'],[9.17,'hop'],
 [10.41,'bell'],[11.53,'hop'],[12.92,'drop'],[17.16,'drop'],[17.41,'drop'],[17.78,'drop'],
 [19.46,'hop'],[21.59,'bell'],[23.36,'hop'],[25.03,'hop']]);
}
