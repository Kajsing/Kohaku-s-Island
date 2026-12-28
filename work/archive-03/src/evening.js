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
extra(30,'Ildfluernes dans',21,()=>{
  const trail=crossing([0,415,767],[.92,415,767],[6.68,1511,785],[7.95,1511,785],[12.72,870,817],[21,870,817]);
  const {x,y,walk,step}=trail;
  const dir=win(7.43,12.99)?-1:1;
  const flash=gate(13,20.86,1);
  const p=girl({dir,walk,step,lockLead:1,lean:.19*walk-.09*flash,tilt:.1*sin(1.7*t)-.15*flash,
      lead:arm([0,'tea'],[1.2,'grip'],[5.98,'reach'],[6.72,'lift'],[7.93,'tea'],[12.64,'grip'],[13.8,'lift'],[15.47,'spell'],[18.4,'spell'],[20.41,'hang']),
      near:flash>.5?'cheek':'hip',lookY:-.55-.32*flash,energy:walk*.45,
      mood:pick([0,'curious'],[2.21,'happy'],[5.49,'smug'],[6.84,'surprised'],[7.59,'sad'],[9.89,'curious'],[13.21,'surprised'],[15.16,'happy'],[16.7,'wink'],[17.11,'laugh'],[19.3,'happy'])
  },x,y);
  const jarX=p.lead[0]+34*dir,jarY=p.lead[1]-22;
  const open=gate(13.13,18.55,.65),size=gate(.17,16.19,.47);
  save(jarX,jarY,dir*.14*sin(2*t),size);
  glow(0,-8,140,'#f8ff66',.55*gate(6,14.2));
  path('M-37 -56H37V-39Q53 -28 53 -8V27Q53 51 24 51H-24Q-53 51 -53 27V-8Q-53 -28 -37 -39Z','#60efdf8c','#dbffff',5);
  line('M-35 -19V23','#ffffff',8);
  e(0,-56,46,9,'#94edef',ink,3);e(0,-68-111*open,44,12,'#ffc156',ink,4,-.23*open);end();
  const cr=crossing([0,696,804],[1.2,696,804],[7.31,1344,825],[9.1,1344,825],[13,1128,834]);
  crab({direction:cr.dir,walk:cr.walk,wave:flash,mood:win(6.7,14.8)?'surprised':'happy'},cr.x,cr.y);
  const gather=ease(4.67,6.52),release=ease(13.15,15.48),vanish=ease(18.47,20.91);
  for(let i=0;i<34;i++){
    const angle=i*TAU/34,h=angle+u*1.41,d=seed(i+8),drift=2*PI*d;
    const ahead=roamX(lerp(737,1549,ease(.28,6.03)))+202*cos(h)*d;
    const a=lerp(ahead,jarX+29*cos(h),gather);
    const b=lerp(roamY(590)+155*sin(h+drift)*d,jarY+32*sin(h),gather);
    const xx=16*sin(angle)**3,yy=-13*cos(angle)+5*cos(2*angle)+2*cos(3*angle)+cos(4*angle);
    const dx=lerp(a,roamX(1074+xx*10+86*sin(drift)*vanish),release);
    const dy=lerp(b,islandY(403+yy*9-420*vanish*d+4*sin(3*u+i)),release);
    const k=(.54+.46*sin(2.89*u+i)**2)*gate(.05,20.83,.56);
    const trapped=smooth((gather-release-.8)/.19);
    glow(dx,dy,(58-43*trapped)*k,'#ecff52',.8-.64*trapped);dot(dx,dy,(10-7*trapped)*k,'#ffff94');dot(dx,dy,(4.2-2.6*trapped)*k,cream)
  }
  burst(jarX,jarY,t-6.38,88);burst(jarX,jarY,t-13.28,113,true);
  shock(p.head[0]+78,p.head[1]-64,6.66);heart(cr.x,cr.y-145,16.6);
},16.82,3,[[.75,'bell'],[6.49,'pop'],[13.15,'magic'],[15.58,'bell']]);

