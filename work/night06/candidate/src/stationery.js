// Seven letters from Kani. All artwork comes from the same local performers.
(()=>{
'use strict';
const cards=[
 [42,1,'boat','Kohaku tegnede mig på et brev.','Jeg skrev under med begge kløer.'],
 [43,2,'boat','Der kom svar helt ude fra revet.','Jeg talte otte underskrifter.'],
 [40,1,'shell','En skal overhalede mig i dag.','Jeg lod den vinde. Næsten.'],
 [16,1,'shell','Jeg blev konge i morges.','Min første lov var en lang middagslur.'],
 [39,2,'glow','Vi sad helt stille. Så kom der et lille','pust ved siden af det store.'],
 [44,3,'glow','Nogen tegnede stjerner i sandet.','Sporene passer til mine fødder.'],
 [45,3,'boat','Jeg sendte dig én lille båd.','De andre fulgte bare med.']
];
const pi=Math.PI;
function wave(c,x,y,width,amplitude){
 c.beginPath();c.moveTo(x,y);
 for(let i=0;i<4;i++){const dx=width/4;c.bezierCurveTo(x+(i+.36)*dx,y-amplitude,x+(i+.64)*dx,y+amplitude,x+(i+1)*dx,y)}
 c.stroke()
}
function mount(c,cx,cy,kind,scale=1,angle=0){
 c.save();c.translate(cx,cy);c.rotate(angle);c.scale(scale,scale);
 const theme={boat:['#50889a','#d3f0e2','#f4966c'],shell:['#89456f','#ffd5bf','#ff9376'],glow:['#384575','#80c7d4','#ffcb8c']}[kind];
 const [ink,sky,sun]=theme;
 c.fillStyle='#fffae6';c.fillRect(-97,-77,194,154);
 for(let i=-88;i<=88;i+=16)for(const y of [-77,77]){
   c.beginPath();c.arc(i,y,6,0,2*pi);c.fill()
 }
 for(let i=-68;i<=68;i+=16)for(const x of [-97,97]){
   c.beginPath();c.arc(x,i,6,0,2*pi);c.fill()
 }
 c.lineWidth=2;c.fillStyle=sky;c.fillRect(-88,-68,176,136);
 c.strokeStyle=ink;c.strokeRect(-88,-68,176,136);
 c.save();c.beginPath();c.rect(-85,-65,170,130);c.clip();
 c.fillStyle=sun;c.beginPath();c.arc(42,-30,25,0,pi*2);c.fill();
 c.fillStyle=ink;c.fillRect(-87,6,174,63);
 c.strokeStyle=sky;c.lineWidth=2.2;
 for(let j=0;j<5;j++)wave(c,-92,13+j*13,188,11);
 strandpost[kind](c,0,kind==='glow'?28:32,kind==='shell'?.68:kind==='boat'?.62:1.04,3.8,1);
 c.restore();c.restore()
}
const round=c=>c.lineJoin=c.lineCap='round';
function stampCanvas(canvas,kind){
 const c=canvas.getContext('2d');c.clearRect(0,0,216,180);round(c);mount(c,108,90,kind)
}
function envelope(canvas){
 const c=canvas.getContext('2d');c.clearRect(0,0,360,222);round(c);
 c.save();c.translate(180,113);c.rotate(-.07);
 const fold=(d,color)=>{const a=new Path2D(d);c.fillStyle=color;c.fill(a);c.strokeStyle='#c37c5f';c.lineWidth=2;c.stroke(a)};
 fold('M-144 -84H144V85H-144Z','#f3c49e');
 fold('M-144 85L0 -12L144 85Z','#ffe8bf');
 fold('M-144 -84L-15 13Q0 24 15 13L144 -84Z','#fff2d6');
 mount(c,97,-53,'boat',.47,.15);
 c.fillStyle='#b63946';c.beginPath();c.arc(0,7,28,0,pi*2);c.fill();
 c.fillStyle='#ffe2ae';for(const [x,y,s] of [[-12,-1,5],[0,-5,5],[12,-1,5],[0,13,11]]){
    c.beginPath();c.arc(x,y,s,0,2*pi);c.fill()
 }
 c.restore()
}
function picture(canvas,page,render,light){
 const c=canvas.getContext('2d',{alpha:false}),card=cards[page];
 const [num,tone,mark,a,b]=card;
 const id=num-1,story=reel[id];
 const tmp=document.createElement('canvas'),layer=document.createElement('canvas');
 tmp.width=layer.width=1920;tmp.height=layer.height=1080;
 const age=num===16?14.1:story.still;
 const world=IslandLife.sample(IslandLife.empty(1),122,120001,null,{});
 if(num===39){world.event='whale';world.phase=.44}
 render(tmp.getContext('2d',{alpha:false}),layer.getContext('2d'),id,age,age+9*page,{...light(0,tone),world},0,.36);
 c.save();round(c);
 const paper=c.createLinearGradient(0,0,1600,1050);
 paper.addColorStop(0,'#fff8e4');paper.addColorStop(.6,'#fff1d2');paper.addColorStop(1,'#f9dfa9');
 c.fillStyle=paper;c.fillRect(0,0,1600,1050);
 let seed=2084;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let j=0;j<17000;j++){
   c.fillStyle=j%3?'#7a452a15':'#fffceda8';
   c.fillRect(rand()*1600,rand()*1050,1.3+rand()*1.7,.7+rand()*1.1)
 }
 c.save();c.beginPath();c.rect(8,8,1584,1034);c.clip();
 for(let j=0;j<29;j++){
  c.fillStyle=j%2?'#376984':'#ce5754';
  c.beginPath();c.moveTo(j*60+8,1028);c.lineTo(j*60-7,1044);c.lineTo(j*60+24,1044);c.lineTo(j*60+39,1028);c.fill()
 }
 c.restore();
 const clipX=32,clipY=32;
 c.drawImage(tmp,0,num===43||num===44?224:144,1920,805,clipX,clipY,1536,644);
 c.strokeStyle='#6b423d50';c.lineWidth=2;c.strokeRect(clipX,clipY,1536,644);
 const ink='#392c46';
 c.fillStyle='#ac5343';c.font='700 25px "Segoe UI",sans-serif';
 const no=String(page+1).padStart(2,'0');
 c.fillText('S T R A N D P O S T     /     '+no+'    ·    R Æ V E Ø E N',60,733);
 c.fillStyle=ink;c.font='49px "Segoe Print","Georgia",serif';
 c.fillText(a,56,815,1130);c.fillText(b,56,896,1130);
 c.font='bold 54px "Segoe Script",Georgia,serif';c.fillStyle='#a73f45';c.fillText('Kani',71,985);
 for(const side of [-1,1]){
  c.save();c.translate(262+side*13,953);c.rotate(.66*side);
  const claw=new Path2D('M0 11Q-24 0 -7 -19L-2 -8L6 -23Q23 -5 0 11Z');c.fill(claw);c.restore()
 }
 c.strokeStyle='#9f665746';c.lineWidth=2;c.beginPath();c.moveTo(1216,725);c.lineTo(1216,990);c.stroke();
 mount(c,1448,826,mark,1.02,.054);
 c.save();c.globalAlpha=.81;c.translate(1338,904);c.rotate(-.15);
 c.strokeStyle=c.fillStyle='#394660';c.lineWidth=4;
 for(const r of [78,69]){c.beginPath();c.arc(0,0,r,0,pi*2);c.stroke()}
 c.font='bold 23px Georgia,serif';c.textAlign='center';c.fillText('ØPOST',0,-19);
 c.font='bold 48px Georgia,serif';c.fillText(no,0,33);
 c.lineWidth=3.3;for(let j=0;j<4;j++)wave(c,73,4+j*17,132,11);
 c.restore();c.restore();
 canvas.setAttribute('aria-label','Postkort '+no+' · '+story.name+'. '+a+' '+b+' Kani.');
 tmp.width=layer.width=1
}
globalThis.Strandkort={cards,stampCanvas,envelope,picture}
})();
