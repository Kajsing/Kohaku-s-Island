const fs=require('node:fs'),path=require('node:path');
process.chdir(path.join(__dirname,'..'));
const {prepare,make,tones,src,createCanvas}=require('./panel.cjs');
const file=process.env.CURRENT?'test/traces04.json':'test/panel/track.json';
const jobs=4, fps=30;
if(!process.argv[2]){
 const {fork}=require('node:child_process');const result={};let completed=0;
 for(let i=0;i<jobs;i++){
  const p=fork(__filename,[i+1]);
  p.on('message',({n,points})=>{result[n]=points;console.log(n,points.length);if(++completed===35)fs.writeFileSync(file,JSON.stringify(result))});
  p.on('exit',c=>{if(c)process.exitCode=1});
 }
}else (async()=>{
 const scratch=createCanvas(1,1).getContext('2d');
 for(const {id,number:n,seconds} of reel){
  if(id%jobs+1!==+process.argv[2])continue;
  const points=[];
  for(let f=0;f<seconds*fps;f++){
   const age=f/fps,time=age+id*13,track={};
   playAct(scratch,id,age,time,{wind:.34+.145*Math.sin(time*.87)+.095*Math.sin(time*1.63),track,day:1,sunset:0,night:0,actorScale:.3,panorama:false},0);
   points.push(['girl','crab'].map(role=>track[role]?[track[role].x,track[role].y,track[role].s,track[role].dir].map(x=>Math.round(x*100)/100):null))
  }
  process.send({n,points})
 }
})()
