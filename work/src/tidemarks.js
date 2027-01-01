// The shore is always in the same 1920 × 1080 coordinates, even in panorama.
// Each small returning prop has a different rhythm. Only an actual tap wakes it.
(()=>{
'use strict';
const {sin,cos,PI,min,max}=Math;
const smooth=t=>(t=min(1,max(0,t)),t*t*(3-2*t));
const pulse=(a,len,fade)=>smooth(a/fade)*smooth((len-a)/fade);
function drift(loop,offset=0){
  const rustle=pulse(loop-20,34,6),peek=pulse(loop-4,9,1.1)+rustle+pulse(loop-66,6,1);
  return {x:582-offset+63*rustle+sin(.9*loop)*2*peek,y:862-9*rustle+sin(7*loop)*.86*peek,peek}
}
function positions(w,id,trip,unit,age=0){
  if(!w)return [];
  const n=trip?0:id+1, props=[];
  const span=min(.56,unit);
  // Hidden behind the sand during some high tides, then to the right of her tracks.
  if(w.shell>=0&&![37,40,41].includes(n)){
    // Both repeat visits can pick the listening pose. Keep its landing spot
    // still while she kneels, then let the hermit resume his own clock.
    const visit=n-118;
    const listen=(visit===0||visit===1)&&(w.rituals&(4<<visit))&&
      (Math.floor(((w.sec??0)-age+.1)/19)+max(0,w.nestDays||0)+1+4*visit)%10===8;
    const settle=listen?pulse(age,10.38,1.52):0;
    const lift=listen?pulse(age-2.21,5.62,1.34):0;
    let {x,y,peek}=drift((w.shell+12)%99,n===10?69*pulse(age-5.8,12.86,2.1):0);
    if(listen&&age<12.83){
      const start=drift((w.shell-age+12)%99),still=1-smooth((age-9.91)/2.92);
      x+=(start.x-x)*still;y+=(start.y-y)*still;
      peek+=(start.peek-peek)*still
    }
    const photo=n===118&&Math.floor(((w.sec??0)-age+.1)/19+Math.max(0,w.nestDays||0)+1)%10===7?pulse(age-9.83,6.17,.77):0;
    const shelter=n===10?pulse(age-6,11.06,1.64):photo;
    const hide=((1-smooth(w.shell/2.5))*.15+smooth(w.shell/25)*smooth((w.tide-.69)/.29))*(1-max(shelter,settle));
    // Submerge at high tide. Story handoffs and a listening hand keep it on shore.
    const water=smooth(w.shell/25)*smooth((w.tide-.69)/.29)*(1-max(shelter,settle));
    const q=trip?smooth(trip.age/trip.seconds):0;
    const arriving=n===36?.39*smooth((age-16.5)/7.5):trip?.story===36?.39*(1-q):0;
    const towards=arriving+(trip&&id===36?q:0);
    const home=trip?.story===37?1-q:0;
    const free=1-smooth(max(home,towards)/.19);
    const swim=smooth(water/.83)*free,under=smooth((water-.54)/.29)*free;
    x+=94*swim;y+=84*swim-4*Math.abs(sin(29*swim));
    const target=1302-unit*(260+53*smooth((unit-.45)/.55)),step=sin(PI*towards);
    x+=(target-x)*towards+(663+254*unit-x)*home;
    y+=(832-y)*towards-5*step*Math.abs(sin(53*towards));
    const trail=trip?.story===36||n===36?towards:0;
    if(hide<.99||home||towards||listen)props.push({kind:'shell',x,y,trail,under,swim,opacity:1-(hide-water)*free,s:span,peek:max(peek,shelter,step,swim),...(listen?{settle,lift}:{}),rx:104,ry:118})
  }
  if(w.boat>=0&&![40,42,43,46,60].includes(n)){
    const water=smooth((w.tide-.17)/.7);
    const v=pulse((w.boat+34)%123-64,34,12)*water;
    const rest=n===8?pulse(age-1.42,21.24,2.51):n===21?pulse(age-5.8,12.41,3.98):0;
    const nudge=n===8?pulse(age-4.72,4.27,1.1):0;
    const y=894+45*v+3*water*sin(w.sec*2.7)+rest*96+6*nudge*sin(5*age),x=1080-123*v+9*water*cos(w.sec*1.14)+rest*(n===21?558:291)+nudge*41;
    props.push({kind:'boat',x,y,nudge,opacity:.83+.17*water,s:span*(1-.12*v),water,rx:125,ry:107})
  }
  if(w.glow>=0&&![31,44,45,60].includes(n)){
    const tide=smooth((w.tide-.18)/.7);
    props.push({kind:'glow',x:1504+8*tide*sin(.56*w.sec),y:850+12*tide,opacity:1-.73*tide,s:span,rx:89,ry:92})
  }
  return props
}
function hit(o,x,y){
  for(const p of positions(o.world,o.no,o.trip,o.actorScale,o.age)){
    if(p.lift||p.opacity<.17||p.under>.89)continue;
    const w=max(35,p.s*p.rx+8),h=max(25,p.s*p.ry*.58+9);
    if(((x-p.x)/w)**2+((y-p.y+.43*p.s*p.ry)/h)**2<=1)return p.kind
  }
  return null
}
function paint(c,t,o,id,age=0){
  const w=o.world;
  if(!w||!globalThis.strandpost)return;
  for(const p of positions(w,id,o.trip,o.actorScale,age)){
    if(p.lift)continue;
    const {x,y,s,kind}=p;
    const a=o.touch?.[kind],awake=a!==undefined&&a>=0&&a<5.4;
    const free=1-(p.settle||0),h=awake?pulse(a,5.4,.75)*free:0;
    if(p.trail)for(let j=0;j<20;j++){
      const d=(j+.45)/20;
      if(d>p.trail)continue;
      c.save();c.globalAlpha*=.54*smooth((p.trail-d)/.064);c.fillStyle='#885552';
      c.beginPath();c.ellipse(611+(x-611)*d/p.trail,861-28*d+5*(j%2),6.1,2.1,j%2?.24:-.24,0,2*PI);c.fill();c.restore()
    }
    c.save();c.translate(x,y);c.scale(s,s);c.lineCap='round';c.lineJoin='round';
    c.globalAlpha*=p.opacity;
    function ellipse(u,v,rx,ry,col,alpha,stroke=0,rot=0){
      c.save();c.globalAlpha*=min(1,max(0,alpha));
      c.beginPath();c.ellipse(u,v,rx,ry,rot,0,PI*2);
      if(stroke){c.lineWidth=stroke;c.strokeStyle=col;c.stroke()}
      else{c.fillStyle=col;c.fill()}
      c.restore()
    }
    if(kind==='shell'){
      const walk=awake?(smooth((a-.34)/1.22)-smooth((a-2.85)/1.9))*free:0;
      const step=awake?(pulse(a-.31,1.27,.25)+pulse(a-2.83,1.93,.36))*free:0;
      for(let j=0;j<12;j++){
        const f=(j+1)/13;
        if(walk>f)ellipse(f*206,-17*sin(f*PI)+8*(j%2),6.4,3.8,'#86343c',.4*h,0,(j%2?1:-1)*.44);
      }
      c.translate(209*walk,-14*sin(walk*PI)-6*step*Math.abs(sin(13*t)));
      c.rotate(.05*step*sin(13*t)+.18*h*sin(5*t)*(1-step));
      if(p.swim){
        ellipse(0,0,107+22*p.swim,23,'#deffff',.76*smooth((p.swim-.38)*2)*(1-p.under),4);
        c.save();c.beginPath();c.rect(-505,-340,1010,408-199*p.under);c.clip();
        strandpost.shell(c,0,0,1,t,max(p.peek,h));c.restore()
      }else strandpost.shell(c,0,0,1,t,max(p.peek,h))
    }else if(kind==='boat'){
      const u=awake?a/5.4:0;
      const dx=172*sin(u*2*PI)*h,dy=168*sin(u*PI)**2;
      if(awake)for(let j=0;j<16;j++){
        const v=max(0,u-j*.014),q=pulse(v,1,.14);
        ellipse(172*sin(v*2*PI)*q,168*sin(v*PI)**2+2,43+j*7.8,5+1.6*j,'#ccffff',.28*q*h,2.4)
      }
      c.translate(dx,dy);c.rotate(.1*p.water*sin(2*t)+.17*h*sin(4*t)+.18*p.nudge*sin(4*age));
      ellipse(1,3,121,10,'#fff8cd',.34*max(h,p.water));
      strandpost.boat(c,0,0,1,t)
    }else{
      const strong=max(h,o.night);
      if(awake){
       for(let j=0;j<4;j++){
         const v=(a-j*.57)/3.3;
         if(v<=0||v>=1)continue;
         ellipse(-149*v,62*v,77+458*v,12+101*v,'#cafffc',.61*sin(v*PI)**1.4,3.7,-.12)
       }
       for(let j=0;j<44;j++){
         const v=(a-1.42*(.5+.5*cos(j*432.2)))/3.83;
         if(v<=0||v>=1)continue;
         const z=sin(v*PI),dx=cos(17.4*j)*480*v-140*v,dy=sin(17.4*j)*148*v+91*v-41*z;
         ellipse(dx,dy,13*z,9*z,'#02deff',.33*h);
         ellipse(dx,dy,4.7*z,4.7*z,j%4?'#d9fff6':'#fff79a',h)
       }
      }
      c.globalAlpha*=.57+.43*strong;
      c.translate(0,-29);c.rotate(.34*h*sin(4*t));c.translate(0,29);
      strandpost.glow(c,0,0,1,t)
    }
    c.restore()
  }
}
globalThis.Strandspor={positions,hit,paint};
})();
