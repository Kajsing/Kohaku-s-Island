// Runs in a private frame for this edition, sharing only the decoded artwork.
const allScenes=reel.concat(moments),clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>(x=clamp(x),x*x*(3-2*x));
const current=()=>id,touches={},visits=[],actorPercent=30,version=0,previous=null,autoStart=true,settings={season:'auto'};
let mode=0,trip=null,entry=null,id=0,elapsed=0,clock=0,selected=-1000000,world,stages,ctx,layer,snapshot;
const worldNow=()=>world;
const canvas=()=>document.createElement('canvas');
globalThis.projector=(screen,images)=>{
 stages=images;
 const fg=canvas();
 snapshot=canvas();
 ctx=screen.getContext('2d',{alpha:false});
 layer=fg.getContext('2d');
 function show(s,f){
    const wall=s.wall+f*1000/30;
    world=IslandLife.sample(s.book,s.book.seconds+f/30,wall,null,s.sky);
    Object.assign(world,IslandYear.at(world,new Date(...s.calendar).getTime()+f*1000/30,s.season));
    entry=s.entry;trip=s.route;id=s.id;mode=s.mode;
    clock=(s.first+f)/30;elapsed=trip?0:f/30;
    if(trip)trip.age=f/30;
    paint(clock*1000)
 }
 let last=null;
 return (s,f,prior)=>{
   const width=s.wide?2160:1280;
   if(screen.width!==width||screen.height!==720||fg.width!==width)for(const el of [screen,snapshot,fg]){el.width=width;el.height=720}
   if(last!==s){
     selected=-1000000;
     if(prior&&s.entry&&s.first){
       show(prior,prior.frames-1);
       snapshot.getContext('2d').drawImage(screen,0,0);
       selected=s.first*1000/30
     }
     last=s
   }
   show(s,f)
 }
}
