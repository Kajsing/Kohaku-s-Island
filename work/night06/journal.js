let tab=0,postal=0,available=0,incoming=null,readThrough=0;
function letterId(){return Math.min(7,worldNow().mailDay)}
function refreshMail(){
  const count=letterId();
  if(count!==available)available=count;
  $('memory').classList.toggle('hasLetter',available>readThrough);
  $('letterCount').textContent=available?String(available):''
}
function turnPage(){
  const empty=!available;
  $('noLetters').hidden=!empty;$('letters').hidden=empty;
  if(empty){Strandkort.envelope($('envelope'));return}
  postal=Math.max(0,Math.min(available-1,postal));
  Strandkort.picture($('postcard'),postal,render,light);
  $('cardIndex').textContent='Kort '+(postal+1)+' af '+available;
  $('older').disabled=postal===0;$('newer').disabled=postal===available-1;
  $('letterHelp').textContent=available===7?'Alle syv kort er kommet frem. Vælg et kort, og gem det i fuld størrelse.':
    'Der kommer et nyt kort hver dag i en uge. Du behøver ikke holde øen åben.';
  readThrough=Math.max(readThrough,postal+1);
  try{storage?.setItem('raeveoen.opened.06',JSON.stringify([logbook.birth,readThrough]))}catch{}
  refreshMail()
}
function openLeaf(i){
  tab=i;
  [...$('bookTabs').children].forEach((el,j)=>{
    el.setAttribute('aria-pressed',String(i===j));$(el.getAttribute('aria-controls')).hidden=i!==j
  });
  $('journal').scrollTop=0;
  if(i===2)turnPage()
}
function saveAs(blob,name){
  if(!blob)return;
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function restored(){
  readThrough=0;
  try{
    const seen=JSON.parse(storage?.getItem('raeveoen.opened.06'));
    if(seen?.[0]===logbook.birth&&Number.isInteger(seen[1]))readThrough=seen[1]
  }catch{}
  refreshMail()
}
function wireBook(){
  restored();
  for(const name of ['shell','boat','glow'])Strandkort.stampCanvas($(name+'Stamp'),name);
  $('older').onclick=()=>{postal--;turnPage()};$('newer').onclick=()=>{postal++;turnPage()};
  $('saveCard').onclick=()=>{const name='Strandpost '+String(postal+1).padStart(2,'0')+' - Kani.png';$('postcard').toBlob(b=>saveAs(b,name),'image/png')};
  $('bookTabs').onclick=e=>{const el=e.target.closest('button[data-tab]');if(el)openLeaf(+el.dataset.tab)};
  $('journal').addEventListener('keydown',e=>{
    if(e.ctrlKey||e.altKey||e.metaKey||e.target.closest('#transfer'))return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      const d=e.key==='ArrowLeft'?-1:1;
      if(e.target.closest('#bookTabs')){openLeaf((tab+3+d)%3);$('bookTabs').children[tab].focus();e.preventDefault()}
      else if(tab===2&&available){postal+=d;turnPage();e.preventDefault()}
    }
  });
  const welcome=$('copyText').textContent;
  function cancel(txt=welcome){
    incoming=null;$('islandFile').value='';$('importChoice').hidden=true;$('copyText').textContent=txt
  }
  $('saveIsland').onclick=()=>saveAs(new Blob([JSON.stringify(logbook)],{type:'application/json'}),'Raeveoen - mine minder.json');
  $('readIsland').onclick=()=>{cancel();$('islandFile').click()};
  $('cancelIsland').onclick=()=>cancel();
  $('islandFile').onchange=async()=>{
    const [file]=$('islandFile').files;if(!file)return;
    try{if(file.size<2048)incoming=IslandLife.decode(await file.text())}catch{}
    if(!incoming){cancel('Filen indeholder ingen gyldig ø. Din egen ø er uændret.');return}
    const count=incoming.stories;
    $('copyText').textContent='Dag '+(1+Math.floor(IslandLife.sample(incoming).ageDays))+' · '+count+(count===1?' historie. ':' historier. ')+
       'Hvis du vælger denne ø, erstatter den din nuværende ø. Gem en kopi først, hvis du vil beholde begge.';
    $('importChoice').hidden=false;$('confirmIsland').focus()
  };
  $('confirmIsland').onclick=()=>{
    if(!incoming)return;
    // The transfer always requires an explicit confirmation, even for an empty island.
    const book=incoming;cancel();
    try{storage?.setItem(IslandLife.key,JSON.stringify(book))}catch{}
    Object.assign(logbook,book);guest=null;touches={};sky=null;version=0;clock=0;
    remember();restored();$('journal').close();
    if(wild)changeReel();select(book.next??firstNew);message(local?'Din ø er flyttet ind':'Øen er åben i dette vindue')
  };
  $('journal').addEventListener('close',()=>{cancel();$('transfer').open=false})
}
