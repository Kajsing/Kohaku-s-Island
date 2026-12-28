// Event schedule only, use the actual sources embedded in the delivery.
const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync(process.argv[2]||'../outputs/Raeveoen.html','utf8');
const src=html.slice(html.indexOf('/* A reel of little pantomimes.'),html.indexOf('</script>'));
function slice(a,b){const l=src.indexOf(a),r=src.indexOf(b,l+1);assert(l>=0&&r>l,a+' to '+b);return src.slice(l,r)}
const story=slice('/* A reel of little pantomimes.','/* No external requests.');
new Function(story)();
const defs=[
"const saver=true,studio=false,sfx={stop(){}},capture=()=>{},identify=()=>{},performance={now:()=>1};",
slice('const clamp=x=>Math.max(0,Math.min(1,x)),ease=','const modes='),
slice('const N=reel.length','const canvas='),
slice('let mode=0,scene=', 'if(saver)document.body'),
slice('function light(time,num=0)','function liveLight(now)'),
slice('function select(i,auto=false,now=', 'function tick(now)'),
'return {current, advance(){const secs=allScenes[current()].seconds;clock+=secs;autoCut(1000*clock);return secs}};'
].join('\n');
const factory=new Function(defs);
let n=0,nb=0,secs=0,groups=0,bst=0;
for(let h=0;h<50;h++){
 const deck=factory(),st=new Set(),br=new Set();let last=-1,row=0,total=0;
 while(total<86400){
  const cur=deck.current();assert(Number.isInteger(cur)&&cur>=0&&cur<21);
  if(cur<15){
    assert.notEqual(cur,last);assert(!st.has(cur));st.add(cur);last=cur;
    row++;assert(row<=2);n++;
    if(st.size===15){st.clear();groups++}
  }else{
    nb++;assert(row>=1&&row<=2);row=0;
    assert(!br.has(cur));br.add(cur);
    if(br.size===6){br.clear();bst++}
  }
  total+=deck.advance()
 }
 secs+=total
}
console.log('PASS schedule only. Hours',Math.floor(secs/3600),'Anecdotes',n,'interludes',nb,'full groups',groups,'full interlude groups',bst)
