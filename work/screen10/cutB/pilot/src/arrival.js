// The third shadow. Leave room on the beach for a third set of feet.
{
  const warm='#fffbd1',deep='#45203e',aqua='#8cffff';
  const bond=()=>env.world?.bond||0;
  const mixPt=(a,b,q)=>[lerp(a[0],b[0],q),lerp(a[1],b[1],q)];
  function wash(x,y,X,Y,...stops){
    const g=c.createLinearGradient(x,y,X,Y);
    stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
    return g
  }
  walkStar=jewel;
  function jewel(x,y,a,s,rim=false){
    if(s<=.001)return;
    save(x,y,a,s);
    path('M-16 -23Q0 -82 16 -23Q82 -26 26 12Q47 75 0 34Q-49 74 -26 11Q-80 -27 -16 -23Z',
      wash(-16,-42,0,45,'#fffaae','#ffda4b','#ff812c'),rim?'#542344':'#ab412f',rim?9:4);
    line('M-33 -15L-9 -15L-3 -35M29 -13L18 -3M-14 17L-20 29',warm,4.2);
    for(let i=0;i<5;i++){dot(1,-21,3.8,'#ff922f');c.rotate(TAU/5)}
    dot(0,0,12,'#ff9142','#b44538',2);
    dot(0,-1,8.4,'#ffe7a2');dot(-3,-5,4.5,'white');
    end()
  }

  // The bucket has a back and a front. A passenger may sit between them.
  function bucket(x,y,a,s,swing,inside){
    if(s<.003)return;
    save(x,y,a,s);
    e(0,-145,118,26,'#1b4964',ink,6);
    e(0,-143,104,19,'#153150');
    if(inside)inside();
    const tin='M-113 -144Q0 -105 113 -144L87 -18C84 11 -84 11 -87 -18Z';
    path(tin,wash(-113,-42,110,-75,'#175678','#32cadd','#92fafa','#21c2d2','#1871a3','#103f66'),ink,5.8);
    save();c.clip(new Path2D(tin));
    path('M-115 -135Q4 -93 114 -136L110 -116Q-8 -81 -110 -115Z','#1245758e');
    path('M-91 -154L-62 -141L-45 -6L-64 -11Z','#ddfff76b');
    path('M-115 -68Q-85 -45 -61 -67Q-37 -45 -4 -68Q33 -44 58 -66Q84 -45 115 -68V-11H-105Z','#2184ae');
    line('M-115 -68Q-85 -45 -61 -67Q-37 -45 -4 -68Q33 -44 58 -66Q84 -45 115 -68',warm,6.6);
    line('M-97 -34Q0 -7 97 -34',warm,5);
    line('M-94 -24Q0 3 94 -24','#97ffff',4);
    end();
    path('M-118 -147Q-3 -112 118 -147L116 -130Q0 -94 -116 -130Z',
      wash(-98,-132,102,-129,'#1a7b86','#fffcd4','#87fbff','#41bad7'),ink,4.6);
    line('M-93 -135Q-67 -128 -48 -128',warm,4);
    jewel(0,-70,-.16,.81);
    save(0,-105,0,1,.95+.2*swing);
    const wire='M-103 0C-134 149 130 153 103 0';
    line(wire,deep,13);line(wire,'#ffb03d',6.5);
    line('M-34 107Q0 115 34 107',ink,24);
    line('M-34 107Q0 115 34 107','#f35345',15);
    line('M-30 103L-12 105','#ffd0a1',4);
    end();
    for(let side of [-1,1]){
      dot(103*side,-105,12,gold,ink,4);dot(103*side-3,-110,4.5,warm)
    }
    end()
  }

  function bubble(x,y,r,tilt=0,wide=1){
    if(r<.09)return;
    save(x,y,tilt,r/100*wide,r/100/wide);
    glow(0,0,124,'#4ef4ff',.23);
    const film=c.createRadialGradient(8,-7,4,0,0,100);
    for(let [q,v] of [[0,'#e3ffff08'],[.7,'#64ecff17'],[.89,'#1db5f259'],[1,'#c7fcffb3']])film.addColorStop(q,v);
    dot(0,0,100,film,'#26639b',6);
    dot(0,0,98,null,'#fffcea',4.2);
    line('M-87 14Q-93 -52 -35 -80','#ffd6fc',8.4);
    line('M-6 89Q52 94 82 34','#95ffff',10.2);
    line('M-59 70Q-31 93 -10 89','#ffe787',6.5);
    e(-48,-62,21,9,'white',null,0,-.7);
    dot(-68,-37,6,warm);dot(66,38,7.3,'#ecffff');
    star(56,-77,14,warm);end()
  }
  function rings(x,y,q,s=1){
    if(q<.002)return;
    save(x,y,0,s);c.globalAlpha*=q;
    glow(0,0,100,'#00cbff',.43);
    for(let i=0;i<3;i++){
      const k=fract(u*.87+.34*i);
      e(0,0,42+104*k,10+19*k,null,'#ebffff',6*(1-k))
    }
    end()
  }
  // Only a hand is visible above the sea or below the bucket.
  function curl(x,y,x1,y1,x2,y2,tx,ty,w=1){
    const p=new Path2D();p.moveTo(x,y);p.bezierCurveTo(x1,y1,x2,y2,tx,ty);
    line(p,'#452043',34*w);line(p,wash(x,y,tx,ty,'#8138ac','#d160d2'),25*w);
    line(p,'#ffb2d8',10*w);
    for(let i=0;i<5;i++){
      const q=1-.12*i,b=1-q;
      const ax=x*b**3+3*x1*b*b*q+3*x2*b*q*q+tx*q**3;
      const ay=y*b**3+3*y1*b*b*q+3*y2*b*q*q+ty*q**3;
      dot(ax,ay,i===0?6.6*w:4.7*w,'#ffe8ba','#a94770',1.8*w)
    }
  }
  // 46. Two little bubbles answer Kani's two taps. His third answer
  // comes with a passenger. A single arm sets him down in a waiting hand.
  extra(46,'The Bubbles Answer',24,()=>{
    const close=nearCamera();
    const gx=islandX(539+25*close),gy=islandY(812+17*close),pool=islandX(799+157*close);
    const water=islandY(env.panorama?961:933),sand=islandY(857);
    const lean=gate(3.88,9.52,1.31),watch=gate(10.03,14.23,.74);
    const recoil=arch(9.15,10.05),reach=gate(12.81,17.43,.93);
    const toss=arch(17.02,18.22),wave=gate(18.57,22.69,.75);
    const g=girl({mood:pick([0,'neutral'],[1.46,'curious'],[2.26,'happy'],[4.41,'curious'],
      [5.06,'laugh'],[6.1,'curious'],[9.21,'surprised'],[11.53,'sad'],[13.07,'curious'],
      [14.44,'surprised'],[15.51,'happy'],[17.11,'laugh'],[18.4,'happy'],[20.09,'wink'],[20.71,'happy']),
      lead:arm([0,'hang'],[2.61,'point'],[4.03,'hang'],[5.72,'hang'],[7.94,'point'],[9.62,'wave'],
        [11.77,'hang'],[13.94,'reach'],[15.33,'reach'],[15.8,'point'],[16.43,'reach'],
        [17.12,'lift'],[18.57,'hang'],[19.32,'wave'],[21.96,'wave'],[23.51,'hang']),
      near:arm([0,'hip'],[4.48,'hip'],[5.16,'shy'],[8.91,'shy'],[9.74,'surprise'],
        [11.16,'shy'],[15.38,'shy'],[16.52,'hip']),
      lookX:.87,lookY:.97-1.11*watch-.54*reach,tilt:.23*lean-.12*watch+.087*wave,
      lean:.3*lean-.21*recoil+.18*reach+.09*wave,listen:.84*lean+.43*wave,
      jump:37*recoil,bend:22*arch(15.47,16.23)+15*arch(17.26,17.89),rustle:.44*recoil+.36*toss},gx,gy);
    const rise=ease(8.97,11.67),drift=ease(10.43,14.62),float=gate(9.23,14.95,.89);
    const fall=ease(14.55,15.56),set=ease(17.02,18.22);
    const home=pool-121,landing=gx+274;
    const stroll=gate(.62,2.77,.5),tap=arch(1.09,1.7)+arch(3.07,3.54)+arch(3.56,4.14)+arch(6.88,7.55);
    const catchX=g.lead[0]+7,catchY=g.lead[1]-7;
    const release=gx+348+81*(1-close);
    const fx=lerp(home,release,drift)+31*float*sin(3.65*t);
    const fy=lerp(sand,gy-424,rise)+16*float*cos(3.07*t);
    const footX=lerp(lerp(fx,catchX,fall),landing,set);
    const footY=lerp(lerp(fy,catchY,fall),sand,set)-78*arch(14.55,15.56)-103*toss;
    const kx=footX-(145-64*close)*(1-ease(.61,2.74)),ky=footY-25*tap;
    const air=gate(8.52,18.39,.38);
    shade(kx,sand,58,.21-.14*air);
    crab({direction:win(9.21,17)?-1:1,shadow:false,walk:stroll,lift:tap+arch(9.51,10.64),
      mood:pick([0,'happy'],[2.44,'surprised'],[3.08,'sly'],[4.62,'happy'],[7.48,'normal'],
        [8.44,'surprised'],[11.77,'sad'],[13.73,'surprised'],[15.57,'happy']),
      wave:gate(11.02,12.99,.51)+wave,dance:arch(5.2,6.21)+arch(18.71,19.77)},kx,ky,1.51);
    for(let [i,start] of [1.71,4.14,4.66].entries()){
      const q=phase(start,start+2.01),off=i===2?77:0;
      const bx=pool+off+25*sin(8*q+i),by=water-329*q;
      bubble(bx,by,(46+i*3)*min(1,q*4.65,(1-q)*9),.18*sin(9*q));
      rings(pool+off,water,sin(PI*q));
      if(q>0)splash(pool+off,water,t-start,.54)
    }
    const size=ease(7.84,9.37);
    if(t<14.56){
      const q=ease(7.89,9.31);
      const cx=lerp(pool,fx,q),cy=lerp(water,fy-51,q);
      bubble(cx,cy,147*size,.19*sin(4*t),1+.072*sin(5.31*t));
      rings(pool,water,gate(7.35,10.93),1.48)
    }
    const surface=gate(11.99,22.07,1.63),touch=ease(13.45,14.55)-ease(14.55,15.03);
    const root=pool+151,high=water-276*surface;
    if(surface>0){
      const greeting=gate(15.32,21.21,.66);
      const tx=lerp(root+surface*(-48+59*greeting*sin(t*7.07)),fx+141,touch);
      const ty=lerp(high+43-54*greeting+24*surface*sin(4*t),fy-62,touch);
      rings(root,water,surface,1.36);
      save();
      const clip=new Path2D();clip.rect(root-1323,water-1220,2200,1225);c.clip(clip);
      curl(root,water+46,root+46,water-76*surface,root+97,ty+24,tx,ty,1.27);
      end();
      e(root,water+2,43*surface,5,'#b4fcff');
      if(bond()>=2)heart(tx,ty-27,19.04,1.08)
    }
    shock(g.head[0]+113,g.head[1]-59,9.23);
    splash(pool,water,t-8.29,1.4);splash(root,water,t-12.31,1.1);splash(root,water,t-21.51,.81);
    burst(release,gy-469,t-14.54,175,true);
    heart(landing+30,sand-145,19.43,1.02)
  },14.51,1,[[1.17,'hop'],[1.74,'drop'],[3.14,'hop'],[3.61,'hop'],[4.19,'drop'],[4.69,'drop'],[7.03,'hop'],
    [8.21,'splash'],[12.28,'splash'],[14.52,'pop'],[15.59,'bell'],[17.06,'hop'],[21.52,'splash']]);

  dryingBucket=q=>{
    const f=smooth((q-.07)/.83),z=min(2.01,1+.357*(1/actorSize-1));
    const x=islandX(1025)+363*z+125*(1-f);
    const surf=islandY(env.panorama?970:938);
    const y=lerp(surf+162,islandY(847),f)-68*sin(PI*f);
    save();c.beginPath();c.rect(x-580,surf-1600,1160,1600);c.clip();
    bucket(x,y,-.44*sin(PI*f),1.21,.38*sin(8*u));end();
    if(f<1)e(x,surf,135*(1-f),17*(1-f),null,cream,4*(1-f))
  };
  // 47. As soon as Kani looks back the feet fold up. He tries looking
  // away for only half a beat and catches the bucket in mid-step.
  extra(47,'A Bucket with Legs',25,()=>{
    const z=min(2.74,.65+.44/actorSize-.38*nearCamera()),center=islandX(1069-63*nearCamera());
    const gx=center+407*z,gy=islandY(785),by=islandY(847),ky=by+10;
    const stop=min(gx-338,islandX(1025)+363*min(2.01,1+.357*(1/actorSize-1)));
    const jump=arch(3.38,4.27),caught=arch(11.57,12.41);
    const chase=gate(4.44,7.19,.47)+gate(8.82,11.67,.42);
    const dash=gate(16.24,21.13,.77),leap=arch(13.25,14.61);
    const scuttle=gate(22.74,24.51,.27),leave=ease(22.83,24.4),surf=islandY(env.panorama?970:938);
    const pace=chase+dash+scuttle,show=scuttle+gate(4.23,7.38,.46)+gate(8.68,12.6,.36)+gate(14.98,21.49,.62);
    const shake=arch(3.11,4.19)+.81*arch(14.48,15.46)+.41*arch(21.09,21.99);
    const bop=arch(15.56,16.33)+.67*arch(17.19,17.91)+arch(19.05,19.86);
    const peep=gate(2.72,4.16,.52),whirl=arch(11.46,12.23);
    const watch=gate(2.87,12.61,.71),bend=gate(19.93,24.53,1.35);
    const bx=key([0,center],[4.36,center],[7.08,center-296*z],[8.65,center-296*z],
      [11.63,center-693*z],[16.18,center-693*z],[21.21,stop],[22.83,stop],[24.4,stop+125]);
    const lean=-.15*chase+.17*dash+.074*pace*sin(13*t)+.21*shake*sin(10*t)-.19*whirl;
    const lift=59*show+22*pace*abs(sin(t*6.86))+47*whirl+53*bop;
    const tiltY=by-lift;
    const g=girl({dir:-1,lookX:.93,lookY:.86-.43*leap-.27*dash,lean:.16*watch-.13*jump+.2*bend,
      tilt:.14*watch-.17*caught+.045*cos(3*u),rustle:.44*leap+.35*jump,rest:bend,
      mood:pick([0,'happy'],[1.82,'curious'],[3.32,'surprised'],[4.97,'happy'],[7.16,'smug'],
        [8.52,'curious'],[10.33,'happy'],[11.51,'surprised'],[12.86,'smug'],[14.51,'laugh'],
        [15.76,'surprised'],[17.45,'laugh'],[19.63,'happy'],[22.01,'wink'],[22.46,'happy']),
      lead:arm([0,'hang'],[2.15,'point'],[3.76,'wave'],[4.55,'hang'],[6.1,'point'],[7.41,'shy'],
        [8.65,'shy'],[9.54,'point'],[11.55,'point'],[12.11,'wave'],[13.12,'hang'],[14.54,'wave'],
        [16.1,'wave'],[17.36,'hang'],[18.4,'wave'],[20.26,'wave'],[21.44,'point'],[23.88,'hang']),
      near:arm([0,'hip'],[3.79,'surprise'],[4.92,'hip'],[7.45,'shy'],[11.63,'shy'],[12.29,'surprise'],
        [13.27,'hip'],[14.62,'shy'],[19.47,'shy'],[20.61,'hip']),
      listen:gate(7.11,9.33)+gate(11.61,13.07),bend:16*arch(13.31,13.95)},gx,gy);
    shock(g.head[0]-95,g.head[1]-31,3.32,-1);
    // Paired crescents alternate sides under the handle. Each mark keeps
    // the actual position of the moving load at the moment it was made.
    for(let [start,finish,x0,x1] of [[4.36,7.08,center,center-296*z],[8.65,11.63,center-296*z,center-693*z],
      [16.18,21.21,center-693*z,stop]]){
      for(let j=1;j<=9;j++){
        const q=j/10,on=lerp(start,finish,q),age=phase(on,on+2.32);
        if(!age||age===1)continue;
        const dx=lerp(x0,x1,smooth(q));
        save(dx,by+16*(j%2)-3,.11);
        c.globalAlpha*=.54*sin(PI*age);
        e(0,0,29,6,'#a95064');line('M-16 5Q-4 9 23 3','#fff9c7',3.3);end()
      }
    }
    save();
    if(leave){
      for(let j=1;j<=6;j++){
        const f=j/7;
        if(f<leave) e(stop+125*f+18*(j%2),lerp(by,surf,f),23,6,'#ad636bcc',cream,2.4,-.52)
      }
      c.beginPath();c.rect(bx-1024,by-1100,2048,1100+surf-by);c.clip();
      c.translate(0,leave*(surf-by+236))
    }
    shade(bx,by,138,.27-.11*show);
    if(show>.002){
      for(let i=0;i<6;i++){
        const side=i%2?1:-1,j=floor(i/2),step=t*13.72+j*2.1+side*.8;
        const foot=bx+side*(42+32*j)+22*sin(step)*pace;
        const up=25*max(0,cos(step))*pace;
        const toe=lerp(by+4-up,tiltY+19,.31*bop);
        const underside=tiltY-27;
        curl(bx+side*35,underside,bx+side*(45+14*j),toe-21,foot-side*22,toe,foot,
          lerp(underside,toe-8,show),show*(j===0?.85:1.04))
      }
    }
    bucket(bx,tiltY,lean,1.21,.56*pace*sin(12.81*t)+.74*shake);
    if(peep>0){
      const tx=bx-118-94*peep,ty=tiltY-125-82*peep;
      curl(bx-102,tiltY-112,bx-171,tiltY-91,bx-197,ty-32,tx,ty,peep)
    }
    end();
    splash(stop+96,surf,t-23.73,.91);
    if(leave)e(stop+109,surf,135*leave,17*leave,null,'#e1ffff',4*leave);
    const ride=ease(13.25,14.61)-ease(20.96,22.17),off=arch(20.96,22.17);
    const run=gate(.42,2.21)+gate(4.16,6.65)+gate(8.36,11.29)+gate(12.17,13.29);
    const groundX=key([0,center-434*z],[.41,center-434*z],[2.12,center-237],[3.42,center-237],
      [4.23,center-276],[6.62,center-296*z-283],[8.41,center-296*z-283],
      [11.29,center-693*z-298],[12.32,center-693*z-298],[13.27,center-693*z-212],[14.61,center-693*z-212],
      [20.95,stop-261]);
    const kx=lerp(groundX,bx+168*sin(lean),ride);
    const jumpY=83*jump+67*caught+172*leap+127*off;
    const ks=lerp(ky,tiltY-155,ride)-jumpY;
    if(jumpY>1)shade(kx,ky,56,.15);
    crab({direction:win(4.11,7.11)||win(8.29,11.49)||win(20.81,22.43)?-1:1,walk:run,
      mood:pick([0,'normal'],[1.76,'sly'],[3.28,'surprised'],[4.44,'normal'],[7.26,'sly'],
        [9.07,'normal'],[11.48,'surprised'],[12.71,'sly'],[14.54,'happy'],[15.59,'surprised'],
        [17.27,'happy'],[22.3,'sly'],[23.09,'happy']),
      wave:gate(1.71,2.83)+gate(14.53,15.6)+gate(17.03,20.28)+gate(22.8,24.2),
      glance:1.85*chase,lift:jump+leap+caught,shadow:ride<.01&&jumpY<1},kx,ks,1.54);
    shock(kx-63,ks-155,3.36,-1);shock(kx-64,ks-154,11.53,-1);
    doubt(kx,ks-194,7.03);
    for(let a of [14.61,22.17])if(win(a,a+.65)){
      const q=phase(a,a+.65);
      for(let j=0;j<7;j++){
        const r=(j-3)*45*q;
        dot(kx+r,ks-67*sin(PI*q)*(1+seed(j)),6*sin(PI*q),warm,'#cc7336',1.8)
      }
    }
    heart(stop,by-207,22.42,1.03)
  },18.46,2,[[3.25,'pop'],[4.46,'hop'],[7.14,'hop'],[8.89,'hop'],[11.49,'pop'],[13.28,'hop'],[14.55,'bell'],
    [15.62,'hop'],[17.21,'hop'],[19.11,'hop'],[21.05,'hop'],[22.41,'bell']]);

  // Cut paper is drawn in a single colour. The cast's gestures, including
  // Kani's loose wrist, share a clock with the corresponding silhouettes.
  function foxShade(x,y,q){
    save(x,y,.032*sin(2.6*u)-.08*q);
    for(let j=0;j<3;j++){
      save(-17,93,.32-.65*j+.14*sin(2.52*u+j),.79);
      path('M0 0C-38 27 -116 9 -122 -47Q-127 -84 -148 -94Q-57 -92 -39 -37Q-32 -11 0 0Z',deep);end()
    }
    path('M-71 154Q-47 117 -41 39L-59 30Q-86 10 -71 -53Q-56 -114 0 -105Q53 -107 65 -52L80 -29L64 -27L80 -7L61 -9Q55 24 31 30Q25 51 39 61L63 155Z',deep);
    save(-26,-74,-.08+.06*sin(3*u));
    path('M-33 42Q-62 -23 -40 -85Q-11 -64 18 -13L20 16Z',deep);end();
    save(25,-72,.13+q*.17);
    path('M-23 13Q-5 -57 39 -85Q55 -31 35 14Z',deep);end();
    save(26,56,.48*q);
    path('M0 38L58 0L72 -33L91 -31L74 17L11 83Z',deep);
    dot(83,-34,11,deep);
    for(let j=-1;j<3;j++)line('M82 -35l'+(6+10*j)+' '+(-30+5*j*j),deep,8);
    end();end()
  }
  function shadowPincer(x,y,q,side){
    save(x,y,0,side,1);
    const px=110-10*q+9*q*sin(10*u),py=-9-65*q;
    const p=new Path2D();p.moveTo(39,3);p.quadraticCurveTo(98,49,px,py);
    line(p,deep,20);
    save(px,py,.14+.52*q*sin(10*u));
    path('M-2 2C-35 2 -47 -39 -22 -55Q-29 -33 -7 -28Q14 -58 2 -68C36 -65 41 2 -2 2Z',deep);
    end();end()
  }
  function shadowCrab(x,y,q){
    save(x,y+3*sin(u*3.1));
    for(let side of [-1,1]){
      shadowPincer(0,0,side>0?q:0,side);
      save(0,0,0,side,1);
      for(let j=0;j<4;j++)line('M32 13Q'+(59+j*12)+' '+(49-j*12)+' '+(36+21*j)+' '+(76-j*4),deep,12);
      e(25,-43,26,32,deep);
      end()
    }
    e(0,-1,78,50,deep);
    line('M0 -63L-3 -87',deep,8);
    path('M-2 -81Q0 -111 40 -107Q27 -77 -2 -81M-3 -83Q-6 -106 -33 -100Q-26 -80 -3 -83',deep);
    end()
  }
  function shadowGuest(x,y,q,wave){
    if(q<.001)return;
    save(x,y+6*sin(3*t),.073*sin(2.55*t),q);
    for(let side of [-1,1])for(let j=0;j<4;j++){
      const z=sin(4.81*t+side*1.53+j);
      const raised=wave*(.56+.44*sin(6.6*t+side*1.42));
      const tx=side*([44,118,156,135][j]+[6,10,8,18][j]*z);
      const ty=[125,88,22,-58-69*raised][j]+z*13;
      const limb=new Path2D();
      limb.moveTo(side*(10+j*11),18);
      limb.bezierCurveTo(side*(9+j*31),97,tx+side*(j<2?-14:41),ty+(j>1?27:18),tx,ty);
      line(limb,deep,27)
    }
    e(0,-23,83,84,deep);e(0,6,85,49,deep);
    end()
  }
  function lantern(x,y,side,bright){
    save(x,y,side*.102*sin(3.35*u+side));
    glow(0,66,152,'#ffbc34',.63*bright);
    line('M0 0V119',ink,7);
    save(0,112,side*.22*sin(3.35*u+side-.92));
    path('M-8 0L-17 42Q0 54 17 42L7 0Z','#f2444b',ink,4);line('M0 8L2 40','#ffc15b',4);
    end();
    e(0,65,41,49,wash(0,19,0,111,'#ff4c34','#ffd669','#ffffbc','#ff8636','#eb3033'),ink,5);
    for(let k=-2;k<=2;k++)e(0,65+k*12,39-2.5*k*k,4.2,null,'#b13a3552',2);
    for(let j of [16,104])path('M-24 '+j+'h48v10h-48Z',deep);
    star(0,65,25,warm);
    end()
  }
  function theatre(x,y,s,wave,copy,open,rise){
    if(open<.002)return;
    save(x,y,0,s);
    c.globalAlpha*=smooth(3.2*open);
    glow(0,0,698,'#ffbd50',open*.73);
    save(0,0,0,1,.43);glow(0,0,713,'#fffcb5',open*.68);end();
    const width=521*open;
    save(0,0,0,open,1);
    path('M-523 -210H523V205H-523Z',wash(0,-208,0,206,'#ff9b4a','#fff4ba','#fffedf','#fff9c1','#ff7839'),deep,11);
    line('M-501 -188H501V183H-501Z','#b44d3b',5.3);
    line('M-493 -180H493V175H-493Z','#fffece',3.3);
    for(let i=-12;i<=12;i++){
      line('M'+i*39+' -177v348',i%3?'#bf543013':'#ad52241c',2)
    }
    for(let j=0;j<19;j++){
      const vx=j*54-487;
      for(let k of [-1,1]){
        save(vx,k*192,0,1,-k);
        path('M-25 0Q-1 35 25 0M-16 0Q0 23 16 0',null,'#b6513c',3);end()
      }
    }
    end();
    save();
    const clip=new Path2D();clip.rect(-width+6,-199,max(0,2*width-12),388);c.clip(clip);
    const reveal=ease(9.12,12.26),grow=ease(9.82,11.76);
    const peek=gate(8.57,11.24,.57);
    if(peek>.01){
      save(-27,52);
      const tip=151*peek,up=-146*peek+13*sin(9*t);
      const trail='M0 0Q'+tip+' 51 '+tip+' '+(up+37)+'q0 -32 '+(-32*peek)+' -34';
      line(trail,deep,21*peek);dot(tip-32*peek,up+3,11*peek,deep);end()
    }
    const side=lerp(-8,302,reveal);
    const overlap=copy*(1-ease(9.37,10.46));
    const exhale=arch(18.17,19.5);
    foxShade(-326,6,gate(6.92,16.13,.77));
    shadowCrab(-39,27-66*exhale,max(wave,overlap));
    shadowGuest(side,5-32*exhale,grow,gate(9.27,15.48)+gate(17.63,21.13));
    end();
    for(let k of [-1,1]){
      const base=202+(169+rise)/s;
      const pole='M'+k*width+' -243V'+base;
      e(k*width,base+6,63,12,'#341d4857');
      line(pole,deep,32);line(pole,'#a13d2a',23);line(pole,'#f99e39',8);
      save(k*width,base-3);
      path('M-43 5L-28 -18H-20L-18 -32H18L20 -18H28L43 5Z','#b64039',ink,5);
      line('M-27 -12H27M-14 -27H13','#ffc453',4);end();
      dot(k*width,-242,24,'#ffae43',ink,5);dot(k*width-5,-251,8,warm);
      for(let j of [-214,205]){
        save(k*width,j);line('M-21 -10L19 3M-21 -1L21 12M-20 9L21 -5',deep,11);
        line('M-21 -10L19 3M-21 -1L21 12M-20 9L21 -5','#ffdf77',6);end()
      }
      save(k*width,-196,0,k,1);line('M0 0H82',ink,14);line('M0 0H82',gold,7);end();
      lantern(k*(width+64),-196,k,open)
    }
    end()
  }

  // 48. A second claw waves on after Kani lowers his own. The extra arms
  // belong to someone who has been playing along from inside the bucket.
  extra(48,'The Third Shadow',26,()=>{
    const z=min(2.01,1+.357*(1/actorSize-1)),x=islandX(1025),y=islandY(847);
    const open=gate(1.09,23.91,1.56);
    const rise=198-62*nearCamera(),screenY=y-204-208*z-rise;
    const wave=gate(3.52,6.45,.52),copy=gate(5.8,11.37,.46);
    const gx0=x-595*z+41*nearCamera(),gy=y-47;
    const bx=x+363*z,by=y;
    const come=ease(11.98,15.65),halt=arch(15.49,16.38);
    const close=smooth((1.87-z)/.87);
    const gx=lerp(gx0,x-225-185*close,come);
    const jump=arch(18.17,19.5),run=gate(11.94,15.73,.54);
    const cheer=gate(19.88,22.72);
    const tilt=.056*gate(8.63,15.52)*sin(7.23*t)+.18*arch(16.57,17.33)-.13*jump;
    const kx=x-39*z+(113-228*close)*ease(13.71,15.57)-12*ease(19.28,20.23),ky=y+12;
    const ack=gate(15.02,16.92,.48),look=gate(7.02,13.43,.88);
    const discover=arch(14.98,15.84),answer=gate(19.67,22.72,.59);
    save(x,screenY,0,z,z*.46);glow(0,128,919,'#ff9b27',.37*open);end();
    save(x,y,0,z,z*.18);glow(0,0,812,'#ffd56c',.66*open);end();
    theatre(x,screenY,z,wave,copy,open,rise);
    const g=girl({mood:pick([0,'happy'],[1.04,'wink'],[1.59,'happy'],[3.75,'laugh'],[5.98,'happy'],
      [7.28,'curious'],[9.56,'surprised'],[11.57,'curious'],[14.86,'surprised'],[16.15,'happy'],
      [18.36,'laugh'],[20.23,'happy'],[21.56,'wink'],[22.02,'happy']),
      lead:arm([0,'hang'],[.93,'spell'],[2.12,'up'],[3.3,'wave'],[5.76,'wave'],[7.06,'hang'],
        [8.52,'point'],[10.57,'point'],[11.82,'hang'],[14.88,'hang'],[15.72,'point'],
        [16.21,'reach'],[17.56,'reach'],[18.4,'wave'],[20.63,'wave'],[21.5,'spell'],[22.65,'up'],[24.45,'hang']),
      near:arm([0,'hip'],[6.15,'hip'],[7.41,'shy'],[9.85,'surprise'],[11.65,'hip'],
        [15.47,'surprise'],[16.55,'shy'],[20.41,'shy'],[22.43,'hip']),
      listen:look+.48*discover,lookX:.9,lookY:.71-.99*gate(1.6,12.06,.87)-.49*jump,
      tilt:.142*look+.13*ack-.14*discover,lean:.06*wave-.11*arch(9.35,10.37)+.19*ack-.17*halt+.11*jump,
      step:(gx-gx0)*PI/135,walk:run,bend:17*halt+12*arch(19.35,19.93),rustle:.43*discover+.47*jump,
      rest:gate(15.45,22.45,1.32)},gx,gy);
    magic(g.lead[0]+22,g.lead[1]-62,gate(.24,2.01,.5)+gate(21.33,23.98,.61));
    shock(g.head[0]+104,g.head[1]-51,9.52);
    const hop=41*arch(7.44,8.14)+66*jump+31*arch(20.21,20.91);
    if(hop>0)shade(kx,ky,61,.19);
    crab({direction:1,mood:pick([0,'normal'],[2.32,'happy'],[6.46,'normal'],[7.44,'surprised'],
      [12.4,'normal'],[14.96,'surprised'],[16.23,'happy']),wave:wave+answer,lift:arch(10.43,11.69),
      shadow:hop<2,dance:arch(20.84,22.32),rim:.23*open,walk:gate(13.65,15.63),
      glance:-1.78*look},kx,ky-hop,1.54);
    doubt(kx,ky-195,7.38);
    const up=ease(14.55,15.5)-.38*arch(16.29,17.87)+.46*jump;
    const step=ease(18.17,19.5),landing=arch(19.5,19.98);
    const ox=lerp(bx,kx+247,step),oy=by-152*up+152*step-91*jump;
    const size=1.16+.1*step;
    const coat=1-ease(22.07,23.76);
    const o={mood:pick([0,'neutral'],[15.44,'shy'],[18.19,'surprised'],[19.52,'happy'],[22.31,'shy'],[23.78,'happy']),
      tilt:-.18*ack+.14*jump+.09*sin(2*t),lookX:-1,lookY:-.36,squash:.74*landing+.42*arch(17.66,18.16)-.29*jump,
      wave:.44*jump+cheer};
    const show=()=>sumi(ox,oy,o,size);
    if(coat){
      shade(bx,by,117*coat);
      bucket(bx,by,tilt,1.21*coat,.31*sin(7*t),()=>{
        if(t<14.5||t>=18.69)return;
        const clip=new Path2D();clip.rect(-330,-560,660,438);save();c.clip(clip);
        c.scale(1/1.21,1/1.21);c.rotate(-tilt);c.translate(-bx,-by);show();end()
      })
    }
    if(t>=18.69){
      shade(ox,by,106,.23*step);show()
    }
    burst(bx,by-78,t-22.43,167,true);
    shock(bx+147,by-277,15.13);
    heart(ox-86,oy-207,20.14,1.18);heart(kx+33,ky-148,20.72,.86);
    if(bond()>=2)heart(ox+44,oy-214,21.07,.88)
  },16.18,3,[[.4,'magic'],[2.49,'bell'],[7.48,'hop'],[9.51,'magic'],[15.06,'pop'],[18.17,'hop'],[19.57,'bell'],[22.35,'magic']]);

  // 49. Stopping just short, backing away, then finding the courage to
  // touch first a fingertip and then a claw. All three move as one.
  extra(49,'A Fingertip Apart',23,()=>{
    const z=max(1.31,min(2.07,.75+.29/actorSize));
    const gx=islandX(644),gy=islandY(792),oy=gy+17;
    const kneel=gate(1.47,21.99,1.51),bow=gate(3.92,8.56,1.3)+gate(11.04,19.41,1.53);
    const first=ease(4.64,6.83)-ease(6.91,7.44),flinch=arch(6.91,7.74);
    const again=ease(11.71,13.43)-ease(18.47,19.45);
    const second=ease(14.07,15.46)-ease(18.54,19.45);
    const up=arch(15.96,16.92)+.62*arch(16.92,17.72);
    const nod=arch(9.68,10.96),blush=gate(7.21,11.93,1.21),farewell=gate(19.46,22.43,.68);
    const hand=[.7,1.02,1.44,'point'];
    const h=girl({
      rest:kneel,lean:.06*kneel+.205*bow-.13*flinch+.16*nod,tilt:.09*kneel+.158*blush-.12*up,
      bend:17*nod+12*arch(15.39,15.99)+18*arch(17.68,18.19),
      mood:pick([0,'happy'],[2.34,'curious'],[4.18,'happy'],[6.91,'surprised'],
        [7.85,'sad'],[9.56,'sleep'],[10.62,'happy'],[13.39,'surprised'],[14.06,'happy'],
        [16.17,'laugh'],[18.08,'happy'],[20.52,'wink'],[20.98,'happy']),
      lookX:.87,lookY:.93-.37*kneel-.21*up,listen:.66*blush,
      lead:arm([0,'hang'],[.82,'wave'],[1.69,'wave'],[2.93,'hang'],[3.57,'hang'],[4.81,hand],
        [6.91,hand],[7.49,'shy'],[10.49,'shy'],[11.91,hand],[15.83,hand],[16.4,[.96,1.44,1.63,'point']],
        [16.92,hand],[17.31,[.78,1.26,1.54,'point']],[17.75,hand],[18.68,hand],[19.85,'wave'],
        [21.64,'wave'],[22.57,'hang']),
      near:arm([0,'hip'],[2.66,'shy'],[6.8,'shy'],[7.36,'surprise'],[8.33,'shy'],[14.79,'shy'],
        [15.92,'hip'],[17.07,'out'],[18.98,'hip'])},gx,gy);
    const ox=key([0,gx+461*z],[1.84,gx+461*z],[4.19,gx+522],[5.49,gx+522],[6.79,gx+451],
      [6.95,gx+451],[7.83,gx+653],[10.49,gx+653],[12.52,gx+474],[13.46,gx+434],
      [18.78,gx+434],[20.41,gx+503]);
    const kx=key([0,gx+461*z+347],[6.92,gx+461*z+347],[7.78,gx+461*z+452],
      [9.56,gx+902],[11.28,gx+902],[14.09,gx+728],[18.82,gx+728],[20.57,gx+812]);
    const leadHop=arch(15.49,16.18)+.76*arch(16.55,17.13);
    const hop=57*flinch+65*up+31*arch(8.56,9.21)+72*leadHop,ky=oy+11-hop;
    const stand=gate(13.45,19.69,.75),clawX=61,clawY=-68;
    const kms=1.53;
    if(hop>0)shade(kx,oy+11,58,.21);
    crab({direction:-1,mood:pick([0,'happy'],[5.13,'normal'],[6.99,'surprised'],[8.02,'sly'],
      [9.02,'happy'],[13.45,'surprised'],[14.28,'happy']),walk:gate(7.01,9.66)+gate(11.21,14.18)+gate(18.82,20.56),
      lift:gate(8.51,9.69,.36)+stand,grip:{amount:stand,x:clawX,y:clawY},wave:gate(.61,1.94)+farewell,
      dance:.58*farewell+.82*leadHop,shadow:hop<2},kx,ky,kms);
    const rise=76*flinch+49*up;
    const shy=1-ease(2.72,4.81)+blush+gate(18.84,20.69,.5);
    const o={mood:pick([0,'shy'],[3.8,'neutral'],[6.91,'surprised'],[7.63,'shy'],[11.59,'neutral'],
      [13.43,'happy'],[15.79,'laugh'],[17.98,'happy'],[19.29,'shy'],[20.37,'happy']),
      hold:shy,lookX:-1+2*gate(8.02,9.75,.48)+1.9*gate(13.67,16.28,.72),lookY:-.74+.36*bow,
      walk:gate(1.75,4.24)+gate(5.41,6.81)+gate(10.47,13.51)+gate(18.81,20.43),
      squash:.48*arch(6.61,6.98)-.44*flinch+.47*arch(7.74,8.15)+.43*nod+
        .56*arch(15.59,15.98)-.37*up+.5*arch(17.76,18.3),
      tilt:-.17*bow+.27*flinch+.21*blush+.098*sin(3*t),wave:farewell};
    const {left,right,top}=sumi(ox,oy-rise,{...o,measure:true},1.34);
    // The point pose extends 23 units beyond the palm centre. The knuckle
    // moves down a little as Kohaku rolls forward onto her knees.
    const finger=[h.lead[0]+23,h.lead[1]+13];
    const claw=[kx-kms*clawX-6,ky+kms*clawY-12];
    const touch=mixPt(left,[finger[0]+89,finger[1]+8],first);
    if(first>0||again>0)o.reachL=mixPt(touch,finger,again);
    if(second>0)o.reachR=mixPt(right,claw,second);
    shade(ox,oy,123,.22-rise*.001);
    sumi(ox,oy-rise,o,1.34);
    shock(ox+52,top[1]+4,6.91);doubt(kx+17,ky-199,7.31);
    for(let [anchor,start] of [[finger,13.38],[claw,15.43]]){
      const [x,y]=anchor,q=gate(start-.25,18.99,.53);
      if(q>0){
        const spark=1+.22*sin(t*7.26);
        glow(x,y,119*sqrt(q),'#ffb11d',q*.84);star(x,y,42*q*spark,'#ffb32f',.21*sin(t*6));star(x,y,31*q*spark,'#fffada',.21*sin(t*6));
        burst(x,y,t-start,74);
        heart(x,y-38,start+.36,.88)
      }
    }
    heart(ox,top[1]-27,16.31,1.35);
    if(bond()>=2){
      heart(ox-65,top[1]-13,16.61,.91);
      heart(ox+55,top[1]-22,16.91,.73)
    }
  },16.47,1,[[1.03,'hop'],[6.93,'hop'],[8.61,'hop'],[13.45,'bell'],[15.47,'bell'],[15.98,'hop'],[16.96,'hop']]);

  function sandPocket(x,y,open,amount){
    if(amount<.003)return;
    save(x,y,0,amount);
    e(0,0,132,22,'#7c3a482c');
    e(0,-5,115,23,'#fdf1ae','#be724e',3.3);
    e(2,-4,102,17,'#e99858');
    e(0,-4,76*open,16*open,'#924b46');
    for(let i=0;i<16;i++){
      const a=i/16*TAU,v=seed(i+77);
      e(97*cos(a),17*sin(a)-6,14+9*v,5+5*v,v>.5?'#ffde81':'#f3bf67');
      dot(97*cos(a)-4,17*sin(a)-8,2+v,'#fff2bc')
    }
    end()
  }
  function sandDrops(x,y,start,force){
    if(!win(start,start+1.23))return;
    for(let i=0;i<18;i++){
      const q=phase(start+seed(i+13)*.23,start+.61+seed(i+3)*.52);
      if(q>0&&q<1){
        const v=sin(PI*q),dx=(seed(i+151)-.5)*324*q;
        const dy=-(40+87*seed(i+4))*v*force;
        e(x+dx,y+dy,4.4*v,7.3*v,i%2?warm:'#f8a742','#9d5136',1.8,q*5+i)
      }
    }
  }
  // 50. The little brass star on the bucket, this time made of light.
  // A gift retrieved, nearly dropped, passed from one hand to the other,
  // and divided into three small stars so everyone gets to wear one.
  extra(50,'A Star in the Sand',25,()=>{
    const gx=islandX(1448-110*nearCamera()),gy=islandY(767);
    const hx=gx-318,hy=gy+37;
    const squat=gate(.37,20.86,1.66),study=gate(1.43,8.52,1.33),receive=gate(10.49,14.82,1.32);
    const tug=arch(3.43,4.36)+arch(5.07,6.17),pull=arch(6.82,7.68);
    const launch=arch(7.68,9.78),catchIt=arch(9.78,10.36);
    const up=ease(7.65,8.83),offer=ease(10.42,12.76),pass=ease(12.64,13.43);
    const open=gate(14.09,19.74,1.06);
    const scatter=ease(16.81,18.79),shine=gate(18.61,23.93,.84);
    const cheer=gate(19.15,22.69,.67);
    const nod=arch(12.85,13.9)+arch(18.68,19.62);
    const g=girl({dir:-1,rest:squat,lean:.18*study-.14*launch+.18*receive+.14*nod-.074*open,
      tilt:.19*study-.16*open+.096*shine,lookY:.93-1.42*launch-1.62*open-.47*receive,lookX:.91,
      listen:gate(1.43,3.83)+.49*launch,rustle:.27*tug+.5*pull+.32*launch+.35*shine,
      mood:pick([0,'neutral'],[.93,'curious'],[3.57,'happy'],[4.18,'surprised'],[4.8,'curious'],
        [5.92,'sad'],[7.65,'surprised'],[10.05,'happy'],[12.64,'surprised'],[13.47,'sleep'],
        [14.2,'happy'],[15.52,'smug'],[16.8,'wink'],[17.45,'happy'],[18.75,'laugh'],[21.44,'happy']),
      lead:arm([0,'hang'],[1.82,'point'],[3.66,'point'],[4.6,'shy'],[6.62,'shy'],[7.95,'wave'],
        [9.44,'wave'],[10.24,'hang'],[11.57,'reach'],[12.91,'reach'],[13.91,'tea'],
        [14.65,'tea'],[15.51,'lift'],[16.74,'up'],[17.46,'up'],[18.89,'shy'],
        [19.93,'shy'],[21.68,'wave'],[23.19,'wave'],[24.41,'hang']),
      near:arm([0,'hip'],[2.34,'shy'],[7.4,'shy'],[7.99,'surprise'],[9.76,'shy'],
        [13.83,'shy'],[15.63,'out'],[18.61,'out'],[19.42,'shy'],[22.01,'hip']),bend:14*nod},gx,gy);
    const ox=gx+key([0,-754],[2.65,-535],[3.32,-535],[7.25,-535],[7.88,-601],[9.46,-533],
      [10.33,-533],[12.68,-492],[14.08,-492],[16.07,-553],[19.85,-553],[21.42,-472]);
    const ky=hy+8;
    const kx=gx+key([0,-1056],[2.69,-831],[6.71,-831],[7.86,-915],[10.23,-864],[11.68,-801],
      [16.52,-801],[17.31,-869],[19.23,-869],[21.45,-752]);
    const lift=gate(3.47,4.38,.36)+gate(5.12,6.19,.41)+gate(6.85,8.58,.44)+gate(16.72,18.89,.51);
    const kh=77*arch(7.7,8.6)+64*arch(18.98,19.69)+37*arch(20.24,21);
    if(kh>0)shade(kx,ky,57,.2);
    crab({direction:1,walk:gate(0,2.77)+gate(6.72,7.93)+gate(8.42,11.76)+gate(16.48,17.35)+gate(19.2,21.52),
      mood:pick([0,'happy'],[2.1,'normal'],[3.87,'sly'],[5.98,'sad'],[7.67,'surprised'],
        [9.78,'happy'],[15.61,'sly'],[16.81,'surprised'],[18.74,'happy']),
      lift,wave:gate(10.07,12.7)+cheer,dance:.46*cheer,shadow:kh<1,
      glance:-.57*launch},kx,ky-kh,1.52);
    const close=ease(2.48,3.27)-ease(12.73,13.81);
    const heave=79*arch(7.6,8.48)+53*arch(19.09,19.82)+24*arch(20.31,21.02);
    const oy=hy-14-heave;
    const o={lookX:1-1.46*launch,lookY:.78-1.52*launch-.86*offer-.74*open,
      mood:pick([0,'happy'],[2.4,'neutral'],[4.21,'surprised'],[5.14,'neutral'],[5.93,'sad'],
        [7.64,'surprised'],[9.78,'shy'],[11.01,'happy'],[13.43,'shy'],[15.57,'neutral'],
        [16.84,'surprised'],[18.85,'laugh'],[21.27,'happy']),
      hold:gate(9.72,11.13,.53)+gate(13.45,15.92,.74),
      walk:gate(.02,2.59)+gate(7.27,9.49)+gate(10.41,12.66)+gate(14.13,15.99)+gate(19.84,21.39),
      wave:cheer,squash:.31*study-.73*tug-.83*pull+.78*catchIt+.48*nod-.47*heave/79,
      tilt:.24*study-.43*tug-.51*pull+.18*receive-.1*sin(3.91*t)};
    const s=1.35;
    const rest=sumi(ox,oy,{...o,measure:true},s);
    const pocket=ease(.31,1.89)-ease(9.48,12.77);
    sandPocket(hx,hy,ease(2.86,7.79),pocket);
    const palm=[g.lead[0]-12,g.lead[1]-59],slide=arch(10.23,11.31);
    const dig=[hx-23*tug-21*pull,hy-8-28*tug-51*pull];
    const catchAt=[ox+148,oy-163+31*catchIt-15*slide];
    const liftTo=mixPt(catchAt,[palm[0]-35,palm[1]+35],offer);
    const extremity=mixPt(dig,liftTo,up);
    if(close>0)o.reachR=mixPt(rest.right,extremity,close);
    shade(ox,hy-14,126,.23-heave*.0011);
    sumi(ox,oy,o,s);
    if(pocket>.002){
      save(hx,hy,0,pocket);
      path('M-97 8Q-84 -4 -68 6Q-27 -4 5 6Q38 -5 72 4L104 3Q44 35 -97 8Z',
        wash(0,0,0,22,'#ffe898','#efac54'),'#c57549',2);
      line('M-62 7Q-44 4 -19 6M2 9L34 5',warm,3.9);
      end()
    }
    sandDrops(hx,hy,4.16,.83);sandDrops(hx,hy,5.91,1.06);sandDrops(hx,hy,7.63,1.64);
    const flight=ease(7.66,9.79);
    const starPos=mixPt(mixPt([hx,hy-16],[liftTo[0]+16,liftTo[1]-42],flight),palm,pass);
    const float=ease(15.71,16.86);
    const lantern=mixPt(starPos,[gx-332,gy-526+13*sin(3*u)],float);
    const cx=lantern[0]+68*launch,cy=lantern[1]-376*launch;
    const visible=ease(7.59,7.91);
    {
      // Staggering the arcs makes the third landing the punchline.
      const splitTime=[16.75,16.88,17.01];
      const targets=[[g.head[0]+68,g.head[1]-56],[rest.top[0]+52,rest.top[1]+17],
        [kx+28,ky-kh-131]];
      for(let j=0;j<3;j++){
        const q=ease(splitTime[j],splitTime[j]+1.78);
        if(j>0&&!q)continue;
        const a=sin(PI*q);
        const [tx,ty]=mixPt([cx,cy],targets[j],q);
        const x=tx+(1-j)*99*a,y=ty-(j===1?279:181)*a;
        const scale=(j===2?ease(7.59,7.91):visible)*lerp(1.19+.23*launch+.34*float,j===0?.73:.61,q);
        if(!scale)continue;
        const angle=.13*sin(4*t)+TAU*(flight+q)+.46*slide-.28*j*q;
        glow(x,y,147*scale,'#ffd53d',.73);glow(x,y,66*scale,'#fffa8a',.51);
        jewel(x,y,angle,scale,true);
        star(x+26*scale,y-23*scale,scale*(9+14*sin(6.02*t+j)**2),warm);
        if(q<1){
          const r=scale*75;
          for(let k=0;k<8;k++){
            const az=k*PI/4+u*2.39;
            star(x+r*cos(az),y+r*sin(az),scale*(5+6*sin(4*u+k)**2),warm,az)
          }
        }
        burst(x,y,t-splitTime[j]-1.78,94);
        if(bond()>=2||j===1)heart(x,y-48,20.71+j*.28,1.08)
      }
    }
    shock(g.head[0]-108,g.head[1]-52,7.67,-1);
    burst(hx,hy-16,t-7.66,134);
    burst(cx,cy,t-16.76,190,true);
    if(scatter<.27)halo(cx,cy,133,gate(15.46,17.29,.49));
    if(bond()===3)heart(hx,hy-214,13.52,1.25)
  },12.75,2,[[2.91,'drop'],[4.19,'hop'],[5.93,'hop'],[7.68,'pop'],[9.76,'bell'],[12.81,'bell'],[15.63,'magic'],
    [16.87,'pop'],[18.74,'bell'],[20.33,'hop']]);
}
