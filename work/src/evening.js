// Island nights and odd jobs. Routes contain time, x, y. The middle of a
// long stride is at cruising speed. Integrate distance to drive the feet.
function crossing(...marks){
  let x=roamX(marks[0][1]),y=roamY(marks[0][2]),step=0,walk=0,dir=1;
  for(let i=1;i<marks.length;i++){
    const [a,ax,ay]=marks[i-1],[b,bx,by]=marks[i];
    if(t<a)break;
    const dx=roamX(bx)-roamX(ax),dy=roamY(by)-roamY(ay);
    const len=hypot(dx,dy),p=phase(a,b),r=min(.25,.48/(b-a));
    const progress=(p<r?p*p/(2*r):p>1-r?1-r-(1-p)**2/(2*r):p-r/2)/(1-r);
    x+=dx*progress;y+=dy*progress;step+=len*PI/141*progress;
    if(dx)dir=Math.sign(dx);
    walk=len<.01?0:min(1,len/((b-a)*287))*min(1,p/r,(1-p)/r);
    if(t<b)break
  }
  return {x,y,dir,step,walk}
}
// 30 · A glass jar refuses to contain the summer night.
extra(30,'Dance of the Fireflies',21,()=>{
  const trail=crossing([0,415,767],[.92,415,767],[6.68,1511,785],[7.95,1511,785],[12.72,870,817],[21,870,817]);
  const {x,y,walk,step}=trail;
  const dir=win(7.43,12.99)?-1:1;
  const cradle=gate(6.91,7.95,.52)+gate(12.47,13.51,.52);
  const flash=gate(13,20.86,1);
  const p=girl({dir,walk,step,lockLead:1,sip:cradle,leadFront:true,lean:.19*walk-.09*flash,tilt:.1*sin(1.7*t)-.15*flash,
      lead:arm([0,'tea'],[1.2,'grip'],[5.98,'reach'],[6.72,'lift'],[7.93,'tea'],[12.64,'grip'],[13.8,'lift'],[15.47,'spell'],[18.4,'spell'],[20.41,'hang']),
      near:flash>.5?'cheek':'hip',lookY:-.55-.32*flash,energy:walk*.45,
      mood:pick([0,'curious'],[2.21,'happy'],[5.49,'smug'],[6.84,'surprised'],[7.59,'sad'],[9.89,'curious'],[13.21,'surprised'],[15.16,'happy'],[16.7,'wink'],[17.11,'laugh'],[19.3,'happy'])
  },x,y);
  // Bring the jar to her chest before changing hands. The hinge always
  // stays on the same side, even when the actor changes direction.
  const press=gate(3.69,5.24,.42)+gate(12.54,13.87,.31);
  const jarX=lerp(p.lead[0]+43*dir,x,cradle),jarY=lerp(p.lead[1]-28+59*press,y-328,cradle);
  const open=gate(4.24,6.99,.53)+gate(12.93,16.25,.48);
  const size=gate(.17,16.19,.47)*(1.55-.35*nearCamera());
  const lit=gate(5.96,14.13,.61);
  save(jarX,jarY,.115*sin(2*t)*(1-cradle),size);
  glow(0,-8,152,'#f8ff66',.5*lit);
  const glass='M-37 -56H37V-39Q53 -28 53 -8V27Q53 51 24 51H-24Q-53 51 -53 27V-8Q-53 -28 -37 -39Z';
  path(glass,'#154b60bc','#152540',12);line(glass,'#adfff7',5);
  line('M-38 -19V23','#ffffff',6);
  e(0,-56,46,9,'#94edef',ink,4);
  if(press){
    const lift=smooth(open*1.82);
    save(-45,-31,0,press);
    line('M-3 -32V11','#6f3652',10);dot(0,0,9,gold,ink,3);
    const path='M-14 3Q-23 -17 -7 -19L4 '+(-18-18*lift);
    line(path,ink,16);line(path,'#ffc399',10);
    if(lift)star(8,-48,19*sin(PI*lift),cream,t);end()
  }
  line('M-44 -52V-66',ink,13);dot(-44,-65,11,'#f08936',ink,4);
  save(-44,-65,-2.14*open);e(44,0,45,11,'#ffc156',ink,5);line('M1 0H19',ink,8);dot(0,0,5,cream);end();
  for(let i=0;i<3;i++){
    const a=2.09*i+1.66*u,dx=24*cos(a),dy=23*sin(a);
    glow(dx,dy,33,'#ffb11b',lit);dot(dx,dy,10*lit,'#fff479');dot(dx,dy,5*lit,cream)
  }
  end();
  const cr=crossing([0,696,804],[1.2,696,804],[7.31,1248,825],[9.1,1248,825],[13,1228,834],[15.41,1228,834],[16.27,1128,828],[16.46,1128,828],[17.31,1034,823],[21,1034,823]);
  cr.y+=(85+27*gate(8.83,11.31,.84))*nearCamera();
  crab({direction:cr.dir,walk:cr.walk,wave:flash,mood:win(6.7,14.8)?'surprised':'happy'},cr.x,cr.y);
  const gather=ease(4.67,6.38),release=ease(13.44,15.48),vanish=ease(18.47,20.91);
  const mouth=gate(5.04,6.4,.42)+gate(13.28,14.63,.43);
  for(let i=0;i<34;i++){
    const angle=i*TAU/34,h=angle+u*1.41,d=seed(i+8),drift=2*PI*d;
    const ahead=roamX(lerp(737,1549,ease(.28,6.03)))+202*cos(h)*d;
    const a=lerp(ahead,jarX+29*cos(h)*size,gather);
    const b=lerp(roamY(590)+155*sin(h+drift)*d,jarY+(32*sin(h)-110*mouth)*size,gather);
    const xx=16*sin(angle)**3,yy=-13*cos(angle)+5*cos(2*angle)+2*cos(3*angle)+cos(4*angle);
    const answer=i===17?ease(16.45,17.92):0;
    const dx=lerp(lerp(a,islandX(1074+373*nearCamera()+xx*10+86*sin(drift)*vanish),release),cr.x-18,answer);
    const dy=lerp(lerp(b,islandY(403+yy*9-420*vanish*d+4*sin(3*u+i)),release),cr.y-158-11*sin(5*t),answer);
    const k=(.54+.46*sin(2.89*u+i)**2+.69*answer)*max(answer,gate(.05,20.83,.56));
    const trapped=smooth((gather-release-.953)/.046);
    if(trapped<1){
      glow(dx,dy,58*k,'#ecff52',.8*(1-trapped));dot(dx,dy,10*k*(1-trapped),'#ffff94');dot(dx,dy,4.2*k*(1-trapped),cream)
    }
  }
  burst(jarX,jarY,t-6.38,88);burst(jarX,jarY,t-13.28,113,true);
  shock(p.head[0]+78,p.head[1]-64,6.66);heart(cr.x,cr.y-145,16.6,.68);
},16.82,3,[[.75,'bell'],[6.49,'pop'],[13.15,'magic'],[15.58,'bell']]);

