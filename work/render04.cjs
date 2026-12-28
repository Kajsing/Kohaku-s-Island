const cp=require('node:child_process'),fs=require('node:fs'),path=require('node:path');
process.chdir(__dirname);
const opts={windowsHide:true,stdio:'inherit'};
const call=(app,params)=>{let r=cp.spawnSync(app,params,opts);if(r.status)throw Error(app+' '+r.status)};
const parts=4;
const all=Array.from({length:parts},(_,i)=>new Promise((resolve,reject)=>{
  let w=cp.spawn(process.execPath,['movie04.cjs','render','1920',i,parts],opts);w.on('close',code=>code===0?resolve():reject(new Error('worker '+i+' '+code)))
}));
Promise.all(all).then(()=>{
 fs.writeFileSync('test/films04.txt',all.map((_,i)=>"file 'movie-hd-04p"+i+".mp4'").join('\n')+'\n');
 call('ffmpeg',['-hide_banner','-y','-loglevel','error','-f','concat','-safe','1','-i','test/films04.txt','-c','copy','test/movie-hd-04.mp4']);
 call(process.execPath,['mix04.cjs','mux']);
 call('ffmpeg',['-hide_banner','-loglevel','error','-xerror','-i','test/Raeveoen-hd-04.mp4','-f','null','-']);
 call('ffprobe',['-v','error','-show_entries','stream=duration,nb_frames,width,height,codec_name','-of','compact','test/Raeveoen-hd-04.mp4']);
 fs.copyFileSync('test/Raeveoen-hd-04.mp4','../outputs/Raeveoen-04/Raeveoen.mp4');
 console.log('Film saved')
}).catch(e=>{console.error(e.message.slice(0,200));process.exitCode=1})
