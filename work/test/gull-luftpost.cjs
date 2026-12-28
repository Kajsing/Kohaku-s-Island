const fs=require('node:fs'),path=require('node:path')
const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url')
;(async()=>{
  const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
  try{
    const page=await browser.newPage({viewport:{width:1600,height:908}})
    await page.goto(pathToFileURL(path.resolve(__dirname,'../assets/day.png')).href)
    for (const name of ['head','kohaku','fox','gull','props','crab']) await page.addScriptTag({path:path.resolve(__dirname,'../src/'+name+'.js')})
    const source=['stories.js','end-stories.js'].map(f=>fs.readFileSync(path.resolve(__dirname,'../src/'+f),'utf8')).join('\n')
    await page.addScriptTag({content:source})
    await page.evaluate(()=>{
      const el=document.createElement('canvas')
      el.width=1600
      el.height=908
      el.style='position:absolute;inset:0;'
      document.body.append(el)
      const c=el.getContext('2d')
      const index=reel.find(r=>r.name==='Luftpost').id
      const times=[3.51,5.1,6.42,7,8.35,9.1,10.05,11.25,12.55,13.27,14.95,15.78,17,18.3,19.5,20.56]
      for(let i=0;i<times.length;i++){
        c.save()
        c.translate(i%4*400,Math.floor(i/4)*227)
        c.scale(400/1920,400/1920)
        c.clip(new Path2D('M0 0 H1920 V1080 H0Z'))
        c.drawImage(document.images[0],0,0,1920,1080)
        playAct(c,index,times[i],times[i]+55.1,{night:0})
        c.restore()
      }
    })
    await page.screenshot({path:path.resolve(__dirname,'gull-luftpost.png')})
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)})
