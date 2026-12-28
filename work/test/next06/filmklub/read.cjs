const fs=require('node:fs')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
const {chromium}=require('playwright-core')
const root=__dirname
for(const n of ['TEMP','TMP']) process.env[n]=root
const executablePath='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const out=(file,data)=>fs.writeFileSync(path.join(root,file+'.json'),JSON.stringify(data,null,2))
async function run(){
    const ctx=await chromium.launchPersistentContext(path.join(root,'offline-profile'),{
        executablePath,headless:true,offline:true,serviceWorkers:'block',viewport:{width:960,height:540},
        args:['--no-first-run','--disable-sync','--disable-background-networking','--disable-component-update','--host-resolver-rules=MAP * ~NOTFOUND','--no-proxy-server','--mute-audio']
    })
    try {
        const page=ctx.pages()[0]||await ctx.newPage()
        const log=[]
        page.on('pageerror',e=>log.push(String(e)))
        page.on('request',req=>log.push(req.url()))
        await page.goto(pathToFileURL(path.join(root,'index.html')).href,{waitUntil:'domcontentloaded'})
        await page.waitForFunction(()=>v.readyState>=3||v.error,null,{timeout:30000,polling:150})
        const first=await page.evaluate(()=>({state:check(),browser:navigator.userAgent}))
        console.log(first)
        out('initial',first)
        if(first.state.error||first.state.t!==0||first.state.visibility!=='visible') throw Error(JSON.stringify(first))
        await page.evaluate(()=>v.play())
        const stopAt=Date.now()+1000*(first.state.duration+60)
        for(;;){
            const s=await page.evaluate(()=>check())
            out('progress',s)
            console.log(s.wallUTC,s.t,s.elapsed,s.frames,s.dropped,s.events.map(e=>e.type).join(','))
            if(s.error||s.ended||Date.now()>stopAt){
                out('end',{...s,log})
                console.log(s)
                if(!s.ended||s.error)process.exitCode=2
                break
            }
            await page.waitForTimeout(Math.min(60000,Math.max(500,(s.duration-s.t)*1000+300)))
        }
    } finally {await ctx.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
