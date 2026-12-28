const fs=require('fs'),{spawnSync}=require('node:child_process');
const meta=JSON.parse(fs.readFileSync('test/movie04.json','utf8')),dur=meta.duration;
const opts=(x)=>({windowsHide:true,stdio:'inherit',...x});
const fx=meta.sfxList;
const chain=['[0:a]asetpts=N/SR/TB,atrim=0:'+dur+',asetpts=PTS-STARTPTS,volume=1[sea]','[1:a]asplit='+fx.length+fx.map((_,i)=>'[v'+i+']').join('')];
fx.forEach(([when,name,start,length,vol],i)=>{
 chain.push('[v'+i+']atrim=start='+start+':duration='+length+',asetpts=PTS-STARTPTS,afade=in:st=0:d=0.01,afade=out:st='+(length-.16).toFixed(4)+':d=.15,volume='+vol+',adelay='+Math.round(when*1000)+':all=1[s'+i+']')
});
chain.push('[sea]'+fx.map((_,i)=>'[s'+i+']').join('')+'amix=inputs='+(fx.length+1)+':duration=first:normalize=0,volume=12.4dB,alimiter=limit=0.86:level=false:latency=1,afade=in:st=0:d=0.29,afade=out:st='+(dur-1.42)+':d=1.42,asetpts=N/SR/TB,apad=whole_len='+Math.round(dur*48000)+',atrim=end_sample='+Math.round(dur*48000)+'[out]');
let filter=chain.join(';').replaceAll(':d=.15',':d=0.15');
fs.writeFileSync('test/sound04.mix',filter);
function ff(parts){let r=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-y',...parts],opts());if(r.status)throw Error('ffmpeg returned '+r.status)}
ff(['-stream_loop','-1','-i','assets/lagoon.mp3','-i','assets/kani.mp3','-filter_complex',filter,'-map','[out]','-c:a','pcm_s16le','test/seaside04.wav']);
if(process.argv[2]==='mux')ff(['-i','test/movie-hd-04.mp4','-i','test/seaside04.wav','-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','-metadata','title=Ræveøen – Kohaku & Kani','-metadata','comment=Uddrag fra den animerede pauseskærm','test/Raeveoen-hd-04.mp4']);
console.log('Mixed',dur,'seconds,',fx.length,'cues.');
