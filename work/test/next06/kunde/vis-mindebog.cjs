const fs = require('node:fs');
const t0 = Date.now();
const timer = setInterval(()=>{
    let lines; try {
      lines = fs.readFileSync('kunde.jsonl','utf8').trim().split(/\r?\n/).map(x=>JSON.parse(x));
    } catch { return; }
    const records = lines.filter(i=>i.type==='visible');
    if (!records.length) return;
    const current = records.at(-1).info;
    const stories = [...new Set(records.map(i=>i.info.text.split('\n')[1]).filter(x=>x && x!=='På tur med Kani'))];
    if (Date.now()-t0 > 210000 || current.elapsed > 212 || lines.some(i=>i.type==='step'||i.type==='tourDone')) clearInterval(timer);
    else if (current.elapsed >= 152 && stories.length>=7) {
      console.log('Efter sjette historie',current,stories);
      fs.appendFileSync('trin.txt','stopTour\nkey h\nwait 500\nshot bog\nread\nsnap\n');
      clearInterval(timer);
    }
}, 500);
