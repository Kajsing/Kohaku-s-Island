// A little postcard to loop while the film is closed.
act('Et vink fra øen',8,()=>{
  const arc=TAU*t/8;
  const motion=11.6+1.17*sin(arc)+.55*sin(2*arc-.31);
  u=motion;
  const flight=ease(1.48,2.77),pop=arch(2.72,3.54);
  const W=gate(3.91,6.42,.51);
  const k=sin(9*t);
  const A=arm([0,'spell'],[.89,'spell'],[1.32,'tea'],[1.78,'throw'],[2.26,'point'],[2.98,'point'],[3.46,'hang'],[6.1,'hang'],[7.06,'spell'],[8,'spell']);
  const p=girl({
    near:'hip',lead:mixArm(A,[1.32,2.77+.13*k,2.86+.46*k,'open'],W),
    lookX:.41*gate(.9,4.07)-.36*W,lookY:.78*gate(1.91,4.23)-.26*W,
    tilt:.097*cos(arc*3)+.21*gate(2,3.53,.52)-.24*W,lean:-.1*arch(.85,1.63)+.32*arch(1.53,3.14)-.052*W,
    bend:12*arch(1.14,1.62)+17*arch(2.15,3.36),
    mood:pick([0,'happy'],[.55,'wink'],[1.04,'happy'],[1.69,'curious'],[2.78,'surprised'],[3.31,'laugh'],[4.28,'happy'],[5.59,'wink'],[6.05,'happy'],[6.45,'smug'],[7.73,'happy'])
  },910);
  const cx=1263,cy=H-62*pop;
  const scale=1.46;
  crab({lift:gate(2.21,3.97),wave:gate(4.29,6.95),dance:gate(3.1,5.75),mood:pick([0,'happy'],[1.1,'surprised'],[2.49,'sleep'],[2.95,'happy'])},cx,cy,scale);
  const x=lerp(p.lead[0]+16,cx,flight),y=lerp(p.lead[1]-74+7*sin(arc*3),H-156,flight)-196*arch(1.48,2.77);
  if(t<2.8)magic(x,y,1-.66*flight-.34*ease(2.68,2.75),0);
  if(t>6.56){const r=ease(6.89,7.53);t-=8;magic(p.lead[0]+16,p.lead[1]-74+7*sin(arc*3),r,0);t+=8;}
  burst(cx,H-140,t-2.70,168,true);burst(p.lead[0]+16,p.lead[1]-75,t-6.92,91,true);
  heart(cx-20,H-222,2.79,1.13);heart(cx+46,H-191,3.14,.73);heart(cx-87,H-190,3.62,.65);
  heart(p.head[0]+121,p.head[1]-60,4.38,.85);
},.79);

