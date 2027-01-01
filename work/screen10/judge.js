async (role,cut)=>{
 if(!['art','motion','personality','audience','world','long','story','newcomer','trial'].includes(role)||!['cutA','cutB','sandbox'].includes(cut))throw Error('Check role and cut');
 const folder='work/screen10/'+cut+'/';
 const notes=folder+'notes/'+role+'/';
 const r=await tools.exec_command({cmd:"[void][System.IO.Directory]::CreateDirectory((Join-Path $PWD '"+notes+"'));(Resolve-Path -LiteralPath '"+folder+"').ProviderPath"});
 if(r.exit_code)throw Error(r.output);
 const root=r.output.trim().replaceAll('\\','/')+'/';
 store('screening',{role,cut,notes,root});
 const watch=async n=>{
  const {role,cut,root}=load('screening');
  if(!Number.isInteger(n)||n<0||n>153)throw Error('Chapter number expected');
  if(load('completed')?.n===n)store('completed',null);
  store('views'+n,[]);
  let result=await tools.exec_command({cmd:'node ./work/screen10/replay.cjs '+cut+' '+role+' '+n+' --manifest',yield_time_ms:9500});
  let init=result.output;
  while(result.session_id&&!init.includes('\n')){
    result=await tools.write_stdin({session_id:result.session_id,chars:'',yield_time_ms:3000});init+=result.output
  }
  if(result.exit_code)throw Error('Replay failed '+init.slice(-360));
  store('stream',{n,session:result.session_id||0,queue:JSON.parse(init.trim())});
  await eval(load('more'))()
 };
 const more=async()=>{
  const {role,cut,root}=load('screening');
  const st=load('stream');
  if(!st)throw Error('No current chapter. Check load("completed").');
  const {n,queue}=st;
  if(n==='tour'){
    for(const name of queue.splice(0,3)){
      const pic=await tools.view_image({path:root+'tour/'+name+'.jpg'});
      text(name);image(pic.image_url);
      store('tourViews',[...load('tourViews'),[name,Date.now()]])
    }
    store('stream',queue.length?st:null);
    text(queue.length?'Continue with more.':'Eight pictures done. Play the trailer with watch(0).');
    return
  }
  // Only metadata is available up front. The actual links are gated by
  // decoded frame order and wall time inside the live replay process.
  const block=queue.splice(0,2);
  const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  const delay=block.at(-1).sent-Date.now()+80;
  if(delay>0)await pause(delay);
  const images=await Promise.all(block.map(async row=>{
    let lastError;
    for(let i=0;i<20;i++){
      try{
        const data=await tools.view_image({path:root+'runs/'+role+'/'+n+'/'+row.dir+'/'+row.file});
        if(data.image_url)return data
      }catch(err){lastError=String(err)}
      await pause(250)
    }
    throw Error('Replay failed on '+row.file+' '+lastError)
  }));
  for(let i=0;i<images.length;i++){
    const {file,local,count,walk,dir,sent}=block[i];
    text(n+' '+file+' '+(walk?'walk':'scene')+' '+(local/30).toFixed(2)+'s +'+count+' frames');
    image(images[i].image_url);
    store('views'+n,[...load('views'+n),[file,Date.now(),dir,sent,walk?0:local+count]])
  }
  if(queue.length){
    store('stream',st);text('Continue '+n+' with more.');return
  }
  while(st.session){
    const r=await tools.write_stdin({session_id:st.session,chars:'',yield_time_ms:5000});
    if(r.exit_code)throw Error('Incomplete '+n+' '+r.output.slice(-250));
    st.session=r.session_id
  }
  store('stream',null);
  const duration=Math.max(...load('views'+n).map(row=>row[4]))/30;
  store('completed',{n,duration});
  text('End of '+n+' ('+duration+'s excluding walk). Record your own verdict.')
 };
 const save=async(name,data)=>{
  const {notes}=load('screening');
  if(!/^(\d+|tour|overall)$/.test(name))throw Error(name);
  if(name==='tour')data.trailer=load('views0')?.map(([file,opened,run])=>[file,opened,run]);
  const payload=JSON.stringify(data);
  const resp=await tools.exec_command({cmd:"Set-Content -Encoding utf8 -LiteralPath './"+notes+name+".json' -Value @'\n"+payload+"\n'@"});
  if(resp.exit_code)throw Error(resp.output);
  text('Saved '+name)
 };
 const rate=async(n,at,grade,opinion)=>{
  const done=load('completed');
  if(!done||done.n!==n||!Number.isFinite(at)||at<0||at>=done.duration)throw Error('Check timestamp. Last completed '+JSON.stringify(done));
  if(!['favorite','works','adjust'].includes(grade)||opinion.length<12)throw Error('Use favorite, works or adjust with a specific observation');
  const views=load('views'+n).map(([file,opened,run])=>[file,opened,run]);
  await eval(load('save'))(String(n),{n,at,grade,opinion,views});
  store('lastRated',n)
 };
 const tour=async()=>{
  const {root}=load('screening');
  const shots=['website','mobile','start','settings','gallery','book','wide','native'];
  store('tourViews',[]);
  store('stream',{n:'tour',queue:shots});
  await eval(load('more'))()
 };
 store('more',more.toString());
 store('watch',watch.toString());store('rate',rate.toString());store('save',save.toString());store('tour',tour.toString());
 text('Ready '+role+' '+cut)
}