const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'').trim()
const meta=JSON.parse(read('ffprobe.json'))
const disposition=JSON.parse(read('disposition.json'))
const {chapters}=meta
const ms=ts=> {
    const [h,m,s,f]=ts.split(/[:,]/).map(Number)
    return h*3600000+m*60000+s*1000+f
}
const report={
    chapters:chapters.length,
    chapterErrors:chapters.filter((ch,i)=>ch.end<=ch.start || ch.start!==(chapters[i-1]?.end??0)||!ch.tags.title||!ch.tags.title.startsWith(String(i+1).padStart(2,'0'))),
    chapterEnd:chapters.at(-1).end,
    filmEnd:Math.round(1000*meta.format.duration),
    tracks:[]
}
for(const s of meta.streams.filter(t=>t.codec_type==='subtitle')){
    const cues=read('track'+s.index+'.srt').split(/\r?\n\r?\n/).map(block=>{
        const [id,ts,...lines]=block.split(/\r?\n/)
        const [start,end]=ts.split(' --> ').map(ms)
        const text=lines.join(' ')
        const chapter=chapters.find(ch=>start>=ch.start&&end<=ch.end)
        return {id:Number(id),ts,text,start,end,duration:end-start,cps:1000*[...text].length/(end-start),longest:Math.max(...lines.map(l=>[...l].length)),numLines:lines.length,chapter:chapter?.id+1}
    })
    const summary={
        name:s.tags.handler_name,
        language:s.tags.language,
        ...disposition.streams.find(t=>t.index===s.index).disposition,
        count:cues.length,
        first:cues[0].start,last:cues.at(-1).end,
        coveredChapters:new Set(cues.map(c=>c.chapter).filter(Boolean)).size,
        bad:cues.filter((c,i)=>!c.text.trim()||c.text.includes('\ufffd') || c.id!==i+1 || c.duration<=0||c.end>report.filmEnd||!c.chapter||c.start<(cues[i-1]?.end??0)),
        maxCharsPerLine:Math.max(...cues.map(c=>c.longest)),
        maxLines:Math.max(...cues.map(c=>c.numLines)),
        minMs:Math.min(...cues.map(c=>c.duration)),
        maxMs:Math.max(...cues.map(c=>c.duration)),
        fastest:cues.reduce((a,b)=>a.cps>b.cps?a:b),
        sample:cues.filter(c=>[26,51].includes(c.chapter)).map(c=>[c.ts,c.text])
    }
    report.tracks.push(summary)
}
fs.writeFileSync('subtitle-review.json',JSON.stringify(report,null,2))
console.log(JSON.stringify(report,null,2))