// 31 · Kani makes a hopscotch board out of coloured shells. The last
// square, much to her surprise, has legs of its own.
extra(31,'The Last Hop',19,()=>{
  const colours=['#fa635e','#4685ec','#1ecbaa','#9691fc','#fd5bab'];
  const edges=['#b94b48','#384598','#08766f','#6559c8','#9f195b'];
  // Keep the eight stones distinct even when the characters fill the frame.
  const close=nearCamera(),stride=126-13*close;
  const tileX=i=>islandX(351+91*close+i*stride+(i===9?56*close:0)-(1-close)*(9*i+12));
  const tileY=i=>islandY(779+29*sin(i*1.59)+12*sin(i*.36)-(i===9?58:0)+(i>=6&&i<=8?(i===7?75:33)*(1-close):0)+(i>8?79*(1-close):0));
  const steal=ease(11.31,12.52),back=ease(14.78,16.3);
  // Clear the landing, freeze just outside her reach, then run.
  const dash=.369*ease(11.31,11.86)+.631*ease(12.69,13.55);
  const baseX=lerp(tileX(.48),tileX(9),ease(.16,4.87))-(tileX(9)-tileX(5.62))*dash+stride/actorSize*back;
  // Kani takes a turn. Both stones compress under the weight of the prize.
  const second=14.94,last=15.89,bound=arch(14.24,second)+arch(15.09,last)+.78*arch(16.48,17.17);
  const onto=ease(14.24,second)-ease(16.48,17.17),across=ease(15.09,last);
  const cx=lerp(baseX,lerp(tileX(6),tileX(7)-53*close,across),onto);
  const skips=arch(11.32,11.82)+.72*arch(12.69,13.22);
  const restY=lerp(lerp(islandY(808+34*close+28*sin(2*t)*gate(0,4.44)),islandY(852+12*close),ease(10.49,11.11)),lerp(tileY(6),tileY(7),across)+12,onto);
  const spring=(22-18*close)*skips+bound*min(142,71/actorSize);
  const cy=restY-spring;
  const land=i=>4.35+i*.832-(i===5?.07:0);
  const stoneScale=min(1.6,.33/actorSize),starScale=max(.54-.09*close,stoneScale);
  const carry=gate(11.04,18.55,.47),bounce=gate(11.02,12.46,.21)*sin(t*15);
  const crabSize=B+(.22-.22*close)*carry,starY=cy-(91+5*bounce)*crabSize-107*starScale;
  // A pale impression remains in the sand where the ninth stone was.
  const imprint=gate(10.51,15.46,.57);
  if(imprint){
    save(tileX(9),tileY(9),0,stoneScale,.48*stoneScale);
    c.globalAlpha*=imprint;
    e(0,0,133,109,'#d0874149','#fffcda',13);
    line('M-118 -29Q-49 -131 98 -63','#bf793e',9);end()
  }
  function tile(i){
    const follow=i===9?ease(11.12,11.67):0;
    const present=i===9?ease(11.75,12.41):0;
    const px=lerp(tileX(i),cx,follow),py=lerp(tileY(i),starY+43*crabSize*(1-present),follow)-(i===9?38*arch(11.75,12.41):0);
    const alpha=gate(.54+i*.393,16.66+i*.21,.48);
    const k=alpha*(i===9?starScale:stoneScale);
    if(k<=.01)return;
    const down=i===9?1-present:1;
    save(px,py,follow*.1*sin(t*7),k,k*(1-down*.52));
    const col=colours[(i-1)%5];
    if(i===9){
      const shape=new Path2D();
      for(let j=0;j<10;j++){const r=j%2?70:141,a=j*PI/5-PI*.5;shape[j?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}
      shape.closePath();path(shape,'#ffad19','#682556',24);path(shape,null,'#fffce4',12);
      dot(-28,-11,11,ink);dot(28,-11,11,ink);line('M-16 13Q0 41 16 13',ink,8)
    }else{
      const pressed=gate(land(i)-.12,land(i)+(i===5?.56:.29),.135)+(i===6?arch(14.89,15.19):i===7?arch(15.84,16.18):0);
      // Tumbled beach stones. The wet top has a broad reflection and
      // a few grains stay on the lip when the stone sinks under her foot.
      const edge=edges[(i-1)%5],bend=(seed(i+4)-.5)*53;
      e(0,44,159,108,'#66323e40');
      save(0,11*pressed,.12*sin(i*7.95),1,1-.085*pressed);
      const shape='M-146 -52Q-124 -113 -54 -114Q21 '+(-134+bend)+' 81 -105Q152 -86 153 -1Q168 74 105 93Q39 122 -49 105Q-117 108 -149 41Q-161 -15 -146 -52Z';
      save(0,23);path(shape,edge,'#623344',6);end();
      const wet=c.createLinearGradient(-14,-126,17,93);
      wet.addColorStop(0,'#fffdd9');wet.addColorStop(.21,col);wet.addColorStop(.72,col);wet.addColorStop(1,edge);
      c.globalAlpha*=.92+.08*pressed;
      path(shape,wet,edge,8);
      line('M-121 -51Q-109 -82 -65 -87M-115 -23L-116 -16','#fffde5db',11);
      for(let n=0;n<1+(i-1)%3;n++){
        const x=(n-((i-1)%3)*.5)*59;
        e(x,2,22,25,'#fff8d5',edge,4);
        e(x-5,-6,9,13,'#fff')
      }
      end();
      for(let j=0;j<21;j++){
        const x=seed(i*711+j)*294-147;
        const y=141-.0021*x*x+(seed(261*i+j)-.5)*36;
        e(x,y,5+7*seed(j+72),5+7*seed(j+5),['#ffd590','#fff0ba','#b37e548f'][j%3],null,1,sin(i+j))
      }
    }
    end();if(i<8)burst(px,py-19,t-land(i),82);
    if(i===8){
      // A ripple on green marks Kohaku's landing before Kani starts off.
      const step=arch(10.94,11.34);
      if(step>.01)e(px,py,(126+43*step)*k,(41+16*step)*k,null,'#f3ffff',12*k*step)
    }
  }
  for(let i=1;i<=8;i++)tile(i);
  if(!carry)tile(9);
  const pos=clamp((t-4.35)/(.832*9))*9;
  // Rest on pink for a count, then make the short skip onto red.
  const a=min(8,floor(pos)),q=pos-a;
  const r=a===4?clamp(q/.916):a===5?clamp((q-.34)/.66):q,hop=sin(PI*r);
  const active=gate(4.21,12.25,.25);
  const girlX=lerp(tileX(a),tileX(a+1),smooth(r));
  const gx=girlX-(tileX(9)-tileX(8.22))*ease(13.45,14.7);
  const gy=lerp(tileY(a),tileY(a+1),r)+36/actorSize*ease(13.45,14.7);
  const turn=t>12.42?-1:1;
  const p=girl({dir:turn,near:active?'out':'hip',lead:arm([0,'wave'],[2.62,'point'],[4.13,'grip'],[4.92,'wave'],[11.5,'raise'],[12.09,'surprise'],[13.12,'point'],[16.58,'waist'],[18.4,'wave']),
    mood:pick([0,'curious'],[1.82,'happy'],[5.2,'laugh'],[7.93,'wink'],[8.3,'happy'],[11.89,'surprised'],[13.1,'annoyed'],[15.33,'happy'],[16.48,'laugh']),
    jump:hop*(155-68*close+(a===8?53-11*close:0)),stance:24*hop,tilt:.14*hop+.21*steal,lean:active*(.21-.25*hop),energy:.42*active,
    bend:24*(1-hop)*active+22*arch(8.44,8.85)+40*arch(11.84,12.32),walk:gate(13.45,14.7,.3),step:-gx*PI/141,lookX:.41-1.08*gate(11.92,12.47,.19),lookY:.88},gx,gy);
  if(carry)tile(9);
  if(spring>.01)shade(cx,restY,47,.17);
  crab({direction:t<10.1||t>14.11?1:-1,lift:carry,rim:carry,dance:gate(13.18,18.78)*(1-onto),shadow:spring<=.01,
    grip:{x:min(78,9+79*starScale/crabSize),y:-78-5*bounce+26*(1-ease(11.75,12.41)),amount:carry},
    walk:gate(.13,4.99)+gate(11.27,11.92,.17)+gate(12.63,13.62,.21)+.4*bound,mood:win(9.9,13.8)?'sly':'happy'},cx,cy,crabSize);
  shock(p.head[0]+108,p.head[1]-62,12.02);heart(cx+124*starScale,starY-36,15.78);
  star(cx+104*starScale,starY-58*starScale,37*arch(12.07,12.58),'#fffad4',.33)
},8.04,1,[[1.27,'drop'],[3.99,'bell'],[5.13,'hop'],[6.81,'hop'],[8.48,'hop'],[10.11,'hop'],[11.21,'pop'],[15.89,'bell']]);

// 32 · One beach, two doors. Draw the same stride on either side of the
// portal, clipped to the interval between the doors to avoid a jump cut.
extra(32,'A Little Shortcut',21,()=>{
  const L=islandX(631-110*nearCamera()),R=islandX(1608),y=roamY(781),d=R-L;
  const start=.372;
  const through=key([0,start],[2.46,start],[8.46,1.43],[8.94,1.43],[14.27,2.38],[21,2.38]);
  const run=gate(2.42,8.56,.84)+gate(8.86,14.38,.9);
  const animal=win(8.72,16.41),lost=gate(16.49,18.42),bounce=arch(11.9,12.76);
  const tandem=gate(13.71,16.46,.67),pairStep=arch(13.73,14.01)+arch(14.03,14.37);
  const physical=L+through*d+85*tandem;
  const flinch=ease(15.55,15.95)-ease(16.15,16.46);
  const x=L+fract(through)*d-63*flinch+85*tandem;
  const color=['#29ecff','#ff528f'];
  const squeeze=gate(11.02,16.57,.79),tiny=gate(11.21,16.38,.43);
  function door(i,front){
    const sc=gate(.33+i*.63,17.33-i*.66,.89)*(i?1:1-.56*squeeze);
    if(sc<.002)return;
    const px=i?R:L;
    save(px,y,0,sc);
    const col=color[i];
    if(!front){
      e(0,-8,158,17,col+'66');
      glow(0,-323,384,col,.24);
      e(0,-323,101,328,'#323166cf',col,18);
      for(let j=0;j<4;j++)e(0,-323,86-19*j,301-66*j,col+'24','#fff5dc59',3)
    }else{
      const k=i?1:-1;
      const rim='M0 -651C'+(k*136)+' -648 '+(k*136)+' 8 0 5';
      line(rim,col,33);line(rim,'#fff8dd',9);
      for(let j=0;j<32;j++){
        const a=j*TAU/32+t*1.83;
        const xx=(114+36*sin(j+3*t))*cos(a),yy=-321+329*sin(a);
        star(xx,yy,7+14*abs(cos(4*t+j)),j%3===0?cream:col,a)
      }
    }
    end()
  }
  door(0,false);door(1,false);
  // Kani pinches the exit smaller behind him. A nose tap undoes it.
  const catchUp=1.38+104/d;
  const cpos=key([0,.66],[4.36,.66],[7.82,.74],[8.62,.74],[13.31,catchUp],[16.03,catchUp],[17.18,1.64],[18.68,1.62]);
  const crabX=L+fract(cpos)*d+85*tandem;
  const greeting=win(14.98,16.18)?arch(14.98,16.18):0,reach=gate(13.71,16.34,.41);
  c.save();c.beginPath();c.rect(L,-4000,d,10000);c.clip();
  for(let i=-1;i<=1;i++){
    const gx=x+d*i, kx=crabX+d*i;
    if(gx>L-550&&gx<R+530){
      if(animal){
        const small=gx<L+d*.57?tiny:0;
        const skip=47*small*(arch(12.74,13.22)+arch(13.22,13.7)+greeting+pairStep*.66);
        drawFox(c,gx,y-83*bounce-68*flinch-skip,1.43*(1-.54*small),u,
          {walk:run,step:physical*TAU/165,dir:1,mood:t>15.55||win(12.05,12.88)?'surprised':'happy',tilt:.09*sin(t*4)-.21*flinch})
      }
      else {
        const p=girl({walk:run,step:physical*PI/145,dir:1,lead:arm([0,'spell'],[1.6,'lift'],[2.25,'point'],[4,'hang'],[8.51,'surprise'],[16.41,'cheek'],[18.5,'wave'],[20.5,'hang']),
          near:lost?'shy':'hip',tilt:lost*.43*sin(4*t),lean:.15*run,energy:run*.6,
          mood:pick([0,'smug'],[1.8,'wink'],[2.37,'happy'],[6.15,'surprised'],[16.50,'curious'],[18.6,'laugh'])},gx,y);
        if(lost)for(let j=0;j<4;j++)star(p.head[0]+156*cos(4*t+j*PI/2),p.head[1]-149+26*sin(4*t+j*PI/2),23*lost,gold,t)
      }
    }
    if(kx>L-90&&kx<R+90)crab({walk:gate(8.5,13.4)+gate(4.29,7.86)+gate(15.70,17.22),mood:win(10.92,13.41)?'sly':win(6,10.92)?'surprised':'happy',grip:{amount:gate(14.16,15.79,.4),x:46,y:-59},lift:reach+gate(10.93,11.96),wave:gate(16.85,19.86),direction:win(8.05,10.95)?1:-1,shadow:!greeting},kx,y+15-24*greeting-23*pairStep+111*gate(2.46,7.89,1.31))
  }
  end();door(0,true);door(1,true);
  for(const a of [8.72,16.41]){puff(x,y-227,t-a,314);burst(x,y-82,t-a,246,true)}
  burst(L,y-135,t-11.58,114,true);burst(crabX-43,y-105,t-15.54,104);
  heart(crabX,y-132,18.01);
},11.66,2,[[.46,'magic'],[5.46,'bell'],[8.72,'pop'],[11.43,'hop'],[16.43,'pop'],[18.45,'bell']]);

// 33 · The mirror twin gets every move right until Kani makes a third copy.
extra(33,'One Fox Too Many',22,()=>{
  const move=crossing([0,572,768],[.6,572,768],[4.51,826,793],[6.36,826,793],[9.18,640,755],[10.23,640,755],[13.17,764,817],[17.82,764,817],[21.4,1025,789]);
  const {y,walk,step}=move,lag=gate(10.24,13.43);
  const x=move.x-143*nearCamera()*(1-ease(17.82,21.4));
  const mid=roamX(1000),xx=mid*2-x+lag*43,yy=y-6;
  const alive=win(5.41,17.92),appear=gate(4.05,5.59,.48),dup=win(14.55,18.48);
  // At close range use a mirrored backwards skip so their tails never
  // obscure each other's faces during the turn.
  const turn=actorSize<.4&&win(6.5,9.28)?-1:1;
  const k=sin(7*t);
  const dance=gate(5.34,6.83,.24)+gate(9.2,10.68,.37);
  const j=111*arch(5.74,6.47)+129*arch(9.47,10.22)+91*arch(14.61,15.23)+70*arch(15.57,16.08);
  const opt={dir:turn,step,walk,tilt:.15*sin(3*t)*dance+.18*gate(14.6,16.9),
    lead:arm([0,'wave'],[.93,'hang'],[3.78,'spell'],[4.78,'throw'],[5.72,'wave'],[6.39,'up'],[7.06,'hang'],[9.46,'raise'],[10.31,'wave'],[11,'hang'],[13.08,'point'],[14.19,'spell'],[14.67,'surprise'],[16.5,'grip'],[17.61,'shy'],[19.3,'hang'],[21.19,'wave']),
    near:dance?'out':'hip',mood:pick([0,'happy'],[3.37,'smug'],[4.33,'wink'],[4.9,'happy'],[9.38,'laugh'],[12.86,'smug'],[14.49,'surprised'],[16.38,'annoyed'],[17.62,'laugh'],[20.63,'happy']),
    jump:j,lookY:.77*gate(12.69,18.55),energy:.5*dance,lean:.06*k*dance};
  const real=girl(opt,x,y);
  const greeting=gate(13.16,14.77,.41);
  const creep=ease(16.08,17.92),shrink=1-ease(16.98,17.92),away=gate(16.08,17.92,.38);
  const other=alive&&shrink>.005?girl({...opt,dir:-turn,step:step+.3*lag-11*creep,walk:max(walk,away),
    lead:mixArm(opt.lead,[1.46,2.88+.33*sin(10*t),2.73+.56*sin(10*t),'open'],greeting)},xx+362*creep,yy-67*creep,shrink):null;
  if(appear){
    const flight=ease(4.09,5.39);
    magic(lerp(real.lead[0],xx,flight),lerp(real.lead[1]-32,yy-213,flight)-185*arch(4.1,5.39),appear)
  }
  for(const a of [5.41]){puff(xx,yy-198,t-a,303);burst(xx,yy-127,t-a,325,true)}
  // A leaf gives the illusion away.
  function leaf(px,py,angle,sc){
    if(sc<=0)return;
    save(px,py,angle,sc);
    path('M-51 9Q-25 -56 60 -34Q33 41 -51 9Z','#8cde40','#25483a',5);
    line('M-67 18L41 -24M3 -9L-17 -25','#2d793b',5);end()
  }
  if(other)leaf(other.head[0],other.head[1]-78*shrink,.53+.11*sin(t*4)+creep*TAU,1.37);
  if(win(17.92,19.41)){
    const d=ease(17.92,19.41);
    leaf(xx+362+89*d,yy-67+72*d-146*sin(PI*d),.53+.11*sin(t*4)+d*TAU,1.37*(1-d))
  }
  const kx=roamX(993),ky=roamY(852);
  if(!dup)crab({wave:gate(3,5.78)+gate(18,21.5),direction:win(5.1,10.56)?1:-1,mood:win(10.5,14.52)?'sly':'happy',dance:gate(17.64,21.92)},kx,ky);
  else{
    const imitate=arch(14.97,15.53)+arch(15.91,16.44)+arch(16.74,17.25)+arch(17.53,18.18);
    const mini=girl({walk:imitate,step:(t-14.97)*8,mood:'smug',lead:[1.58,2+.4*k,1.8,'fist'],near:[-1.58,-2+.4*k,-1.8,'fist'],tilt:.2*sin(t*6),jump:95*imitate},kx+64*gate(14.97,16.44,.52)-43*gate(16.75,18.17,.54),ky,.54+.2*(1-nearCamera()));
    leaf(mini.head[0],mini.head[1]-41,-.49,1);
    // Her red pincers also survived the spell.
    for(let d of [-1,1]){
      const [hx,hy]=d>0?mini.lead:mini.near;
      save(hx,hy-8,.38*d,1.38*d,1.38);
      path('M0 16C-24 13 -46 -26 -23 -51L-2 -18L20 -50Q51 -8 0 16','#ff4427',ink,4);
      e(-25,-22,4,10,'#ffc177');end()
    }
  }
  for(const a of [14.55,18.48]){puff(kx,ky-92,t-a,157);burst(kx,ky-100,t-a,161)}
  shock(real.head[0]+91,real.head[1]-45,14.68);if(other)shock(other.head[0]-91,other.head[1]-45,14.68,-1);
  heart(kx-46,ky-150,19.04);heart(kx+33,ky-114,19.36,.68);
},15.85,1,[[4.06,'magic'],[5.51,'pop'],[9.52,'hop'],[14.48,'pop'],[17.12,'hop'],[18.48,'pop'],[19.3,'bell']]);

// 34 · A toss, a sprint, a catch. A delivery service the chef didn't order.
extra(34,'Flying Pancakes',21,()=>{
  const close=nearCamera();
  const launch=612-312*close,catchX=934+122*close;
  // She gives ground on the catch. Both the pan and the gull now meet
  // to the left of the setting sun until close-ups clear it vertically.
  const high=smooth((actorSize-.69)/.31);
  const recoil=catchX-139-190*actorSize-272*smooth((actorSize-.5)/.35);
  const trail=crossing([0,launch,773],[4.43,launch,773],[6.79,catchX,803],[6.99,catchX,803],[8.14,recoil,803],[8.53,recoil,803],[10.47,1175-74*(1-close),820],[13.2,1175-74*(1-close),820],[14.1,1175-74*(1-close),820],[17.74,1140,821]);
  const {x,y,walk,step}=trail;
  const dir=t<13.54?1:-1, glance=gate(10.47,13.54,.46);
  const flip=arch(2.84,3.58)+arch(7.98,8.72);
  const catchDip=arch(6.83,7.36);
  const a=phase(3.21,6.83),b=phase(8.35,10.48),taken=ease(10.47,10.61);
  const air=4*a*(1-a)+b*(2-b)*(1-taken);
  const p=girl({dir,walk,step,lockLead:1,lead:mixArm(mixArm(mixArm('grip','waist',.66*catchDip),'throw',flip),'reach',gate(10.49,11.89,.4)+gate(17.79,20.99,.53)),
    tilt:.07*sin(3*t)-.19*air-.23*glance,lean:.16*walk-.09*flip-.16*glance,bend:27*catchDip+104*close*gate(10.84,12.79,.52),near:win(10.6,13)?'surprise':'hip',
    headTurn:(glance<.5?1:-1)*(1-.29*sin(PI*glance)),lookX:.12+.57*glance,lookY:.44-1.28*gate(8.3,14.4)-1.04*gate(3.16,6.8),
    mood:pick([0,'smug'],[2.62,'happy'],[3.69,'curious'],[6.72,'wink'],[7.16,'smug'],[9.39,'happy'],[10.68,'surprised'],[11.53,'annoyed'],[14.11,'sad'],[16.39,'curious'],[17.61,'surprised'],[18.5,'laugh'])
  },x,y);
  const pan=gate(.17,13.55,.56),angle=.092*sin(4*t)-.37*flip+.21*catchDip+.42*glance;
  const px=p.lead[0]+dir*169*pan*cos(angle),py=p.lead[1]+169*pan*sin(angle);
  // Measure the pan at each end of the toss. While airborne the pancake
  // follows its own ballistic arc, independent of the cook's stride.
  function panAt(sec,markX,markY,raised){
    const pose={dir:1,measure:true,lead:raised?'throw':'grip',lean:raised?-.09:0};
    const hand=drawKohaku(c,roamX(markX),roamY(markY),S,u+sec-t,pose).lead;
    const tilt=.092*sin(4*sec)-(raised ? .37 : 0);
    return [hand[0]+169*cos(tilt),hand[1]+169*sin(tilt)-32]
  }
  if(pan>.01){
    save(p.lead[0],p.lead[1],dir*angle,dir*pan,pan);
    line('M-16 0H120',ink,24);line('M-16 0H70','#a77538',13);
    path('M60 -11Q84 47 162 44Q261 43 282 -11Z','#334166',ink,6);
    e(171,-11,110,24,'#514860','#fcdd99',7);e(165,-13,86,16,'#292438');end()
  }
  function cake(xx,yy,s,roll,turn){
    if(s<.004)return;
    const h=.19+.62*abs(sin(turn));
    save(xx,yy,roll,s,s);
    const up=gate(3.21,6.83,.34)+gate(8.35,14.4,.33);
    e(0,8,98,98*h,'#b5471f',ink,8);
    e(0,-5,98,98*h,null,'#3b1a3b',21-11*actorSize+18*up);
    e(0,-5,98,98*h,'#ffb53b','#fff5a2',7);
    e(0,-8,72,65*h,'#df792d');e(-14,-11,26,22*h,'#fff37c');
    if(up>0){
      const theta=turn*1.35;
      star(97*cos(theta),-5+98*h*sin(theta),up*(16+14*abs(cos(turn))),'#fff692',-theta);
      star(97*cos(theta),-5+98*h*sin(theta),up*(11+10*abs(cos(turn))),'#fff',.45-theta)
    }
    end()
  }
  const birdAt=sec=>{
    const off=islandX(env.panorama?3210:2184),meeting=islandX(988+499*high);
    const bx=sec<=10.48?lerp(off,meeting,smooth((sec-7.38)/3.1)):
      lerp(meeting,islandX(env.panorama?-1210:-204),smooth((sec-10.48)/4));
    const sy=smooth((sec-10.59)/1.52);
    const by=lerp(islandY(258)-47*close+(75-51*close)*cos((sec-10.48)*1.69)+13*sin((u+sec-t)*3.1),
       islandY(136+80*close+12*cos((sec-12)*4)),sy);
    return [bx,by]
  };
  const [gullX,gullY]=birdAt(t);
  if(win(7.38,14.48))drawGull(c,gullX,gullY,1.29-.31*close,u,{dir:-1,fly:1,shadow:false,tilt:.08*sin(4*t),mood:t<10.5?'sly':'happy'});
  const target=gullY+21;
  const balance=gate(14.79,18.43,.57);
  const kx=islandX(827+368*ease(1.43,6.84)-229*ease(7.71,12.76)-270*ease(13.45,17.92))+26*balance*sin(7*t),ky=islandY(850+41*close);
  const stack=gate(13.28,20.94,.39);
  crab({lift:stack,dance:gate(17.39,20.6),direction:win(8.07,16.14)?-1:1,walk:gate(1.42,6.86)+gate(7.7,12.77)+gate(13.4,17.96),mood:win(9,13)||win(15,17.4)?'surprised':'sly'},kx,ky);
  let xx=px,yy=py-32;
  if(win(3.21,6.83)){
    const [sx,sy]=panAt(3.21,launch,773,true),[ex,ey]=panAt(6.83,catchX,803,false);
    xx=lerp(sx,ex,a);yy=lerp(sy,ey,a)-4*a*(1-a)*(291-134*close)
  }else if(win(8.35,10.48)){
    const [sx,sy]=panAt(8.35,recoil,803,true),[ex,ey]=birdAt(10.48);
    xx=lerp(sx,ex,b);yy=lerp(sy,ey+21,b)-4*b*(1-b)*(93-23*close)
  }else if(t>=10.48){xx=gullX;yy=target}
  if(t<14.47)cake(xx,yy,gate(.89,14.4,.28),.19*sin(u*3)+.2*air,PI*(3*a+2*b));
  if(win(10.33,14.43))for(const side of [-1,1]){
    save(gullX+side*14,gullY-27,0,gate(10.33,14.43,.17));
    line('M0 0L1 36Q-12 42 -10 48',ink,13);line('M0 0L1 36Q-12 42 -10 48','#f58a23',8);
    e(-5,42,12,6,'#ffa82e',ink,2,-.18);end()
  }
  burst(px,py,t-.91,103);burst(gullX,target,t-10.47,146);
  shock(p.head[0]+91,p.head[1]-59,10.59);doubt(p.head[0]-91,p.head[1]-40,14.34);
  // Kani catches the crumb in his claws. Keep it in view from the gull
  // to the moment it becomes the first pancake of the stack.
  const magicY=ky-135-333*ease(14.22,14.93);
  if(win(11.02,14.95)){
    const [bx,by]=birdAt(11.02),fall=phase(11.02,13.84);
    function crumb(f){
      return [lerp(bx,kx,f)-(124+146*close)*sin(PI*f),lerp(by+26,ky-148,f*f)]
    }
    const [dx,dy0]=crumb(fall),dy=dy0+magicY-ky+135;
    const sc=gate(11.02,14.95,.2),spark=gate(11.04,14.22,.37);
    if(spark>.01)for(let j=1;j<=9;j++){
      const ft=clamp((t-.05*j-11.02)/2.82);if(ft<=0)continue;
      const [x,y]=crumb(ft);
      const r=(17-1.42*j)*spark;
      star(x+27*sin(j*3.47),y,r,j%2?'#fffbd9':'#ffce54',.58*j)
    }
    const spread=ease(14.22,14.82);
    glow(dx,dy,178*sc,'#ffe876',.88);
    cake(dx,dy,(.65+.31*spread)*sc,lerp(.46*t,TAU+.23,spread),lerp(1.34*t,6*PI,spread));
    star(dx-29,dy-24,26*sc*(1+.42*cos(t*11)),cream,.56*t);
    halo(dx,dy,108,sc)
  }
  magic(kx,magicY,1.15*gate(14,17.18,.4));
  burst(kx,ky-162,t-14.39,172,true);
  const sway=balance*.132*sin(7*t-.74);
  for(let i=0;i<6;i++){
    const start=14.75+.39*i,sc=i===0?ease(start,start+.18):gate(start,20.82,.18),fall=phase(start+.09,start+.66);
    const give=i===5?ease(17.98,19.36):0;
    const dx=lerp(kx+(33+29*i)*sin(sway),p.lead[0],give);
    const yp=lerp(lerp(magicY,ky-125-30*i,fall*fall),p.lead[1]-26,give)-237*sin(PI*give);
    cake(dx,yp,sc*.96,sway+.23*(1-fall),PI*fall);
    if(i===5&&sc>.01){
      // A pat of butter and a single amber drip signal what landed.
      const butter=gate(17.25,20.78,.42);
      if(butter>.01){
        save(dx,yp,sway,.96*sc);
        const drop=116*ease(17.3,18.64);
        const syrup='M-17 -10Q33 -1 46 12Q58 20 53 '+(22+drop);
        line(syrup,'#7f361a',17*butter);line(syrup,'#ffb020',11*butter);
        dot(53,21+drop,10*butter,'#ffa623','#884520',3*butter);
        save(-19,-16,-.16,butter);
        path('M-28 -21L31 -20L35 4L-24 8Z','#fff07b','#773044',5);
        line('M-24 -17L26 -16','#fffdd3',6);end();
        star(-31,-39,19*butter*(1+.24*sin(u*7)),cream,.6*t);end()
      }
    }
  }
  heart(kx-35,ky-342,17.43,.94);heart(p.head[0]-65,p.head[1]-98,18.3,.85)
},10.72,1,[[.92,'pop'],[3.16,'hop'],[6.77,'drop'],[8.34,'hop'],[10.47,'pop'],[14.55,'magic'],[17.4,'bell']]);

// 35 · A shooting star accepts two hitchhikers for one trip across the bay.
extra(35,'Ride a Star Home',25,()=>{
  const sparkle=gate(.17,24.71,.55);
  const approach=crossing([0,1543,772],[.9,1543,772],[6.36,625,817]);
  const take=ease(6.69,7.99),land=ease(19.49,20.86),aboard=take-land;
  const boardCrab=ease(7.43,8.35)-ease(19.18,20.47);
  function point(sec){
    const q=(a,b)=>clamp((sec-a)/(b-a)),f=(a,b)=>smooth(q(a,b)),h=(a,b)=>sin(PI*q(a,b));
    const fall=f(.03,3.8),up=f(8.44,11.06),right=f(8.48,13.7),left=f(13.71,19.11),bye=f(21.33,24.59);
    const home=roamX(416+1191*right-822*left);
    const x=lerp(lerp(islandX(1951),home,fall),islandX(1631),bye);
    const floor=roamY(767)-116*f(4.91,6.64);
    // Drop under the moon on the way out and back. On the wide painting
    // the moon sits further left, so use the centre of the whole bay.
    const dip=smooth((sec-11.04)/1.21)-smooth((sec-15.69)/1.23);
    const high=roamY(332)+89*nearCamera()+28*sin(2.15*sec)-48*h(12.32,14.74);
    const clearance=islandY(271+498*actorSize-34*h(12.32,14.74)+13*sin(3*sec)-27*(env.panorama?1:0));
    const arc=lerp(high,max(high,clearance),dip*(1-smooth((actorSize-.78)/.19)));
    const y=lerp(lerp(lerp(islandY(81),floor,fall)-110*h(3.83,4.59),arc,up-f(16.55,19.24)),islandY(-123),bye);
    return [x,y]
  }
  const [x,y]=point(t);
  const grow=ease(4.91,6.64)-ease(20.64,21.94);
  const zoom=(.46+1.24*grow)*sparkle;
  const motion=gate(.03,4.1,.42)+gate(8.45,19.37,1.3)+gate(21.23,24.89,.5);
  const dir=win(13.71,19.72)?-1:1;
  const bank=1-2*gate(12.96,21.04,1.52);
  const glance=1-2*gate(12.83,20.06,.65);
  // The head turns first. The plumes follow behind the seated rider.
  const wake=1-2*gate(13.38,20.52,1.38);
  const tailTurn=dir*(wake<0?-1:1)*(.38+.62*abs(wake));
  if(motion>.009){
    const colours=['#ff7b99','#fff2ab','#59f0ff'];
    for(let i=0;i<42;i++){
      const v=i/42;
      const [a,b]=point(t-.033*i),[d,f]=point(t-.033*(i+1));
      if(abs(a-d)+abs(b-f)<.45)continue;
      c.save();c.globalAlpha*=(1-v)**.8*motion;
      for(let j=0;j<3;j++){
        const dy=(j-1)*38*zoom;
        line('M'+a+' '+(b+dy)+'L'+d+' '+(f+dy),colours[j],(3+33*zoom)*(1-v))
      }
      star(a+14*cos(i+u),b+(seed(i+11)-.5)*413,24*abs(sin(t*4+i)),i%2?gold:cream,t+.13*i);end()
    }
  }
  if(zoom>.001){
    glow(x,y,240*zoom,'#ffd748',.63);glow(x,y,142*zoom,'#fffdb3',.49);
    save(x,y,.10*sin(t*4)+.43*motion*bank,zoom);
    const q=new Path2D();
    for(let j=0;j<10;j++){
      const r=j%2?68:139,a=TAU*j/10+PI*.5;q[j?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)
    }
    q.closePath();path(q,'#ffb32b','#fff7a4',11);
    save(0,-6,0,.81,.81);path(q,'#ffe768');end();
    dot(-29,4,9,ink);dot(29,4,9,ink);line('M-16 20Q0 41 16 20',ink,6);
    for(let i of [-1,1])e(46*i,19,12,6,'#ff9051');end();
    halo(x,y,zoom*153,gate(.96,24,.87))
  }
  const mounted=win(7.91,19.44);
  const pivot=arch(13.06,14.36);
  const lookBack=arch(12.81,14.1);
  const gx=lerp(lerp(approach.x,roamX(724),land),x-52,aboard);
  const gy=lerp(lerp(approach.y,roamY(825),land),y-84,aboard);
  const p=girl({dir:t<7.12?-1:dir,walk:approach.walk,step:approach.step,shadow:aboard<.05,
    jump:(191*arch(6.69,7.99)+166*arch(19.49,20.86))*(1-.9*nearCamera()),rest:gate(7.48,20.06,.53),
    lead:arm([0,'shade'],[1.1,'point'],[2.2,'hang'],[5.84,'spell'],[7.16,'up'],[8.33,'hip'],[10.34,'wave'],[13.56,'out'],[14.04,'up'],[16.39,'wave'],[19.15,'grip'],[20.12,'up'],[21.12,'hang'],[22.36,'wave']),
    near:mounted?'out':'hip',lean:.14*sin(t*2)*aboard,tilt:-.14+.15*sin(t*2.35),energy:.72*motion,wind:.41+.48*motion,
    pivot,front:pivot,headTurn:1-.26*lookBack,earLead:lookBack,tailTurn:mounted?tailTurn:1,lookX:mounted?dir*glance*.88:.38,
    lookY:-.69+1.46*gate(2.28,7.04,1.38),mood:pick([0,'surprised'],[1.53,'curious'],[5.61,'happy'],[8.5,'surprised'],[9.76,'laugh'],[12.36,'wink'],[12.82,'happy'],[15.51,'laugh'],[19.25,'surprised'],[20.78,'happy'])},gx,gy);
  const salute=gate(11.98,14.61,.64);
  const kx=14*salute+lerp(roamX(1190-453*ease(2.5,7.17)+283*land),x+118,boardCrab);
  const ky=lerp(roamY(817),y-84+46*salute,boardCrab)-233*(arch(7.43,8.35)+arch(19.18,20.47));
  crab({walk:gate(2.43,7.18),pat:{x:37,y:-4,amount:salute},glance:.92*salute,grip:{amount:salute,x:56,y:-74+27*sin(8*t)},direction:boardCrab>.5?dir:-1,shadow:boardCrab<.01,wave:gate(10.3,18.86)+gate(21.4,24.73),mood:win(8.28,9.52)?'surprised':'happy'},kx,ky,B-.16*boardCrab);
  for(const a of [3.79,6.34,13.73,19.34,21.39])burst(x,y,t-a,204,a>8.5);
  heart(p.head[0]+103,p.head[1]-73,21.42);heart(kx,ky-144,21.99)
},11.31,3,[[.25,'magic'],[3.86,'pop'],[6.1,'bell'],[7.45,'hop'],[8.64,'magic'],[13.73,'bell'],[19.61,'hop'],[21.45,'magic']]);