// 31 · Kani makes a hopscotch board out of coloured shells. The last
// square, much to her surprise, has legs of its own.
extra(31,'Det sidste hop',19,()=>{
  const colours=['#fa635e','#ffd05a','#2bcfc2','#9691fc','#fa86bd'];
  const stride=126, left=351;
  const tileX=i=>roamX(left+i*stride),tileY=i=>roamY(785+23*sin(i*1.59)+12*sin(i*.36));
  const steal=ease(11.62,13.13),back=ease(14.78,16.3);
  const cx=roamX(lerp(410,1485,ease(.16,4.87))-388*steal+119*back);
  const cy=roamY(785+28*sin(2*t)*gate(0,4.44)+42*steal);
  const land=i=>4.35+i*.832;
  for(let i=1;i<=9;i++){
    const follow=i===9?ease(10.43,11.44):0;
    const px=lerp(tileX(i),cx,follow),py=lerp(tileY(i),cy-128,follow)-(i===9?92*arch(10.43,11.44):0);
    const alpha=gate(.54+i*.393,16.66+i*.21,.48);
    const k=alpha*min(1.48,.33/actorSize);
    if(k<=.01)continue;
    const down=i===9?1-follow:1;
    save(px,py,follow*.1*sin(t*7),k,k*(1-down*.52));
    const col=colours[(i-1)%5];
    if(i===9){
      const shape=new Path2D();
      for(let j=0;j<10;j++){const r=j%2?70:141,a=j*PI/5-PI*.5;shape[j?'lineTo':'moveTo'](cos(a)*r,sin(a)*r)}
      shape.closePath();path(shape,'#ffb11a','#fffce4',17);path(shape,null,'#ef791a',5);
      dot(-28,-11,11,ink);dot(28,-11,11,ink);line('M-16 13Q0 41 16 13',ink,8)
    }else{
      const pressed=gate(land(i)-.12,land(i)+.29,.135);
      path('M-161 -116L146 -116L161 116H-147Z',col+(pressed>.1?'f3':'66'),'#fffde8',15);
      line('M-156 -116H146L161 116H-147Z',col,6);
      for(let n=0;n<1+(i-1)%3;n++)dot((n-((i-1)%3)*.5)*59,0,20,'#fffde1',col,3)
    }
    end();if(i<9)burst(px,py-19,t-land(i),82)
  }
  const pos=clamp((t-4.35)/(.832*9))*9;
  const a=min(8,floor(pos)),r=pos-a,hop=sin(PI*r);
  const active=gate(4.21,12.25,.25);
  const girlX=lerp(tileX(a),tileX(a+1),smooth(r));
  const gx=girlX-(tileX(9)-roamX(1392))*ease(13.45,14.7);
  const gy=lerp(tileY(a),tileY(a+1),r);
  const turn=t>12.42?-1:1;
  const p=girl({dir:turn,near:active?'out':'hip',lead:arm([0,'wave'],[2.62,'point'],[4.13,'grip'],[4.92,'wave'],[11.5,'raise'],[12.09,'surprise'],[13.12,'point'],[16.58,'waist'],[18.4,'wave']),
    mood:pick([0,'curious'],[1.82,'happy'],[5.2,'laugh'],[7.93,'wink'],[8.3,'happy'],[11.89,'surprised'],[13.1,'annoyed'],[15.33,'happy'],[16.48,'laugh']),
    jump:hop*176,stance:24*hop,tilt:.14*hop+.21*steal,lean:active*(.21-.25*hop),energy:.42*active,
    bend:24*(1-hop)*active,walk:gate(13.45,14.7,.3),step:-gx*PI/141,lookY:.88},gx,gy);
  crab({direction:t<10.1||t>14.36?1:-1,lift:gate(10.29,18.34,.4),dance:gate(13.18,18.78),
    walk:gate(.13,4.99)+gate(11.48,13.22)+gate(14.67,16.4),mood:win(9.9,13.8)?'sly':'happy'},cx,cy);
  shock(p.head[0]+108,p.head[1]-62,12.02);heart(cx,cy-277,15.78);burst(cx,cy-154,t-10.95,151)
},8.04,1,[[1.27,'drop'],[3.99,'bell'],[5.13,'hop'],[6.81,'hop'],[8.48,'hop'],[10.11,'hop'],[11.21,'pop'],[15.89,'bell']]);

