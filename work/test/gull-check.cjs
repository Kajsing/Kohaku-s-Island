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
    m.removeAttribute('style')
    m.style='position:absolute;inset:0;'
    const canvas=document.createElement('canvas')
    canvas.style='position:absolute;inset:0;'
    document.body.append(canvas)
  })
  for(const file of ['gull','crab','fox'])await page.addScriptTag({path:path.resolve(__dirname,'../src/'+file+'.js')})
  await page.evaluate(()=>{
    const c=document.querySelector('canvas').getContext('2d')
    c.beginPath()
    c.rect(145,131,4,4)
    c.fillStyle='#ff00ff'
    c.strokeStyle='#ff0000'
    for(let i=0;i<48;i++){
      drawGull(c,135,90,.33,1234+i*.15,{fly:i/47,dir:i%3?1:-1,mood:i%4?'surprised':'sleep',tilt:Math.sin(i)*.23})
      if(!c.isPointInPath(147,133)||!c.getTransform().isIdentity||c.fillStyle!=='#ff00ff'||c.strokeStyle!=='#ff0000')
        throw new Error('The caller’s current path or paint changed in Chrome.')
    }
  })
  const tests=[['portrait',1140,840],['flight',1190,756],['moods',1260,610],['flap',1480,856],['stage',1920,1080]]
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
        drawGull(c,1180,412,1.22,1.55,{fly:1,dir:-1,tilt:.06,shadow:false})
        drawGull(c,1500,742,1.22,.42,{fly:0,dir:-1,tilt:-.03,mood:'annoyed'})
        return
      }
      const grad=c.createLinearGradient(0,0,0,height)
      grad.addColorStop(0,'#83c8d8')
      grad.addColorStop(1,'#ffecbd')
      c.fillStyle=grad;c.fillRect(0,0,width,height)
      if(shot==='portrait'){
        drawGull(c,650,766,5,.25,{mood:'smug',tilt:-.018})
      } else if(shot==='flight'){
        drawGull(c,622,664,3.54,.055,{mood:'smug',fly:1,shadow:false})
      } else if(shot==='moods'){
        const moods=['smug','happy','sleep','surprised','annoyed','smug']
        for(let i=0;i<6;i++) {
          const dir=i<3?1:-1
          const x=210+26*dir+420*(i%3)
          drawGull(c,x,i<3?267:560,1.57,i*.51+.1,{mood:moods[i],dir,tilt:i===5?0:Math.sin(i*1.5)*.2})
        }
      } else {
        for(let i=0;i<12;i++){
          const x=205+370*(i%4)
          const y=245+278*Math.floor(i/4)
          const phase=i*Math.PI/6
          c.fillStyle='#885c6e2a'
          c.fillRect(x-106,y,212,1)
          c.fillStyle='#e07c5f'
          c.fillRect(x-19,y-4,38,21)
          drawGull(c,x,y,1.19,phase/12,{fly:1,mood:'smug',shadow:false})
        }
      }
    },{shot,width,height})
    await page.screenshot({path:path.resolve(__dirname,'gull-'+shot+'.png')})
  }
 } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exit(1)})
