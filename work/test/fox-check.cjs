const {chromium}=require('playwright-core')
const path=require('node:path')
const {pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
 try {
  const page=await browser.newPage({viewport:{width:1920,height:1080}})
  page.on('pageerror',e=>console.log(e))
  await page.goto(pathToFileURL(path.resolve(__dirname,'../assets/day.png')).href)
  await page.evaluate(()=>{
    const m=document.images[0]
    document.body.style='margin:0'
    m.removeAttribute('style')
    m.style='width:100%;height:100%;max-width:none;max-height:none;position:absolute;inset:0;'
    const canvas=document.createElement('canvas')
    canvas.style='position:absolute;inset:0;'
    document.body.append(canvas)
  })
  for(const file of ['fox','crab'])await page.addScriptTag({path:path.resolve(__dirname,'../src/'+file+'.js')})
  await page.evaluate(()=>{
    const c=document.querySelector('canvas').getContext('2d')
    c.beginPath()
    c.rect(145,131,4,4)
    c.fillStyle='#ff00ff'
    c.strokeStyle='#ff0000'
    for(let i=0;i<32;i++){
      drawFox(c,135,90,.33,i*.24,{walk:i%2,step:i,dir:i%3?1:-1,mood:i%4?'smug':'sleep',tilt:Math.sin(i)*.27})
      if(!c.isPointInPath(147,133)||!c.getTransform().isIdentity||c.fillStyle!=='#ff00ff'||c.strokeStyle!=='#ff0000')
        throw new Error('The caller’s current path or paint changed in Chrome.')
    }
  })
  const tests=[['portrait',1240,880],['sleep',1092,702],['moods',1260,610],['stride',1480,750],['stage',1920,1080]]
  for(const [shot,width,height] of tests){
    await page.setViewportSize({width,height})
    await page.evaluate(({shot,width,height})=>{
      const el=document.querySelector('canvas')
      el.width=width
      el.height=height
      const c=el.getContext('2d')
      if(shot==='stage'){
        c.drawImage(document.images[0],0,0,width,height)
        drawFox(c,925,780,1.3,1.5,{mood:'happy',tilt:.09})
        drawCrab(c,1210,788,1.22,1.5,{mood:'surprised',direction:-1})
        return
      }
      const grad=c.createLinearGradient(0,0,0,height)
      grad.addColorStop(0,'#83c8d8')
      grad.addColorStop(1,'#ffecbd')
      c.fillStyle=grad;c.fillRect(0,0,width,height)
      if(shot==='portrait'){
        drawFox(c,730,805,3.98,.25,{mood:'neutral',tilt:-.018})
      } else if(shot==='sleep'){
        drawFox(c,639,631,3.98,1.6,{mood:'sleep'})
      } else if(shot==='moods'){
        const moods=['neutral','happy','smug','surprised','annoyed','sleep']
        for(let i=0;i<6;i++) {
          const dir=i<3?1:-1
          const x=210+35*dir+420*(i%3)
          drawFox(c,x,i<3?279:571,1.33,i*.51+.1,{mood:moods[i],dir,tilt:i===5?0:Math.sin(i*1.5)*.24})
        }
      } else {
        for(let i=0;i<12;i++){
          const x=213+370*(i%4)
          const y=223+250*Math.floor(i/4)
          const step=i*Math.PI/6
          c.fillStyle='#885c6e2a'
          c.fillRect(x-106,y,212,1)
          drawFox(c,x,y,1.1,step/9,{walk:1,step,mood:'happy'})
        }
      }
    },{shot,width,height})
    await page.screenshot({path:path.resolve(__dirname,'fox-'+shot+'.png')})
  }
 } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)})