// 32 · One beach, two doors. Draw the same stride on either side of the
// portal, clipped to the interval between the doors to avoid a jump cut.
extra(32,'En kort genvej',21,()=>{
  const L=roamX(388),R=roamX(1542),y=roamY(781),d=R-L;
  const start=(roamX(817)-L)/d;
  const through=key([0,start],[2.46,start],[8.46,1.43],[8.94,1.43],[14.56,2.38],[21,2.38]);
  const run=gate(2.42,8.56,.84)+gate(8.86,14.67,.9);
  const animal=win(8.72,15.41),lost=gate(15.49,18.42),bounce=arch(11.9,12.76);
  const physical=L+through*d;
  const x=L+fract(through)*d;
  const color=['#29ecff','#ff528f'];
  function door(i,front){
    const sc=gate(.33+i*.63,17.33-i*.66,.89);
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
  const cpos=key([0,.66],[4.36,.66],[7.82,.74],[8.62,.74],[14.5,1.67],[18.68,1.62]);
  const crabX=L+fract(cpos)*d;
  c.save();c.beginPath();c.rect(L,-4000,d,10000);c.clip();
  for(let i=-1;i<=1;i++){
    const gx=x+d*i, kx=crabX+d*i;
    if(gx>L-550&&gx<R+530){
      if(animal)drawFox(c,gx,y-83*bounce,1.43,u,{walk:run,step:physical*TAU/165,dir:1,mood:'happy',tilt:.09*sin(t*4)});
      else {
        const p=girl({walk:run,step:physical*PI/145,dir:1,lead:arm([0,'spell'],[1.6,'lift'],[2.25,'point'],[4,'hang'],[8.51,'surprise'],[15.41,'cheek'],[18.5,'wave'],[20.5,'hang']),
          near:lost?'shy':'hip',tilt:lost*.43*sin(4*t),lean:.15*run,energy:run*.6,
          mood:pick([0,'smug'],[1.8,'wink'],[2.37,'happy'],[6.15,'surprised'],[15.5,'curious'],[18.6,'laugh'])},gx,y);
        if(lost)for(let j=0;j<4;j++)star(p.head[0]+156*cos(4*t+j*PI/2),p.head[1]-149+26*sin(4*t+j*PI/2),23*lost,gold,t)
      }
    }
    if(kx>L-90&&kx<R+90)crab({walk:gate(8.5,14.56)+gate(4.29,7.86),mood:win(6,15.54)?'surprised':'happy',wave:gate(15.85,19.86),direction:win(8.05,14.21)?1:-1},kx,y+15)
  }
  end();door(0,true);door(1,true);
  for(const a of [8.72,15.41]){puff(x,y-227,t-a,314);burst(x,y-82,t-a,246,true)}
  heart(crabX,y-132,18.01);
},11.66,2,[[.46,'magic'],[5.46,'bell'],[8.72,'pop'],[11.43,'hop'],[15.43,'pop'],[18.45,'bell']]);

// 33 · The mirror twin gets every move right until Kani makes a third copy.
extra(33,'En ræv for meget',22,()=>{
  const move=crossing([0,394,768],[.6,394,768],[4.51,826,793],[6.36,826,793],[9.18,397,755],[10.23,397,755],[13.17,764,817],[17.82,764,817],[21.4,1025,789]);
  const {x,y,walk,step}=move,lag=gate(10.24,13.43);
  const mid=roamX(1000),xx=mid*2-x+lag*43,yy=y-6;
  const alive=win(5.41,17.1),appear=gate(4.05,5.59,.48),dup=win(14.55,17.23);
  const turn=win(6.88,9.52)?-1:1;
  const k=sin(7*t);
  const dance=gate(5.34,6.83,.24)+gate(9.2,10.68,.37);
  const j=111*arch(5.74,6.47)+129*arch(9.47,10.22)+91*arch(14.61,15.23);
  const opt={dir:turn,step,walk,tilt:.15*sin(3*t)*dance+.18*gate(14.6,16.9),
    lead:arm([0,'wave'],[.93,'hang'],[3.78,'spell'],[4.78,'throw'],[5.72,'wave'],[6.39,'up'],[7.06,'hang'],[9.46,'raise'],[10.31,'wave'],[11,'hang'],[13.08,'point'],[14.19,'spell'],[14.67,'surprise'],[16.5,'grip'],[17.61,'shy'],[19.3,'hang'],[21.19,'wave']),
    near:dance?'out':'hip',mood:pick([0,'happy'],[3.37,'smug'],[4.33,'wink'],[4.9,'happy'],[9.38,'laugh'],[12.86,'smug'],[14.49,'surprised'],[16.38,'annoyed'],[17.62,'laugh'],[20.63,'happy']),
    jump:j,lookY:.77*gate(12.69,18.55),energy:.5*dance,lean:.06*k*dance};
  const real=girl(opt,x,y);
  const other=alive?girl({...opt,dir:-turn,step:step+.3*lag,lead:win(13.71,14.4)?'wave':opt.lead},xx,yy):null;
  if(appear){
    const flight=ease(4.09,5.39);
    magic(lerp(real.lead[0],xx,flight),lerp(real.lead[1]-32,yy-213,flight)-185*arch(4.1,5.39),appear)
  }
  for(const a of [5.41,17.1]){puff(xx,yy-198,t-a,303);burst(xx,yy-127,t-a,325,true)}
  // A leaf gives the illusion away.
  function leaf(px,py,angle,sc){
    if(sc<=0)return;
    save(px,py,angle,sc);
    path('M-51 9Q-25 -56 60 -34Q33 41 -51 9Z','#8cde40','#25483a',5);
    line('M-67 18L41 -24M3 -9L-17 -25','#2d793b',5);end()
  }
  if(other)leaf(other.head[0],other.head[1]-78,.53+.11*sin(t*4),1.37);
  const kx=roamX(993),ky=roamY(852);
  if(!dup)crab({wave:gate(3,5.78)+gate(18,21.5),direction:win(5.1,10.56)?1:-1,mood:win(10.5,14.52)?'sly':'happy',dance:gate(17.64,21.92)},kx,ky);
  else{
    const mini=girl({mood:'smug',lead:[1.58,2+.4*k,1.8,'fist'],near:[-1.58,-2+.4*k,-1.8,'fist'],tilt:.2*sin(t*6),jump:60*abs(k)},kx,ky,.54);
    leaf(mini.head[0],mini.head[1]-41,-.49,1);
    // Her red pincers also survived the spell.
    for(let d of [-1,1]){
      const [hx,hy]=d>0?mini.lead:mini.near;
      save(hx,hy-8,.38*d,1.38*d,1.38);
      path('M0 16C-24 13 -46 -26 -23 -51L-2 -18L20 -50Q51 -8 0 16','#ff4427',ink,4);
      e(-25,-22,4,10,'#ffc177');end()
    }
  }
  for(const a of [14.55,17.23]){puff(kx,ky-92,t-a,157);burst(kx,ky-100,t-a,161)}
  shock(real.head[0]+91,real.head[1]-45,14.68);if(other)shock(other.head[0]-91,other.head[1]-45,14.68,-1);
  heart(kx-46,ky-150,18.11);heart(kx+33,ky-114,18.43,.68);
},15.85,1,[[4.06,'magic'],[5.51,'pop'],[9.52,'hop'],[14.48,'pop'],[17.12,'pop'],[18.4,'bell']]);

// 34 · A toss, a sprint, a catch. A delivery service the chef didn't order.
extra(34,'Flyvende pandekager',21,()=>{
  const trail=crossing([0,382,773],[3.32,382,773],[6.71,865,803],[8.53,865,803],[12.35,1452,756],[14.1,1452,756],[17.74,974,821]);
  const {x,y,walk,step}=trail;
  const dir=t<13.54?1:-1;
  const flip=arch(2.84,3.54)+arch(7.98,8.68);
  const a=phase(3.21,6.83),b=phase(8.35,10.48),taken=ease(10.47,10.61);
  const air=4*a*(1-a)+b*(2-b)*(1-taken);
  const p=girl({dir,walk,step,lockLead:1,lead:mixArm('grip','throw',flip),
    tilt:.07*sin(3*t)-.19*air,lean:.16*walk-.09*flip,near:win(10.6,13)?'surprise':'hip',
    lookY:.44-1.28*gate(8.3,14.4)-1.04*gate(3.16,6.8),
    mood:pick([0,'smug'],[2.62,'happy'],[3.69,'curious'],[6.72,'wink'],[7.16,'smug'],[9.39,'happy'],[10.68,'surprised'],[11.53,'annoyed'],[14.11,'sad'],[16.39,'curious'],[17.61,'surprised'],[18.5,'laugh'])
  },x,y);
  const pan=gate(.17,14.83,.56),angle=.092*sin(4*t)-.37*flip;
  const px=p.lead[0]+dir*169*pan*cos(angle),py=p.lead[1]+169*pan*sin(angle);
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
    e(0,8,98,98*h,'#b5471f',ink,5);
    e(0,-5,98,98*h,'#ffb53b','#fff5a2',7);
    e(0,-8,72,65*h,'#df792d');e(-14,-11,26,22*h,'#fff37c');end()
  }
  const gullX=key([0,islandX(env.panorama?3210:2184)],[7.38,islandX(env.panorama?3210:2184)],[10.48,roamX(1170)],[14.48,islandX(env.panorama?-1210:-204)]);
  const gullY=islandY(258)+75*cos((t-10.48)*1.69)+21*sin(u*3.1);
  if(win(7.38,14.48))drawGull(c,gullX,gullY,1.29,u,{dir:-1,fly:1,shadow:false,tilt:.08*sin(4*t),mood:t<10.5?'sly':'happy'});
  const target=gullY+10;
  const kx=roamX(671+409*ease(1.43,6.84)-114*ease(7.71,12.76)-235*ease(13.45,17.92)),ky=roamY(811);
  const stack=gate(14.55,20.94,.39);
  crab({lift:stack,dance:gate(17.39,20.6),direction:win(8.07,16.14)?-1:1,walk:gate(1.42,6.86)+gate(7.7,12.77)+gate(13.4,17.96),mood:win(9,13)?'surprised':'sly'},kx,ky);
  const xx=lerp(px+dir*11,gullX,b*b),yy=lerp(py-32-915*a*(1-a),target,b*(2-b));
  if(t<14.47)cake(xx,yy,gate(.89,14.4,.28),.19*sin(u*3)+.2*air,PI*(3*a+2*b));
  burst(px,py,t-.91,103);burst(gullX,target,t-10.47,146);
  shock(p.head[0]+91,p.head[1]-59,10.59);doubt(p.head[0]-91,p.head[1]-40,14.34);
  for(let i=0;i<6;i++){
    const sc=gate(14.51+.39*i,20.82,.29);
    cake(kx+8*sin(i*1.1+t*3),ky-122-24*i-92*arch(14.51+.39*i,15.1+.39*i),sc*.93,.04*sin(t*4),0)
  }
  if(stack>.01)burst(kx,ky-167,t-14.59,172,true);
  heart(kx-35,ky-292,17.16,.94);heart(p.head[0]-65,p.head[1]-98,18.3,.85)
},10.72,1,[[.92,'pop'],[3.16,'hop'],[6.77,'drop'],[8.34,'hop'],[10.47,'pop'],[14.55,'magic'],[17.4,'bell']]);

