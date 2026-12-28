require('./common.cjs')(async({p,c,init,key,click,wait,snap,size,state,raw,importBook})=>{
 const old=await raw();const imported={...old,birth:Date.now()-86400000*8,seconds:104,stories:4,boat:55,letterAt:Date.now()-86400000*7,shell:22,glow:73,next:0};
 await importBook(imported);
 await p.evaluate(()=>{const original=Strandspor.paint;Strandspor.paint=(c,t,o,id)=>{window.positions=Strandspor.positions(o.world,id,o.trip,o.actorScale);window.touched=Object.keys(o.touch||{});original(c,t,o,id)}});
 await key('1');await wait(300);await p.mouse.move(7,7);await wait(300);
 for(const [w,h] of [[1280,720],[1280,640],[1280,625],[1220,600],[1100,540],[1024,550],[1024,600],[1100,600],[1366,668],[1440,720],[1600,800],[1920,960],[1920,1080],[2048,1000],[3440,1440],[5120,1440],[320,520],[360,720]]) {
 await size(w,h);await p.mouse.move(10,h/3);await wait(150);
 const result=await p.evaluate(()=>{
 const c=document.querySelector('#stage'),r=c.getBoundingClientRect(),wide=c.width/c.height>2.04;
 const scale=wide?Math.max(c.width/2172,c.height/611):c.width/1920;
 const k=scale*(wide?.565625:1),top=wide?(c.height-724*scale)/2+65*scale:0;
 const f=Math.min(r.width/c.width,r.height/c.height);
 const bar=document.querySelector('#ui').getBoundingClientRect();
 return positions.map(p=>{
 const x=r.left+r.width/2+(p.x-960)*k*f,y=r.top+r.height/2+(top+(p.y-.45*p.s*p.ry)*k-c.height/2)*f;
 return {kind:p.kind,x:Math.round(x),y:Math.round(y),hit:document.elementFromPoint(x,y)?.id,overlap:Math.round(y-bar.top)}
 });
 });
 console.log(w,h,JSON.stringify(result));if(w===1220||w===1280&&h===720)await snap('obstruct'+w);
 }
 await size(1220,600);await key('1');await wait(500);await snap('overboat')
}).catch(console.error)
