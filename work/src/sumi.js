// Sumi. The clock drives breathing and blinking continuously across cuts.
// The scene clock keeps a particular wave or footfall on its cue.
function sumi(x,y,o={},s=1){
  if(!o.measure&&!o.noTrack&&s>.08)locate('sumi',x,y,s,1);
  return globalThis.drawSumi(c,x,y,s,u,{...o,age:t})
}
{
  const violet='#452043',plum='#38183d',milk='#fffae8';
  function colour(x,y,X,Y,...stops){
    const g=c.createLinearGradient(x,y,X,Y);
    stops.forEach((v,i)=>g.addColorStop(i/(stops.length-1),v));
    return g
  }

  // A pair of smooth offset curves follows the spine. A lighter underside
  // turns into the light at the tip, carrying a row of smaller suckers.
  function tentacle(x,y,a,b,d,f,X,Y,front,side,moon=0){
    const pts=[],n=16;
    for(let i=0;i<=n;i++){
      const q=i/n,p=1-q;
      const dx=p*p*(a-x)+2*p*q*(d-a)+q*q*(X-d);
      const dy=p*p*(b-y)+2*p*q*(f-b)+q*q*(Y-f);
      const h=side*max(.001,hypot(dx,dy));
      pts.push({x:p**3*x+3*p*p*q*a+3*p*q*q*d+q**3*X,
        y:p**3*y+3*p*p*q*b+3*p*q*q*f+q**3*Y,
        nx:-dy/h,ny:dx/h,r:lerp(front?17:16,front?9.8:8.8,q)})
    }
    const stroke=(upper,lower)=>{
      const path=new Path2D();
      const point=(k,m)=>{
        const {x,y,nx,ny,r}=pts[k];
        path.lineTo(x+m*nx*r,y+m*ny*r)
      };
      for(let i=0;i<=n;i++)point(i,upper);
      const {x,y,nx,ny,r}=pts[n];
      const radius=(lower-upper)*.5*r,offset=(lower+upper)*.5*r;
      const ax=x+nx*offset,ay=y+ny*offset,angle=atan2(ny,nx);
      path.arc(ax,ay,radius,angle-side*PI,angle,side<0);
      for(let i=n-1;i>=0;i--)point(i,lower);
      const start=pts[0];
      path.quadraticCurveTo(start.x-start.ny*17*side,start.y+start.nx*17*side,
        start.x+upper*start.nx*start.r,start.y+upper*start.ny*start.r);
      path.closePath();
      return path
    };
    const shape=stroke(-1,1);
    path(shape,front?colour(x,y,X,Y,'#9340b4','#ce61d5','#e981db'):
      colour(x,y,X,Y,'#582567','#9946bb','#c069cb'),violet,4.7);
    if(moon>0){
      const edge=new Path2D();
      for(const pt of pts)edge.lineTo(pt.x-pt.nx*pt.r*.81,pt.y-pt.ny*pt.r*.81);
      save();c.globalAlpha*=moon;line(edge,'#fff5dc',6);glow(X,Y,37,'#e1faff',.5);end()
    }
    save();c.clip(shape);
    path(stroke(.11,.88),front?'#ffadc8':'#f397cb');
    path(stroke(-.89,-.63),front?'#ffb4f0':'#d482dc');
    end();
    if(front){
      for(let i of [8,11,14,16]){
        const {x,y,nx,ny,r}=pts[i];
        e(x+.38*r*nx,y+.38*r*ny,.27*r,.34*r,'#fff0ba','#aa416f',1.25,atan2(ny,nx))
      }
    }
  }

  function mantle(mood,lx,ly,blink,clock,starEyes=0){
    const shy=mood==='shy',joy=mood==='happy',laugh=mood==='laugh';
    const sleep=mood==='sleep',sad=mood==='sad',gasp=mood==='surprised';
    const skin='M-67 4C-73 -43 -42 -69 1 -69C46 -69 70 -42 67 5C73 37 50 54 1 54C-49 54 -74 40 -67 4Z';
    path(skin,colour(-6,-67,9,55,'#ffb9e8','#e976d7','#aa53c7','#813fb0','#62217e'),violet,5.6);
    path('M-65 -5Q-55 44 14 38Q55 36 65 9Q73 52 0 52Q-70 53 -65 -5','#6a2b9c');
    line('M-63 -16C-55 -78 48 -84 61 -21','#ffecfc',5);
    line('M-57 -25Q-41 -61 -5 -60','#ffd3e6',4);
    line('M66 3Q69 33 46 41','#92deff',3.3);
    e(-29,-47,16,6.6,milk,null,0,-.39);dot(-48,-34,4.7,milk);
    // Three tiny moon marks echo the pearls on the paper boat.
    for(let [x,y,r] of [[32,-44,7.3],[45,-34,4.6],[18,-48,3.8]]){
      dot(x,y,r,'#c753b7');dot(x,y-1,r*.84,'#ffcaee')
    }
    save(9*lx,3.8*ly,.025*lx);
    for(let side of [-1,1]){
      save(side*27,1,side*.038,1-.09*lx*side,1);
      const lid=laugh||sleep?1:blink;
      const wide=gasp?1.12:shy?.95:1;
      if(lid<.68){
        save(0,0,0,1,(1-lid)*wide);
        const eye=new Path2D();eye.ellipse(0,0,18.1,22.4,0,0,TAU);
        path(eye,milk,plum,4.3);
        c.clip(eye);
        path('M-21 -6Q0 -24 21 -6V-26H-21Z','#edc7e8');
        const r=gasp?8.6:shy||sad?13.5:12.3;
        const px=5.9*lx-1.6*side,py=1.6+ly*5.2;
        e(px,py,r,r*1.22,plum);
        e(px,py+r*.62,r*.7,r*.47,sad?'#3ccced':'#a54bad');
        e(px,py+r*.5,r*.41,r*.33,plum);
        dot(px-r*.34,py-.49*r,r*.43,'#fff');dot(px+r*.41,py+r*.17,r*.18,'#fffbd1');
        if(starEyes)star(px+r*.29,py-r*.17,starEyes*r*.82,'#fff29a',.23*sin(clock*2.7));
        if(sad)e(0,17,12,4,'#a9f5ff');
        end()
      }else{
        const lid=sleep?'M-14 3Q0 16 14 3':'M-14 5Q0 -14 14 5';
        line(lid,'#f3a5ed',9);line(lid,plum,6.5)
      }
      if(shy||gasp||sad){
        save(0,gasp?-33:-28,(gasp?-.12:.39)*side);
        line('M-7 0Q-1 -5 7 -1',violet,3.7);
        end()
      }
      e(16*side,23,shy?15.3:11.5,shy?8.5:6.7,shy?'#ff648f':'#ff829c');
      e(13*side,21,3.8,2.2,'#ffd9b5',null,0,-.6);
      if(shy)line(side===1?'M21 20L19 25M27 21L25 25':'M-18 20L-20 25M-24 21L-26 25','#ffbca8',2.2);
      end()
    }
    // A soft trumpet changes shape with the smile, the breath and the gaze.
    const y=laugh?23:26,w=gasp?.87:laugh?1.17:shy?.84:1;
    save(lx*1.5,y,.068*lx,w,(gasp||laugh?1.19:sleep?.73:1)+.04*sin(4*clock));
    e(0,3,18.4,14.4,'#db674f',violet,4.3);
    e(lx*4,0,18.1,14.2,colour(0,-14,0,12,'#ffeb9c','#ffbe71','#ff9169'),violet,3.7);
    save(lx*4,0);
    if(joy||laugh){
      path('M-12 -4Q0 0 12 -5Q11 10 0 10Q-9 10 -12 -4Z','#682046',violet,1.3);
      path('M-7 6Q0 0 7 6Q1 12 -7 6Z','#ff8294')
    }else if(shy||sad||sleep){
      line(sad?'M-8 3Q0 -5 8 3':'M-8 -1Q0 7 8 -1',violet,4.3)
    }else{
      e(0,0,gasp?10:8.7,gasp?9.1:6.2,'#702247');
      if(!gasp)e(0,3,4.9,1.6,'#ff7c89')
    }
    e(-6,-9,4.9,1.7,milk,null,0,-.27);
    end();end();end()
  }

  globalThis.drawSumi=(ctx,x,y,s=1,clock=0,o={})=>{
    const pose=o.age??clock,mood=o.mood||'neutral';
    const shy=mood==='shy',sleep=mood==='sleep',joy=mood==='laugh',sad=mood==='sad';
    const breath=sin(clock*(sleep?1.81:2.86)),walk=clamp(o.walk||0);
    const beat=pose*11.45,roll=sin(beat)*walk,giggle=joy?sin(11*pose):0;
    const squash=max(-1,min(1,o.squash||0))+.068*breath+.17*giggle;
    const fat=1+.168*squash,high=1-.216*squash;
    const lx=max(-1,min(1,o.lookX??0)),ly=max(-1,min(1,o.lookY??(shy?.23:0)));
    const tilt=(o.tilt||0)+.036*sin(clock*2.08)+.08*roll+.037*giggle;
    const hx=lx*4+roll*4+tilt*24,hy=-94+27*squash-6*abs(roll)+(sleep?8:sad?4:0);
    const mark=(a,b)=>[hx+a*fat*cos(tilt)-b*high*sin(tilt),hy+a*fat*sin(tilt)+b*high*cos(tilt)];
    const at=([a,b])=>[x+a*s,y+b*s];
    const short=clamp(o.wave||0),points={top:at(mark(0,-69))};
    const prep=side=>{
      const target=side<0?o.reachL:o.reachR;
      let ax,ay,bx,by;
      const shyHold=!target?clamp(o.hold??(shy?1:0))*(1-short):0;
      const wave=short*(.74+.26*sin(pose*6.6+side*1.42));
      if(target&&abs(s)>.00001){
        ax=(target[0]-x)/s;ay=(target[1]-y)/s;
        const bend=clamp((-ay-41)/88),fold=smooth((138-side*ax)/78);
        bx=lerp(ax+side*lerp(-26,33,bend),side*96,fold);
        by=ay+lerp(lerp(2,38,bend),8,fold)+4*sin(3.21*clock+side)
      }else{
        const [cx,cy]=mark(35*side+5*lx,33);
        ax=lerp(side*(92+5*sin(2.97*clock+side)+13*wave*sin(6.6*pose+side)),cx,shyHold);
        ay=lerp((sleep||sad?-46:-68)-102*wave+5*cos(3.06*clock+side)+roll*9*side,cy,shyHold);
        bx=lerp(ax+side*(sleep||sad?-9:25+6*wave),93*side,shyHold);
        by=lerp(ay+8+46*wave,cy+5,shyHold)
      }
      points[side<0?'left':'right']=target?[...target]:at([ax,ay]);
      return [side*36+hx*.35,hy*.39,side*(72+fat*9),-11+min(4,ay*.06)+14*shyHold,bx,by,ax,ay,true,side]
    };
    const arms=[prep(-1),prep(1)];
    if(o.measure||abs(s)<.00001)return points;
    const old=c;c=ctx;save(x,y,0,s);
    try{
      c.lineCap=c.lineJoin='round';
      for(let j=2;j>=0;j--)for(let side of [-1,1]){
        const cycle=beat+side*1.84+2.01*j,bob=sin(3.44*clock+j*1.93+side);
        const dx=cos(cycle)*walk*11+side*(2.5*bob+2*squash);
        const up=16*walk*max(0,sin(cycle));
        // A wave can pass through all eight arms, one arm at a time.
        const index=side<0?2-j:3+j,high=o.ripple?.[index]||0;
        let tx=side*([30,62,90][j])+dx+side*high*(72+23*j);
        let ty=[-11,-12,-30][j]-up-(j===2?5:1.55)*bob-high*(209-15*j);
        const target=o.backArms?.[index];
        if(target){
          const amount=clamp(target[2]);
          tx=lerp(tx,(target[0]-x)/s,amount);ty=lerp(ty,(target[1]-y)/s,amount)
        }
        const root=side*(11+14*j);
        const bend=target?target[2]*side*(ty>0?36+12*bob:46+18*bob):
          side*high*(o.rippleCurl||0)*77;
        tentacle(root+hx*.34,hy*.5+4,root+side*4+bend,-19-up,
          tx-side*10-bend*.67,ty+3*j+(ty>0?-1:1)*abs(bend)*.98,tx,ty,false,side)
      }
      const blink=q=>smooth(1-abs(q)/.132);
      save(hx,hy,tilt,fat,high);
      mantle(mood,lx,ly,max(blink(clock%4.79-2.37),blink(clock%14.37-7.5)),clock,o.starEyes);
      globalThis.IslandSeasons?.scarf(c,'sumi',clock);
      end();
      for(let limb of arms)tentacle(...limb,o.moonRim)
    }finally{
      end();c=old
    }
    return points
  }
}