// 35 · A shooting star accepts two hitchhikers for one trip across the bay.
extra(35,'Med stjernerne hjem',25,()=>{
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
    const high=roamY(332)+88*nearCamera()+28*sin(2.15*sec);
    const y=lerp(lerp(lerp(islandY(81),floor,fall)-110*h(3.83,4.59),high,up-f(16.55,19.24)),islandY(-123),bye)-48*h(12.32,14.74);
    return [x,y]
  }
  const [x,y]=point(t);
  const grow=ease(4.91,6.64)-ease(20.64,21.94);
  const zoom=(.46+1.24*grow)*sparkle;
  const motion=gate(.03,4.1,.42)+gate(8.45,19.37,1.3)+gate(21.23,24.89,.5);
  const dir=win(13.73,19.72)?-1:1;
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
    save(x,y,.10*sin(t*4)+.43*motion*dir,zoom);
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
  const gx=lerp(lerp(approach.x,roamX(724),land),x-52,aboard);
  const gy=lerp(lerp(approach.y,roamY(825),land),y-84,aboard);
  const p=girl({dir:t<7.12?-1:dir,walk:approach.walk,step:approach.step,shadow:aboard<.05,
    jump:(191*arch(6.69,7.99)+166*arch(19.49,20.86))*(1-.82*nearCamera()),rest:gate(7.75,19.7,.58),
    lead:arm([0,'shade'],[1.1,'point'],[2.2,'hang'],[5.84,'spell'],[7.16,'up'],[8.33,'hip'],[10.34,'wave'],[13.56,'out'],[14.04,'up'],[16.39,'wave'],[19.15,'grip'],[20.12,'up'],[21.12,'hang'],[22.36,'wave']),
    near:mounted?'out':'hip',lean:.14*sin(t*2)*aboard,tilt:-.14+.15*sin(t*2.35),energy:.72*motion,wind:.41+.48*motion,
    lookY:-.69+1.46*gate(2.28,7.04,1.38),mood:pick([0,'surprised'],[1.53,'curious'],[5.61,'happy'],[8.5,'surprised'],[9.76,'laugh'],[12.36,'wink'],[12.82,'happy'],[15.51,'laugh'],[19.25,'surprised'],[20.78,'happy'])},gx,gy);
  const kx=lerp(roamX(1190-453*ease(2.5,7.17)+283*land),x+118,boardCrab);
  const ky=lerp(roamY(817),y-84,boardCrab)-233*(arch(7.43,8.35)+arch(19.18,20.47));
  crab({walk:gate(2.43,7.18),direction:boardCrab>.5?dir:-1,shadow:boardCrab<.01,wave:gate(10.3,18.86)+gate(21.4,24.73),mood:win(8.28,9.52)?'surprised':'happy'},kx,ky,B-.16*boardCrab);
  for(const a of [3.79,6.34,13.73,19.34,21.39])burst(x,y,t-a,204,a>8.5);
  heart(p.head[0]+103,p.head[1]-73,21.42);heart(kx,ky-144,21.99)
},11.31,3,[[.25,'magic'],[3.86,'pop'],[6.1,'bell'],[7.45,'hop'],[8.64,'magic'],[13.73,'bell'],[19.61,'hop'],[21.45,'magic']]);
