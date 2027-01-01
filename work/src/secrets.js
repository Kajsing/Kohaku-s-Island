// Optional small interactions in the browser viewer. Coordinates are kept
// in the painting space, not in CSS pixels. The Windows host never wires them.
globalThis.touchIsland=(context,kind,x,y,age,time,wide,nonce,unit=.30,season='spring')=>{
  c=context;t=age;u=time;
  const scale=(wide?.565625:1)*unit;
  save(x,y,0,scale);
  c.lineCap=c.lineJoin='round';
  if(kind==='tree'){
    for(let i=0;i<38;i++){
      const d=clamp((age-seed(i+139)*.52)/(3+seed(i+4)*2.12));
      const a=i/38*TAU+nonce,b=seed(i+11)*.68+.54;
      const wind=92*sin(u*1.6+i*.8)*d;
      const dx=cos(a)*119*b*sqrt(d)+239*d+wind,dy=sin(a)*104*b*sqrt(d)+488*d-96*sin(4*d);
      const alpha=min(1,d*11,(1-d)*4);
      if(alpha<.01)continue;
      save(dx,dy,13*d+i*.1,(1.8-.72*b)*alpha);
      const v=.24+.76*abs(cos(16*d+i));
      c.scale(1,season==='winter'?.77+.23*v:v);
      if(season==='winter'){
        if(i%3===0){
          for(let petal=0;petal<3;petal++){
            line('M-10 0H10 M-5 -3L-8 0L-5 3M5 -3L8 0L5 3','#f4ffff',2.2);
            c.rotate(PI/3)
          }
        }else dot(0,0,i%2?4:6,'#fff','#b7edff',1.2)
      }else if(season==='summer'){
        path('M-12 0Q0 -13 14 0Q0 11 -12 0',i%3?'#97da5b':'#4dba70','#e9ffac',1.18);
        line('M-14 1L6 0','#578e3f',1.42)
      }else if(season==='autumn'){
        path('M-7 0L-9 -8L-2 -6L0 -12L7 -5L14 0L6 5L0 12L-1 6L-10 9Z',i%3?'#ffb537':'#ed4e29','#fff0ad',1.23);
        line('M-13 0H9','#bc461e',1.46)
      }else path('M-9 0Q-5 -9 7 -6L5 -2L10 -1Q6 9 -9 0',i%3?'#ffc9df':'#ff829b','#ffeff0',1.18);
      end()
    }
    burst(0,0,t,71)
  }else if(kind==='sea'){
    const side=nonce%2===0?1:-1;
    const d=phase(.06,1.52);
    if(d>0&&d<1){
      const f=4*d*(1-d);
      prop('fish',side*d*166,17-168*f,.78*min(1,d*12,(1-d)*12),side*atan2(340*(2*d-1),150),side<0)
    }
    splash(0,0,t,.63);splash(side*166,0,t-1.42,.84)
  }else if(kind==='shrine'){
    burst(0,0,age,94,true);
    for(let i=0;i<3;i++){
      const d=clamp((age-i*.43)/3.17);
      const dx=sin(i*2.7+u*2)*77+118*d;
      const dy=-315*d+13*cos(t*4);
      magic(dx,dy,.56*min(1,d*7,(1-d)*5),i)
    }
  }else if(kind==='sky'){
    const colors=[['#ffac4b','#fff7a4','#fff0d6'],['#ff6090','#fff3ff','#ef84f7'],['#6cffff','#eeffff','#5fabff']];
    chrysanthemum(0,0,t,115+seed(nonce)*38,colors[nonce%3],nonce%2)
  }else{
    for(let i=0;i<3;i++)heart((i-1)*23,0,i*.19,.55+i*.15)
  }
  end()
};
