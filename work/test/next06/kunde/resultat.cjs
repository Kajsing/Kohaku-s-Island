const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const lines = fs.readFileSync('kunde.jsonl','utf8').trim().split(/\r?\n/).map(x=>JSON.parse(x));
const result={films:[], screenshots:0, edgeRuns:[], transfers:[], errors:[], notes:[], net:[]};
let last;
for (const item of lines){
  const {type,info}=item;
  if (type==='visible' || type==='start'){
    const title = info.text.split('\n')[1];
    if (title && title!==last) {
      result.films.push({firstObserved:info.elapsed,title});
      last = title;
    }
  } else if (type==='screenshot') result.screenshots++;
  else if (type==='openEdge') result.edgeRuns.push({version:info.version,at:item.at});
  else if (type==='saved') {
    const data=fs.readFileSync(info.filename);
    const meta={file:info.filename,sha256:crypto.createHash('sha256').update(data).digest('hex'),size:data.length};
    if (path.extname(info.filename).toLowerCase()==='.png') {
      meta.validHeader = data.slice(0,8).toString('hex')==='89504e470d0a1a0a';
      meta.width=data.readUInt32BE(16);
      meta.height=data.readUInt32BE(20);
    } else if (path.extname(info.filename).toLowerCase()==='.json') {
      meta.keys = Object.keys(JSON.parse(data.toString('utf8')));
    }
    result.transfers.push(meta);
  }
  else if (['error','requestfailed','stepError','fatal','warning'].includes(type)) result.errors.push(item);
  else if (['status','book'].includes(type)) result.notes.push({at:item.at,...info});
  else if (type==='request') result.net.push(info);
}
console.log(JSON.stringify(result,null,2));
