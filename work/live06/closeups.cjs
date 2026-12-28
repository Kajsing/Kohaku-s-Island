// Additional observations have no effect on the earlier grades.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
process.chdir(path.join(__dirname,'..'));
const dir='live06/detail/show/';
const read=f=>JSON.parse(fs.readFileSync(dir+f+'.json','utf8').replace(/^\uFEFF/,''));
const reel=read('program'),master=require('./program.json'),clips=[];
assert.equal(reel.sha,master.sha);
assert.equal(reel.fps,30);assert.equal(reel.seconds,reel.total/30);
for(const who of ['first','second']){
  console.log(execFileSync(process.execPath,['live06/detail/detail.cjs','check','show',who],{windowsHide:true,encoding:'utf8'}).trim())
}
const seen=new Set(),roles=['art','motion','audience','long'];
for(const c of reel.clips){
  const seg=master.segments.find(s=>!s.route&&s.n===c.n);
  assert(!seen.has(c.n));seen.add(c.n);
  assert.equal(seg.title,c.title);
  assert.equal(seg.first+c.start*30,c.first);
  const notes=roles.map((role,j)=>{
    const dir=(j<2?'first':'second')+'/'+role+'/';
    const item=read(dir+String(c.k).padStart(2,'0'));
    assert.equal(item.n,c.n);assert.equal(item.k,c.k);
    assert(typeof item.at==='number'&&item.at>=c.start&&item.at<c.start+c.seconds);
    assert(item.opinion.length>20&&!('grade' in item));
    return {at:item.at,opinion:item.opinion}
  });
  clips.push({n:c.n,start:c.start,end:c.start+c.seconds,notes})
}
fs.writeFileSync('live06/closeups.json',JSON.stringify({sha:reel.sha,seconds:reel.seconds,clips},null,2));
console.log('PASS',clips.length,'clips /',clips.length*4,'observations /',reel.seconds,'s');

