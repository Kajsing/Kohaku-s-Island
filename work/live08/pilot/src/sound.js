/* No external requests. The six transients in the embedded Sound recording
   are scheduled against the same act clock as the animation. */
(() => {
  const sounds={
    magic:[0,2.77,.68],pop:[2.98,.93,.9],splash:[9.02,1.92,1.23],
    hop:[12,.94,.87],bell:[14.97,1.8,.97],drop:[20.99,1.97,1.1]
  };
  const cues=[
    [[.06,'magic'],[5.32,'hop'],[11.57,'bell'],[13.13,'pop'],[16.96,'bell']],
    [[3.31,'splash'],[7.64,'drop'],[8.26,'splash'],[10.84,'drop'],[15.79,'pop'],[20.67,'bell']],
    [[1.82,'magic'],[4.04,'pop'],[6.39,'hop'],[8.8,'hop'],[16.01,'hop'],[17.05,'hop'],[18.4,'pop']],
    [[.82,'bell'],[8.38,'bell'],[11.15,'magic']],
    [[1.07,'magic'],[4.59,'bell'],[18.55,'magic']],
    [[1.92,'magic'],[4.42,'hop'],[8.22,'pop'],[10.3,'pop'],[12.41,'hop'],[17.11,'pop']],
    [[3.57,'bell'],[12.1,'bell'],[14.34,'drop'],[20.84,'bell']],
    [[1.32,'bell'],[4.61,'splash'],[5.54,'hop'],[6.66,'drop'],[12.78,'splash'],[17.31,'splash'],[21.62,'drop']],
    [[1.02,'magic'],[6.98,'pop'],[13.86,'pop'],[14.28,'pop']],
    [[3.84,'pop'],[7.48,'pop'],[13.75,'magic']],
    [[3.13,'pop'],[7.86,'bell'],[14.15,'hop'],[14.82,'pop'],[20.63,'pop'],[23.78,'magic']],
    [[.81,'pop'],[6.72,'hop'],[10.6,'pop'],[17.93,'drop'],[20.43,'bell']],
    [[1.48,'magic'],[6.46,'bell'],[13.18,'bell'],[18.03,'magic']],
    [[1.6,'magic'],[3.71,'pop'],[14.13,'hop'],[17.21,'magic']],
    [[1.98,'bell'],[7.22,'hop'],[22.09,'pop'],[27.6,'magic']]
  ];
  for(const entry of reel)if(entry.cues)cues[entry.id]=entry.cues;
  let engine,track,task,master,sources=new Set();
  function enable(data){
    if(!window.AudioContext)return;
    if(!engine){
      engine=new AudioContext();
      master=engine.createGain();master.gain.value=.8;master.connect(engine.destination);
      const raw=atob(data.split(',')[1]),bytes=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
      task=engine.decodeAudioData(bytes.buffer).then(v=>track=v).catch(()=>{});
    }
    if(engine.state==='suspended')engine.resume().catch(()=>{});
  }
  function stop(){
    for(const node of sources)node.stop();sources.clear()
  }
  function tick(act,a,b){
    if(!engine||!track)return;
    for(const [second,name] of cues[act]||[]){
      if(a>second||b<=second)continue;
      const [start,len,vol]=sounds[name];
      const voice=engine.createBufferSource(),gain=engine.createGain(),now=engine.currentTime;
      gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(vol,now+.008);
      gain.gain.setValueAtTime(vol,now+len-.133);gain.gain.linearRampToValueAtTime(0,now+len-.003);
      voice.buffer=track;voice.connect(gain);gain.connect(master);
      sources.add(voice);voice.onended=()=>{sources.delete(voice);voice.disconnect();gain.disconnect()};
      voice.start(now,start,len)
    }
  }
  globalThis.sfx={enable,tick,stop,sounds,cues};
})();
